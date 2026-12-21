<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class StagiaireController extends Controller
{
    public function index(Request $request)
    {
        $stagiaires = DB::table('stagiaires')
            ->join('groupes', 'stagiaires.groupe_id', '=', 'groupes.id')
            ->join('filieres', 'groupes.filiere_id', '=', 'filieres.id')
            ->leftJoin('utilisateurs', 'stagiaires.utilisateur_id', '=', 'utilisateurs.id')
            ->select(
                'stagiaires.id',
                'stagiaires.nom',
                'stagiaires.prenom',
                'stagiaires.cin',
                'groupes.nom_groupe as groupe',
                'filieres.nom_filiere as filiere',
                'utilisateurs.email'
            )
            // Un stagiaire ne reçoit que ses propres données
            ->when($request->user()->role === 'stagiaire', fn ($q) => $q->where('stagiaires.utilisateur_id', $request->user()->id))
            ->orderBy('stagiaires.nom')
            ->get();

        return response()->json(['success' => true, 'data' => $stagiaires]);
    }

    public function store(Request $request)
    {
        $this->checkRole($request);
        $data = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'cin' => 'required|string|max:20|unique:stagiaires,cin',
            'groupe' => 'required|string',
            'email' => 'required|email',
            'password' => 'nullable|string|min:8',
        ]);
        $groupeId = $this->groupeId($data['groupe']);

        $id = DB::transaction(function () use ($data, $groupeId) {
            $user = User::where('email', $data['email'])->first();

            if ($user) {
                // Compte existant : on le lie seulement s'il est libre
                $taken = DB::table('stagiaires')->where('utilisateur_id', $user->id)->exists();
                if ($user->role !== 'stagiaire' || $taken) {
                    throw ValidationException::withMessages(['email' => 'Cet e-mail est déjà utilisé.']);
                }
            } else {
                if (empty($data['password'])) {
                    throw ValidationException::withMessages(['password' => 'Mot de passe obligatoire.']);
                }
                $user = User::create([
                    'nom' => $data['prenom'].' '.$data['nom'],
                    'email' => $data['email'],
                    'password' => $data['password'], // hashé automatiquement
                    'role' => 'stagiaire',
                    'actif' => true,
                ]);
            }

            return DB::table('stagiaires')->insertGetId([
                'nom' => $data['nom'],
                'prenom' => $data['prenom'],
                'cin' => $data['cin'],
                'groupe_id' => $groupeId,
                'utilisateur_id' => $user->id,
            ]);
        });

        return response()->json(['success' => true, 'id' => $id], 201);
    }

    public function update(Request $request, int $id)
    {
        $this->checkRole($request);
        $stagiaire = DB::table('stagiaires')->where('id', $id)->first();
        abort_if(! $stagiaire, 404, 'Stagiaire introuvable.');

        $data = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'cin' => 'required|string|max:20|unique:stagiaires,cin,'.$id,
            'groupe' => 'required|string',
            'email' => 'required|email|unique:utilisateurs,email,'.($stagiaire->utilisateur_id ?? 'NULL'),
        ]);

        DB::table('stagiaires')->where('id', $id)->update([
            'nom' => $data['nom'],
            'prenom' => $data['prenom'],
            'cin' => $data['cin'],
            'groupe_id' => $this->groupeId($data['groupe']),
        ]);
        User::where('id', $stagiaire->utilisateur_id)->update(['email' => $data['email']]);

        return response()->json(['success' => true]);
    }

    public function destroy(Request $request, int $id)
    {
        $this->checkRole($request);
        $stagiaire = DB::table('stagiaires')->where('id', $id)->first();
        abort_if(! $stagiaire, 404, 'Stagiaire introuvable.');

        DB::transaction(function () use ($stagiaire) {
            DB::table('stagiaires')->where('id', $stagiaire->id)->delete();
            User::where('id', $stagiaire->utilisateur_id)->delete();
        });

        return response()->json(['success' => true]);
    }

    private function checkRole(Request $request): void
    {
        abort_unless(in_array($request->user()->role, ['administrateur', 'responsable']), 403, 'Accès refusé.');
    }

    private function groupeId(string $nom): int
    {
        $id = DB::table('groupes')->where('nom_groupe', $nom)->value('id');
        if (! $id) {
            throw ValidationException::withMessages(['groupe' => "Le groupe $nom n'existe pas."]);
        }

        return $id;
    }
}