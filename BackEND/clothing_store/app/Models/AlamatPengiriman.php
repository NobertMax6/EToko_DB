<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AlamatPengiriman extends Model
{
    protected $table = 'alamat_pengiriman';
    protected $primaryKey = 'id_alamat';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id_alamat',
        'pelanggan_id',
        'alamat_lengkap',
        'kota',
        'provinsi',
        'kode_pos'
    ];

    public function pelanggan()
    {
        return $this->belongsTo(Pelanggan::class, 'pelanggan_id', 'id_pelanggan');
    }
}
