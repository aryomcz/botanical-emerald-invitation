# Blueprint Proyek: Undangan Digital Tema Serba Hijau (*Botanical Emerald Editorial*)

Dokumen ini merupakan panduan menyeluruh dari tahap perencanaan UI/UX, strategi integrasi **Antigravity + Figma + Asset Generation**, hingga implementasi kode frontend menggunakan **Next.js (App Router)** dan **GSAP**.

---

## 1. Menjawab Pertanyaan Kunci: Antigravity, Figma, & Pembuatan Aset

Sebelum langsung masuk ke kode, penting untuk meluruskan ekspektasi alur kerja antara **Antigravity IDE** dan **Figma** agar waktu pengerjaan jauh lebih efisien:

### A. Apakah Antigravity bisa terhubung ke Figma dan mendesain di sana dulu?
* **Koneksi Native (Read-Only):** Antigravity mendukung koneksi ke **Figma MCP Server** (via Figma Desktop App). Secara bawaan (*native*), aksesnya bersifat **read-only**—artinya Antigravity sangat hebat dalam membaca struktur *frame*, warna (*design tokens*), tipografi, dan mengekspor aset dari Figma untuk diterjemahkan menjadi kode Next.js (*Figma → Code*).
* **Menulis ke Canvas Figma (Write-Back):** Untuk menyuruh agen Antigravity menggambar *frame* baru langsung di Figma (`use_figma`), fitur bawaan Figma membatasi akses *write* untuk beberapa *client*, sehingga butuh *adapter* MCP komunitas (seperti `figma-antigravity-mcp`) jika tetap memaksakan *Code/Prompt → Figma*.
* **Kesimpulan Praktis:** Untuk proyek undangan digital yang penuh elemen organik (bunga, tekstur, animasi sinematik), **Figma paling ideal dipakai sebagai papan moodboard & layout statis saja**, sementara animasi *parallax* dan *pinned scroll* sebaiknya langsung diuji di browser (Next.js / HTML Prototype) karena Figma tidak bisa menyimulasikan fisika *scroll-scrub* GSAP secara akurat.

### B. Cara Membuat Aset Bunga Putih/Hijau, Amplop, & Ornamen (Bukan di Figma!)
Aset seperti bunga *Calla Lily* putih/hijau, anggrek putih, *eucalyptus*, amplop beludru hijau, dan segel lilin emas (**wax seal**) di referensi Katsudoto dan Our Wedding Link adalah aset raster (PNG/WebP transparan), **bukan vektor yang digambar di Figma**.

**Alur Pembuatan Aset Terbaik:**
1. **Generate Aset dengan AI Image Generator** (bisa langsung menggunakan fitur image generation bawaan di Antigravity / Imagen / Midjourney).
2. **Kunci Konsistensi:** Gunakan *style prompt* yang seragam agar pencahayaan, bayangan, dan nuansa warna semua bunga dan amplop terasa satu dunia.
3. **Remove Background & Optimasi:** Hilangkan latar belakang (misal via Figma plugin *Remove BG*, Photoshop, atau script Python `rembg`), lalu konversi ke format **`.webp`** agar ukuran file ringan (< 150 KB per aset) sehingga animasi *parallax* tetap 60fps di HP tamu.

#### Daftar Aset Wajib & Contoh Prompt AI Siap Pakai
| Nama Aset | Kegunaan | Contoh Prompt AI (Copy-Paste) |
| :--- | :--- | :--- |
| **Velvet Green Texture** | Background utama (seamless) | `Deep forest emerald green velvet fabric texture, subtle vintage grain, moody luxury lighting, flat top-down view, dark botanical aesthetic, seamless` |
| **Bunga Utama (Calla Lily & Orchid)** | Dekorasi amplop & layer parallax | `Botanical illustration photography of white calla lilies, white phalaenopsis orchids, and dark green eucalyptus leaves arranged gracefully, soft natural studio lighting, isolated on pure solid white background, editorial wedding style` |
| **Amplop Hijau Terbuka** | Cover pembuka interaktif | `Luxury matte dark forest green wedding envelope open top view, textured thick cotton paper, moody soft shadows, isolated on pure white background` |
| **Wax Seal Emas** | Tombol/segel amplop | `Antique champagne gold round wax seal stamp with botanical olive branch emboss, realistic 3D texture, studio lighting, isolated on pure white background` |
| **Renda / Lace Border** | Pemisah antar section | `Delicate antique ivory vintage lace trim horizontal border, fine floral embroidery detail, isolated on pure solid black background` |
| **Latar Hutan Berkabut** | Layer terdalam Hero Parallax | `Misty dark emerald pine forest and serene mountains at dawn, soft fog layers, moody cinematic editorial wedding backdrop, muted sage and deep green tones` |

