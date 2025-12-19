<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Keranjang extends Model
{
    protected $table = 'keranjang';
    protected $primaryKey = 'ID_Keranjang';
    public $incrementing = false;
    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'ID_Keranjang',
        'ID_Pelanggan',
        'Status_Keranjang',
        'Tanggal_Dibuat',
        'Tanggal_Diupdate',
    ];

    public function detail()
    {
        return $this->hasMany(DetailKeranjang::class, 'ID_Keranjang', 'ID_Keranjang');
    }
}
