import { useEffect, useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Mail, Lock, Users, UserPlus, ArrowRight, Shield, CheckCircle, User } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    // Password strength checker
    useEffect(() => {
        const password = data.password;
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        setPasswordStrength(strength);
    }, [data.password]);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    const getPasswordStrengthColor = () => {
        if (passwordStrength <= 1) return 'bg-red-500';
        if (passwordStrength <= 2) return 'bg-orange-500';
        if (passwordStrength <= 3) return 'bg-yellow-500';
        if (passwordStrength <= 4) return 'bg-blue-500';
        return 'bg-green-500';
    };

    const getPasswordStrengthText = () => {
        if (passwordStrength <= 1) return 'Lemah';
        if (passwordStrength <= 2) return 'Kurang';
        if (passwordStrength <= 3) return 'Cukup';
        if (passwordStrength <= 4) return 'Kuat';
        return 'Sangat Kuat';
    };

    return (
        <>
            <Head title="Register - HRM System" />
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
                {/* Left Side - Branding */}
                <div className="hidden lg:flex lg:flex-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800"></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 flex flex-col justify-center px-16 text-white">
                        <div className="mb-12">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                                    <UserPlus className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">HRM System</h1>
                                    <p className="text-purple-100">Join Our Team</p>
                                </div>
                            </div>
                            
                            <h2 className="text-4xl font-bold leading-tight mb-6">
                                Bergabung dengan
                                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"> Tim Profesional</span>
                            </h2>
                            
                            <p className="text-xl text-purple-100 leading-relaxed mb-8">
                                Daftarkan diri Anda dan nikmati kemudahan mengelola data pegawai dengan sistem modern kami.
                            </p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-purple-100">Dashboard yang intuitif dan mudah digunakan</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-purple-100">Sistem QR Code untuk akses cepat</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-purple-100">Keamanan data tingkat enterprise</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-400" />
                                    <span className="text-purple-100">Support 24/7 dari tim kami</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Register Form */}
                <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                    <div className="w-full max-w-md">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="flex items-center justify-center gap-3 mb-6 lg:hidden">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                                    <UserPlus className="h-6 w-6 text-white" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-800">HRM System</h1>
                            </div>
                            
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">Buat Akun Baru</h2>
                            <p className="text-slate-600">Lengkapi informasi di bawah untuk mendaftar</p>
                        </div>

                        {/* Register Form */}
                        <div className="bg-white/80 backdrop-blur-lg border border-slate-200/50 rounded-2xl shadow-xl p-8">
                            <form onSubmit={submit} className="space-y-6">
                                {/* Name Field */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Nama Lengkap
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/50"
                                            placeholder="Masukkan nama lengkap"
                                            autoComplete="name"
                                            autoFocus
                                            required
                                        />
                                    </div>
                                    {errors.name && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                            <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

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
                                            required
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
                                            placeholder="Buat password yang kuat"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                    
                                    {/* Password Strength Indicator */}
                                    {data.password && (
                                        <div className="mt-2">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-slate-600">Kekuatan Password:</span>
                                                <span className={`font-medium ${
                                                    passwordStrength <= 1 ? 'text-red-600' :
                                                    passwordStrength <= 2 ? 'text-orange-600' :
                                                    passwordStrength <= 3 ? 'text-yellow-600' :
                                                    passwordStrength <= 4 ? 'text-blue-600' : 'text-green-600'
                                                }`}>
                                                    {getPasswordStrengthText()}
                                                </span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2">
                                                <div 
                                                    className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                                                    style={{ width: `${(passwordStrength / 5) * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    )}
                                    
                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                            <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                {/* Confirm Password Field */}
                                <div>
                                    <label htmlFor="password_confirmation" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Konfirmasi Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            id="password_confirmation"
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="password_confirmation"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/50"
                                            placeholder="Ulangi password Anda"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                    {errors.password_confirmation && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                            <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                                            {errors.password_confirmation}
                                        </p>
                                    )}
                                </div>

                                {/* Terms & Conditions */}
                                <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-200/50">
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Dengan mendaftar, Anda menyetujui 
                                        <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium mx-1">Syarat & Ketentuan</Link>
                                        dan 
                                        <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium mx-1">Kebijakan Privasi</Link>
                                        kami.
                                    </p>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none disabled:hover:shadow-lg group"
                                >
                                    {processing ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Sedang mendaftar...
                                        </>
                                    ) : (
                                        <>
                                            <UserPlus className="w-5 h-5" />
                                            Daftar Sekarang
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                            
                            {/* Footer */}
                            <div className="mt-8 pt-6 border-t border-slate-200/50 text-center">
                                <p className="text-sm text-slate-600">
                                    Sudah punya akun? 
                                    <Link href={route('login')} className="text-blue-600 hover:text-blue-700 font-medium ml-1 transition-colors">
                                        Masuk di sini
                                    </Link>
                                </p>
                            </div>
                        </div>
                        
                        {/* Security Notice */}
                        <div className="mt-6 p-4 bg-green-50/50 border border-green-200/50 rounded-xl">
                            <div className="flex items-start gap-3">
                                <Shield className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-green-900">Registrasi Aman & Terenkripsi</p>
                                    <p className="text-xs text-green-700 mt-1">
                                        Semua data pendaftaran dilindungi dengan teknologi enkripsi SSL dan disimpan dengan aman.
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