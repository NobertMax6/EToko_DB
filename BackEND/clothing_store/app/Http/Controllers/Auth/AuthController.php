<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

use App\Models\Admin;
use App\Models\Pelanggan;

class AuthController extends Controller
{
    // FORM LOGIN
    public function showLogin()
    {
        return view('auth.login');
    }

    // PROSES LOGIN (WEB)
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        // ============================
        // CEK LOGIN ADMIN
        // ============================
        $admin = Admin::where('Email', $request->email)->first();

        if ($admin) {
            $adminOk = false;
            if (!empty($admin->Password) && Hash::check($request->password, $admin->Password)) {
                $adminOk = true;
            } elseif ((string) $request->password === (string) $admin->Password) {
                $adminOk = true;
                $admin->Password = Hash::make($request->password);
                $admin->save();
            }

            if ($adminOk) {
            Auth::guard('admin')->login($admin);
            return redirect('/admin/dashboard');
            }
        }

        // ============================
        // CEK LOGIN PELANGGAN
        // ============================
        $pelanggan = Pelanggan::where('Email', $request->email)->first();

        if ($pelanggan) {
            $userOk = false;
            if (!empty($pelanggan->Password) && Hash::check($request->password, $pelanggan->Password)) {
                $userOk = true;
            } elseif ((string) $request->password === (string) $pelanggan->Password) {
                $userOk = true;
                $pelanggan->Password = Hash::make($request->password);
                $pelanggan->save();
            }

            if ($userOk) {
            Auth::guard('pelanggan')->login($pelanggan);
            return redirect('/pelanggan/dashboard');
            }
        }

        return back()->with('error', 'Email atau password salah.');
    }

    // ============================
    // API LOGIN PELANGGAN
    // ============================
    public function apiLogin(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        $pelanggan = Pelanggan::where('Email', $request->email)->first();

        if (!$pelanggan) {
            return response()->json(['message' => 'Email atau password salah.'], 401);
        }

        // Support dua mode: password sudah hash (bcrypt) atau masih plain (sesuai SQL dump)
        $ok = false;
        if (!empty($pelanggan->Password) && Hash::check($request->password, $pelanggan->Password)) {
            $ok = true;
        } elseif ((string) $request->password === (string) $pelanggan->Password) {
            $ok = true;
            // Upgrade: simpan versi hash supaya lebih aman ke depannya
            $pelanggan->Password = Hash::make($request->password);
        }

        if (!$ok) {
            return response()->json(['message' => 'Email atau password salah.'], 401);
        }

        $token = bin2hex(random_bytes(32));
        $pelanggan->Api_Token = $token;
        $pelanggan->Token_Expires_At = now()->addDays(7);
        $pelanggan->save();

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $pelanggan->ID_Pelanggan,
                'name' => $pelanggan->Nama,
                'email' => $pelanggan->Email,
                'role' => 'user',
            ]
        ]);
    }

    // ============================
    // API LOGIN ADMIN
    // ============================
    public function apiLoginAdmin(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        $admin = Admin::where('Email', $request->email)->first();
        if (!$admin) {
            return response()->json(['message' => 'Kredensial admin tidak valid.'], 401);
        }

        $ok = false;
        if (!empty($admin->Password) && Hash::check($request->password, $admin->Password)) {
            $ok = true;
        } elseif ((string) $request->password === (string) $admin->Password) {
            $ok = true;
            $admin->Password = Hash::make($request->password);
            $admin->save();
        }

        if (!$ok) {
            return response()->json(['message' => 'Kredensial admin tidak valid.'], 401);
        }

        // Untuk dummy project: admin cukup login tanpa token khusus.
        // (Kalau mau, kamu bisa bikin token terpisah untuk admin)
        return response()->json([
            'user' => [
                'id' => $admin->ID_Admin,
                'name' => $admin->Nama_Admin,
                'email' => $admin->Email,
                'role' => 'admin',
            ]
        ]);
    }

    // FORM REGISTER
    public function showRegister()
    {
        return view('auth.register');
    }

    // PROSES REGISTER (WEB) → default pelanggan
    public function register(Request $request)
    {
        $request->validate([
            'nama'     => 'required',
            'email'    => 'required|email|unique:pelanggan,Email',
            'password' => 'required|min:6',
        ]);

        $pelanggan = new Pelanggan();
        $pelanggan->ID_Pelanggan = \App\Helpers\IDGenerator::generate('pelanggan', 'ID_Pelanggan', 'PE');
        $pelanggan->Nama     = $request->nama;
        $pelanggan->Email    = $request->email;
        $pelanggan->Password = Hash::make($request->password);
        $pelanggan->save();

        return redirect('/login')->with('success', 'Berhasil daftar, silakan login.');
    }

    // ============================
    // API REGISTER PELANGGAN
    // ============================
    public function apiRegister(Request $request)
    {
        $request->validate([
            'name'     => 'required',
            'email'    => 'required|email',
            'password' => 'required|min:6',
        ]);

        $exists = Pelanggan::where('Email', $request->email)->first();
        if ($exists) {
            return response()->json(['message' => 'Email sudah terdaftar.'], 409);
        }

        $id = \App\Helpers\IDGenerator::generate('pelanggan', 'ID_Pelanggan', 'PE');

        $pelanggan = Pelanggan::create([
            'ID_Pelanggan' => $id,
            'Nama' => $request->name,
            'Email' => $request->email,
            'Telepon' => $request->telepon ?? null,
            'Password' => Hash::make($request->password),
        ]);

        $token = bin2hex(random_bytes(32));
        $pelanggan->Api_Token = $token;
        $pelanggan->Token_Expires_At = now()->addDays(7);
        $pelanggan->save();

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $pelanggan->ID_Pelanggan,
                'name' => $pelanggan->Nama,
                'email' => $pelanggan->Email,
                'role' => 'user',
            ]
        ], 201);
    }

    // LOGOUT
    public function logout()
    {
        if (Auth::guard('admin')->check()) {
            Auth::guard('admin')->logout();
        }

        if (Auth::guard('pelanggan')->check()) {
            Auth::guard('pelanggan')->logout();
        }

        return redirect('/login')->with('success', 'Anda sudah logout.');
    }
}
