<?php

use Illuminate\Support\Facades\Route;

// Controllers (sesuai folder kamu)
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Pelanggan\PelangganController;
use App\Http\Controllers\Pesanan\PesananController;
use App\Http\Controllers\Ulasan\UlasanController;
use App\Http\Controllers\Admin\DashboardController;

// Note: admin mengelola resource produk/diskon/ulasan tetapi controller
// produk/diskon/ulasan berada di namespace masing-masing di folder Produk, Diskon, Ulasan
use App\Http\Controllers\Produk\ProdukController;
use App\Http\Controllers\Diskon\DiskonController;
use App\Http\Controllers\Ulasan\UlasanController as PublicUlasanController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Routes untuk tampilan web (login form, dashboard html, dsb.)
| Gunakan middleware 'admin' dan 'pelanggan' yang sudah kamu daftarkan.
|
*/
Route::get('/', function () {
    return view('welcome'); // atau redirect ke login
})->name('home');

// AUTH (form & proses)
Route::get('/login', [AuthController::class, 'showLogin'])->name('login.form');
Route::post('/login', [AuthController::class, 'login'])->name('login.process');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Routes untuk Pelanggan (harus login pelanggan)
Route::middleware(['pelanggan'])->group(function () {
    Route::get('/profile', [PelangganController::class, 'profile'])->name('pelanggan.profile');
    Route::post('/pesanan/buat', [PesananController::class, 'store'])->name('pesanan.store');
    Route::post('/ulasan/kirim', [PublicUlasanController::class, 'store'])->name('ulasan.store');
});

// Routes untuk Admin (harus login admin)
Route::middleware(['admin'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');

    // Admin mengelola produk, diskon, ulasan — controller ada di folder Produk/Diskon/Ulasan
    Route::resource('produk', ProdukController::class);
    Route::resource('diskon', DiskonController::class);
    Route::resource('ulasan', \App\Http\Controllers\Ulasan\UlasanController::class);
});
