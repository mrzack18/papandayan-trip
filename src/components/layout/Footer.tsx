import Link from "next/link";
import { Mountain, MapPin, Mail, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="#home" className="flex items-center gap-2">
              <Mountain className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                Papandayan Trip
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mt-4">
              Penyedia layanan pendakian Gunung Papandayan terpercaya. Kami memberikan pengalaman mendaki yang aman, nyaman, dan berkesan.
            </p>
            <div className="flex gap-4 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hover:text-primary hover:bg-slate-800 rounded-full transition-colors")}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hover:text-primary hover:bg-slate-800 rounded-full transition-colors")}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-3">
              <li><Link href="#home" className="hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors text-sm">Tentang Kami</Link></li>
              <li><Link href="#packages" className="hover:text-primary transition-colors text-sm">Paket Trip</Link></li>
              <li><Link href="#gallery" className="hover:text-primary transition-colors text-sm">Galeri</Link></li>
              <li><Link href="#faq" className="hover:text-primary transition-colors text-sm">FAQ</Link></li>
            </ul>
          </div>

          {/* Destinasi */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Destinasi</h3>
            <ul className="space-y-3">
              <li className="text-sm">Kawah Papandayan</li>
              <li className="text-sm">Hutan Mati</li>
              <li className="text-sm">Tegal Alun</li>
              <li className="text-sm">Pondok Saladah</li>
              <li className="text-sm">Sunrise Point</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Hubungi Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>Basecamp Gunung Papandayan, Cisurupan, Garut, Jawa Barat 44163</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@papandayancamp.com</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-slate-800 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Papandayan Adventure. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
