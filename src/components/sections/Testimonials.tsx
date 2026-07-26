"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pendaki Pemula",
    text: "Trip pertama saya ke Papandayan sangat berkesan. Guidenya sabar banget ngajarin cara pasang tenda dan masakan yang disajikan enak banget!",
    avatar: "https://i.pravatar.cc/150?u=budi",
    rating: 5,
  },
  {
    name: "Siti Rahmawati",
    role: "Family Trip",
    text: "Bawa anak kecil naik gunung ternyata aman banget kalau pakai jasa Papandayan Trip. Fasilitas Family Camp-nya bener-bener mantap.",
    avatar: "https://i.pravatar.cc/150?u=siti",
    rating: 5,
  },
  {
    name: "Agus Pratama",
    role: "Solo Traveler",
    text: "Ikut Open Trip sendirian awalnya ragu, ternyata dapet banyak temen baru. Pelayanannya top, dokumentasinya juga HD parah!",
    avatar: "https://i.pravatar.cc/150?u=agus",
    rating: 5,
  },
  {
    name: "Dewi Lestari",
    role: "Mahasiswa",
    text: "Harganya pas di kantong mahasiswa, tapi fasilitasnya VIP. Dapet sunrise bagus banget di Tegal Alun. Fix bakal balik lagi!",
    avatar: "https://i.pravatar.cc/150?u=dewi",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-wider text-sm uppercase mb-3"
            >
              Testimoni
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-heading font-bold mb-6"
            >
              Apa Kata Mereka?
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg"
            >
              Jangan hanya percaya kata kami. Dengarkan pengalaman nyata dari para pendaki yang telah menjelajahi Papandayan bersama kami.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-slate-800 border-none h-full rounded-[2rem]">
                    <CardContent className="p-8 relative">
                      <Quote className="absolute top-6 right-8 h-12 w-12 text-slate-700 opacity-50" />
                      
                      <div className="flex gap-1 mb-6 relative z-10">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                        ))}
                      </div>
                      
                      <p className="text-slate-300 text-lg leading-relaxed mb-8 relative z-10 min-h-[100px]">
                        "{testimonial.text}"
                      </p>
                      
                      <div className="flex items-center gap-4 border-t border-slate-700 pt-6">
                        <Avatar className="h-12 w-12 border-2 border-primary">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h5 className="font-heading font-bold text-white">{testimonial.name}</h5>
                          <p className="text-sm text-slate-400">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="flex justify-center gap-4 mt-12">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-12 w-12 bg-slate-800 text-white border-none hover:bg-primary hover:text-white" />
              <CarouselNext className="relative inset-0 translate-y-0 h-12 w-12 bg-slate-800 text-white border-none hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
