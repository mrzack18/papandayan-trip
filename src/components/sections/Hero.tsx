"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: "url('https://picsum.photos/seed/papandayan-hero/1920/1080')" }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 pt-32 pb-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8"
        >
          <MapPin className="h-4 w-4 text-primary" />
          <span>Eksplorasi Gunung Papandayan, Garut</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white tracking-tight max-w-4xl leading-tight"
        >
          Temukan Petualangan <span className="text-primary">Terbaik</span> Anda di Alam Bebas
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl font-light"
        >
          Layanan trip profesional dan terpercaya untuk pendakian Gunung Papandayan. Kami menyediakan fasilitas lengkap untuk pengalaman mendaki yang aman, nyaman, dan tak terlupakan.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
            <Link href="https://wa.me/6281234567890?text=Halo%20Papandayan%20Trip,%20saya%20ingin%20bertanya%20seputar%20paket%20pendakian." target="_blank" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-base font-semibold rounded-full w-full sm:w-auto shadow-lg shadow-primary/25")}>
              Booking Sekarang
            </Link>
            <Link href="#packages" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-14 px-8 text-base font-semibold rounded-full bg-white/5 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:text-white w-full sm:w-auto transition-all")}>
              Lihat Paket <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </motion.div>
      </div>
    </section>
  );
}
