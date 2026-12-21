<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class CompteController extends Controller
{
    public function motDePasse(Request $request)
    {
        $data = $request->validate([
            'current' => 'required|string',
            'password' => 'required|string|min:8|confirmed|different:current',
        ]);
        $user = $request->user();

        if (! Hash::check($data['current'], $user->password)) {
            throw ValidationException::withMessages(['current' => 'Mot de passe actuel incorrect.']);
        }

        $user->password = $data['password']; // hashé automatiquement
        $user->save();
        // déconnecte les autres appareils
        $user->tokens()->where('id', '!=', $user->currentAccessToken()->id)->delete();

        return response()->json(['success' => true]);
    }
}