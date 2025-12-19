<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailKeranjang extends Model
{
    protected $table = 'detail_keranjang';
    protected $primaryKey = 'ID_DetailKeranjang';
    public $incrementing = false;
    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'ID_DetailKeranjang',
        'ID_Keranjang',
        'ID_Produk',
        'Jumlah',
        'Harga_Satuan',
        'Subtotal',
    ];

    public function produk()
    {
        return $this->belongsTo(Produk::class, 'ID_Produk', 'ID_Produk');
    }
}
