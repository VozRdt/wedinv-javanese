import type { WeddingConfig } from '../types/wedding';

/**
 * KONFIGURASI UTAMA UNDANGAN PERNIKAHAN
 * -------------------------------------
 * Ubah data di bawah ini (nama pengantin, tanggal, lokasi, foto, kata-kata, dan audio)
 * untuk menyesuaikan seluruh konten website undangan dalam satu tempat.
 */
export const WEDDING_CONFIG: WeddingConfig = {
  openingLabel: 'Pawiwahan Ageng',
  displayDate: 'Jumat, 1 Januari 2027',
  weddingDateISO: '2027-01-01T10:00:00+07:00',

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
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai. Atas kehadiran serta doa restu yang tulus, kami menghaturkan terima kasih yang sebesar-besarnya.',
    familyNote: 'Kel. Bapak Sanidjo & Kel. Bapak Keman (Alm.)',
  },

  audio: {
    // Anda dapat mengganti file audio ini dengan MP3 gending Jawa pilihan Anda di folder public/audio/
    src: '/audio/javanese-ambient.wav',
    title: 'Slendro Wilujeng — Instrumental Jawa',
  },

  couple: {
    groom: {
      shortName: 'Widodo',
      fullName: 'Heni Widodo',
      childOrder: 'Putra dari',
      fatherName: 'Bapak Sanidjo',
    },
    bride: {
      shortName: 'Wilujeng',
      fullName: 'Wilujeng',
      childOrder: 'Putri dari',
      fatherName: 'Bapak Keman (Alm.)',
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
      src: '/images/prewedd-1.svg',
      alt: 'Potret bernuansa Jawa Widodo dan Wilujeng di Pendopo Joglo',
      title: 'Sinar Pendopo',
      caption: 'Keanggunan busana adat Jawa klasik di bawah temaram lampu pendopo jati.',
    },
    {
      id: 'photo-2',
      src: '/images/prewedd-2.svg',
      alt: 'Potret Jawa klasik Widodo dan Wilujeng dengan roncen melati',
      title: 'Roncen Melati',
      caption: 'Harum melati suci yang menyatukan dua hati dalam ikatan restu keluarga.',
    },
    {
      id: 'photo-3',
      src: '/images/prewedd-3.svg',
      alt: 'Potret Widodo dan Wilujeng melangkah bersama di pelataran',
      title: 'Senja Pelataran',
      caption: 'Melangkah beriringan dengan niat tulus menuju hari akad nikah yang suci.',
    },
    {
      id: 'photo-4',
      src: '/images/prewedd-4.svg',
      alt: 'Potret intim Widodo dan Wilujeng di depan gebyok ukir',
      title: 'Gebyok Kencana',
      caption: 'Kehangatan cahaya lilin dan ukiran jati mengiringi doa menuju hari bahagia.',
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
