\# Software Requirement Specification (SRS)



\## Landing Page Company Profile Penyedia Layanan Trip Gunung Papandayan



\*\*Versi:\*\* 1.0

\*\*Status:\*\* Draft

\*\*Platform:\*\* Website Landing Page

\*\*Framework:\*\* Next.js 16 + React 19 + TypeScript + Tailwind CSS + shadcn/ui



\---



\# 1. Pendahuluan



\## 1.1 Tujuan



Dokumen ini mendefinisikan kebutuhan perangkat lunak untuk pengembangan \*\*Landing Page Company Profile\*\* yang digunakan sebagai media promosi digital perusahaan penyedia layanan pendakian Gunung Papandayan. Website dirancang untuk meningkatkan kredibilitas perusahaan, memberikan informasi lengkap mengenai layanan, dan memudahkan calon pelanggan melakukan reservasi melalui WhatsApp.



\---



\## 1.2 Ruang Lingkup



Website yang dibangun merupakan landing page modern yang berfungsi sebagai media informasi dan pemasaran. Pengguna hanya dapat melihat informasi yang tersedia dan melakukan pemesanan melalui WhatsApp. Website tidak memiliki dashboard admin maupun sistem autentikasi.



\---



\## 1.3 Tujuan Bisnis



\* Memperkenalkan perusahaan kepada calon pelanggan.

\* Meningkatkan kepercayaan melalui tampilan profesional.

\* Menampilkan paket trip secara menarik.

\* Menyediakan informasi lengkap mengenai Gunung Papandayan.

\* Mempermudah proses reservasi melalui WhatsApp.

\* Mengoptimalkan SEO agar mudah ditemukan di mesin pencari.



\---



\# 2. Deskripsi Umum



\## 2.1 Nama Sistem



Papandayan Adventure Landing Page



\---



\## 2.2 Platform



Website Responsive



\* Desktop

\* Tablet

\* Mobile



\---



\## 2.3 Target Pengguna



\* Pendaki pemula

\* Pendaki berpengalaman

\* Wisatawan lokal

\* Wisatawan mancanegara

\* Komunitas pendaki



\---



\# 3. User Role



\## Visitor



Visitor merupakan seluruh pengunjung website.



\### Hak Akses



\* Melihat seluruh halaman website.

\* Melihat informasi perusahaan.

\* Melihat paket trip.

\* Melihat itinerary perjalanan.

\* Melihat galeri dokumentasi.

\* Melihat testimoni pelanggan.

\* Melihat FAQ.

\* Menghubungi admin melalui WhatsApp.

\* Melihat lokasi perusahaan pada Google Maps.



\---



\# 4. Functional Requirements



\## FR-001 Hero Section



Sistem harus menampilkan:



\* Background foto/video Gunung Papandayan.

\* Judul utama.

\* Subjudul.

\* Call To Action "Booking Sekarang".

\* Call To Action "Lihat Paket".



\---



\## FR-002 Navigation Bar



Navbar harus memiliki menu:



\* Home

\* Tentang Kami

\* Paket Trip

\* Galeri

\* Testimoni

\* FAQ

\* Kontak



Navbar bersifat sticky saat halaman di-scroll.



\---



\## FR-003 Tentang Kami



Menampilkan:



\* Profil perusahaan.

\* Pengalaman perusahaan.

\* Visi.

\* Misi.

\* Nilai perusahaan.



\---



\## FR-004 Statistik Perusahaan



Menampilkan statistik seperti:



\* Jumlah Trip

\* Jumlah Pelanggan

\* Guide Profesional

\* Tahun Pengalaman



\---



\## FR-005 Keunggulan



Menampilkan keunggulan perusahaan:



\* Guide Berpengalaman

\* Safety First

\* Dokumentasi Gratis

\* Peralatan Lengkap

\* Harga Terjangkau

\* Pelayanan Ramah



\---



\## FR-006 Paket Trip



Setiap paket menampilkan:



\* Foto Paket

\* Nama Paket

\* Harga

\* Durasi

\* Kuota

\* Tingkat Kesulitan

\* Fasilitas

\* Jadwal Keberangkatan

\* Tombol Booking



\---



\## FR-007 Destinasi



Menampilkan informasi mengenai:



\* Kawah Papandayan

\* Hutan Mati

\* Tegal Alun

\* Pondok Saladah

\* Sunrise Point



\---



\## FR-008 Itinerary



Menampilkan timeline perjalanan.



Contoh:



