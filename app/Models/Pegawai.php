<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pegawai extends Model
{
    use HasFactory;

    protected $table = 'pegawai'; // atau 'pegawais' sesuai dengan nama tabel Anda

    protected $fillable = [
        'nama',
        'alamat',
        'ttl',
        'asal_sekolah_univ',
        'no_telp',
        'durasi_internship',
        'foto',
    ];


    // Accessor untuk URL foto

}