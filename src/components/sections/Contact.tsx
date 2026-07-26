"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100/50 -skew-x-12 transform origin-top hidden lg:block" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
          >
            Hubungi Kami
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
          >
            Mulai Petualangan Anda
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Tim kami siap membantu Anda merencanakan trip terbaik ke Gunung Papandayan. Silakan hubungi kami untuk informasi lebih lanjut.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
              <h4 className="font-heading font-bold text-2xl text-slate-900 mb-8">Informasi Kontak</h4>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-heading font-semibold text-slate-900 mb-1">Basecamp / Titik Kumpul</h5>
                    <p className="text-slate-600 leading-relaxed">
                      Camp David, Taman Wisata Alam Gunung Papandayan, Karamat Wangi, Cisurupan, Kabupaten Garut, Jawa Barat 44163
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-heading font-semibold text-slate-900 mb-1">Telepon & WhatsApp</h5>
                    <p className="text-slate-600">+62 812-3456-7890</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-heading font-semibold text-slate-900 mb-1">Email</h5>
                    <p className="text-slate-600">info@papandayancamp.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-heading font-semibold text-slate-900 mb-1">Jam Operasional CS</h5>
                    <p className="text-slate-600">Setiap Hari: 08:00 - 21:00 WIB</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100">
                <Link 
                  href="https://wa.me/6281234567890?text=Halo%20Papandayan%20Trip,%20saya%20ingin%20konsultasi%20mengenai%20trip%20ke%20Papandayan."
                  target="_blank"
                  className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full h-14 font-bold text-lg gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white border-none shadow-lg")}
                >
                  <MessageCircle className="h-6 w-6" />
                  Konsultasi via WhatsApp
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="h-full min-h-[400px] rounded-[2rem] overflow-hidden shadow-xl border border-slate-200"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15822.463283151817!2d107.71833775317711!3d-7.319080649727786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68a3511eb4955b%3A0xeab5e85c88c7f918!2sTaman%20Wisata%20Alam%20Gunung%20Papandayan!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: "100%" }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Lokasi Gunung Papandayan"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
