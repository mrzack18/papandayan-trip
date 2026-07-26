"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Mountain } from "lucide-react";
import { buttonVariants, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Tentang Kami", href: "#about" },
  { name: "Paket Trip", href: "#packages" },
  { name: "Galeri", href: "#gallery" },
  { name: "Testimoni", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
  { name: "Kontak", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-2">
          <Mountain className={`h-8 w-8 ${isScrolled ? "text-primary" : "text-white"}`} />
          <span className={`font-heading font-bold text-xl tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>
            Papandayan Trip
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-slate-600" : "text-white/90 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
            <Link href="https://wa.me/6281234567890?text=Halo%20Papandayan%20Trip,%20saya%20ingin%20bertanya%20seputar%20paket%20pendakian." target="_blank" className={cn(buttonVariants({ variant: isScrolled ? "default" : "secondary" }), "ml-4 font-semibold rounded-full")}>
              Booking Sekarang
            </Link>
        </nav>

        {/* Mobile Nav */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className={cn("lg:hidden", buttonVariants({ variant: "ghost", size: "icon" }), isScrolled ? "text-slate-900" : "text-white hover:text-slate-900 hover:bg-white/20")}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle Menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] sm:w-[400px] border-l-0 shadow-2xl p-0 flex flex-col bg-slate-50">
            <div className="p-6 bg-white border-b border-slate-100 flex items-center justify-between">
              <SheetHeader className="text-left">
                <SheetTitle className="font-heading flex items-center gap-2">
                  <Mountain className="h-6 w-6 text-primary" />
                  <span className="text-slate-900 tracking-tight">Papandayan Trip</span>
                </SheetTitle>
                <SheetDescription className="hidden">Navigasi ke berbagai halaman website</SheetDescription>
              </SheetHeader>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center w-full px-4 py-3.5 text-base font-semibold text-slate-700 hover:text-primary hover:bg-white rounded-2xl transition-all shadow-sm border border-transparent hover:border-slate-200 hover:shadow-md"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
            
            <div className="p-6 bg-white border-t border-slate-100">
                <Link href="https://wa.me/6281234567890?text=Halo%20Papandayan%20Trip,%20saya%20ingin%20bertanya%20seputar%20paket%20pendakian." target="_blank" className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full h-14 font-bold rounded-full shadow-lg shadow-primary/30 text-base")}>
                  Booking Sekarang
                </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
