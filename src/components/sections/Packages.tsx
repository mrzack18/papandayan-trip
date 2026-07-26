"use client";

import { motion } from "framer-motion";
import { Check, Clock, Users, Mountain, Calendar } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const packages = [
  {
    title: "Open Trip Reguler",
    price: "Rp 350.000",
    unit: "/pax",
    duration: "2H1M",
    quota: "Minimal 1 Orang",
    difficulty: "Pemula",
    schedule: "Setiap Weekend (Sabtu-Minggu)",
    image: "https://picsum.photos/seed/papandayan-pkg1/800/600",
    popular: false,
    facilities: [
      "Simaksi & Tiket Masuk",
      "Tenda (Kapasitas 4 orang)",
      "Makan 2x selama pendakian",
      "Guide Lokal",
      "Dokumentasi Standard",
      "P3K Standard",
    ],
  },
  {
    title: "Private Trip Premium",
    price: "Rp 650.000",
    unit: "/pax",
    duration: "2H1M",
    quota: "Minimal 4 Orang",
    difficulty: "Pemula",
    schedule: "Bebas Pilih Tanggal",
    image: "https://picsum.photos/seed/papandayan-pkg2/800/600",
    popular: true,
    facilities: [
      "Simaksi & Tiket Masuk",
      "Tenda Premium (Kapasitas 2-3 orang)",
      "Makan 4x (Menu Spesial)",
      "Private Guide & Porter",
      "Dokumentasi Drone & Kamera DSLR",
      "Peralatan Tidur (Sleeping Bag & Matras)",
      "Welcome Drink & Snack",
    ],
  },
  {
    title: "Family Camp",
    price: "Rp 1.500.000",
    unit: "/keluarga",
    duration: "2H1M",
    quota: "Maksimal 4 Orang",
    difficulty: "Sangat Mudah",
    schedule: "Bebas Pilih Tanggal",
    image: "https://picsum.photos/seed/papandayan-pkg3/800/600",
    popular: false,
    facilities: [
      "Simaksi & Tiket Masuk Area Camp",
      "Tenda Glamping Besar",
      "BBQ Dinner",
      "Pemandu Khusus Keluarga",
      "Kegiatan Anak (Fun Games)",
      "Matras Tebal & Sleeping Bag",
      "P3K Khusus Anak",
    ],
  },
];

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
          >
            Pilihan Perjalanan
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
          >
            Paket Trip <span className="text-primary">Gunung Papandayan</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Pilih paket yang paling sesuai dengan kebutuhan Anda. Mulai dari perjalanan solo hingga liburan keluarga yang nyaman.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <Card className={`relative h-full flex flex-col rounded-3xl overflow-hidden border-slate-200 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 ${pkg.popular ? 'border-primary ring-1 ring-primary shadow-xl' : 'shadow-lg'}`}>
                {pkg.popular && (
                  <div className="absolute top-0 right-0 z-10">
                    <div className="bg-primary text-white text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                      Terpopuler
                    </div>
                  </div>
                )}
                
                <div className="h-48 relative overflow-hidden">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
                    <h4 className="font-heading font-bold text-2xl text-white">{pkg.title}</h4>
                  </div>
                </div>

                <CardHeader className="pb-4 pt-6">
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold text-slate-900">{pkg.price}</span>
                    <span className="text-slate-500 font-medium">{pkg.unit}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{pkg.quota}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mountain className="h-4 w-4 text-primary" />
                      <span>{pkg.difficulty}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{pkg.schedule}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 border-t border-slate-100 pt-6">
                  <h5 className="font-semibold text-slate-900 mb-4">Fasilitas Termasuk:</h5>
                  <ul className="space-y-3">
                    {pkg.facilities.map((facility, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0" />
                        <span className="text-sm text-slate-600">{facility}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6 pb-8">
                    <Link href={`https://wa.me/6281234567890?text=Halo%20Papandayan%20Trip,%20saya%20tertarik%20dengan%20${encodeURIComponent(pkg.title)}.%20Bisa%20minta%20info%20lebih%20lanjut?`} target="_blank" className={cn(buttonVariants({ variant: pkg.popular ? "default" : "outline" }), "w-full rounded-full h-12 font-semibold text-md")}>
                      Booking {pkg.title}
                    </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
