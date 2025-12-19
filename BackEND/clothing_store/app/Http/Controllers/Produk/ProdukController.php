<?php

namespace App\Http\Controllers\Produk;

use App\Http\Controllers\Controller;
use App\Models\Produk;
use App\Helpers\IDGenerator;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    public function index()
    {
        return Produk::with('kategori')->get()->map(fn ($p) => [
            'id' => $p->ID_Produk,
            'name' => $p->Nama_Produk,
            'price' => (int) $p->Harga,
            'stock' => (int) $p->Stok,
            'categoryId' => $p->ID_Kategori,
            'categoryName' => $p->kategori?->Nama_Kategori,
        ]);
    }

    public function show($id)
    {
        $p = Produk::with('kategori')->findOrFail($id);
        return response()->json([
            'id' => $p->ID_Produk,
            'name' => $p->Nama_Produk,
            'price' => (int) $p->Harga,
            'stock' => (int) $p->Stok,
            'categoryId' => $p->ID_Kategori,
            'categoryName' => $p->kategori?->Nama_Kategori,
        ]);
    }

    public function store(Request $request)
    {
        $id = IDGenerator::generate('produk', 'ID_Produk', 'PR');

        $produk = Produk::create([
            'ID_Produk' => $id,
            'Nama_Produk' => $request->nama_produk,
            'Harga' => $request->harga,
            'Stok' => $request->stok,
            'ID_Kategori' => $request->id_kategori,
            'ID_Admin' => $request->id_admin ?? null,
        ]);

        return response()->json($produk, 201);
    }

    public function update(Request $request, $id)
    {
        $produk = Produk::findOrFail($id);
        $produk->update([
            'Nama_Produk' => $request->nama_produk ?? $produk->Nama_Produk,
            'Harga' => $request->harga ?? $produk->Harga,
            'Stok' => $request->stok ?? $produk->Stok,
            'ID_Kategori' => $request->id_kategori ?? $produk->ID_Kategori,
            'ID_Admin' => $request->id_admin ?? $produk->ID_Admin,
        ]);

        return response()->json($produk);
    }

    public function destroy($id)
    {
        Produk::destroy($id);
        return response()->json(['message' => 'Produk dihapus']);
    }
}
