<?php

namespace App\Http\Controllers\Cart;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Keranjang;
use App\Models\DetailKeranjang;
use App\Models\Produk;
use App\Helpers\IDGenerator;

class CartController extends Controller
{
    private function getOrCreateActiveCart(string $pelangganId): Keranjang
    {
        $cart = Keranjang::where('ID_Pelanggan', $pelangganId)
            ->where('Status_Keranjang', 'Aktif')
            ->first();

        if ($cart) {
            return $cart;
        }

        $id = IDGenerator::generate('keranjang', 'ID_Keranjang', 'KR');

        return Keranjang::create([
            'ID_Keranjang' => $id,
            'ID_Pelanggan' => $pelangganId,
            'Status_Keranjang' => 'Aktif',
            'Tanggal_Dibuat' => now(),
            'Tanggal_Diupdate' => now(),
        ]);
    }

    public function getCart(Request $request)
    {
        $user = $request->user();
        $cart = $this->getOrCreateActiveCart($user->ID_Pelanggan);

        $items = DetailKeranjang::where('ID_Keranjang', $cart->ID_Keranjang)
            ->with('produk')
            ->get()
            ->map(function ($d) {
                $p = $d->produk;
                return [
                    'detail_id' => $d->ID_DetailKeranjang,
                    'product' => [
                        'id' => $p?->ID_Produk,
                        'name' => $p?->Nama_Produk,
                        'price' => (int) ($p?->Harga ?? $d->Harga_Satuan),
                        'stock' => (int) ($p?->Stok ?? 0),
                        'categoryId' => $p?->ID_Kategori,
                    ],
                    'quantity' => (int) $d->Jumlah,
                    'subtotal' => (int) $d->Subtotal,
                ];
            });

        $subtotal = (int) $items->sum('subtotal');
        $totalItems = (int) $items->sum('quantity');

        return response()->json([
            'cart_id' => $cart->ID_Keranjang,
            'items' => $items,
            'total_items' => $totalItems,
            'subtotal' => $subtotal,
        ]);
    }

    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|string',
            'quantity' => 'nullable|integer|min:1',
        ]);

        $user = $request->user();
        $qty = (int) ($request->quantity ?? 1);

        $produk = Produk::findOrFail($request->product_id);
        $cart = $this->getOrCreateActiveCart($user->ID_Pelanggan);

        return DB::transaction(function () use ($cart, $produk, $qty) {
            $detail = DetailKeranjang::where('ID_Keranjang', $cart->ID_Keranjang)
                ->where('ID_Produk', $produk->ID_Produk)
                ->lockForUpdate()
                ->first();

            if ($detail) {
                $detail->Jumlah = (int) $detail->Jumlah + $qty;
                $detail->Harga_Satuan = (int) $produk->Harga;
                $detail->Subtotal = (int) $detail->Jumlah * (int) $produk->Harga;
                $detail->save();
            } else {
                $id = IDGenerator::generate('detail_keranjang', 'ID_DetailKeranjang', 'DK');
                $detail = DetailKeranjang::create([
                    'ID_DetailKeranjang' => $id,
                    'ID_Keranjang' => $cart->ID_Keranjang,
                    'ID_Produk' => $produk->ID_Produk,
                    'Jumlah' => $qty,
                    'Harga_Satuan' => (int) $produk->Harga,
                    'Subtotal' => (int) $qty * (int) $produk->Harga,
                ]);
            }

            $cart->Tanggal_Diupdate = now();
            $cart->save();

            return response()->json(['message' => 'Item ditambahkan', 'detail_id' => $detail->ID_DetailKeranjang]);
        });
    }

    public function updateItem(Request $request, string $productId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:0',
        ]);

        $user = $request->user();
        $cart = $this->getOrCreateActiveCart($user->ID_Pelanggan);
        $qty = (int) $request->quantity;

        $detail = DetailKeranjang::where('ID_Keranjang', $cart->ID_Keranjang)
            ->where('ID_Produk', $productId)
            ->first();

        if (!$detail) {
            return response()->json(['message' => 'Item tidak ditemukan'], 404);
        }

        if ($qty === 0) {
            $detail->delete();
            return response()->json(['message' => 'Item dihapus']);
        }

        $produk = Produk::findOrFail($productId);

        $detail->Jumlah = $qty;
        $detail->Harga_Satuan = (int) $produk->Harga;
        $detail->Subtotal = (int) $qty * (int) $produk->Harga;
        $detail->save();

        $cart->Tanggal_Diupdate = now();
        $cart->save();

        return response()->json(['message' => 'Jumlah diperbarui']);
    }

    public function removeItem(Request $request, string $productId)
    {
        $user = $request->user();
        $cart = $this->getOrCreateActiveCart($user->ID_Pelanggan);

        DetailKeranjang::where('ID_Keranjang', $cart->ID_Keranjang)
            ->where('ID_Produk', $productId)
            ->delete();

        $cart->Tanggal_Diupdate = now();
        $cart->save();

        return response()->json(['message' => 'Item dihapus']);
    }

    public function clearCart(Request $request)
    {
        $user = $request->user();
        $cart = $this->getOrCreateActiveCart($user->ID_Pelanggan);

        DetailKeranjang::where('ID_Keranjang', $cart->ID_Keranjang)->delete();

        $cart->Tanggal_Diupdate = now();
        $cart->save();

        return response()->json(['message' => 'Keranjang dikosongkan']);
    }
}
