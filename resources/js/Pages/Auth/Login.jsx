import { useEffect, useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Mail, Lock, Users, ArrowRight, Shield, CheckCircle } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Login - HRM System" />
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
                {/* Left Side - Branding */}
                <div className="hidden lg:flex lg:flex-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800"></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 flex flex-col justify-center px-16 text-white">
                        <div className="mb-12">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                                    <Users className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">HRM System</h1>
                                    <p className="text-blue-100">Human Resource Management</p>
                                </div>
                            </div>
                            
                            <h2 className="text-4xl font-bold leading-tight mb-6">
                                Kelola Data Pegawai dengan 
                                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"> Mudah & Efisien</span>
                            </h2>
                            
                            <p className="text-xl text-blue-100 leading-relaxed mb-8">
                                Sistem manajemen pegawai modern dengan QR code untuk akses profil yang cepat dan aman.
                            </p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-blue-100">Manajemen data pegawai terintegrasi</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-blue-100">QR Code untuk profil pegawai</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-blue-100">Interface yang modern dan responsif</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                    <div className="w-full max-w-md">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="flex items-center justify-center gap-3 mb-6 lg:hidden">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-800">HRM System</h1>
                            </div>
                            
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">Selamat Datang</h2>
                            <p className="text-slate-600">Silakan masuk ke akun Anda</p>
                        </div>

                        {/* Status Message */}
                        {status && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                    <span className="text-sm font-medium text-green-800">{status}</span>
                                </div>
                            </div>
                        )}

                        {/* Login Form */}
                        <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl p-8">
                            <form onSubmit={submit} className="space-y-6">
                                {/* Email Field */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/50"
                                            placeholder="Masukkan email Anda"
                                            autoComplete="username"
                                            autoFocus
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                            <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/50"
                                            placeholder="Masukkan password Anda"
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                            <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                {/* Remember Me & Forgot Password */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center group cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="w-4 h-4 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500 focus:ring-2 transition-colors"
                                        />
                                        <span className="ml-2 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                                            Ingat saya
                                        </span>
                                    </label>
                                    
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                        >
                                            Lupa password?
                                        </Link>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none disabled:hover:shadow-lg"
                                >
                                    {processing ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Sedang masuk...
                                        </>
                                    ) : (
                                        <>
                                            <Shield className="w-5 h-5" />
                                            Masuk ke Dashboard
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                            
                            {/* Footer */}
                            <div className="mt-8 pt-6 border-t border-slate-200/50 text-center">
                                <p className="text-sm text-slate-600">
                                    Belum punya akun? 
                                    <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium ml-1 transition-colors">
                                        Daftar sekarang
                                    </Link>
                                </p>
                            </div>
                        </div>
                        
                        {/* Security Notice */}
                        <div className="mt-6 p-4 bg-blue-50/50 border border-blue-200/50 rounded-xl">
                            <div className="flex items-start gap-3">
                                <Shield className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-blue-900">Keamanan Terjamin</p>
                                    <p className="text-xs text-blue-700 mt-1">
                                        Data Anda dilindungi dengan enkripsi tingkat tinggi dan sistem keamanan berlapis.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}