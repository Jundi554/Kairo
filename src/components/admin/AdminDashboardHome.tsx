import React, { useEffect, useRef, useState } from 'react';
import { 
  Users, 
  Luggage, 
  Home, 
  GraduationCap, 
  ShoppingCart, 
  Calendar, 
  Package, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  ArrowUpRight,
  Sparkles,
  Award,
  Wallet
} from 'lucide-react';
import { Chart, registerables } from 'chart.js';

// Register Chart.js modules
Chart.register(...registerables);

import { CargoOrder } from '../../types';

interface AdminDashboardHomeProps {
  darkMode: boolean;
  cargoOrders: CargoOrder[];
}

export default function AdminDashboardHome({ darkMode, cargoOrders }: AdminDashboardHomeProps) {
  // Calculate stats
  const totalCargoOrders = cargoOrders.length;
  // (Assuming other stats remain hardcoded for now, or you want me to update others too?
  // User specifically asked for "data rekapan dari pengiriman barang user"
  // So I will focus on the cargo stats.)
  // References to canvas elements
  const userGrowthRef = useRef<HTMLCanvasElement | null>(null);
  const revenueRef = useRef<HTMLCanvasElement | null>(null);
  const transactionRef = useRef<HTMLCanvasElement | null>(null);
  const bagasiPopularRef = useRef<HTMLCanvasElement | null>(null);
  const apartPopularRef = useRef<HTMLCanvasElement | null>(null);

  // References to chart instances for cleanup
  const chartInstances = useRef<{ [key: string]: Chart | null }>({
    userGrowth: null,
    revenue: null,
    transaction: null,
    bagasiPopular: null,
    apartPopular: null
  });

  // Filter state for User Growth Chart
  const [userGrowthFilter, setUserGrowthFilter] = useState<'harian' | 'mingguan' | 'bulanan'>('bulanan');

  // Trigger chart re-render when filter or dark mode changes
  useEffect(() => {
    // Helper function to create clean styles based on theme
    const gridColor = darkMode ? 'rgba(148, 163, 184, 0.08)' : 'rgba(148, 163, 184, 0.12)';
    const textColor = darkMode ? '#94a3b8' : '#64748b';

    // 1. User Growth Chart
    if (userGrowthRef.current) {
      if (chartInstances.current.userGrowth) {
        chartInstances.current.userGrowth.destroy();
      }

      let labels: string[] = [];
      let data: number[] = [];
      let labelName = 'Pengguna Baru';

      if (userGrowthFilter === 'harian') {
        labels = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
        data = [12, 19, 15, 25, 22, 30, 28];
      } else if (userGrowthFilter === 'mingguan') {
        labels = ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5'];
        data = [80, 110, 95, 140, 120];
      } else {
        labels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        data = [120, 210, 340, 480, 590, 780, 950, 1100, 1320, 1480, 1650, 1840];
      }

      chartInstances.current.userGrowth = new Chart(userGrowthRef.current, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: labelName,
            data,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.05)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2563EB',
            pointBorderWidth: 2,
            pointHoverRadius: 6,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { padding: 12, cornerRadius: 8 }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } },
            y: { grid: { color: gridColor }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }

    // 2. Revenue Chart
    if (revenueRef.current) {
      if (chartInstances.current.revenue) {
        chartInstances.current.revenue.destroy();
      }

      chartInstances.current.revenue = new Chart(revenueRef.current, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
          datasets: [{
            label: 'Pendapatan Bersih (EGP)',
            data: [45000, 58000, 72000, 89000, 105000, 118000, 124500],
            backgroundColor: '#10B981',
            borderRadius: 6,
            barPercentage: 0.6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { padding: 12, cornerRadius: 8 }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } },
            y: { grid: { color: gridColor }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }

    // 3. Transactions Chart
    if (transactionRef.current) {
      if (chartInstances.current.transaction) {
        chartInstances.current.transaction.destroy();
      }

      chartInstances.current.transaction = new Chart(transactionRef.current, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
          datasets: [
            {
              label: 'Total Transaksi Sukses',
              data: [180, 240, 310, 420, 510, 680, 740],
              borderColor: '#8B5CF6',
              backgroundColor: 'transparent',
              borderWidth: 3,
              tension: 0.3,
              pointBackgroundColor: '#8B5CF6'
            },
            {
              label: 'Total Refund/Gagal',
              data: [5, 12, 8, 14, 9, 15, 11],
              borderColor: '#EF4444',
              backgroundColor: 'transparent',
              borderWidth: 2,
              tension: 0.3,
              borderDash: [5, 5],
              pointBackgroundColor: '#EF4444'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { color: textColor, font: { family: 'Inter', size: 11 } } },
            tooltip: { padding: 12, cornerRadius: 8 }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } },
            y: { grid: { color: gridColor }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }

    // 4. Popular Bagasi Chart (Bar)
    if (bagasiPopularRef.current) {
      if (chartInstances.current.bagasiPopular) {
        chartInstances.current.bagasiPopular.destroy();
      }

      chartInstances.current.bagasiPopular = new Chart(bagasiPopularRef.current, {
        type: 'doughnut',
        data: {
          labels: ['JKT ➔ CAI', 'CAI ➔ JKT', 'SUB ➔ CAI', 'CAI ➔ SUB', 'Lainnya'],
          datasets: [{
            data: [45, 25, 15, 10, 5],
            backgroundColor: ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#64748B'],
            borderWidth: darkMode ? 2 : 1,
            borderColor: darkMode ? '#1e293b' : '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { 
              position: 'right', 
              labels: { 
                color: textColor, 
                font: { family: 'Inter', size: 11 },
                boxWidth: 12
              } 
            },
            tooltip: { padding: 12, cornerRadius: 8 }
          }
        }
      });
    }

    // 5. Popular Apartment Chart (Horizontal Bar)
    if (apartPopularRef.current) {
      if (chartInstances.current.apartPopular) {
        chartInstances.current.apartPopular.destroy();
      }

      chartInstances.current.apartPopular = new Chart(apartPopularRef.current, {
        type: 'bar',
        data: {
          labels: ['Nasr City', 'Hay El-Asher', 'Abbaseya', 'Tahrir', 'Maadi'],
          datasets: [{
            label: 'Total Dilihat / Booking',
            data: [420, 310, 180, 140, 95],
            backgroundColor: '#3B82F6',
            borderRadius: 4,
            barPercentage: 0.5
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { padding: 12, cornerRadius: 8 }
          },
          scales: {
            x: { grid: { color: gridColor }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } },
            y: { grid: { display: false }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }

    // Clean up instances on unmount
    return () => {
      Object.keys(chartInstances.current).forEach(key => {
        if (chartInstances.current[key]) {
          chartInstances.current[key]?.destroy();
        }
      });
    };
  }, [darkMode, userGrowthFilter]);

  // Statistics cards data representation
  const statsCards = [
    {
      title: 'Total Mahasiswa',
      value: '1,840',
      change: '+12.4%',
      isPositive: true,
      icon: Users,
      color: 'blue',
      sparkline: [10, 15, 12, 18, 16, 22, 25, 23, 28, 30]
    },
    {
      title: 'Penyedia Bagasi',
      value: '48',
      change: '+8.2%',
      isPositive: true,
      icon: Luggage,
      color: 'emerald',
      sparkline: [8, 10, 9, 11, 14, 13, 15, 18, 17, 19]
    },
    {
      title: 'Total Apartemen',
      value: '74',
      change: '+5.5%',
      isPositive: true,
      icon: Home,
      color: 'amber',
      sparkline: [20, 22, 21, 23, 25, 24, 27, 26, 29, 31]
    },
    {
      title: 'Tutor Terdaftar',
      value: '32',
      change: '+3.1%',
      isPositive: true,
      icon: GraduationCap,
      color: 'violet',
      sparkline: [5, 6, 6, 8, 7, 9, 10, 9, 11, 12]
    },
    {
      title: 'Marketplace Item',
      value: '156',
      change: '+18.3%',
      isPositive: true,
      icon: ShoppingCart,
      color: 'rose',
      sparkline: [50, 62, 58, 70, 85, 94, 110, 124, 140, 156]
    },
    {
      title: 'Total Event',
      value: '12',
      change: '+20.0%',
      isPositive: true,
      icon: Calendar,
      color: 'purple',
      sparkline: [2, 3, 2, 4, 5, 5, 6, 8, 10, 12]
    },
    {
      title: 'Pengiriman Cargo',
      value: totalCargoOrders.toString(),
      change: '+15.2%',
      isPositive: true,
      icon: Package,
      color: 'teal',
      sparkline: [100, 120, 140, 135, 160, 190, 210, 240, 280, totalCargoOrders]
    },
    {
      title: 'Jumlah Pengguna Aktif (DAU)',
      value: '940',
      change: '+6.7%',
      isPositive: true,
      icon: Activity,
      color: 'orange',
      sparkline: [400, 450, 420, 510, 610, 580, 680, 720, 810, 940]
    },
    {
      title: 'Pendapatan Hari Ini',
      value: 'EGP 4,200',
      change: '+25.3%',
      isPositive: true,
      icon: Wallet,
      color: 'emerald',
      sparkline: [1200, 1800, 1500, 2200, 2900, 2500, 3100, 3500, 3900, 4200]
    },
    {
      title: 'Pendapatan Bulan Ini',
      value: 'EGP 124,500',
      change: '+14.8%',
      isPositive: true,
      icon: DollarSign,
      color: 'blue',
      sparkline: [80000, 85000, 92000, 101000, 108000, 115000, 124500]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden transition-all duration-150 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-40 h-40 text-blue-500" />
        </div>
        <div className="text-center md:text-left z-10">
          <h2 className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Halo Admin Kairo Connect! 👋
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Semua sistem berjalan normal. Di bawah ini adalah ringkasan performa platform Kairo Connect Anda secara real-time. Hubungkan mahasiswa, kelola transaksi, dan pantau keuangan dengan mudah.
          </p>
        </div>
        <div className="flex space-x-2 z-10">
          <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/20 flex items-center space-x-2 text-xs font-bold">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Server: ONLINE</span>
          </div>
        </div>
      </div>

      {/* 10 Statistical Cards in a beautiful responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statsCards.map((stat, idx) => {
          const Icon = stat.icon;
          
          // Tailor dynamic Tailwind background configurations based on layout
          const colors = {
            blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20 dark:border-blue-500/10',
            emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 dark:border-emerald-500/10',
            amber: 'bg-amber-500/10 text-amber-500 border-amber-500/20 dark:border-amber-500/10',
            violet: 'bg-violet-500/10 text-violet-500 border-violet-500/20 dark:border-violet-500/10',
            rose: 'bg-rose-500/10 text-rose-500 border-rose-500/20 dark:border-rose-500/10',
            purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20 dark:border-purple-500/10',
            teal: 'bg-teal-500/10 text-teal-500 border-teal-500/20 dark:border-teal-500/10',
            orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20 dark:border-orange-500/10',
          };

          const selectedColorClass = colors[stat.color as keyof typeof colors] || colors.blue;

          return (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all duration-150 flex flex-col justify-between hover:shadow-lg ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400 tracking-tight uppercase truncate mr-2">
                  {stat.title}
                </span>
                <div className={`p-2 rounded-xl border ${selectedColorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline space-x-2">
                <h3 className={`text-xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {stat.value}
                </h3>
                <span className={`text-[10px] font-extrabold flex items-center ${
                  stat.isPositive ? 'text-emerald-500' : 'text-rose-500'
                }`}>
                  {stat.isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {stat.change}
                </span>
              </div>

              {/* Sparkline Visual SVG */}
              <div className="mt-4 h-8 w-full">
                <svg className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={stat.color === 'emerald' ? '#10B981' : '#2563EB'} stopOpacity="0.3" />
                      <stop offset="100%" stopColor={stat.color === 'emerald' ? '#10B981' : '#2563EB'} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M ${stat.sparkline.map((val, i) => `${(i / (stat.sparkline.length - 1)) * 100}%,${28 - (val / Math.max(...stat.sparkline)) * 24}`).join(' L ')}`}
                    fill="none"
                    stroke={stat.color === 'emerald' ? '#10B981' : '#2563EB'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M 0,28 L ${stat.sparkline.map((val, i) => `${(i / (stat.sparkline.length - 1)) * 100}%,${28 - (val / Math.max(...stat.sparkline)) * 24}`).join(' L ')} L 100,28 Z`}
                    fill={`url(#grad-${idx})`}
                    stroke="none"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts Section - 5 Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 1. Pertumbuhan Pengguna (Harian, Mingguan, Bulanan) */}
        <div className={`p-5 rounded-2xl border lg:col-span-2 flex flex-col justify-between transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800">
            <div>
              <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Pertumbuhan Pengguna
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Analisis pendaftaran mahasiswa baru di Kairo Connect.</p>
            </div>
            {/* Filter Toggle Buttons */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setUserGrowthFilter('harian')}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${
                  userGrowthFilter === 'harian'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                Harian
              </button>
              <button
                onClick={() => setUserGrowthFilter('mingguan')}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${
                  userGrowthFilter === 'mingguan'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                Mingguan
              </button>
              <button
                onClick={() => setUserGrowthFilter('bulanan')}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${
                  userGrowthFilter === 'bulanan'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                Bulanan
              </button>
            </div>
          </div>
          <div className="h-64 mt-4 relative">
            <canvas ref={userGrowthRef}></canvas>
          </div>
        </div>

        {/* 2. Pendapatan (Komisi & Jasa) */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="border-b pb-3 border-slate-100 dark:border-slate-800">
            <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Pendapatan Bersih (EGP)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Pendapatan bulanan setelah bagi komisi dan listing.</p>
          </div>
          <div className="h-64 mt-4 relative">
            <canvas ref={revenueRef}></canvas>
          </div>
        </div>

        {/* 3. Transaksi (Sukses vs Gagal/Refund) */}
        <div className={`p-5 rounded-2xl border lg:col-span-2 flex flex-col justify-between transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="border-b pb-3 border-slate-100 dark:border-slate-800">
            <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Volume & Status Transaksi
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Statistik transaksi pembayaran, pengiriman, dan booking tutor.</p>
          </div>
          <div className="h-64 mt-4 relative">
            <canvas ref={transactionRef}></canvas>
          </div>
        </div>

        {/* 4. Penyedia Bagasi Terpopuler (Doughnut Chart) */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="border-b pb-3 border-slate-100 dark:border-slate-800">
            <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Rute Bagasi Terpopuler
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Persentase pesanan bagasi berdasarkan rute utama penerbangan.</p>
          </div>
          <div className="h-64 mt-4 relative flex items-center justify-center">
            <canvas ref={bagasiPopularRef}></canvas>
          </div>
        </div>

        {/* 5. Apartemen Terpopuler (Horizontal Bar Chart) */}
        <div className={`p-5 rounded-2xl border lg:col-span-3 flex flex-col justify-between transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="border-b pb-3 border-slate-100 dark:border-slate-800">
            <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Popularitas Wilayah Apartemen
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Distribusi wilayah sewa apartemen mahasiswa terlaris berdasarkan total views & booking.</p>
          </div>
          <div className="h-64 mt-4 relative">
            <canvas ref={apartPopularRef}></canvas>
          </div>
        </div>

      </div>
    </div>
  );
}
