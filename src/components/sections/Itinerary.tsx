"use client";

import { motion } from "framer-motion";
import { Clock, Map } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const itinerary = [
  {
    day: "Hari Pertama",
    activities: [
      { time: "06:00 - 07:00", title: "Meeting Point & Registrasi", desc: "Berkumpul di Basecamp Camp David, persiapan dan pengecekan perlengkapan." },
      { time: "07:00 - 07:30", title: "Briefing Pendakian", desc: "Penjelasan tata tertib dan SOP keselamatan oleh Guide." },
      { time: "07:30 - 10:30", title: "Trekking Menuju Camp", desc: "Melewati rute Kawah Papandayan, Hutan Mati, menuju Pondok Saladah." },
      { time: "10:30 - 12:00", title: "Membangun Tenda", desc: "Tiba di Pondok Saladah, mendirikan tenda dan istirahat." },
      { time: "12:00 - 13:00", title: "Makan Siang", desc: "Makan siang bersama dengan menu yang telah disiapkan." },
      { time: "13:00 - 17:00", title: "Free Time & Explore", desc: "Acara bebas, berfoto ria, menikmati suasana sore di Hutan Mati." },
      { time: "18:00 - 20:00", title: "Makan Malam & Makrab", desc: "Makan malam, ngopi santai, dan berbagi cerita." },
      { time: "20:00 - Selesai", title: "Istirahat", desc: "Persiapan tidur untuk mengejar sunrise esok hari." },
    ]
  },
  {
    day: "Hari Kedua",
    activities: [
      { time: "04:30 - 05:00", title: "Bangun Pagi & Persiapan", desc: "Persiapan Summit / menuju Sunrise Point." },
      { time: "05:00 - 06:30", title: "Sunrise & Morning Coffee", desc: "Menikmati indahnya matahari terbit ditemani secangkir kopi/teh hangat." },
      { time: "06:30 - 08:30", title: "Explore Tegal Alun", desc: "Mengunjungi padang Edelweiss terluas (Opsional/kondisional)." },
      { time: "08:30 - 09:30", title: "Sarapan Pagi", desc: "Kembali ke tenda dan menikmati sarapan pagi." },
      { time: "09:30 - 10:30", title: "Packing & Persiapan Turun", desc: "Beres-beres perlengkapan dan membersihkan area camp dari sampah." },
      { time: "10:30 - 13:00", title: "Perjalanan Turun", desc: "Trekking kembali menuju Basecamp Camp David." },
      { time: "13:00", title: "Sayonara", desc: "Tiba di Basecamp, bersih-bersih, dan trip selesai." },
    ]
  }
];

export function Itinerary() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
          >
            Jadwal Perjalanan
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
          >
            Itinerary <span className="text-primary">Trip 2H1M</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Rencana perjalanan ini bersifat fleksibel dan dapat menyesuaikan dengan kondisi fisik peserta serta cuaca di lapangan.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {itinerary.map((dayPlan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <Card className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-primary pointer-events-none">
                  <Map className="w-48 h-48 -mr-10 -mt-10" />
                </div>
                
                <CardContent className="p-8 md:p-10 relative z-10">
                  <h4 className="font-heading font-bold text-2xl text-slate-900 mb-8 flex items-center gap-3">
                    <span className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">
                      {index + 1}
                    </span>
                    {dayPlan.day}
                  </h4>
                  
                  <div className="relative border-l-2 border-slate-100 ml-4 space-y-8">
                    {dayPlan.activities.map((activity, actIdx) => (
                      <div key={actIdx} className="relative pl-6">
                        {/* Timeline Dot */}
                        <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-primary ring-4 ring-white" />
                        
                        <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-1">
                          <Clock className="h-4 w-4" />
                          <span>{activity.time}</span>
                        </div>
                        <h5 className="font-heading font-bold text-slate-900 mb-1">{activity.title}</h5>
                        <p className="text-slate-600 text-sm leading-relaxed">{activity.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
