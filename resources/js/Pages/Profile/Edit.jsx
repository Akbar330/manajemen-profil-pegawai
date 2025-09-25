import DashboardLayout from '@/Layouts/DashboardLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head } from '@inertiajs/react';
import { User, Shield, Trash2, Settings } from 'lucide-react';

export default function Edit({ auth, mustVerifyEmail, status, notifications }) {
    return (
        <DashboardLayout auth={auth} notifications={notifications}>
            <Head title="Profile" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4 lg:p-8">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Page Header */}
                    <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl p-8">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                                <Settings className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-slate-800">Pengaturan Profil</h1>
                                <p className="text-slate-600 mt-1">Kelola informasi akun dan pengaturan keamanan Anda</p>
                            </div>
                        </div>
                        
                        {/* Status indicator if any */}
                        {status && (
                            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                                <p className="text-green-700 font-medium">{status}</p>
                            </div>
                        )}
                    </div>

                    <div className="grid gap-8">
                        {/* Update Profile Information */}
                        <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 p-6 border-b border-slate-200/50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-md">
                                        <User className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">Informasi Profil</h2>
                                        <p className="text-sm text-slate-600 mt-1">
                                            Perbarui informasi profil dan alamat email akun Anda
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <UpdateProfileInformationForm
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                    className="max-w-2xl"
                                />
                            </div>
                        </div>

                        {/* Update Password */}
                        <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 p-6 border-b border-slate-200/50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg shadow-md">
                                        <Shield className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">Keamanan Password</h2>
                                        <p className="text-sm text-slate-600 mt-1">
                                            Pastikan akun Anda menggunakan password yang kuat untuk keamanan
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <UpdatePasswordForm className="max-w-2xl" />
                            </div>
                        </div>

                        {/* Delete User Account */}
                        <div className="bg-white/80 backdrop-blur-lg border border-red-200/50 rounded-2xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-red-50 via-pink-50 to-red-50 p-6 border-b border-red-200/50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg shadow-md">
                                        <Trash2 className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">Hapus Akun</h2>
                                        <p className="text-sm text-slate-600 mt-1">
                                            Hapus akun Anda secara permanen. Tindakan ini tidak dapat dibatalkan
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                                    <div className="flex items-start gap-3">
                                        <div className="flex-shrink-0">
                                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                                                <Trash2 className="h-4 w-4 text-red-600" />
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-red-800 font-semibold">Peringatan!</h4>
                                            <p className="text-red-700 text-sm mt-1">
                                                Menghapus akun akan menghilangkan semua data Anda secara permanen dan tidak dapat dipulihkan.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <DeleteUserForm className="max-w-2xl" />
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                <p className="text-sm text-slate-600">
                                    Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
                                        day: 'numeric', 
                                        month: 'long', 
                                        year: 'numeric' 
                                    })}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                    Aktif
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}