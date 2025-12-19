<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Admin extends Authenticatable
{
    protected $table = 'admin';
    protected $primaryKey = 'ID_Admin';
    public $incrementing = false;
    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = ['ID_Admin', 'Nama_Admin', 'Email', 'Password', 'Role_Admin'];

    protected $hidden = ['Password'];
}
