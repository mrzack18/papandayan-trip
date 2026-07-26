"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const destinations = [
  {
    name: "Kawah Papandayan",
    description: "Kawah aktif dengan pemandangan asap belerang yang eksotis dan memukau.",
    image: "https://picsum.photos/seed/dest-kawah/800/600",
    colSpan: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Hutan Mati",
    description: "Hamparan pohon cantigi kering bekas erupsi yang sangat estetik dan misterius.",
    image: "https://picsum.photos/seed/dest-hutan/800/600",
    colSpan: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Tegal Alun",
    description: "Padang Edelweiss terluas di Jawa Barat yang sangat dilindungi.",
    image: "https://picsum.photos/seed/dest-tegal/800/600",
    colSpan: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Pondok Saladah",
    description: "Area camp utama dengan fasilitas air melimpah dan pemandangan indah.",
    image: "https://picsum.photos/seed/dest-pondok/800/600",
    colSpan: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Sunrise Point",
    description: "Lokasi terbaik untuk menikmati matahari terbit dengan lautan awan.",
    image: "https://picsum.photos/seed/dest-sunrise/800/600",
    colSpan: "md:col-span-1 md:row-span-1",
  }
];

export function Destinations() {
  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
            >
              Spot Terbaik
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-heading font-bold mb-6"
            >
              Eksplorasi Destinasi Populer
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg"
            >
              Gunung Papandayan memiliki banyak keunikan lanskap dalam satu kawasan. Nikmati ragam pemandangan alam mulai dari kawah aktif hingga padang edelweiss.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group min-h-[250px] ${dest.colSpan}`}
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h4 className="font-heading font-bold text-xl md:text-2xl">{dest.name}</h4>
                </div>
                <p className="text-slate-300 text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                  {dest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
