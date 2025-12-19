<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kategori extends Model
{
    protected $table = 'kategori_produk';
    protected $primaryKey = 'ID_Kategori';
    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['ID_Kategori', 'Nama_Kategori', 'Deskripsi'];
}
