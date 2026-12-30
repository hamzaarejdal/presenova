<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class PresenceController extends Controller
{
    private const DELAI = 10;            // minutes
    private const MANUELLE = '00:00:00'; // séance créée par saisie manuelle
    private const LABELS = ['present' => 'Présent', 'absent' => 'Absent', 'retard' => 'Retard'];

    public function index(Request $request)
    {
        $this->cloturerExpirees();
        $user = $request->user();

        $rows = DB::table('absences as a')
            ->join('seances as s', 's.id', '=', 'a.seance_id')
            ->join('stagiaires as st', 'st.id', '=', 'a.stagiaire_id')
            ->when($user->role === 'stagiaire', fn ($q) => $q->where('st.utilisateur_id', $user->id))
            ->orderBy('s.date_seance')->orderByDesc('s.heure_debut')
            ->get(['a.id', 'a.stagiaire_id', 'a.statut', 'a.observation', 's.date_seance'])
            ->map(fn ($r) => [
                'id' => $r->id,
                'traineeId' => $r->stagiaire_id,
                'date' => $r->date_seance,
                'status' => self::LABELS[$r->statut],
                'note' => $r->observation ?? '',
            ]);

        $session = null;
        if ($user->role !== 'stagiaire') {
            $seance = DB::table('seances as s')
                ->join('groupes as g', 'g.id', '=', 's.groupe_id')
                ->where('s.date_seance', today()->toDateString())
                ->where('s.heure_debut', '!=', self::MANUELLE)
                ->when($user->role === 'formateur', fn ($q) => $q->where('s.formateur_id', $this->formateurId($user)))
                ->orderByDesc('s.heure_debut')
                ->first(['s.*', 'g.nom_groupe']);

            if ($seance) {
                $ecoule = $this->ecoule($seance);
                $session = [
                    'group' => $seance->nom_groupe,
                    'date' => $seance->date_seance,
                    'elapsed' => $ecoule,
                    'closed' => $ecoule >= self::DELAI * 60,
                ];
                // Séance ouverte : les non scannés s'affichent Absent (pas encore enregistrés)
                if (! $session['closed']) {
                    foreach ($this->sansPointage($seance) as $id) {
                        $rows->push(['id' => "p-$id", 'traineeId' => $id, 'date' => $seance->date_seance, 'status' => 'Absent', 'note' => '', 'pending' => true]);
                    }
                }
            }
        }

        return response()->json(['success' => true, 'data' => $rows->values(), 'session' => $session]);
    }

    public function demarrer(Request $request)
    {
        $this->checkRole($request);
        $data = $request->validate(['groupe' => 'required|string']);
        $groupeId = DB::table('groupes')->where('nom_groupe', $data['groupe'])->value('id');
        abort_if(! $groupeId, 422, 'Groupe introuvable.');

        $existe = DB::table('seances')->where('groupe_id', $groupeId)
            ->where('date_seance', today()->toDateString())
            ->where('heure_debut', '!=', self::MANUELLE)->exists();

        if (! $existe) {
            $debut = now();
            $fin = $debut->copy()->addHours(2);
            DB::table('seances')->insert([
                'date_seance' => $debut->toDateString(),
                'heure_debut' => $debut->format('H:i:s'),
                'heure_fin' => $fin->isSameDay($debut) ? $fin->format('H:i:s') : '23:59:59',
                'groupe_id' => $groupeId,
                'formateur_id' => $this->formateurId($request->user()),
            ]);
        }

        return response()->json(['success' => true, 'created' => ! $existe]);
    }

    public function pointer(Request $request)
    {
        $this->checkRole($request);
        // "qr" = caméra (jeton signé), "code" = saisie manuelle du formateur
        $data = $request->validate(['qr' => 'required_without:code|string', 'code' => 'required_without:qr|string']);

        if (isset($data['qr'])) {
            $st = DB::table('stagiaires')->where('id', $this->lireJeton($data['qr']))->first();
        } else {
            $code = $data['code'];
            $st = DB::table('stagiaires')->where(ctype_digit($code) ? 'id' : 'cin', $code)->first();
        }
        abort_if(! $st, 404, 'Stagiaire introuvable.');

        $seance = DB::table('seances')->where('groupe_id', $st->groupe_id)
            ->where('date_seance', today()->toDateString())
            ->where('heure_debut', '!=', self::MANUELLE)
            ->orderByDesc('heure_debut')->first();
        abort_if(! $seance, 422, 'Aucune séance ouverte pour ce groupe.');
        abort_if($this->ecoule($seance) >= self::DELAI * 60, 422, "Délai dépassé : {$st->prenom} {$st->nom} est absent(e).");

        $deja = DB::table('absences')->where('stagiaire_id', $st->id)->where('seance_id', $seance->id)->value('statut');
        $this->enregistrer($request, $st->id, $seance->id, ['statut' => 'present']);

        if ($deja !== 'present') {
            NotificationController::envoyer($st->utilisateur_id, $st->id, 'Votre présence a été enregistrée.');
            if ($request->user()->role === 'formateur') {
                NotificationController::envoyer($request->user()->id, $st->id, "{$st->prenom} {$st->nom} a été marqué(e) présent(e).");
            }
        }

        return response()->json(['success' => true, 'id' => $st->id, 'nom' => "{$st->prenom} {$st->nom}"]);
    }

    // Saisie manuelle depuis la page Présence
    public function sauvegarder(Request $request)
    {
        $this->checkRole($request);
        $data = $request->validate([
            'date' => 'required|date_format:Y-m-d',
            'rows' => 'required|array',
            'rows.*.traineeId' => 'required|integer|exists:stagiaires,id',
            'rows.*.status' => 'required|in:Présent,Absent,Retard',
            'rows.*.note' => 'nullable|string|max:255',
        ]);

        DB::transaction(function () use ($request, $data) {
            foreach ($data['rows'] as $row) {
                $groupeId = DB::table('stagiaires')->where('id', $row['traineeId'])->value('groupe_id');
                $seanceId = DB::table('seances')->where('groupe_id', $groupeId)
                    ->where('date_seance', $data['date'])->orderByDesc('heure_debut')->value('id')
                    ?? DB::table('seances')->insertGetId([
                        'date_seance' => $data['date'],
                        'heure_debut' => self::MANUELLE,
                        'heure_fin' => '23:59:59',
                        'groupe_id' => $groupeId,
                        'formateur_id' => $this->formateurId($request->user()),
                    ]);

                $this->enregistrer($request, $row['traineeId'], $seanceId, [
                    'statut' => array_search($row['status'], self::LABELS),
                    'observation' => $row['note'] ?? null,
                ]);
            }
        });

        $this->alerterParEmail(array_column($data['rows'], 'traineeId'));

        return response()->json(['success' => true]);
    }

    private function enregistrer(Request $request, int $stagiaireId, int $seanceId, array $valeurs): void
    {
        // utilisé par le trigger d'historique
        DB::statement('SET @current_user_id = ?', [$request->user()->id]);
        DB::table('absences')->updateOrInsert(
            ['stagiaire_id' => $stagiaireId, 'seance_id' => $seanceId],
            $valeurs + ['enregistre_par' => $request->user()->id]
        );
    }

    // Après 10 minutes, les non scannés sont enregistrés absents
    private function cloturerExpirees(): void
    {
        $seances = DB::table('seances')
            ->where('date_seance', '>=', today()->subDays(7)->toDateString())
            ->where('date_seance', '<=', today()->toDateString())
            ->where('heure_debut', '!=', self::MANUELLE)->get();

        foreach ($seances as $seance) {
            if ($this->ecoule($seance) < self::DELAI * 60) {
                continue;
            }
            $absents = $this->sansPointage($seance)->all();
            $nouveaux = 0;
            foreach ($absents as $id) {
                if (DB::table('absences')->insertOrIgnore(['stagiaire_id' => $id, 'seance_id' => $seance->id, 'statut' => 'absent'])) {
                    $nouveaux++;
                    $userId = DB::table('stagiaires')->where('id', $id)->value('utilisateur_id');
                    NotificationController::envoyer($userId, $id, "Vous avez été marqué(e) absent(e) à la séance du {$seance->date_seance}.");
                }
            }
            // un seul résumé pour le formateur
            if ($nouveaux) {
                $formateur = DB::table('formateurs')->where('id', $seance->formateur_id)->value('utilisateur_id');
                NotificationController::envoyer($formateur, null, "Séance du {$seance->date_seance} clôturée : $nouveaux absent(s).");
            }
            $this->alerterParEmail($absents);
        }
    }

    // QR Code permanent du stagiaire connecté
    public function qr(Request $request)
    {
        $id = DB::table('stagiaires')->where('utilisateur_id', $request->user()->id)->value('id');
        abort_if(! $id, 404, 'Aucun stagiaire lié à ce compte.');

        return response()->json(['token' => $this->jeton($id)]);
    }

    // Filières, groupes et badges (administrateur et responsable)
    public function badges(Request $request)
    {
        abort_unless(in_array($request->user()->role, ['administrateur', 'responsable']), 403, 'Accès refusé.');

        $stagiaires = DB::table('stagiaires as s')
            ->leftJoin('utilisateurs as u', 'u.id', '=', 's.utilisateur_id')
            ->orderBy('s.nom')->orderBy('s.prenom')
            ->get(['s.id', 's.nom', 's.prenom', 's.cin', 's.groupe_id', 'u.email'])
            ->map(function ($s) {
                $s->qr = $this->jeton($s->id);

                return $s;
            })
            ->groupBy('groupe_id');

        $groupes = DB::table('groupes')->orderBy('nom_groupe')->get()->groupBy('filiere_id');

        $filieres = DB::table('filieres')->orderBy('nom_filiere')->get()->map(fn ($f) => [
            'id' => $f->id,
            'nom' => $f->nom_filiere,
            'groupes' => $groupes->get($f->id, collect())->map(fn ($g) => [
                'id' => $g->id,
                'nom' => $g->nom_groupe,
                'stagiaires' => $stagiaires->get($g->id, collect())->values(),
            ])->values(),
        ]);

        return response()->json(['success' => true, 'data' => $filieres]);
    }

    private function jeton(int $id): string
    {
        abort_if(! config('app.key'), 500, 'APP_KEY manquante.');

        return "PRESENOVA:S:$id:".substr(hash_hmac('sha256', "badge|$id", config('app.key')), 0, 20);
    }

    private function lireJeton(string $jeton): int
    {
        $p = explode(':', $jeton);
        abort_unless(count($p) === 4 && $p[0] === 'PRESENOVA' && $p[1] === 'S' && ctype_digit($p[2]), 422, 'QR Code non valide.');
        abort_unless(hash_equals($this->jeton((int) $p[2]), $jeton), 422, 'QR Code falsifié.');

        return (int) $p[2];
    }

    // Un seul e-mail par stagiaire quand il atteint le seuil
    private function alerterParEmail(array $ids): void
    {
        $seuil = (int) (DB::table('parametres')->where('cle', 'seuil_alerte')->value('valeur') ?? 3);

        foreach ($ids as $id) {
            $st = DB::table('stagiaires as s')->join('utilisateurs as u', 'u.id', '=', 's.utilisateur_id')
                ->where('s.id', $id)->first(['s.prenom', 's.nom', 'u.id as user_id', 'u.email']);
            $nombre = DB::table('absences')->where('stagiaire_id', $id)
                ->where('statut', 'absent')->where('justification', 'non_justifiee')->count();

            if (! $st || $nombre < $seuil || DB::table('notifications')
                ->where('utilisateur_id', $st->user_id)->where('type', 'alerte')->exists()) {
                continue;
            }

            try {
                Mail::raw(
                    "Bonjour {$st->prenom} {$st->nom},\n\nVous avez atteint $nombre absences non justifiées. "
                    ."Merci de déposer vos justificatifs ou de contacter le responsable pédagogique.\n\nPresenova",
                    fn ($m) => $m->to($st->email)->subject('Presenova : alerte absences')
                );
                DB::table('notifications')->insert([
                    'utilisateur_id' => $st->user_id, 'stagiaire_id' => $id, 'type' => 'alerte',
                    'message' => "Vous avez atteint $nombre absences non justifiées.",
                ]);
            } catch (\Throwable $e) {
                Log::error('E-mail non envoyé : '.$e->getMessage());
            }
        }
    }

    private function sansPointage(object $seance)
    {
        return DB::table('stagiaires')
            ->where('groupe_id', $seance->groupe_id)
            // pas les stagiaires ajoutés après la séance
            ->whereRaw('DATE(created_at) <= ?', [$seance->date_seance])
            ->whereNotIn('id', DB::table('absences')->where('seance_id', $seance->id)->pluck('stagiaire_id'))
            ->pluck('id');
    }

    private function ecoule(object $seance): int
    {
        return (int) max(0, now()->timestamp - Carbon::parse("{$seance->date_seance} {$seance->heure_debut}")->timestamp);
    }

    private function formateurId($user): int
    {
        if ($user->role !== 'formateur') {
            $id = DB::table('formateurs')->orderBy('id')->value('id');
            abort_if(! $id, 422, 'Aucun formateur dans la base.');
            return $id;
        }

        return DB::table('formateurs')->where('utilisateur_id', $user->id)->value('id')
            ?? DB::table('formateurs')->where('email', $user->email)->value('id')
            ?? DB::table('formateurs')->insertGetId([
                'utilisateur_id' => $user->id, 'nom' => $user->nom, 'prenom' => '', 'email' => $user->email,
            ]);
    }

    private function checkRole(Request $request): void
    {
        abort_unless(in_array($request->user()->role, ['administrateur', 'responsable', 'formateur']), 403, 'Accès refusé.');
    }
}