---

## 2. Konsep UI/UX: Terinspirasi, Bukan Plek-Ketiplek

### Analisis Referensi & Strategi Diferensiasi
* **Yang Diambil dari Referensi 1 (Katsudoto):** Interaksi amplop pembuka yang personal, pemakaian latar alam berkabut yang atmosferik, serta layering foto polaroid dengan bunga putih yang terasa seperti kolase scrapbook hidup.
* **Yang Diambil dari Referensi 2 (Our Wedding Link):** Tekstur hijau tua (*deep forest velvet*), aksen emas antik, kontras dengan warna kertas gading (*warm ivory*), dan batas renda (*lace divider*) yang elegan.
* **Ciri Khas Orisinal Proyek Anda (Nilai Jual Utama):**
  1. **Multi-Layer Parallax Hero:** Begitu amplop terbuka, tamu disambut kedalaman 3D antara kabut gunung, siluet pepohonan, foto mempelai dalam bingkai lengkung (*arch*), dan dedaunan *foreground* yang bergerak dengan kecepatan berbeda.
  2. **Pinned Horizontal Scroll Gallery:** Alih-alih galeri *grid* biasa yang cepat dilewati, layar terkunci sesaat dan menggeser koleksi foto secara horizontal layaknya pameran seni (*editorial lookbook*).
  3. **Fokus Penuh & Bebas Distraksi:** Tanpa RSVP, tanpa Wedding Gift, dan tanpa Wedding Filter—membuat pengalaman tamu terasa murni seperti karya seni digital yang tulus dan sakral.

### Sistem Desain (*Design System*)
* **Palet Warna (*All-Green Botanical*):**
  * `Deep Forest Velvet` (`#12261D`) — Latar belakang utama yang intim dan mewah.
  * `Emerald Moss` (`#1E3A2F`) — Permukaan kartu, amplop, dan elemen *elevated*.
  * `Botanical Sage` (`#738C78`) — Aksen sekunder, teks pendukung, dan *badge*.
  * `Warm Linen Ivory` (`#F5F2EB`) — Kontras section terang agar mata tamu bisa "bernapas".
  * `Antique Champagne Gold` (`#C8A96A`) — Aksen garis tipis, segel lilin, dan sentuhan premium.
* **Tipografi:**
  * *Calligraphy Accent:* `Pinyon Script` (untuk judul romantis & nama mempelai).
  * *Editorial Serif:* `Cormorant Garamond` (untuk heading, kutipan, tanggal, dan angka countdown).
  * *Clean Body Sans:* `Plus Jakarta Sans` (untuk alamat, detail waktu, tombol, dan halaman `/generate`).

### Arsitektur Section (Bersih Tanpa RSVP, Gift, & Filter)
1. **Interactive Cover (Overlay):** Amplop hijau bertekstur + bunga putih/hijau + segel lilin emas + **"Kepada Yth. [Nama Tamu dari URL]"** + tombol *Buka Undangan*.
2. **Hero Section (Multi-Layer Parallax):** Latar alam berkabut + nama mempelai + tanggal pernikahan dengan efek kedalaman *scroll*.
3. **Opening Verse / Quote:** Strip hijau gelap dengan ornamen botani emas.
4. **The Bride & Groom:** Latar *Warm Ivory*, foto mempelai dalam bingkai *botanical arch*, nama lengkap & nama orang tua.
5. **Our Love Story:** Kartu editorial vertikal bernuansa kertas tekstur dengan animasi *stagger reveal*.
6. **Save The Date & Detail Acara:** Live Countdown + detail Akad & Resepsi + tombol **Buka Google Maps** & **Simpan ke Kalender (.ics)**.
7. **Portrait of Us (Pinned Horizontal Scroll):** Galeri interaktif terkunci horizontal dengan indikator progres.
8. **Dresscode:** Panduan palet warna hijau & *earth tone* dengan *swatch* visual.
9. **Closing / Thank You:** Pesan penutup personal menyebut kembali nama tamu + monogram penutup.

