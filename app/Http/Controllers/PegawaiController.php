<?php

namespace App\Http\Controllers;

use App\Models\Pegawai;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use App\Models\Notification;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class PegawaiController extends Controller
{
    // ✅ Halaman daftar pegawai
    public function index()
    {
        $pegawai = Pegawai::all();
        $notifications = Notification::where('read', false)->latest()->get();

        return Inertia::render('Pegawai/Index', [
            'pegawai' => $pegawai,
            'notifications' => $notifications,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    // ✅ Form tambah pegawai
    public function create()
    {
        return Inertia::render('Pegawai/Create');
    }

    // ✅ Simpan pegawai baru
    public function store(Request $request)
    {
        $data = $request->validate([
            'nama' => 'required|string|max:255',
            'alamat' => 'required|string|max:255',
            'ttl' => 'required|date',
            'asal_sekolah_univ' => 'nullable|string|max:255',
            'no_telp' => 'required|string|max:20',
            'durasi_internship' => 'nullable|string|max:255',
            'foto' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            $path = $request->file('foto')->store('foto', 'public');
            $data['foto'] = $path . '?v=' . uniqid(); // cache buster
        }

        $pegawai = Pegawai::create($data);

        Notification::create([
            'type' => 'pegawai_created',
            'message' => "Pegawai baru ditambahkan: {$pegawai->nama}",
        ]);

        return redirect()->route('pegawai.index')
            ->with('success', 'Pegawai baru berhasil ditambahkan.');
    }

    // ✅ Tampilkan detail pegawai
    public function show($id)
    {
        $pegawai = Pegawai::findOrFail($id);

        return Inertia::render('Pegawai/Show', [
            'pegawai' => $pegawai,
        ]);
    }

    // ✅ Form edit pegawai
    public function edit($id)
    {
        $pegawai = Pegawai::findOrFail($id);

        return Inertia::render('Pegawai/Edit', [
            'pegawai' => $pegawai,
        ]);
    }

    // ✅ Update pegawai - PERBAIKAN
    // Di PegawaiController.php - method update()
    public function update(Request $request, Pegawai $pegawai)
    {
        // Debug request
        \Log::info('Update request received', [
            'files' => $request->hasFile('foto') ? 'has foto' : 'no foto',
            'method' => $request->method(),
            'all_data' => $request->all()
        ]);

        $validated = $request->validate([
            'nama' => 'nullable|string|max:255',
            'alamat' => 'nullable|string|max:255',
            'ttl' => 'nullable|date',
            'asal_sekolah_univ' => 'nullable|string|max:255',
            'no_telp' => 'nullable|string|max:20',
            'durasi_internship' => 'nullable|string|max:50',
            'foto' => 'nullable|image|max:2048',
        ]);

        // Handle foto upload
        if ($request->hasFile('foto')) {
            \Log::info('Processing new foto upload');

            // Hapus foto lama
            if ($pegawai->foto) {
                $oldPath = explode('?v=', $pegawai->foto)[0];
                Storage::disk('public')->delete($oldPath);
                \Log::info('Old foto deleted: ' . $oldPath);
            }

            // Upload foto baru
            $path = $request->file('foto')->store('foto', 'public');
            $validated['foto'] = $path . '?v=' . time() . '_' . uniqid();

            \Log::info('New foto uploaded: ' . $validated['foto']);
        } else {
            // Tetap gunakan foto lama jika tidak ada upload baru
            $validated['foto'] = $pegawai->foto;
            \Log::info('No new foto, keeping existing: ' . $pegawai->foto);
        }

        // Update data
        $pegawai->update($validated);
        $pegawai->refresh(); // Reload dari database

        return redirect()->route('pegawai.index')
            ->with('success', 'Data pegawai berhasil diupdate.');
    }

    // ✅ Profil publik (QR Code)
    public function profil($id)
    {
        $pegawai = Pegawai::findOrFail($id);

        $qr = QrCode::size(200)->generate(route('pegawai.profil', $pegawai->id));

        return Inertia::render('Pegawai/Profil', [
            'pegawai' => $pegawai,
            'qr' => $qr,
        ]);
    }
}
