"use client";

import { motion } from "framer-motion";
import { Compass, ShieldCheck, Camera, Tent, Wallet, Smile } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Guide Berpengalaman",
    description: "Dipandu oleh pemandu lokal yang sangat menguasai medan dan bersertifikat.",
    icon: Compass,
  },
  {
    title: "Safety First",
    description: "Keamanan adalah prioritas utama dengan standar operasional yang ketat.",
    icon: ShieldCheck,
  },
  {
    title: "Dokumentasi Gratis",
    description: "Abadikan momen berharga Anda tanpa biaya tambahan dari tim dokumentasi kami.",
    icon: Camera,
  },
  {
    title: "Peralatan Lengkap",
    description: "Kami menyediakan tenda, sleeping bag, matras, dan perlengkapan masak berkualitas.",
    icon: Tent,
  },
  {
    title: "Harga Terjangkau",
    description: "Paket trip dengan harga terbaik tanpa mengorbankan kualitas pelayanan.",
    icon: Wallet,
  },
  {
    title: "Pelayanan Ramah",
    description: "Tim yang ramah dan siap membantu kebutuhan Anda selama pendakian.",
    icon: Smile,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Features() {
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
            Kenapa Memilih Kami?
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
          >
            Keunggulan Layanan Kami
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Kami memastikan setiap detail perjalanan Anda dipersiapkan dengan baik demi kenyamanan dan keamanan Anda di alam bebas.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl">
                <CardContent className="p-8">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h4 className="font-heading font-bold text-xl text-slate-900 mb-3">{feature.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