---

## 3. Arsitektur Frontend Next.js (App Router)

### Rekomendasi Tech Stack
* **Framework:** Next.js 15+ (App Router, TypeScript)
* **Styling:** Tailwind CSS v4
* **Animasi Utama:** **GSAP (`gsap` + `ScrollTrigger` + `@gsap/react`)**
  > *Kenapa GSAP dibanding Framer Motion saja?* Untuk efek **Pinned Section + Horizontal Scroll** dan **Multi-Layer Scrub Parallax**, GSAP `ScrollTrigger` jauh lebih stabil di mobile browser (Safari iOS & Chrome Android) serta memiliki kontrol *pinning* presisi tinggi.
* **Smooth Scroll:** `lenis` (opsional, dipadukan dengan `gsap.ticker` agar scrolling terasa sehalus sutra).
* **Ikon:** `lucide-react`

### Struktur Folder Proyek Next.js
```text
src/
├── app/
│   ├── layout.tsx              # Load Google Fonts & global metadata
│   ├── globals.css             # Variabel warna, tekstur velvet, utilitas animasi
│   ├── page.tsx                # Halaman utama undangan (baca searchParams ?to=...)
│   └── generate/
│       └── page.tsx            # Halaman khusus pengantin untuk generate & copy link tamu
├── components/
│   ├── InvitationClient.tsx    # Wrapper state buka amplop, audio, & ScrollTrigger.refresh()
│   ├── EnvelopeCover.tsx       # Animasi amplop pembuka & nama tamu
│   ├── ParallaxHero.tsx        # Hero multi-layer parallax
│   ├── BrideGroomSection.tsx   # Profil mempelai
│   ├── LoveStorySection.tsx    # Timeline cerita cinta
│   ├── EventSection.tsx        # Countdown, Akad/Resepsi, Maps, & Add to Calendar
│   ├── HorizontalGallery.tsx   # Pinned section + horizontal scroll galeri
│   ├── DresscodeSection.tsx    # Swatch warna dresscode
│   ├── ClosingSection.tsx      # Penutup personal
│   └── MusicPlayer.tsx         # Tombol piringan hitam (vinyl) melayang
├── lib/
│   └── invitation-data.ts      # Satu pusat data (nama mempelai, jadwal, foto, link maps)
└── public/
    ├── assets/                 # Aset bunga .webp, amplop, wax-seal, lace
    ├── photos/                 # Foto prewedding terkompresi (.webp)
    └── audio/                  # Backsound MP3
```

---

## 4. Implementasi Kode Kunci di Next.js

### A. Membaca Nama Tamu dari URL Parameter + Dynamic WhatsApp Preview (`src/app/page.tsx`)
Dengan membaca `searchParams` di Server Component, nama tamu tidak hanya muncul di halaman web, tetapi juga bisa muncul saat link dibagikan di **WhatsApp preview**!

```tsx
import type { Metadata } from 'next';
import InvitationClient from '@/components/InvitationClient';

type PageProps = {
  searchParams: Promise<{ to?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const guestName = params.to ? decodeURIComponent(params.to) : 'Tamu Undangan';

  return {
    title: `The Wedding of Nadia & Arga — Untuk ${guestName}`,
    description: `Kepada Yth. ${guestName}, kami mengundang Anda untuk merayakan hari bahagia kami.`,
    openGraph: {
      title: `Undangan Pernikahan Nadia & Arga`,
      description: `Khusus untuk ${guestName}. Klik untuk membuka undangan digital.`,
      images: ['/photos/og-cover.jpg'],
    },
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const guestName = params.to?.trim() || 'Bapak/Ibu/Saudara/i';

  return <InvitationClient guestName={guestName} />;
}
```

### B. Pinned Section + Horizontal Scroll Gallery (`src/components/HorizontalGallery.tsx`)
Gunakan hook resmi `useGSAP` dari `@gsap/react` agar pembersihan animasi (*cleanup*) aman di React StrictMode dan tidak bentrok saat navigasi.

