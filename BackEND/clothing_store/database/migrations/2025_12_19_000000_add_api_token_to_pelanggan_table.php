<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pelanggan', function (Blueprint $table) {
            if (!Schema::hasColumn('pelanggan', 'Api_Token')) {
                $table->string('Api_Token', 80)->nullable()->unique();
            }
            if (!Schema::hasColumn('pelanggan', 'Token_Expires_At')) {
                $table->dateTime('Token_Expires_At')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('pelanggan', function (Blueprint $table) {
            if (Schema::hasColumn('pelanggan', 'Api_Token')) {
                $table->dropUnique(['Api_Token']);
                $table->dropColumn('Api_Token');
            }
            if (Schema::hasColumn('pelanggan', 'Token_Expires_At')) {
                $table->dropColumn('Token_Expires_At');
            }
        });
    }
};
