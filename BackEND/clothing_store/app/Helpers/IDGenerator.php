<?php

namespace App\Helpers;

use Illuminate\Support\Facades\DB;

class IDGenerator
{
    public static function generate($table, $column, $prefix)
    {
        $lastID = DB::table($table)->orderBy($column, 'desc')->value($column);

        if (!$lastID) {
            return $prefix . "001";
        }

        $number = intval(substr($lastID, 2)) + 1;
        return $prefix . str_pad($number, 3, '0', STR_PAD_LEFT);
    }
}
