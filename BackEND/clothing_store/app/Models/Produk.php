<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    protected $table = 'produk';
    protected $primaryKey = 'ID_Produk';
    public $incrementing = false;
    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'ID_Produk',
        'Nama_Produk',
        'Harga',
        'Stok',
        'ID_Kategori',
        'ID_Admin',
    ];

    public function kategori()
    {
        return $this->belongsTo(Kategori::class, 'ID_Kategori', 'ID_Kategori');
    }

    public function ulasan()
    {
        return $this->hasMany(Ulasan::class, 'ID_Produk', 'ID_Produk');
    }
}
