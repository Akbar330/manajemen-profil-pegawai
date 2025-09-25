import DashboardLayout from "@/Layouts/DashboardLayout";
import { QRCodeCanvas } from "qrcode.react";
import { User, MapPin, Calendar, GraduationCap, Phone, Clock, QrCode, ArrowLeft, Edit, Download, Share2, Copy, Check } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useState } from "react";

export default function ShowPegawai({ pegawai, auth, mustVerifyEmail, status, notifications }) {
  const [copied, setCopied] = useState(false);
  const profileUrl = `${window.location.origin}/pegawai/profil/${pegawai.id}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const userName = auth?.user?.name || auth?.user?.nama || "User";
  const userEmail = auth?.user?.email || "";

  const downloadQRCode = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL();
      const a = document.createElement('a');
      a.download = `QR-${pegawai.nama}.png`;
      a.href = url;
      a.click();
    }
  };

  return (
    <DashboardLayout auth={auth} notifications={notifications}>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex items-center gap-4">
              <Link
                href="/pegawai"
                className="group flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-white/60 backdrop-blur-sm rounded-xl transition-all duration-200 border border-slate-200/50 hover:border-slate-300 hover:shadow-md"
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                Kembali
              </Link>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <User className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-slate-900">Detail Pegawai</h1>
                  <p className="text-slate-600 text-lg">Informasi lengkap dan profil pegawai</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/pegawai/edit/${pegawai.id}`}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg flex items-center gap-3 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                <Edit className="w-5 h-5" />
                Edit Data
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="xl:col-span-2">
              <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl overflow-hidden">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200/50 p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <User className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Profil Pegawai</h2>
                      <p className="text-slate-600">Informasi personal dan kontak</p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Photo Section */}
                    <div className="flex-shrink-0 text-center">
                      <div className="relative inline-block">
                        {pegawai.foto ? (
                          <img
                            src={`/storage/${pegawai.foto}`}
                            className="w-40 h-40 rounded-2xl object-cover border-4 border-white shadow-xl"
                            alt="Foto Pegawai"
                          />
                        ) : (
                          <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-white shadow-xl">
                            <User className="h-16 w-16 text-slate-400" />
                          </div>
                        )}
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 border-2 border-white rounded-full"></div>
                      </div>
                      <h3 className="text-3xl font-bold text-slate-900 mt-6">{pegawai.nama}</h3>
                      <p className="text-slate-500 font-medium">Employee</p>
                    </div>

                    {/* Info Section */}
                    <div className="flex-1 space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="group bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200/50 hover:shadow-md transition-all duration-200">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <MapPin className="h-5 w-5 text-slate-500" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-600 mb-1">Alamat</p>
                              <p className="text-slate-900 font-medium">{pegawai.alamat}</p>
                            </div>
                          </div>
                        </div>

                        <div className="group bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200/50 hover:shadow-md transition-all duration-200">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <Calendar className="h-5 w-5 text-slate-500" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-600 mb-1">Tempat, Tanggal Lahir</p>
                              <p className="text-slate-900 font-medium">{pegawai.ttl}</p>
                            </div>
                          </div>
                        </div>

                        <div className="group bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200/50 hover:shadow-md transition-all duration-200">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <GraduationCap className="h-5 w-5 text-slate-500" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-600 mb-1">Asal Sekolah/Universitas</p>
                              <p className="text-slate-900 font-medium">{pegawai.asal_sekolah_univ}</p>
                            </div>
                          </div>
                        </div>

                        <div className="group bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200/50 hover:shadow-md transition-all duration-200">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <Phone className="h-5 w-5 text-slate-500" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-600 mb-1">No Telepon</p>
                              <p className="text-slate-900 font-medium">{pegawai.no_telp}</p>
                            </div>
                          </div>
                        </div>

                        {pegawai.durasi_internship && (
                          <div className="lg:col-span-2">
                            <div className="group bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200/50 hover:shadow-md transition-all duration-200">
                              <div className="flex items-start gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                                  <Clock className="h-5 w-5 text-blue-500" />
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-blue-600 mb-1">Durasi Internship</p>
                                  <p className="text-blue-900 font-medium">{pegawai.durasi_internship}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Card */}
            <div className="xl:col-span-1">
              <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl overflow-hidden h-fit">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200/50 p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <QrCode className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">QR Code Profil</h3>
                      <p className="text-slate-600 text-sm">Akses cepat ke profil</p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8 text-center space-y-6">
                  <div className="inline-block p-6 bg-white rounded-2xl shadow-lg border border-slate-200/50">
                    <QRCodeCanvas
                      value={profileUrl}
                      size={200}
                      level="M"
                      includeMargin={true}
                      imageSettings={{
                        src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIxVjE5QzIwIDE3LjkzOTEgMTkuNTc4NiAxNi45MjE3IDE4LjgyODQgMTYuMTcxNkMxOC4wNzgzIDE1LjQyMTQgMTcuMDYwOSAxNSAxNiAxNUg4QzYuOTM5MTMgMTUgNS45MjE3MiAxNS40MjE0IDUuMTcxNTcgMTYuMTcxNkM0LjQyMTQzIDE2LjkyMTcgNCAxNy45MzkxIDQgMTlWMjFNMTYgN0MxNiA5LjIwOTE0IDE0LjIwOTEgMTEgMTIgMTFDOS43OTA4NiAxMSA4IDkuMjA5MTQgOCA3QzggNC43OTA4NiA5Ljc5MDg2IDMgMTIgM0MxNC4yMDkxIDMgMTYgNC43OTA4NiAxNiA3WiIgc3Ryb2tlPSIjNjM2NmYxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
                        height: 24,
                        width: 24,
                        excavate: true,
                      }}
                    />
                  </div>

                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                      Scan QR code ini untuk mengakses profil pegawai secara langsung
                    </p>

                    <div className="flex flex-col gap-3">
                      <button
                        onClick={downloadQRCode}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Download QR
                      </button>

                      <button
                        onClick={handleCopyUrl}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg font-medium transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" />
                            Tersalin!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy URL
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}