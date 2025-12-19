<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Pelanggan;
use Carbon\Carbon;

/**
 * Very simple token auth (tanpa package eksternal).
 * Frontend mengirim header:
 *   Authorization: Bearer <token>
 */
class ApiAuth
{
    public function handle(Request $request, Closure $next): Response
    {
        $header = $request->header('Authorization', '');

        if (!preg_match('/^Bearer\s+(.*)$/i', $header, $m)) {
            return response()->json([
                'message' => 'Unauthenticated. Missing Bearer token.'
            ], 401);
        }

        $token = trim($m[1]);
        if ($token === '') {
            return response()->json([
                'message' => 'Unauthenticated. Empty token.'
            ], 401);
        }

        $pelanggan = Pelanggan::where('Api_Token', $token)->first();
        if (!$pelanggan) {
            return response()->json([
                'message' => 'Unauthenticated. Invalid token.'
            ], 401);
        }

        // Optional expiry
        if (!empty($pelanggan->Token_Expires_At)) {
            try {
                if (Carbon::parse($pelanggan->Token_Expires_At)->isPast()) {
                    return response()->json([
                        'message' => 'Unauthenticated. Token expired.'
                    ], 401);
                }
            } catch (\Throwable $e) {
                // Ignore parse errors
            }
        }

        // Make request->user() work
        $request->setUserResolver(fn () => $pelanggan);

        return $next($request);
    }
}
