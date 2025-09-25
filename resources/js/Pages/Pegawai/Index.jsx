import { useState } from "react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, router } from "@inertiajs/react";
import { Users, UserPlus, Eye, Pencil, Trash2, Search, Filter, MoreVertical, Calendar, Building2, Phone, MapPin, X, AlertTriangle } from "lucide-react";

// BARIS INI DIHAPUS KARENA MENYEBABKAN ERROR:
// console.log('Image URL:', pegawai.foto);

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, employeeName, isLoading }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 animate-in zoom-in-95 duration-200">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">Konfirmasi Hapus</h3>
            <p className="text-sm text-slate-600">Tindakan ini tidak dapat dibatalkan</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>
        <p className="text-slate-700">Apakah Anda yakin ingin menghapus <span className="font-semibold">{employeeName}</span>?</p>
        <p className="text-sm text-red-600 mt-2">Data yang dihapus tidak dapat dikembalikan lagi.</p>
        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} disabled={isLoading} className="px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg font-medium transition-colors disabled:opacity-50">Batal</button>
          <button onClick={onConfirm} disabled={isLoading} className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
            {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Trash2 className="w-4 h-4" />}
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

const EmployeeCard = ({ employee, onView, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);
  
  // Debug foto di sini (aman karena di dalam komponen)
  console.log('Employee foto URL:', employee.foto);
  
  return (
    <div className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="p-6 flex items-start gap-4">
        {/* Avatar dengan foto jika ada */}
        <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden relative">
          {employee.foto ? (
            <img 
              src={`/storage/${employee.foto}`} 
              alt={employee.nama}
              className="w-full h-full object-cover"
              onError={(e) => {
                console.log('Image failed to load:', employee.foto);
                // Fallback ke avatar text jika gambar error
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div 
            className={`absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold ${employee.foto ? 'hidden' : 'flex'}`}
          >
            {employee.nama.charAt(0)}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 text-lg truncate group-hover:text-blue-600 transition-colors">{employee.nama}</h3>
          <div className="space-y-1 mt-2 text-sm text-slate-600">
            <div className="flex items-center gap-1"><Building2 className="w-4 h-4 text-slate-400" />{employee.asal_sekolah_univ}</div>
            <div className="flex items-center gap-1"><MapPin className="w-4 h-4 text-slate-400" />{employee.alamat}</div>
            <div className="flex items-center gap-1"><Phone className="w-4 h-4 text-slate-400" />{employee.no_telp}</div>
          </div>
        </div>
        <div className="relative">
          <button onClick={() => setShowActions(!showActions)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"><MoreVertical className="w-4 h-4" /></button>
          {showActions && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowActions(false)}></div>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg border border-slate-200 shadow-lg z-20 py-1">
                <button onClick={() => { onView(employee.id); setShowActions(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"><Eye className="w-4 h-4" /> Lihat Detail</button>
                <button onClick={() => { onEdit(employee.id); setShowActions(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 transition-colors"><Pencil className="w-4 h-4" /> Edit Data</button>
                <button onClick={() => { onDelete(employee.id, employee.nama); setShowActions(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4" /> Hapus Data</button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="px-6 pb-4 flex gap-2">
        <button onClick={() => onView(employee.id)} className="flex-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200">Detail</button>
        <button onClick={() => onEdit(employee.id)} className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg border border-blue-200">Edit</button>
      </div>
    </div>
  );
};

export default function IndexEnhanced({ pegawai = [], auth, mustVerifyEmail, status, notifications = [] }) {
  // Debug data di sini (aman karena di dalam komponen)
  console.log('Pegawai data received:', pegawai);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, employeeId: null, employeeName: "" });
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredEmployees = pegawai.filter(e =>
    e.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.asal_sekolah_univ?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.alamat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Lihat detail pegawai
  const handleView = (id) => {
    router.visit(`/pegawai/${id}`);
  };

  // Edit pegawai
  const handleEdit = (id) => {
    router.visit(`/pegawai/edit/${id}`);
  };

  // Tampilkan modal konfirmasi hapus
  const handleDelete = (id, name) => {
    setDeleteModal({ isOpen: true, employeeId: id, employeeName: name });
  };

  // Konfirmasi hapus pegawai
  const confirmDelete = async () => {
    if (!deleteModal.employeeId) return;

    setIsDeleting(true);

    try {
      await router.delete(`/pegawai/${deleteModal.employeeId}`, {
        preserveScroll: true,
        onSuccess: () => {
          setDeleteModal({ isOpen: false, employeeId: null, employeeName: "" });
        },
        onError: (errors) => {
          console.error('Error deleting employee:', errors);
        },
        onFinish: () => {
          setIsDeleting(false);
        }
      });
    } catch (error) {
      console.error('Error:', error);
      setIsDeleting(false);
    }
  };

  const userName = auth?.user?.name || auth?.user?.nama || "User";
  const userEmail = auth?.user?.email || "";

  // Tutup modal hapus
  const closeDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModal({ isOpen: false, employeeId: null, employeeName: "" });
    }
  };

  return (
    <DashboardLayout auth={auth} notifications={notifications}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg"><Users className="h-7 w-7 text-white" /></div>
              <div>
                <h1 className="text-4xl font-bold text-slate-900">Manajemen Pegawai</h1>
                <p className="text-slate-600 text-lg">Kelola data pegawai dengan mudah dan efisien</p>
              </div>
            </div>
            <Link href="/pegawai/create" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg flex items-center gap-3 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5">
              <UserPlus className="w-5 h-5" />
              Tambah Pegawai
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <Users className="w-6 h-6 text-blue-600 bg-blue-100 p-1 rounded-lg" />
              <div>
                <p className="text-sm text-slate-600">Total Pegawai</p>
                <p className="text-2xl font-bold text-slate-900">{pegawai.length}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <UserPlus className="w-6 h-6 text-green-600 bg-green-100 p-1 rounded-lg" />
              <div>
                <p className="text-sm text-slate-600">Pegawai Aktif</p>
                <p className="text-2xl font-bold text-slate-900">{pegawai.length}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <Building2 className="w-6 h-6 text-purple-600 bg-purple-100 p-1 rounded-lg" />
              <div>
                <p className="text-sm text-slate-600">Departemen</p>
                <p className="text-2xl font-bold text-slate-900">{pegawai.length}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <Calendar className="w-6 h-6 text-orange-600 bg-orange-100 p-1 rounded-lg" />
              <div>
                <p className="text-sm text-slate-600">Bulan Ini</p>
                <p className="text-2xl font-bold text-slate-900">2</p>
              </div>
            </div>
          </div>

          {/* Search + View Toggle */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari pegawai..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-300 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              <div className="flex bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === "grid" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === "table" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Table
                </button>
              </div>
            </div>
          </div>

          {/* Employee List */}
          <div className="space-y-6">
            {filteredEmployees.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEmployees.map(emp => (
                    <EmployeeCard
                      key={emp.id}
                      employee={emp}
                      onView={handleView}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <th className="text-left p-4 font-semibold text-slate-700">Nama</th>
                          <th className="text-left p-4 font-semibold text-slate-700">Asal Sekolah</th>
                          <th className="text-left p-4 font-semibold text-slate-700">No Telepon</th>
                          <th className="text-left p-4 font-semibold text-slate-700">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredEmployees.map((emp, index) => (
                          <tr
                            key={emp.id}
                            className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-25'
                              }`}
                          >
                            <td className="p-4 flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden relative">
                                {emp.foto ? (
                                  <img 
                                    src={`/storage/${emp.foto}`} 
                                    alt={emp.nama}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      e.target.nextElementSibling.style.display = 'flex';
                                    }}
                                  />
                                ) : null}
                                <div 
                                  className={`absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold ${emp.foto ? 'hidden' : 'flex'}`}
                                >
                                  {emp.nama.charAt(0)}
                                </div>
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900">{emp.nama}</div>
                                <div className="text-sm text-slate-600">{emp.alamat}</div>
                              </div>
                            </td>
                            <td className="p-4 text-slate-700">{emp.asal_sekolah_univ}</td>
                            <td className="p-4 text-slate-700">{emp.no_telp}</td>
                            <td className="p-4 flex items-center gap-2">
                              <button
                                onClick={() => handleView(emp.id)}
                                className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Lihat Detail"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleEdit(emp.id)}
                                className="p-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Edit Data"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(emp.id, emp.nama)}
                                className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Hapus Data"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
                <Users className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Tidak ada data pegawai</h3>
                <p className="text-slate-600 mb-6">
                  {searchTerm
                    ? `Tidak ditemukan pegawai dengan kata kunci "${searchTerm}"`
                    : "Belum ada data pegawai yang ditambahkan"
                  }
                </p>
                {!searchTerm && (
                  <Link
                    href="/pegawai/create"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    Tambah Pegawai Pertama
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Delete Confirmation Modal */}
          <DeleteConfirmationModal
            isOpen={deleteModal.isOpen}
            onClose={closeDeleteModal}
            onConfirm={confirmDelete}
            employeeName={deleteModal.employeeName}
            isLoading={isDeleting}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}