import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, useForm } from "@inertiajs/react";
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
} from "lucide-react";

export default function Edit({ pegawai }) {
  const { data, setData, put, processing, errors, isDirty, reset } = useForm({
    nama: pegawai.nama || "",
    alamat: pegawai.alamat || "",
    ttl: pegawai.ttl ? pegawai.ttl.substring(0, 10) : "",
    asal_sekolah_univ: pegawai.asal_sekolah_univ || "",
    no_telp: pegawai.no_telp || "",
    durasi_internship: pegawai.durasi_internship || "",
    foto: null,
  });

  function submit(e) {
    e.preventDefault();
    const formData = new FormData();

    Object.keys(data).forEach(key => {
      if (key === "foto") {
        if (data.foto) {
          formData.append("foto", data.foto);
        }
      } else {
        formData.append(key, data[key] || "");
      }
    });

    formData.append("_method", "PUT");

    put(`/pegawai/${pegawai.id}`, formData, {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        // reset(); ❌ jangan reset, ini bikin nama kosong
      },
      onError: (errors) => console.log("Validation errors:", errors),
    });
  }


  // Function untuk reset form ke nilai asli
  const resetForm = () => {
    reset();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link
            href="/pegawai"
            className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} />
            Kembali
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg">
              <Pencil className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Edit Pegawai</h1>
              <p className="text-slate-600 mt-1">Ubah data pegawai - {pegawai.nama}</p>
            </div>
          </div>
        </div>

        {/* Card Form */}
        <Card className="border-slate-200 shadow-sm max-w-4xl">
          <CardHeader className="border-b border-slate-200 bg-slate-50/50">
            <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-900">
              <User className="h-5 w-5 text-slate-600" />
              Form Edit Pegawai
              {isDirty && (
                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                  Ada perubahan
                </span>
              )}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={submit} className="space-y-6" encType="multipart/form-data">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nama */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <User size={16} className="text-slate-500" />
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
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
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.nama ? 'border-red-300 bg-red-50' : 'border-slate-300'
                      }`}
                    placeholder="Masukkan nama lengkap"
                    required
                    autoComplete="name"
                  />
                  {errors.nama && (
                    <div className="text-red-500 text-sm mt-1 font-medium">
                      ⚠️ {errors.nama}
                    </div>
                  )}
                  {/* Debug info */}
                  <div className="text-xs text-slate-400 mt-1">
                    Current value: "{data.nama}" (Length: {data.nama ? data.nama.length : 0})
                  </div>
                </div>

                {/* Alamat */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <MapPin size={16} className="text-slate-500" />
                    Alamat
                  </label>
                  <textarea
                    value={data.alamat}
                    onChange={(e) => setData("alamat", e.target.value)}
                    rows="3"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none ${errors.alamat ? 'border-red-300' : 'border-slate-300'
                      }`}
                    placeholder="Masukkan alamat lengkap"
                  />
                  {errors.alamat && (
                    <div className="text-red-500 text-sm mt-1">{errors.alamat}</div>
                  )}
                </div>

                {/* TTL */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Calendar size={16} className="text-slate-500" />
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    value={data.ttl}
                    onChange={(e) => setData("ttl", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.ttl ? 'border-red-300' : 'border-slate-300'
                      }`}
                  />
                  {errors.ttl && (
                    <div className="text-red-500 text-sm mt-1">{errors.ttl}</div>
                  )}
                </div>

                {/* No Telp */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Phone size={16} className="text-slate-500" />
                    No Telepon
                  </label>
                  <input
                    type="tel"
                    value={data.no_telp}
                    onChange={(e) => setData("no_telp", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.no_telp ? 'border-red-300' : 'border-slate-300'
                      }`}
                    placeholder="Contoh: 081234567890"
                  />
                  {errors.no_telp && (
                    <div className="text-red-500 text-sm mt-1">{errors.no_telp}</div>
                  )}
                </div>

                {/* Asal Sekolah */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <GraduationCap size={16} className="text-slate-500" />
                    Asal Sekolah/Universitas
                  </label>
                  <input
                    type="text"
                    value={data.asal_sekolah_univ}
                    onChange={(e) => setData("asal_sekolah_univ", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.asal_sekolah_univ ? 'border-red-300' : 'border-slate-300'
                      }`}
                    placeholder="Masukkan nama sekolah atau universitas"
                  />
                  {errors.asal_sekolah_univ && (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.asal_sekolah_univ}
                    </div>
                  )}
                </div>

                {/* Durasi Internship */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Clock size={16} className="text-slate-500" />
                    Durasi Internship
                  </label>
                  <input
                    type="text"
                    value={data.durasi_internship}
                    onChange={(e) => setData("durasi_internship", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.durasi_internship ? 'border-red-300' : 'border-slate-300'
                      }`}
                    placeholder="Contoh: 3 bulan, 6 bulan"
                  />
                  {errors.durasi_internship && (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.durasi_internship}
                    </div>
                  )}
                </div>

                {/* Foto */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Camera size={16} className="text-slate-500" />
                    Foto Profil
                    <span className="text-xs text-slate-500">(Opsional - biarkan kosong jika tidak ingin mengubah)</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setData("foto", e.target.files[0])}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-slate-50 file:text-slate-700 hover:file:bg-slate-100 ${errors.foto ? 'border-red-300' : 'border-slate-300'
                      }`}
                  />
                  {data.foto && (
                    <div className="text-sm text-slate-600 mt-1">
                      File dipilih: {data.foto.name}
                    </div>
                  )}
                  {errors.foto && (
                    <div className="text-red-500 text-sm mt-1">{errors.foto}</div>
                  )}
                  {pegawai.foto && !data.foto && (
                    <div className="text-sm text-slate-500 mt-1">
                      Foto saat ini: {pegawai.foto.split('/').pop()}
                    </div>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors shadow-sm"
                  >
                    {processing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <Save size={18} />
                        Update Pegawai
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={processing}
                    className="px-4 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 disabled:text-slate-400 rounded-lg font-medium transition-colors"
                  >
                    Reset
                  </button>
                </div>

                <Link
                  href="/pegawai"
                  className="px-6 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                >
                  Batal
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}