export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
}

export interface LoveStoryChapter {
  year: string;
  title: string;
  summary: string;
  photo: string;
  photoAlt: string;
  caption: string;
  withOrchidTape?: boolean;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface DresscodeSwatch {
  name: string;
  hex: string;
  note: string;
}

export const INVITATION_DATA = {
  couple: {
    shortNames: "Nadia & Arga",
    brideShort: "Nadia",
    groomShort: "Arga",
    brideFull: "Nadia Larasati, S.Ars.",
    brideParents: "Putri pertama dari Bapak H. Hendra Wijaya & Ibu Hj. Ratna Sari",
    groomFull: "Arga Pramudya, S.T.",
    groomParents: "Putra kedua dari Bapak Ir. Bambang Sutrisno & Ibu Dra. Dewi Kartika",
  },
  dateISO: "2026-12-12T08:30:00+07:00",
  dateEndISO: "2026-12-12T14:00:00+07:00",
  dateDisplay: "Sabtu, 12 Desember 2026",
  venueShort: "Plataran Hutan Kota, Jakarta",
  mapsUrl: "https://maps.google.com/?q=Plataran+Hutan+Kota+Senayan+Jakarta",
  // shortcut: local synthesized ambient WAV loop; replace with your custom .mp3 in public/audio/ when ready
  audioSrc: "/audio/eternal-bloom.wav",
  quote: {
    text: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, serta dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      dateLabel: "Sabtu, 12 Desember 2026",
      timeLabel: "08.30 s.d. 10.00 WIB",
      venue: "Glasshouse Pendopo, Plataran Hutan Kota",
      address: "Jl. Jenderal Sudirman Kav. 54-55, Senayan, Jakarta Selatan",
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      dateLabel: "Sabtu, 12 Desember 2026",
      timeLabel: "11.30 s.d. 14.00 WIB",
      venue: "Emerald Botanical Pavilion, Plataran Hutan Kota",
      address: "Jl. Jenderal Sudirman Kav. 54-55, Senayan, Jakarta Selatan",
    },
  ] satisfies EventItem[],
  loveStory: [
    {
      year: "2022",
      title: "Pertemuan Pertama",
      summary:
        "Berawal dari kolaborasi desain arsitektur dan lanskap botani di Jakarta Selatan. Diskusi sore tentang taman kota perlahan tumbuh menjadi percakapan hangat setiap hari.",
      photo: "/photos/couple-hero.webp",
      photoAlt: "Nadia dan Arga berjalan di taman botani",
      caption: "Senayan, 2022",
      withOrchidTape: true,
    },
    {
      year: "2024",
      title: "Tumbuh Bersama",
      summary:
        "Dua tahun penuh perjalanan, tawa sederhana di akhir pekan, dan doa yang saling menguatkan dalam setiap musim kehidupan kami berdua.",
      photo: "/photos/bride.webp",
      photoAlt: "Nadia membawa rangkaian anggrek putih",
      caption: "Musim Hujan, 2024",
    },
    {
      year: "2026",
      title: "Ikatan Suci",
      summary:
        "Di hadapan kedua keluarga besar, kami mengikat janji untuk merawat taman kehidupan bersama selamanya dengan penuh syukur.",
      photo: "/photos/groom.webp",
      photoAlt: "Arga mengenakan setelan jas hijau emerald",
      caption: "Menuju Hari Bahagia, 2026",
      withOrchidTape: true,
    },
  ] satisfies LoveStoryChapter[],
  galleryPhotos: [
    {
      src: "/photos/couple-hero.webp",
      alt: "Potret prewedding Nadia dan Arga di hutan berkabut",
      caption: "Kabut pagi di taman botani",
    },
    {
      src: "/photos/bride.webp",
      alt: "Potret Nadia memegang bunga anggrek putih",
      caption: "Keanggunan dalam balutan gading",
    },
    {
      src: "/photos/groom.webp",
      alt: "Potret Arga dengan jas hijau tua dan calla lily",
      caption: "Langkah mantap menuju akad",
    },
    {
      src: "/photos/forest-backdrop.webp",
      alt: "Pemandangan pegunungan pinus berkabut",
      caption: "Nuansa alam tempat janji diucapkan",
    },
    {
      src: "/photos/couple-hero.webp",
      alt: "Kebersamaan Nadia dan Arga",
      caption: "Satu taman, satu tujuan",
    },
  ] satisfies GalleryPhoto[],
  dresscodeSwatches: [
    { name: "Deep Forest", hex: "#12261D", note: "Hijau hutan gelap" },
    { name: "Emerald Moss", hex: "#1E3A2F", note: "Zamrud lumut" },
    { name: "Botanical Sage", hex: "#738C78", note: "Hijau daun lembut" },
    { name: "Champagne Sand", hex: "#DFC896", note: "Krem sampanye" },
    { name: "Warm Taupe", hex: "#8C7B6B", note: "Cokelat bumi hangat" },
  ] satisfies DresscodeSwatch[],
  defaultWaTemplate:
    "Kepada Yth. {nama},\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami, Nadia & Arga.\n\nInformasi lengkap acara dapat diakses melalui tautan undangan digital berikut:\n{link}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu.\n\nTerima kasih.",
};

export function sanitizeGuestName(raw?: string): string {
  const cleaned = raw?.replace(/[\r\n]+/g, " ").trim().slice(0, 80);
  return cleaned && cleaned.length > 0 ? cleaned : "Bapak/Ibu/Saudara/i";
}

export function buildCalendarIcs(): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nadia & Arga Wedding//ID",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:nadia-arga-20261212@botanical-emerald",
    "DTSTAMP:20261130T000000Z",
    "DTSTART:20261212T013000Z",
    "DTEND:20261212T070000Z",
    "SUMMARY:Pernikahan Nadia & Arga",
    "LOCATION:Plataran Hutan Kota, Senayan, Jakarta Selatan",
    "DESCRIPTION:Akad Nikah (08.30 WIB) dan Resepsi Pernikahan (11.30 WIB) Nadia & Arga.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
