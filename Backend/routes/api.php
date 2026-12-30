<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\StagiaireController;
use App\Http\Controllers\Api\PresenceController;
use App\Http\Controllers\Api\JustificatifController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\CompteController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::get('/stagiaires', [StagiaireController::class, 'index']);
    Route::post('/stagiaires', [StagiaireController::class, 'store']);
    Route::put('/stagiaires/{id}', [StagiaireController::class, 'update']);
    Route::delete('/stagiaires/{id}', [StagiaireController::class, 'destroy']);

    Route::get('/presences', [PresenceController::class, 'index']);
    Route::put('/presences', [PresenceController::class, 'sauvegarder']);
    Route::post('/seances', [PresenceController::class, 'demarrer']);
    Route::get('/justificatifs', [JustificatifController::class, 'index']);
    Route::post('/justificatifs', [JustificatifController::class, 'store']);
    Route::put('/justificatifs/{id}', [JustificatifController::class, 'decider']);
    Route::get('/justificatifs/{id}/fichier', [JustificatifController::class, 'fichier']);

    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::put('/notifications/lu', [NotificationController::class, 'lire']);
    Route::put('/notifications/{id}/lu', [NotificationController::class, 'lire']);
    Route::put('/password', [CompteController::class, 'motDePasse']);

    Route::get('/qr', [PresenceController::class, 'qr']);
    Route::get('/badges', [PresenceController::class, 'badges']);
    Route::post('/pointage', [PresenceController::class, 'pointer']);

});