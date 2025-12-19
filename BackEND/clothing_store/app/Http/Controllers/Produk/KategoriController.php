<?php

namespace App\Http\Controllers\Produk;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use App\Helpers\IDGenerator;
use Illuminate\Http\Request;

class KategoriController extends Controller
{
    public function index()
    {
        return Kategori::all()->map(fn ($k) => [
            'id' => $k->ID_Kategori,
            'name' => $k->Nama_Kategori,
            'description' => $k->Deskripsi,
        ]);
    }

    public function store(Request $req)
    {
        $id = IDGenerator::generate('kategori_produk', 'ID_Kategori', 'KT');

        return Kategori::create([
            'ID_Kategori' => $id,
            'Nama_Kategori' => $req->nama_kategori,
            'Deskripsi' => $req->deskripsi ?? null,
        ]);
    }
}
