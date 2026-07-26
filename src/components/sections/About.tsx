"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const stats = [
  { value: "500+", label: "Trip Berhasil" },
  { value: "3000+", label: "Pelanggan Senang" },
  { value: "20+", label: "Guide Profesional" },
  { value: "5+", label: "Tahun Pengalaman" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-2xl">
              <img 
                src="https://picsum.photos/seed/papandayan-about/800/1000" 
                alt="Pendaki di Gunung Papandayan"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg leading-tight">Safety First</h4>
                  <p className="text-sm text-slate-500 mt-1">Keamanan Anda prioritas kami</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-medium tracking-wider text-sm uppercase mb-3 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-primary"></span>
              Tentang Kami
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-900 mb-6 leading-tight">
              Partner Terbaik Anda Menjelajahi <span className="text-primary">Papandayan</span>
            </h3>
            
            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              Kami adalah penyedia layanan trip profesional yang berdedikasi untuk memberikan pengalaman pendakian terbaik di Gunung Papandayan. Dengan pengalaman lebih dari 5 tahun, kami telah melayani ribuan pendaki dari berbagai kalangan.
            </p>
            
            <p className="text-slate-600 mb-10 leading-relaxed text-lg">
              Visi kami adalah menjadikan pendakian lebih mudah, aman, dan dapat dinikmati oleh semua orang tanpa harus repot mempersiapkan peralatan dan logistik sendiri. Fokus nikmati alamnya, biar kami urus sisanya!
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl font-heading font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
