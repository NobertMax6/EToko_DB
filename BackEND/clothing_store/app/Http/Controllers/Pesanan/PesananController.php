<?php

namespace App\Http\Controllers\Pesanan;

use App\Http\Controllers\Controller;
use App\Models\Pesanan;
use App\Models\DetailPesanan;
use App\Helpers\IDGenerator;
use Illuminate\Http\Request;

class PesananController extends Controller
{
    public function index()
    {
        return Pesanan::with('detail')->get();
    }

    // Buat pesanan
    public function store(Request $req)
    {
        $id = IDGenerator::generate('pesanan', 'id_pesanan', 'PS');

        $pesanan = Pesanan::create([
            'id_pesanan' => $id,
            'id_pelanggan' => $req->id_pelanggan,
            'total_harga' => $req->total_harga,
            'status_pesanan' => 'baru',
            'status_pembayaran' => 'belum_bayar'
        ]);

        foreach ($req->produk as $p) {
            DetailPesanan::create([
                'id_detail' => IDGenerator::generate('detail_pesanan', 'id_detail', 'DP'),
                'id_pesanan' => $id,
                'id_produk' => $p['id_produk'],
                'jumlah' => $p['jumlah'],
                'harga' => $p['harga']
            ]);
        }

        return $pesanan;
    }

    // Simulasi: user klik "Saya Sudah Bayar"
    public function bayar($id)
    {
        $pesanan = Pesanan::findOrFail($id);
        $pesanan->status_pembayaran = 'menunggu_konfirmasi';
        $pesanan->save();

        return $pesanan;
    }

    // Admin konfirmasi pembayaran
    public function verifikasi(Request $req, $id)
    {
        $pesanan = Pesanan::findOrFail($id);

        $pesanan->status_pembayaran = $req->status; // berhasil atau gagal
        $pesanan->save();

        return $pesanan;
    }
}
