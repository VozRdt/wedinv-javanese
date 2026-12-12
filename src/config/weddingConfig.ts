import type { WeddingConfig } from '../types/wedding';

/**
 * KONFIGURASI UTAMA UNDANGAN PERNIKAHAN
 * -------------------------------------
 * Ubah data di bawah ini (nama pengantin, tanggal, lokasi, foto, kata-kata, dan audio)
 * untuk menyesuaikan seluruh konten website undangan dalam satu tempat.
 */
export const WEDDING_CONFIG: WeddingConfig = {
  openingLabel: 'Pawiwahan',
  displayDate: 'Jumat, 1 Januari 2027',
  weddingDateISO: '2027-01-01T10:00:00+07:00',
  backgroundImage: '/images/bg.jpeg',

  quote: {
    javanese:
      'Mugi Gusti Kang Maha Agung tansah paring berkah, katentreman, saha kabagyan ing kaluwarga enggal menika.',
    translation:
      'Semoga Tuhan Yang Maha Kuasa senantiasa melimpahkan berkah, ketenteraman, dan kebahagiaan dalam membangun keluarga yang sakinah, mawaddah, warahmah.',
    source: 'Doa Restu Pawiwahan',
  },

  wordsList: [
    {
      id: 'kata-1',
      title: 'Pitutur Luhur Jawa',
      javanese: 'Rukun agawe santosa, crah agawe bubrah.',
      translation:
        'Kerukunan membawa keteguhan dan kedamaian dalam rumah tangga, sedangkan perselisihan melemahkan ikatan.',
    },
    {
      id: 'kata-2',
      title: 'Tali Asih Salawasé',
      javanese:
        'Tresna sejati iku dudu mung tembung, nanging laku sabar, ngajeni, lan setya ing saben dina.',
      translation:
        'Cinta sejati bukan sekadar kata-kata, melainkan laku sabar, saling menghormati, dan setia dalam setiap hari kehidupan.',
    },
    {
      id: 'kata-3',
      title: 'Donga Pangestu',
      javanese:
        'Mugi tansah pinaringan jodho ingkang langgeng ngantos kaken-kaken ninen-ninen, rahayu ing dunya lan akhirat.',
      translation:
        'Semoga senantiasa dipersatukan dalam ikatan yang langgeng hingga usia senja, penuh keberkahan di dunia dan akhirat.',
    },
  ],

  thankYou: {
    eyebrow: 'Atur Panuwun',
    title: 'Ucapan Terima Kasih',
    javaneseGreeting: 'Matur Nuwun Sanget',
    message:
      'Dados satunggaling kaurmatan saha kabingahan kagem kula sakulawarga, menawi Bapak/Ibu/Sadherek kersa rawuh kagem paring donga pangestu dhumateng temanten kekalih. Awit saking rawuh saha donga pangestu ingkang tulus, kula ngaturaken agunging panuwun.',
    familyNote: 'Kel. Bapak Sanidjo & Kel. Bapak Keman (Alm.)',
  },

  audio: {
    src: '/audio/sotya.mp3',
    title: 'Sotya',
    artist: 'Irenne Ghea Feat Widhi Arjuna',
  },

  couple: {
    groom: {
      shortName: 'Widodo',
      fullName: 'Heni Widodo',
      childOrder: 'Putra dari',
      fatherName: 'Bapak Sanidjo',
      photoSrc: '/images/pers-wid-rev.jpeg',
      photoAlt: 'Potret Heni Widodo',
      photoPosition: '50% 24%',
    },
    bride: {
      shortName: 'Wilujeng',
      fullName: 'Wilujeng',
      childOrder: 'Putri dari',
      fatherName: 'Bapak Keman (Alm.)',
      photoSrc: '/images/pers-wil-rev.jpeg',
      photoAlt: 'Potret Wilujeng',
      photoPosition: '50% 36%',
    },
  },

  events: [
    {
      id: 'akad-nikah',
      title: 'Akad Nikah',
      javaneseSubtitle: 'Ijab Qobul saha Donga Pangestu',
      dateText: 'Jumat, 1 Januari 2027',
      timeText: '10.00 WIB – Selesai',
      venueName: 'Jl. Karang Pucang No. 14',
      address: 'Sidorejo, Tuban',
      mapUrl: 'https://maps.google.com/?q=Jl.+Karang+Pucang+No.+14+Sidorejo+Tuban',
      calendarStartISO: '20270101T030000Z',
      calendarEndISO: '20270101T050000Z',
    },
  ],

  gallery: [
    {
      id: 'photo-1',
      src: '/images/galer-1.jpeg',
      alt: 'Widodo berlutut menyerahkan buket bunga kepada Wilujeng',
      title: 'Janji Setia',
      caption: 'Momen tulus penuh harap saat menyerahkan buket bunga tanda kesungguhan hati.',
      objectPosition: '50% 38%',
    },
    {
      id: 'photo-2',
      src: '/images/galer-2.jpeg',
      alt: 'Kejutan buket bunga Widodo yang disambut senyum haru Wilujeng',
      title: 'Senyum Bahagia',
      caption: 'Senyum haru dan kebahagiaan yang terpancar dari ketulusan cinta.',
      objectPosition: '50% 35%',
    },
    {
      id: 'photo-3',
      src: '/images/galer-3.jpeg',
      alt: 'Widodo menatap penuh kasih kepada Wilujeng yang tersenyum membawa bunga',
      title: 'Tatapan Kasih',
      caption: 'Tatapan hangat penuh rasa syukur menanti hari suci akad nikah.',
      objectPosition: '50% 32%',
    },
    {
      id: 'photo-4',
      src: '/images/galer-4.jpeg',
      alt: 'Widodo dan Wilujeng duduk berdampingan saling menggenggam tangan dan tersenyum',
      title: 'Genggaman Doa',
      caption: 'Saling menggenggam erat, melangkah bersama menuju bahtera rumah tangga.',
      objectPosition: '50% 42%',
    },
  ],

  initialWishes: [
    {
      id: 'wish-seed-1',
      guestName: 'Keluarga Besar Sidorejo',
      status: 'hadir',
      guestCount: 2,
      message:
        'Nderek mangayubagya. Mugi Mas Widodo lan Mbak Wilujeng dados kaluwarga ingkang sakinah, mawaddah, warahmah.',
      createdAt: '2026-12-06T23:55:00+07:00',
    },
    {
      id: 'wish-seed-2',
      guestName: 'Bapak Suyanto & Ibu',
      status: 'hadir',
      guestCount: 2,
      message:
        'Selamat menempuh hidup baru untuk Mas Heni Widodo & Mbak Wilujeng. Semoga akad nikahnya berjalan lancar dan penuh berkah.',
      createdAt: '2026-12-06T23:20:00+07:00',
    },
    {
      id: 'wish-seed-3',
      guestName: 'Raka Mahendra',
      status: 'hadir',
      guestCount: 1,
      message:
        'Lancar selalu sampai hari H di Tuban! Semoga menjadi pasangan yang saling menguatkan dalam suka maupun duka.',
      createdAt: '2026-12-06T21:40:00+07:00',
    },
    {
      id: 'wish-seed-4',
      guestName: 'Ibu Sri Hartati',
      status: 'berhalangan',
      guestCount: 1,
      message:
        'Mohon maaf berhalangan hadir karena sedang berada di luar kota, namun doa terbaik selalu menyertai kedua mempelai.',
      createdAt: '2026-12-06T19:15:00+07:00',
    },
    {
      id: 'wish-seed-5',
      guestName: 'Bagas Prasetyo',
      status: 'hadir',
      guestCount: 2,
      message:
        'Barakallahu lakuma wa baraka alaikuma! Semoga menjadi keluarga yang rukun, tenteram, dan berbahagia selamanya.',
      createdAt: '2026-12-06T16:30:00+07:00',
    },
  ],
};
