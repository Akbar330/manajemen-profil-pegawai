import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Eye, Users, Pencil, Trash2 } from "lucide-react";

export default function Index({ pegawai }) {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <Users className="h-6 w-6 text-slate-600" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">Daftar Pegawai</h1>
                            <p className="text-slate-600 mt-1">Kelola data pegawai perusahaan</p>
                        </div>
                    </div>
                    <Button asChild className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm">
                        <Link href="/pegawai/create" className="flex items-center gap-2">
                            <UserPlus size={18} />
                            Tambah Pegawai
                        </Link>
                    </Button>
                </div>

                {/* Stats Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-slate-200 shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Users className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-600">Total Pegawai</p>
                                    <p className="text-2xl font-bold text-slate-900">{pegawai.length}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Table Card */}
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader className="border-b border-slate-200 bg-slate-50/50">
                        <CardTitle className="text-xl font-semibold text-slate-900">
                            Data Pegawai
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-200">
                                        <th className="text-left p-4 font-semibold text-slate-700 bg-slate-50/50">
                                            Nama
                                        </th>
                                        <th className="text-left p-4 font-semibold text-slate-700 bg-slate-50/50">
                                            Alamat
                                        </th>
                                        <th className="text-left p-4 font-semibold text-slate-700 bg-slate-50/50">
                                            No Telp
                                        </th>
                                        <th className="text-left p-4 font-semibold text-slate-700 bg-slate-50/50">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pegawai.length > 0 ? (
                                        pegawai.map((p, index) => (
                                            <tr
                                                key={p.id}
                                                className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/25'
                                                    }`}
                                            >
                                                <td className="p-4">
                                                    <div className="font-medium text-slate-900">{p.nama}</div>
                                                </td>
                                                <td className="p-4 text-slate-700">{p.alamat}</td>
                                                <td className="p-4 text-slate-700">{p.no_telp}</td>
                                                <td className="p-4 flex items-center gap-2">
                                                    {/* Detail */}
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                                                    >
                                                        <Link href={`/pegawai/${p.id}`} className="flex items-center gap-2">
                                                            <Eye size={16} />
                                                            Detail
                                                        </Link>
                                                    </Button>

                                                    {/* Edit */}
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                                                    >
                                                        <Link href={`/pegawai/edit/${p.id}`} className="flex items-center gap-2">
                                                            <Pencil size={16} />
                                                            Edit
                                                        </Link>
                                                    </Button>

                                                    {/* Delete */}
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-600 hover:text-red-800 hover:bg-red-50"
                                                    >
                                                        <Link
                                                            href={`/pegawai/${p.id}`}
                                                            method="delete"
                                                            as="button"
                                                            className="flex items-center gap-2"
                                                        >
                                                            <Trash2 size={16} />
                                                            Delete
                                                        </Link>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="p-8 text-center">
                                                <div className="flex flex-col items-center gap-2">
                                                    <Users className="h-12 w-12 text-slate-300" />
                                                    <p className="text-slate-500 font-medium">Belum ada data pegawai</p>
                                                    <p className="text-sm text-slate-400">Tambah pegawai pertama Anda</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}