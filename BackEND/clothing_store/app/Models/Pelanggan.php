<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Pelanggan extends Authenticatable
{
    protected $table = 'pelanggan';
    protected $primaryKey = 'ID_Pelanggan';
    public $incrementing = false;
    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'ID_Pelanggan',
        'Nama',
        'Email',
        'Telepon',
        'Password',
        'Api_Token',
        'Token_Expires_At',
    ];

    protected $hidden = [
        'Password',
        'Api_Token',
    ];

    public function alamat()
    {
        return $this->hasMany(AlamatPengiriman::class, 'ID_Pelanggan', 'ID_Pelanggan');
    }

    public function pesanan()
    {
        return $this->hasMany(Pesanan::class, 'ID_Pelanggan', 'ID_Pelanggan');
    }
}