Hari 1



\* Registrasi

\* Briefing

\* Pendakian

\* Camp



Hari 2



\* Sunrise

\* Explore

\* Turun Gunung

\* Selesai



\---



\## FR-009 Gallery



Menampilkan:



\* Foto

\* Video Dokumentasi



Menggunakan layout masonry.



\---



\## FR-010 Testimonial



Menampilkan:



\* Foto pelanggan

\* Nama

\* Rating

\* Review



\---



\## FR-011 FAQ



Menampilkan pertanyaan umum menggunakan Accordion.



\---



\## FR-012 Contact



Menampilkan:



\* WhatsApp

\* Instagram

\* Email

\* Google Maps

\* Jam Operasional



\---



\## FR-013 Footer



Footer menampilkan:



\* Logo

\* Copyright

\* Menu Navigasi

\* Sosial Media

\* Alamat



\---



\## FR-014 CTA WhatsApp



Semua tombol booking harus mengarahkan ke WhatsApp dengan pesan otomatis.



\---



\# 5. Non Functional Requirements



\## Performance



\* Waktu loading maksimal 3 detik.

\* Lighthouse Performance minimal 90.

\* Core Web Vitals memenuhi standar Google.



\---



\## Responsive



Website harus optimal pada:



\* Mobile

\* Tablet

\* Laptop

\* Desktop



\---



\## Security



\* HTTPS

\* Validasi input

\* Perlindungan terhadap spam



\---



\## SEO



Website wajib memiliki:



\* Meta Title

\* Meta Description

\* Open Graph

\* Twitter Card

\* robots.txt

\* sitemap.xml

\* Structured Data JSON-LD



\---



\## Accessibility



\* Keyboard Navigation

\* Alt Image

\* Kontras warna sesuai WCAG

\* Screen Reader Friendly



\---



\# 6. Business Rules



\* Booking dilakukan melalui WhatsApp.

\* Paket dapat berubah sewaktu-waktu.

\* Harga mengikuti jadwal keberangkatan.

\* Kuota terbatas.

\* Pengunjung dapat melihat seluruh informasi tanpa login.



\---



\# 7. Acceptance Criteria



Website dinyatakan selesai apabila:



\* Semua halaman dapat diakses tanpa error.

\* Responsive pada seluruh ukuran layar.

\* Semua tombol CTA berfungsi.

\* WhatsApp terbuka dengan pesan otomatis.

\* Google Maps tampil.

\* FAQ berjalan menggunakan accordion.

\* Gallery dapat diperbesar (lightbox).

\* SEO dasar telah diterapkan.

\* Lighthouse minimal 90.



\---



\# 8. Struktur Halaman



```text

Landing Page

│

├── Hero Section

├── Tentang Kami

├── Statistik

├── Keunggulan

├── Paket Trip

├── Destinasi

├── Itinerary

├── Gallery

├── Testimonial

├── FAQ

├── Contact

└── Footer

```



\---



\# 9. Teknologi



\## Frontend



\* Next.js 16 (App Router)

\* React 19

\* TypeScript

\* Tailwind CSS v4

\* shadcn/ui

\* Lucide React

\* Framer Motion

\* Embla Carousel

\* next/image

\* next/font



\## Deployment



\* Vercel

\* Cloudflare CDN



\## Integrasi



\* WhatsApp Click to Chat

\* Google Maps Embed

\* Google Analytics 4

\* Google Search Console



\---



\# 10. Komponen shadcn/ui



Komponen yang digunakan antara lain:



\* Button

\* Card

\* Badge

\* Accordion (FAQ)

\* Carousel (Testimoni)

\* Dialog (Preview Gallery)

\* Sheet (Mobile Navigation)

\* Navigation Menu

\* Separator

\* Avatar

\* Tooltip

\* Aspect Ratio

\* Scroll Area

\* Skeleton

\* Toast (opsional)



\---



\# 11. Desain UI



Konsep desain yang diharapkan:



\* Modern

\* Premium

\* Minimalis

\* Elegan

\* Nature Inspired

\* Banyak whitespace

\* Hero full screen dengan video atau gambar berkualitas tinggi

\* Animasi halus menggunakan Framer Motion

\* Ikon Lucide React

\* Warna dominan hijau, putih, cokelat, dan abu-abu yang mencerminkan nuansa alam Gunung Papandayan

\* Menggunakan komponen shadcn/ui untuk menjaga konsistensi tampilan dan kemudahan pemeliharaan

