import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, useForm, router } from "@inertiajs/react"; // Tambahkan router di sini
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Save,
  ArrowLeft,
  User,
  MapPin,
  Calendar,
  GraduationCap,
  Phone,
  Clock,
  Camera,
  Pencil,
  CheckCircle,
  RotateCcw,
} from "lucide-react";

export default function Edit({ pegawai, auth, mustVerifyEmail, status, notifications }) {
  const { data, setData, put, processing, errors, isDirty, reset } = useForm({
    nama: pegawai.nama || "",
    alamat: pegawai.alamat || "",
    ttl: pegawai.ttl ? pegawai.ttl.substring(0, 10) : "",
    asal_sekolah_univ: pegawai.asal_sekolah_univ || "",
    no_telp: pegawai.no_telp || "",
    durasi_internship: pegawai.durasi_internship || "",
    foto: null,
  });
  const userName = auth?.user?.name || auth?.user?.nama || "User";
  const userEmail = auth?.user?.email || "";

  // Perbaikan untuk function submit di Edit.jsx

  function submit(e) {
    e.preventDefault();

    // Gunakan FormData untuk file upload
    const formData = new FormData();

    // Append semua data form
    Object.keys(data).forEach(key => {
      if (key === "foto") {
        // Hanya append foto jika ada file baru yang dipilih
        if (data.foto) {
          formData.append("foto", data.foto);
          console.log('Foto akan diupload:', data.foto.name);
        }
      } else {
        // Append data lainnya
        formData.append(key, data[key] || "");
      }
    });

    // PENTING: Gunakan method POST dengan _method override
    formData.append("_method", "PUT");

    // Debug: Cek isi FormData
    console.log('FormData contents:');
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    // Gunakan router.post() alih-alih put() untuk file upload
    router.post(`/pegawai/${pegawai.id}`, formData, {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        console.log('Update berhasil!');
        reset();
      },
      onError: (errors) => {
        console.log("Validation errors:", errors);
      },
      onStart: () => {
        console.log('Memulai upload...');
      },
      onFinish: () => {
        console.log('Upload selesai');
      }
    });
  }

  // Function untuk reset form ke nilai asli
  const resetForm = () => {
    reset();
  };

  return (
    <DashboardLayout auth={auth} notifications={notifications}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-2">
              <Link
                href="/pegawai"
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-white/60 backdrop-blur-sm rounded-xl transition-all duration-200 border border-slate-200/50 shadow-sm"
              >
                <ArrowLeft size={18} />
                <span className="font-medium">Kembali</span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-xl">
                  <Pencil className="h-8 w-8 text-white" />
                </div>
                {isDirty && (
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-amber-400 border-3 border-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Edit Pegawai
                </h1>
                <p className="text-slate-500 mt-2 text-lg">Ubah informasi pegawai - <span className="font-semibold text-slate-700">{pegawai.nama}</span></p>
                {isDirty && (
                  <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                    Ada perubahan yang belum disimpan
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Form Card */}
          <Card className="border-slate-200/50 shadow-2xl bg-white/80 backdrop-blur-lg overflow-hidden">
            <CardHeader className="border-b border-slate-200/50 bg-gradient-to-r from-slate-50/50 to-orange-50/30 p-8">
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-slate-800">
                <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-md">
                  <Pencil className="h-6 w-6 text-white" />
                </div>
                Form Edit Pegawai
              </CardTitle>
              <p className="text-slate-600 mt-2">Perbarui informasi pegawai dengan data yang akurat</p>
            </CardHeader>

            <CardContent className="p-8">
              <form onSubmit={submit} className="space-y-8" encType="multipart/form-data">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Nama */}
                  <div className="lg:col-span-2">
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <User size={16} className="text-blue-600" />
                      </div>
                      Nama Lengkap
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="nama"
                        value={data.nama || ''}
                        onChange={(e) => {
                          const value = e.target.value;
                          console.log('Nama changed to:', value);
                          setData("nama", value);
                        }}
                        onBlur={(e) => {
                          const trimmedValue = e.target.value.trim();
                          console.log('Nama after trim:', trimmedValue);
                          setData("nama", trimmedValue);
                        }}
                        className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md font-medium ${errors.nama ? 'border-red-300 bg-red-50' : 'border-slate-200'
                          }`}
                        placeholder="Masukkan nama lengkap pegawai"
                        required
                        autoComplete="name"
                      />
                      {data.nama && (
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <CheckCircle size={20} className="text-green-500" />
                        </div>
                      )}
                    </div>
                    {errors.nama && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.nama}
                      </div>
                    )}
                  </div>

                  {/* Alamat */}
                  <div className="lg:col-span-2">
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <MapPin size={16} className="text-green-600" />
                      </div>
                      Alamat Lengkap
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        value={data.alamat}
                        onChange={(e) => setData("alamat", e.target.value)}
                        rows="4"
                        className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md resize-none font-medium ${errors.alamat ? 'border-red-300 bg-red-50' : 'border-slate-200'
                          }`}
                        placeholder="Masukkan alamat lengkap termasuk RT/RW, kelurahan, kecamatan, kota, dan kode pos"
                      />
                    </div>
                    {errors.alamat && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.alamat}
                      </div>
                    )}
                  </div>

                  {/* Tanggal Lahir */}
                  <div>
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Calendar size={16} className="text-purple-600" />
                      </div>
                      Tanggal Lahir
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={data.ttl}
                      onChange={(e) => setData("ttl", e.target.value)}
                      className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md font-medium ${errors.ttl ? 'border-red-300 bg-red-50' : 'border-slate-200'
                        }`}
                    />
                    {errors.ttl && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.ttl}
                      </div>
                    )}
                  </div>

                  {/* No Telp */}
                  <div>
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Phone size={16} className="text-orange-600" />
                      </div>
                      No Telepon
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={data.no_telp}
                      onChange={(e) => setData("no_telp", e.target.value)}
                      className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md font-medium ${errors.no_telp ? 'border-red-300 bg-red-50' : 'border-slate-200'
                        }`}
                      placeholder="08xxxxxxxxxx"
                    />
                    {errors.no_telp && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.no_telp}
                      </div>
                    )}
                  </div>

                  {/* Asal Sekolah/Univ */}
                  <div className="lg:col-span-2">
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-indigo-100 rounded-lg">
                        <GraduationCap size={16} className="text-indigo-600" />
                      </div>
                      Asal Sekolah/Universitas
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={data.asal_sekolah_univ}
                      onChange={(e) => setData("asal_sekolah_univ", e.target.value)}
                      className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md font-medium ${errors.asal_sekolah_univ ? 'border-red-300 bg-red-50' : 'border-slate-200'
                        }`}
                      placeholder="Nama sekolah atau universitas asal"
                    />
                    {errors.asal_sekolah_univ && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.asal_sekolah_univ}
                      </div>
                    )}
                  </div>

                  {/* Durasi Internship */}
                  <div>
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-teal-100 rounded-lg">
                        <Clock size={16} className="text-teal-600" />
                      </div>
                      Durasi Internship
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full ml-2">
                        Opsional
                      </span>
                    </label>
                    <input
                      type="text"
                      value={data.durasi_internship}
                      onChange={(e) => setData("durasi_internship", e.target.value)}
                      className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md font-medium"
                      placeholder="Contoh: 3 bulan, 6 bulan, 1 tahun"
                    />
                    {errors.durasi_internship && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.durasi_internship}
                      </div>
                    )}
                  </div>

                  {/* Foto */}
                  <div>
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 mb-3">
                      <div className="p-2 bg-pink-100 rounded-lg">
                        <Camera size={16} className="text-pink-600" />
                      </div>
                      Foto Profil
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full ml-2">
                        Opsional
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setData("foto", e.target.files[0])}
                        className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-orange-500 file:to-red-600 file:text-white hover:file:from-orange-600 hover:file:to-red-700 file:transition-all file:duration-200"
                      />
                    </div>
                    {data.foto && (
                      <div className="text-sm text-slate-600 mt-2 bg-green-50 px-3 py-2 rounded-lg flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-500" />
                        File baru dipilih: {data.foto.name}
                      </div>
                    )}
                    {pegawai.foto && !data.foto && (
                      <div className="text-sm text-slate-500 mt-2 bg-slate-50 px-3 py-2 rounded-lg">
                        Foto saat ini: {pegawai.foto.split('/').pop()}
                      </div>
                    )}
                    <p className="text-xs text-slate-500 mt-2">
                      Biarkan kosong jika tidak ingin mengubah foto. Format yang didukung: JPG, PNG, JPEG. Maksimal ukuran 2MB
                    </p>
                    {errors.foto && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {errors.foto}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button Section */}
                <div className="flex items-center gap-4 pt-8 border-t border-slate-200/50">
                  <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-xl font-semibold transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] disabled:transform-none disabled:hover:scale-100"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Menyimpan Perubahan...</span>
                      </>
                    ) : (
                      <>
                        <Save size={20} />
                        <span>Update Pegawai</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={processing}
                    className="flex items-center gap-3 px-6 py-4 text-slate-700 hover:text-slate-900 bg-white/70 hover:bg-white backdrop-blur-sm border border-slate-200 hover:border-slate-300 rounded-xl font-semibold transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCcw size={18} />
                    <span>Reset</span>
                  </button>

                  <Link
                    href="/pegawai"
                    className="flex items-center gap-3 px-8 py-4 text-slate-700 hover:text-slate-900 bg-white/70 hover:bg-white backdrop-blur-sm border border-slate-200 hover:border-slate-300 rounded-xl font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <ArrowLeft size={18} />
                    <span>Batal</span>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Info Card */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200/50 rounded-2xl p-6 shadow-lg backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-md">
                <Pencil className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Tips Edit Data Pegawai</h3>
                <ul className="text-slate-600 space-y-1 text-sm">
                  <li>• Pastikan perubahan data sudah benar sebelum menyimpan</li>
                  <li>• Foto baru akan mengganti foto lama jika diupload</li>
                  <li>• Gunakan tombol Reset untuk membatalkan perubahan</li>
                  <li>• Indikator perubahan akan muncul jika ada data yang dimodifikasi</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}