<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class JustificatifController extends Controller
{
    private const LABELS = ['en_attente' => 'En attente', 'valide' => 'Validé', 'refuse' => 'Refusé'];

    public function index(Request $request)
    {
        $user = $request->user();
        abort_if($user->role === 'formateur', 403, 'Accès refusé.');

        $rows = $this->requete()
            ->when($user->role === 'stagiaire', fn ($q) => $q->where('st.utilisateur_id', $user->id))
            ->orderByDesc('j.date_depot')
            ->get()
            ->map(fn ($r) => [
                'id' => $r->id,
                'absenceId' => $r->absence_id,
                'traineeId' => $r->stagiaire_id,
                'trainee' => "{$r->prenom} {$r->nom}",
                'date' => $r->date_seance,
                'name' => $r->fichier_nom,
                'status' => self::LABELS[$r->etat],
            ]);

        return response()->json(['success' => true, 'data' => $rows]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        abort_unless(in_array($user->role, ['stagiaire', 'administrateur']), 403, 'Accès refusé.');
        $data = $request->validate([
            'absence_id' => 'required|integer',
            'fichier' => 'required|file|mimes:pdf|max:2048',
        ]);

        $absence = DB::table('absences as a')
            ->join('stagiaires as st', 'st.id', '=', 'a.stagiaire_id')
            ->where('a.id', $data['absence_id'])->where('a.statut', 'absent')
            ->first(['a.id', 'st.utilisateur_id']);
        abort_if(! $absence, 422, 'Absence introuvable.');
        abort_if($user->role === 'stagiaire' && $absence->utilisateur_id != $user->id, 403, 'Accès refusé.');

        // Un seul justificatif par absence ; on peut remplacer un document refusé
        $ancien = DB::table('justificatifs')->where('absence_id', $absence->id)->first();
        abort_if($ancien && $ancien->etat !== 'refuse', 422, 'Un justificatif existe déjà pour cette absence.');

        $fichier = $request->file('fichier');
        $chemin = $fichier->store('justificatifs', 'local');
        abort_if(! $chemin, 500, "Impossible d'enregistrer le fichier.");

        if ($ancien) {
            Storage::disk('local')->delete($ancien->fichier_path);
            DB::table('justificatifs')->where('id', $ancien->id)->delete();
        }

        DB::table('justificatifs')->insert([
            'absence_id' => $absence->id,
            'fichier_nom' => mb_substr($fichier->getClientOriginalName(), -255),
            'fichier_path' => $chemin,
            'type_fichier' => 'pdf',
        ]);

        return response()->json(['success' => true], 201);
    }

    public function decider(Request $request, int $id)
    {
        abort_unless(in_array($request->user()->role, ['responsable', 'administrateur']), 403, 'Accès refusé.');
        $data = $request->validate(['status' => 'required|in:Validé,Refusé']);
        abort_unless(DB::table('justificatifs')->where('id', $id)->exists(), 404, 'Justificatif introuvable.');

        // le trigger de la base met à jour absences.justification
        DB::table('justificatifs')->where('id', $id)->update([
            'etat' => array_search($data['status'], self::LABELS),
            'valide_par' => $request->user()->id,
            'date_decision' => now(),
        ]);

        $j = $this->requete()->where('j.id', $id)->first();
        NotificationController::envoyer($j->utilisateur_id, $j->stagiaire_id,
            "Votre justificatif du {$j->date_seance} a été ".($data['status'] === 'Validé' ? 'validé.' : 'refusé.'));

        return response()->json(['success' => true]);
    }

    public function fichier(Request $request, int $id)
    {
        $user = $request->user();
        abort_if($user->role === 'formateur', 403, 'Accès refusé.');

        $j = $this->requete()->where('j.id', $id)->first();
        abort_if(! $j, 404, 'Justificatif introuvable.');
        abort_if($user->role === 'stagiaire' && $j->utilisateur_id != $user->id, 403, 'Accès refusé.');
        abort_unless(Storage::disk('local')->exists($j->fichier_path), 404, 'Fichier introuvable.');

        return Storage::disk('local')->response($j->fichier_path, $j->fichier_nom);
    }

    private function requete()
    {
        return DB::table('justificatifs as j')
            ->join('absences as a', 'a.id', '=', 'j.absence_id')
            ->join('seances as s', 's.id', '=', 'a.seance_id')
            ->join('stagiaires as st', 'st.id', '=', 'a.stagiaire_id')
            ->select('j.id', 'j.absence_id', 'j.fichier_nom', 'j.fichier_path', 'j.etat',
                'a.stagiaire_id', 's.date_seance', 'st.nom', 'st.prenom', 'st.utilisateur_id');
    }
}