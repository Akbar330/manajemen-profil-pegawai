import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, useForm } from "@inertiajs/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus, ArrowLeft, User, MapPin, Calendar, GraduationCap, Phone, Clock, Camera } from "lucide-react";

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    nama: "",
    alamat: "",
    ttl: "",
    asal_sekolah_univ: "",
    no_telp: "",
    durasi_internship: "",
    foto: null,
  });

  function submit(e) {
    e.preventDefault();
    post("/pegawai", { forceFormData: true });
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Section */}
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
              <UserPlus className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Tambah Pegawai</h1>
              <p className="text-slate-600 mt-1">Lengkapi data pegawai baru</p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <Card className="border-slate-200 shadow-sm max-w-4xl">
          <CardHeader className="border-b border-slate-200 bg-slate-50/50">
            <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-900">
              <User className="h-5 w-5 text-slate-600" />
              Form Data Pegawai
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={submit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nama */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <User size={16} className="text-slate-500" />
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={data.nama}
                    onChange={(e) => setData("nama", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors"
                    placeholder="Masukkan nama lengkap"
                  />
                  {errors.nama && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.nama}
                    </div>
                  )}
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
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors resize-none"
                    placeholder="Masukkan alamat lengkap"
                  />
                  {errors.alamat && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.alamat}
                    </div>
                  )}
                </div>

                {/* Tanggal Lahir */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Calendar size={16} className="text-slate-500" />
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    value={data.ttl}
                    onChange={(e) => setData("ttl", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors"
                  />
                  {errors.ttl && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.ttl}
                    </div>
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
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors"
                    placeholder="08xxxxxxxxxx"
                  />
                  {errors.no_telp && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.no_telp}
                    </div>
                  )}
                </div>

                {/* Asal Sekolah/Univ */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <GraduationCap size={16} className="text-slate-500" />
                    Asal Sekolah/Universitas
                  </label>
                  <input
                    type="text"
                    value={data.asal_sekolah_univ}
                    onChange={(e) => setData("asal_sekolah_univ", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors"
                    placeholder="Nama sekolah atau universitas"
                  />
                  {errors.asal_sekolah_univ && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.asal_sekolah_univ}
                    </div>
                  )}
                </div>

                {/* Durasi Internship */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Clock size={16} className="text-slate-500" />
                    Durasi Internship
                    <span className="text-xs text-slate-500">(opsional)</span>
                  </label>
                  <input
                    type="text"
                    value={data.durasi_internship}
                    onChange={(e) => setData("durasi_internship", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors"
                    placeholder="Contoh: 3 bulan, 6 bulan"
                  />
                  {errors.durasi_internship && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.durasi_internship}
                    </div>
                  )}
                </div>

                {/* Foto */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                    <Camera size={16} className="text-slate-500" />
                    Foto Profil
                    <span className="text-xs text-slate-500">(opsional)</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setData("foto", e.target.files[0])}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-colors file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-slate-50 file:text-slate-700 hover:file:bg-slate-100"
                  />
                  {errors.foto && (
                    <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span className="text-red-500">•</span>
                      {errors.foto}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                <button
                  type="submit"
                  disabled={processing}
                  className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors shadow-sm"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      Simpan Pegawai
                    </>
                  )}
                </button>
                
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