```tsx
'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HorizontalGallery({ photos }: { photos: { src: string; caption: string }[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true, // Recalculate otomatis saat layar di-resize
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-[#12261D] flex flex-col justify-center">
      <div className="px-6 mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#C8A96A]">Captured Moments</p>
        <h2 className="font-serif text-4xl text-[#F5F2EB]">Portrait of Us</h2>
      </div>

      <div ref={trackRef} className="flex gap-8 px-6 w-max items-center">
        {photos.map((photo, idx) => (
          <figure key={idx} className="w-[75vw] md:w-[34vw] shrink-0">
            <div className="overflow-hidden rounded-t-full border border-[#C8A96A]/30 aspect-[3/4]">
              <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-[#F5F2EB]/70 italic font-serif">
              0{idx + 1} — {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
```

### C. Halaman Generator Nama Tamu (`src/app/generate/page.tsx`)
Konsep fitur utama yang perlu ada di `/generate` agar pengantin sangat terbantu:
1. **Input Massal (Bulk):** Pengantin tinggal *paste* daftar tamu dari Excel/WhatsApp (satu nama per baris).
2. **Template Pesan WhatsApp Customizable:** Menyediakan teks pengantar sopan dengan placeholder `{nama}` dan `{link}` yang otomatis terisi.
3. **Tombol Aksi 1-Klik:**
   * `Copy Link` → menyalin `https://domain.com/?to=Nama%20Tamu`
   * `Copy Pesan WA` → menyalin teks undangan lengkap beserta link.
   * `Share via WhatsApp` → membuka `https://wa.me/?text=...` langsung dari HP pengantin.
4. **Proteksi Sederhana (Opsional):** Bisa tambahkan PIN sederhana atau URL tersembunyi (misal `/studio-tamu`) agar tamu biasa tidak sengaja membuka halaman generator.

---

## 5. Panduan Urutan Eksekusi di Antigravity

Agar hasil kode dari agen Antigravity rapi dan tidak berantakan, kerjakan secara bertahap (*step-by-step*):

1. **Tahap 1 — Setup & Design Tokens:**
   > *"Inisialisasi proyek Next.js App Router dengan TypeScript, Tailwind CSS, GSAP, `@gsap/react`, dan `lucide-react`. Konfigurasikan font `Pinyon Script`, `Cormorant Garamond`, dan `Plus Jakarta Sans`, serta buat design tokens warna Deep Forest `#12261D`, Emerald `#1E3A2F`, Sage `#738C78`, Warm Ivory `#F5F2EB`, dan Gold `#C8A96A`."*
2. **Tahap 2 — Generate & Kumpulkan Aset:**
   Minta Antigravity membuat folder `public/assets/` dan generate aset bunga putih-hijau, tekstur beludru, serta segel lilin (atau masukkan aset hasil olahan Anda ke sana).
3. **Tahap 3 — Bangun Komponen Inti Per-Section:**
   Jangan menyuruh AI membuat seluruh website sekaligus dalam satu prompt. Pecah menjadi:
   * Prompt A: `EnvelopeCover` + sistem buka undangan + parameter `?to=`.
   * Prompt B: `ParallaxHero` dengan 4 layer kedalaman GSAP ScrollTrigger.
   * Prompt C: `BrideGroom`, `LoveStory`, `EventSection` (Countdown + `.ics` calendar), dan `Dresscode`.
   * Prompt D: `HorizontalGallery` dengan *pinned scroll* & responsif mobile.
4. **Tahap 4 — Bangun Halaman `/generate`:**
   > *"Buat halaman `/generate` dengan mode input tunggal & massal (per baris), editor template pesan WhatsApp, dan tombol Copy Link, Copy Pesan, serta Share langsung ke WhatsApp."*
5. **Tahap 5 — Uji Performa Mobile & Deploy ke Vercel:**
   * Pastikan semua gambar menggunakan `next/image` atau `.webp` terkompresi.
   * Panggil `ScrollTrigger.refresh()` tepat setelah amplop terbuka dan setelah semua font/gambar selesai dimuat.
   * Deploy ke Vercel agar otomatis mendapatkan HTTPS (wajib agar API clipboard `navigator.clipboard.writeText` di `/generate` dan *Open Graph preview* di WhatsApp berjalan sempurna).