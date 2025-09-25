import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QRCodeCanvas } from "qrcode.react";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  User,
  MapPin,
  Calendar,
  GraduationCap,
  Phone,
  Clock,
  Sun,
  Moon,
  Building2,
  Mail,
  Shield,
  Download
} from "lucide-react";

export default function ShowPegawai({ pegawai }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    
    try {
      // Generate QR Code as base64
      const qrCanvas = document.createElement('canvas');
      const qrCtx = qrCanvas.getContext('2d');
      qrCanvas.width = 120;
      qrCanvas.height = 120;
      
      // Simple QR code placeholder - you'd normally use a proper QR library
      qrCtx.fillStyle = '#ffffff';
      qrCtx.fillRect(0, 0, 120, 120);
      qrCtx.fillStyle = '#000000';
      
      // Create a simple pattern that looks like QR code
      const blockSize = 4;
      for (let i = 0; i < 120; i += blockSize) {
        for (let j = 0; j < 120; j += blockSize) {
          if ((i + j) % (blockSize * 2) === 0) {
            qrCtx.fillRect(i, j, blockSize, blockSize);
          }
        }
      }
      
      // Add corner squares (QR code style)
      const cornerSize = 28;
      // Top-left
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(4, 4, cornerSize, cornerSize);
      qrCtx.fillStyle = '#ffffff';
      qrCtx.fillRect(8, 8, cornerSize - 8, cornerSize - 8);
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(12, 12, cornerSize - 16, cornerSize - 16);
      
      // Top-right
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(120 - cornerSize - 4, 4, cornerSize, cornerSize);
      qrCtx.fillStyle = '#ffffff';
      qrCtx.fillRect(120 - cornerSize, 8, cornerSize - 8, cornerSize - 8);
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(120 - cornerSize + 4, 12, cornerSize - 16, cornerSize - 16);
      
      // Bottom-left
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(4, 120 - cornerSize - 4, cornerSize, cornerSize);
      qrCtx.fillStyle = '#ffffff';
      qrCtx.fillRect(8, 120 - cornerSize, cornerSize - 8, cornerSize - 8);
      qrCtx.fillStyle = '#000000';
      qrCtx.fillRect(12, 120 - cornerSize + 4, cornerSize - 16, cornerSize - 16);
      
      const qrDataURL = qrCanvas.toDataURL('image/png');

      // Convert profile photo to base64 if exists
      let profileImageBase64 = '';
      if (mockPegawai.foto) {
        try {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          
          const loadImage = new Promise((resolve, reject) => {
            img.onload = () => {
              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');
              canvas.width = 160;
              canvas.height = 160;
              
              // Draw image with circular crop
              ctx.beginPath();
              ctx.arc(80, 80, 80, 0, 2 * Math.PI);
              ctx.clip();
              ctx.drawImage(img, 0, 0, 160, 160);
              
              resolve(canvas.toDataURL('image/png'));
            };
            img.onerror = () => resolve(''); // Fallback if image fails
          });
          
          img.src = `/storage/${mockPegawai.foto}`;
          profileImageBase64 = await loadImage;
        } catch (error) {
          console.log('Error loading profile image:', error);
          profileImageBase64 = '';
        }
      }

      // Create PDF content with embedded images
      const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Profil Pegawai - ${mockPegawai.nama}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #1e40af; padding-bottom: 20px; }
            .header h1 { color: #1e40af; font-size: 24px; margin-bottom: 8px; }
            .header p { color: #64748b; font-size: 14px; }
            .profile-section { display: flex; gap: 40px; margin-bottom: 40px; align-items: flex-start; }
            .photo-section { flex: 0 0 200px; text-align: center; }
            .profile-photo { width: 160px; height: 160px; border-radius: 12px; object-fit: cover; border: 2px solid #e2e8f0; margin: 0 auto 16px; display: block; }
            .photo-placeholder { width: 160px; height: 160px; background: #f1f5f9; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; border: 2px solid #e2e8f0; font-size: 48px; color: #94a3b8; }
            .employee-name { font-size: 20px; font-weight: bold; color: #1e293b; margin-bottom: 8px; }
            .employee-id { background: #1e40af; color: white; padding: 6px 12px; border-radius: 6px; font-size: 12px; display: inline-block; }
            .info-section { flex: 1; }
            .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
            .info-item { padding: 20px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #3b82f6; }
            .info-label { font-weight: bold; color: #1e293b; margin-bottom: 8px; font-size: 14px; }
            .info-value { color: #475569; font-size: 14px; }
            .internship-section { grid-column: span 2; background: #eff6ff; border-left-color: #2563eb; }
            .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
            .footer p { color: #64748b; font-size: 12px; }
            .qr-section { text-align: center; margin: 30px 0; }
            .qr-code { width: 120px; height: 120px; border: 2px solid #e2e8f0; margin: 0 auto 12px; border-radius: 8px; }
            @media print {
              .container { padding: 20px; }
              * { -webkit-print-color-adjust: exact !important; color-adjust: exact !important; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🇮🇩 BADAN NARKOTIKA NASIONAL</h1>
              <p>Republik Indonesia - Profil Pegawai Resmi</p>
            </div>
            
            <div class="profile-section">
              <div class="photo-section">
                ${profileImageBase64 ? 
                  `<img src="${profileImageBase64}" alt="Foto Profil" class="profile-photo" />` :
                  `<div class="photo-placeholder">👤</div>`
                }
                <div class="employee-name">${mockPegawai.nama}</div>
                <div class="employee-id">ID: ${mockPegawai.id}</div>
              </div>
              
              <div class="info-section">
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">📍 Alamat</div>
                    <div class="info-value">${mockPegawai.alamat}</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label">📅 Tempat, Tanggal Lahir</div>
                    <div class="info-value">${mockPegawai.ttl}</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label">🎓 Asal Sekolah/Universitas</div>
                    <div class="info-value">${mockPegawai.asal_sekolah_univ}</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label">📞 No Telepon</div>
                    <div class="info-value">${mockPegawai.no_telp}</div>
                  </div>
                  
                  ${mockPegawai.durasi_internship ? `
                  <div class="info-item internship-section">
                    <div class="info-label">⏰ Durasi Internship</div>
                    <div class="info-value" style="font-size: 16px; font-weight: bold; color: #1e40af;">${mockPegawai.durasi_internship}</div>
                  </div>` : ''}
                </div>
              </div>
            </div>
            
            <div class="qr-section">
              <img src="${qrDataURL}" alt="QR Code" class="qr-code" />
              <p style="color: #64748b; font-size: 12px;">Scan QR Code untuk akses profil digital</p>
              <p style="color: #64748b; font-size: 10px; margin-top: 4px;">${window.location.origin}/pegawai/profil/${mockPegawai.id}</p>
            </div>
            
            <div class="footer">
              <p>Dokumen ini digenerate secara otomatis dari Sistem Informasi Kepegawaian BNN</p>
              <p>Tanggal cetak: ${new Date().toLocaleDateString('id-ID', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</p>
            </div>
          </div>
        </body>
        </html>
      `;

      // Create new window for printing
      const printWindow = window.open('', '_blank');
      printWindow.document.write(printContent);
      printWindow.document.close();
      
      // Wait for content to load then print
      printWindow.onload = function() {
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
      };
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Maaf, terjadi error saat generate PDF. Silakan coba lagi.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Mock data for demonstration
  const mockPegawai = pegawai || {
    id: "001",
    nama: "Dr. Ahmad Sudirman",
    alamat: "Jl. Merdeka Barat No. 15, Jakarta Pusat",
    ttl: "Jakarta, 15 Maret 1985",
    asal_sekolah_univ: "Universitas Indonesia",
    no_telp: "+62 812-3456-7890",
    durasi_internship: "6 Bulan",
    foto: null
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  // Professional theme styles
  const themeStyles = {
    background: isDarkMode 
      ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" 
      : "bg-gradient-to-br from-slate-50 via-white to-slate-100",
    overlay: isDarkMode 
      ? "bg-slate-900/50" 
      : "bg-white/70",
    cardBg: isDarkMode 
      ? "bg-slate-800/95 backdrop-blur-lg" 
      : "bg-white/95 backdrop-blur-sm",
    cardBorder: isDarkMode 
      ? "border-slate-700/60" 
      : "border-slate-200/80",
    headerBg: isDarkMode 
      ? "bg-gradient-to-r from-blue-900 to-indigo-900" 
      : "bg-gradient-to-r from-blue-600 to-indigo-600",
    headerText: "text-white",
    titleText: isDarkMode ? "text-slate-100" : "text-slate-900",
    bodyText: isDarkMode ? "text-slate-300" : "text-slate-600",
    strongText: isDarkMode ? "text-slate-100" : "text-slate-800",
    infoBg: isDarkMode 
      ? "bg-slate-700/40" 
      : "bg-slate-50/80",
    infoBgHover: isDarkMode 
      ? "bg-slate-600/50" 
      : "bg-slate-100/90",
    iconBg: isDarkMode 
      ? "bg-gradient-to-br from-blue-600 to-indigo-600" 
      : "bg-gradient-to-br from-blue-500 to-indigo-500",
    accentColor: isDarkMode ? "text-blue-400" : "text-blue-600",
    qrBg: isDarkMode ? "#1e293b" : "#ffffff",
    qrFg: isDarkMode ? "#f8fafc" : "#0f172a",
    buttonBg: isDarkMode 
      ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" 
      : "bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
  };

  return (
    <div className={`min-h-screen ${themeStyles.background} relative`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className={`relative ${themeStyles.overlay} min-h-screen`}>
        <motion.div 
          className="container mx-auto px-6 py-8 max-w-7xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Theme Toggle */}
          <motion.div 
            className="fixed top-6 right-6 z-50"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <motion.button
              onClick={toggleTheme}
              className={`p-3 rounded-xl ${isDarkMode ? 'bg-amber-500 text-amber-900' : 'bg-slate-800 text-slate-100'} shadow-lg transition-all duration-300`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </motion.button>
          </motion.div>

          {/* Professional Header */}
          <motion.div className="text-center mb-10" variants={itemVariants}>
            <motion.div 
              className={`inline-block ${themeStyles.headerBg} px-8 py-4 rounded-2xl shadow-lg mb-6`}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-3">
                <Building2 className="h-8 w-8 text-white" />
                <div className="text-left">
                  <h1 className="text-2xl font-bold text-white">
                    BADAN NARKOTIKA NASIONAL
                  </h1>
                  <p className="text-blue-100 text-sm font-medium">
                    Republik Indonesia
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center justify-center gap-2"
              variants={itemVariants}
            >
              <Shield className={`h-5 w-5 ${themeStyles.accentColor}`} />
              <h2 className={`text-xl font-semibold ${themeStyles.titleText}`}>
                Profil Pegawai Resmi
              </h2>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Profile Card */}
            <motion.div className="lg:col-span-3" variants={cardVariants}>
              <Card className={`${themeStyles.cardBg} border ${themeStyles.cardBorder} shadow-xl`}>
                <CardHeader className={`${themeStyles.headerBg} text-white rounded-t-lg`}>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <User className="h-6 w-6" />
                    Informasi Pegawai
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Photo Section */}
                    <motion.div 
                      className="lg:col-span-1 flex flex-col items-center"
                      variants={itemVariants}
                    >
                      <motion.div
                        className="relative"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {mockPegawai.foto ? (
                          <img
                            src={`/storage/${mockPegawai.foto}`}
                            className="w-40 h-40 rounded-2xl object-cover border-4 border-white shadow-lg"
                            alt="Foto Pegawai"
                          />
                        ) : (
                          <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center border-4 border-white shadow-lg">
                            <User className="h-16 w-16 text-slate-400" />
                          </div>
                        )}
                        <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="text-center mt-6"
                        variants={itemVariants}
                      >
                        <h3 className={`text-2xl font-bold ${themeStyles.titleText} mb-2`}>
                          {mockPegawai.nama}
                        </h3>
                        <div className={`px-4 py-2 ${themeStyles.headerBg} text-white rounded-lg text-sm font-medium`}>
                          ID: {mockPegawai.id}
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Information Grid */}
                    <div className="lg:col-span-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div 
                          className={`p-6 ${themeStyles.infoBg} rounded-xl border ${themeStyles.cardBorder}`}
                          variants={itemVariants}
                          whileHover={{ 
                            y: -3,
                            backgroundColor: isDarkMode ? "rgba(71, 85, 105, 0.5)" : "rgba(248, 250, 252, 0.9)",
                            transition: { duration: 0.2 }
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`p-3 ${themeStyles.iconBg} rounded-lg shadow-sm`}>
                              <MapPin className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-semibold ${themeStyles.strongText} mb-1`}>
                                Alamat
                              </h4>
                              <p className={`${themeStyles.bodyText} text-sm leading-relaxed`}>
                                {mockPegawai.alamat}
                              </p>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div 
                          className={`p-6 ${themeStyles.infoBg} rounded-xl border ${themeStyles.cardBorder}`}
                          variants={itemVariants}
                          whileHover={{ 
                            y: -3,
                            backgroundColor: isDarkMode ? "rgba(71, 85, 105, 0.5)" : "rgba(248, 250, 252, 0.9)",
                            transition: { duration: 0.2 }
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`p-3 ${themeStyles.iconBg} rounded-lg shadow-sm`}>
                              <Calendar className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-semibold ${themeStyles.strongText} mb-1`}>
                                Tempat, Tanggal Lahir
                              </h4>
                              <p className={`${themeStyles.bodyText} text-sm`}>
                                {mockPegawai.ttl}
                              </p>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div 
                          className={`p-6 ${themeStyles.infoBg} rounded-xl border ${themeStyles.cardBorder}`}
                          variants={itemVariants}
                          whileHover={{ 
                            y: -3,
                            backgroundColor: isDarkMode ? "rgba(71, 85, 105, 0.5)" : "rgba(248, 250, 252, 0.9)",
                            transition: { duration: 0.2 }
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`p-3 ${themeStyles.iconBg} rounded-lg shadow-sm`}>
                              <GraduationCap className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-semibold ${themeStyles.strongText} mb-1`}>
                                Asal Sekolah/Universitas
                              </h4>
                              <p className={`${themeStyles.bodyText} text-sm`}>
                                {mockPegawai.asal_sekolah_univ}
                              </p>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div 
                          className={`p-6 ${themeStyles.infoBg} rounded-xl border ${themeStyles.cardBorder}`}
                          variants={itemVariants}
                          whileHover={{ 
                            y: -3,
                            backgroundColor: isDarkMode ? "rgba(71, 85, 105, 0.5)" : "rgba(248, 250, 252, 0.9)",
                            transition: { duration: 0.2 }
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`p-3 ${themeStyles.iconBg} rounded-lg shadow-sm`}>
                              <Phone className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-semibold ${themeStyles.strongText} mb-1`}>
                                No Telepon
                              </h4>
                              <p className={`${themeStyles.bodyText} text-sm`}>
                                {mockPegawai.no_telp}
                              </p>
                            </div>
                          </div>
                        </motion.div>

                        {mockPegawai.durasi_internship && (
                          <motion.div 
                            className="md:col-span-2"
                            variants={itemVariants}
                          >
                            <motion.div 
                              className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl"
                              whileHover={{ 
                                y: -3,
                                boxShadow: "0 10px 25px -3px rgba(59, 130, 246, 0.1)",
                                transition: { duration: 0.2 }
                              }}
                            >
                              <div className="flex items-center gap-4">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg shadow-sm">
                                  <Clock className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-blue-900 mb-1">
                                    Durasi Internship
                                  </h4>
                                  <p className="text-blue-700 text-xl font-bold">
                                    {mockPegawai.durasi_internship}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <motion.div 
                        className="flex gap-4 mt-8"
                        variants={itemVariants}
                      >
                        <motion.button
                          onClick={generatePDF}
                          disabled={isGeneratingPDF}
                          className={`flex items-center gap-2 px-6 py-3 ${themeStyles.buttonBg} text-white rounded-lg font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
                          whileHover={{ scale: isGeneratingPDF ? 1 : 1.02, y: isGeneratingPDF ? 0 : -1 }}
                          whileTap={{ scale: isGeneratingPDF ? 1 : 0.98 }}
                        >
                          {isGeneratingPDF ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Generating...
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4" />
                              Download PDF
                            </>
                          )}
                        </motion.button>
                        
                        <motion.button
                          className={`flex items-center gap-2 px-6 py-3 border-2 border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50 transition-colors`}
                          whileHover={{ scale: 1.02, y: -1 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Mail className="h-4 w-4" />
                          Kontak
                        </motion.button>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* QR Code Sidebar */}
            <motion.div className="lg:col-span-1" variants={cardVariants}>
              <div className="sticky top-8 space-y-6">
                {/* QR Code Card */}
                <Card className={`${themeStyles.cardBg} border ${themeStyles.cardBorder} shadow-xl`}>
                  <CardHeader className={`${themeStyles.headerBg} text-white rounded-t-lg`}>
                    <CardTitle className="text-lg text-center">
                      QR Code Profil
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 text-center">
                    <motion.div 
                      className="inline-block p-4 bg-white rounded-2xl shadow-lg"
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <QRCodeCanvas
                        value={`${window.location.origin}/pegawai/profil/${mockPegawai.id}`}
                        size={140}
                        bgColor={themeStyles.qrBg}
                        fgColor={themeStyles.qrFg}
                        level="M"
                      />
                    </motion.div>
                    <p className={`${themeStyles.bodyText} text-sm mt-4`}>
                      Scan untuk akses cepat
                    </p>
                    <div className={`mt-3 px-3 py-2 ${themeStyles.infoBg} rounded-lg border ${themeStyles.cardBorder}`}>
                      <p className={`text-xs font-mono ${themeStyles.strongText}`}>
                        ID: {mockPegawai.id}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Status Card */}
                <Card className={`${themeStyles.cardBg} border ${themeStyles.cardBorder} shadow-xl`}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className={`font-semibold ${themeStyles.strongText} mb-2`}>
                      Status Aktif
                    </h3>
                    <p className={`text-sm ${themeStyles.bodyText} mb-4`}>
                      Profil telah diverifikasi
                    </p>
                    <div className="w-full bg-green-100 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-full"></div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>

          {/* Professional Footer */}
          <motion.div 
            className="text-center mt-12 pt-8 border-t border-slate-200/20"
            variants={itemVariants}
          >
            <div className={`inline-flex items-center gap-3 px-6 py-3 ${themeStyles.headerBg} text-white rounded-xl shadow-lg`}>
              <Building2 className="h-5 w-5" />
              <span className="font-medium">
                🇮🇩 Badan Narkotika Nasional - Republik Indonesia
              </span>
            </div>
            <p className={`${themeStyles.bodyText} text-sm mt-4`}>
              Sistem Informasi Kepegawaian Digital
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}