<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pembayaran extends Model
{
    protected $table = 'pembayaran';
    protected $primaryKey = 'id_bayar';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id_bayar',
        'pesanan_id',
        'jumlah',
        'metode',
        'status'
    ];

    public function pesanan()
    {
        return $this->belongsTo(Pesanan::class, 'pesanan_id', 'id_pesanan');
    }
}
