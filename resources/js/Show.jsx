import DashboardLayout from "@/Layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QRCodeCanvas } from "qrcode.react";
import { User, MapPin, Calendar, GraduationCap, Phone, Clock, QrCode, ArrowLeft } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function ShowPegawai({ pegawai }) {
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
              <User className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Detail Pegawai</h1>
              <p className="text-slate-600 mt-1">Informasi lengkap pegawai</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-200 bg-slate-50/50">
                <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-900">
                  <User className="h-5 w-5 text-slate-600" />
                  Profil Pegawai
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Photo Section */}
                  <div className="flex-shrink-0 text-center">
                    {pegawai.foto ? (
                      <img
                        src={`/storage/${pegawai.foto}`}
                        className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-slate-100 shadow-sm"
                        alt="Foto Pegawai"
                      />
                    ) : (
                      <div className="w-32 h-32 mx-auto rounded-full bg-slate-100 flex items-center justify-center border-4 border-slate-200">
                        <User className="h-12 w-12 text-slate-400" />
                      </div>
                    )}
                    <h2 className="text-2xl font-bold text-slate-900 mt-4">{pegawai.nama}</h2>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <MapPin className="h-5 w-5 text-slate-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-600">Alamat</p>
                          <p className="text-slate-900 font-medium">{pegawai.alamat}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <Calendar className="h-5 w-5 text-slate-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-600">Tempat, Tanggal Lahir</p>
                          <p className="text-slate-900 font-medium">{pegawai.ttl}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <GraduationCap className="h-5 w-5 text-slate-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-600">Asal Sekolah/Universitas</p>
                          <p className="text-slate-900 font-medium">{pegawai.asal_sekolah_univ}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <Phone className="h-5 w-5 text-slate-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-600">No Telepon</p>
                          <p className="text-slate-900 font-medium">{pegawai.no_telp}</p>
                        </div>
                      </div>

                      {pegawai.durasi_internship && (
                        <div className="md:col-span-2">
                          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <Clock className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-blue-600">Durasi Internship</p>
                              <p className="text-blue-900 font-medium">{pegawai.durasi_internship}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* QR Code Card */}
          <div className="lg:col-span-1">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-200 bg-slate-50/50">
                <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-900">
                  <QrCode className="h-5 w-5 text-slate-600" />
                  QR Code Profil
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="inline-block p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                  <QRCodeCanvas
                    value={`${window.location.origin}/pegawai/profil/${pegawai.id}`}
                    size={200}
                    level="M"
                    includeMargin={true}
                  />
                </div>
                <p className="text-sm text-slate-600 mt-4">
                  Scan QR code ini untuk mengakses profil pegawai
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}