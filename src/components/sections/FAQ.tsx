"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Apakah pemula bisa ikut pendakian ke Gunung Papandayan?",
    answer: "Sangat bisa! Gunung Papandayan terkenal sebagai gunung yang paling bersahabat untuk pendaki pemula karena jalurnya yang relatif landai dan fasilitasnya yang lengkap di area camp.",
  },
  {
    question: "Apa saja perlengkapan yang harus saya bawa sendiri?",
    answer: "Anda hanya perlu membawa pakaian ganti, jaket tebal, sepatu/sandal gunung, obat-obatan pribadi, dan perlengkapan mandi. Tenda, sleeping bag, matras, dan alat masak sudah kami siapkan (untuk paket tertentu).",
  },
  {
    question: "Bagaimana jika cuaca buruk saat hari H pendakian?",
    answer: "Keamanan adalah prioritas kami. Jika cuaca sangat ekstrem dan pihak Taman Wisata Alam menutup jalur, trip akan dijadwalkan ulang. Jika hanya hujan ringan, pendakian tetap dilanjutkan dengan perlengkapan jas hujan.",
  },
  {
    question: "Apakah ada sumber air di area camp?",
    answer: "Ada. Di area camp Pondok Saladah terdapat sumber air bersih yang melimpah dan toilet umum yang dikelola oleh pihak pengelola kawasan.",
  },
  {
    question: "Bagaimana cara menuju Basecamp Camp David?",
    answer: "Anda bisa menggunakan kendaraan pribadi atau transportasi umum menuju Terminal Guntur Garut. Dari terminal, Anda bisa menyewa angkot atau pickup menuju Basecamp Camp David di Cisurupan.",
  },
  {
    question: "Apakah ada batasan usia untuk pendakian ini?",
    answer: "Kami merekomendasikan usia minimal 7 tahun (didampingi orang tua) hingga maksimal 55 tahun dalam kondisi sehat wal afiat. Kami memiliki paket Family Camp yang sangat cocok untuk keluarga.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
          <div className="w-full md:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
            >
              FAQ
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
            >
              Pertanyaan yang Sering Diajukan
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 mb-8"
            >
              Masih ragu atau ada pertanyaan seputar pendakian di Gunung Papandayan? Berikut adalah rangkuman pertanyaan dari para calon pendaki.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-2/3"
          >
            <Accordion className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-slate-200 rounded-xl px-6 bg-slate-50/50">
                  <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-5 pt-1 border-t border-slate-100">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
