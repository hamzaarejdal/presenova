<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NotificationController extends Controller
{
    private const TITRES = [
        'alerte' => ['warning', 'Absences répétitives'],
        'justificatif' => ['info', 'Nouveau justificatif'],
        'correction' => ['info', 'Correction'],
        'info' => ['success', 'Information'],
    ];

    public static function envoyer(?int $userId, ?int $stagiaireId, string $message, string $type = 'info'): void
    {
        if (! $userId) {
            return;
        }
        DB::table('notifications')->insert([
            'utilisateur_id' => $userId,
            'stagiaire_id' => $stagiaireId,
            'type' => $type,
            'message' => mb_substr($message, 0, 255),
        ]);
    }

    // Chacun ne reçoit que ses propres notifications
    public function index(Request $request)
    {
        $user = $request->user();
        $rows = DB::table('notifications')
            ->where('utilisateur_id', $user->id)
            // les alertes sont traitées par le responsable, pas par l'administrateur
            ->when($user->role === 'administrateur', fn ($q) => $q->whereNotIn('type', ['alerte', 'justificatif']))
            ->orderByDesc('date_notification')->orderByDesc('id')
            ->limit(100)->get()
            ->map(fn ($n) => [
                'id' => $n->id,
                'type' => self::TITRES[$n->type][0],
                'title' => self::TITRES[$n->type][1],
                'message' => $n->message,
                'date' => $n->date_notification,
                'read' => (bool) $n->lu,
            ]);

        return response()->json(['success' => true, 'data' => $rows]);
    }

    public function lire(Request $request, ?int $id = null)
    {
        DB::table('notifications')
            ->where('utilisateur_id', $request->user()->id)
            ->when($id, fn ($q) => $q->where('id', $id))
            ->update(['lu' => 1]);

        return response()->json(['success' => true]);
    }
}