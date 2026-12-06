/**
 * Bahasa Malaysia copy. Must match src/i18n/en.ts key for key; the Dict type
 * enforces the shape and tests/i18n.test.ts enforces the array lengths.
 *
 * Tone: santai tetapi profesional, guna "anda". Istilah lapangan yang biasa
 * dipakai pemilik perniagaan (servis aircon, sebut harga, invois, juruteknik).
 */
import type { Dict } from './en';

const ms: Dict = {
  lang: 'ms',
  htmlLang: 'ms-MY',
  ogLocale: 'ms_MY',

  meta: {
    title: 'OpsNest | Sistem tempahan, sebut harga dan invois untuk perniagaan servis',
    description:
      'OpsNest membina sistem tempahan, sebut harga dan invois dalam akaun Google anda sendiri, untuk perniagaan servis aircon, pembersihan, kawalan perosak dan lain-lain di Malaysia. Dari RM 499, bayar sekali.',
    ogAlt: 'OpsNest. Sistem milik perniagaan anda.',
  },

  a11y: {
    skip: 'Langkau ke kandungan utama',
    menu: 'Menu',
    close: 'Tutup menu',
    mainNav: 'Utama',
    footerNav: 'Kaki halaman',
    menuNav: 'Pautan menu',
    switchTo: 'Read in English',
    home: 'Laman utama OpsNest',
  },

  nav: {
    systems: 'Sistem',
    pricing: 'Harga',
    process: 'Cara kerja',
    faq: 'Soalan lazim',
    whatsapp: 'WhatsApp kami',
    langShort: 'EN',
    langCurrent: 'BM',
  },

  whatsappDefault: 'Hai OpsNest, saya ingin tahu lebih lanjut tentang sistem untuk perniagaan saya.',

  hero: {
    titleLines: ['Berhenti urus', 'perniagaan', 'anda dari', 'sejarah chat.'],
    lead: 'OpsNest membina sistem tempahan, sebut harga dan invois dalam akaun Google anda sendiri, untuk pasukan servis aircon, pembersihan, kawalan perosak dan lain-lain.',
    priceLine: 'Dari RM 499, bayar sekali. Tiada yuran bulanan.',
    primary: 'WhatsApp kami',
    secondary: 'Lihat contoh sistem',
    assurances: ['Berdaftar dengan SSM', 'Sistem milik anda', 'Guna alat Google yang anda sudah ada'],
    chips: ['Tempahan baharu', 'Peringatan sedia', 'Q-2026-014', 'INV-2026-014', 'RM 450.00 dibayar', 'Kerja siap'],
    scrollCue: 'Tatal untuk lihat ia berfungsi',
    core: { title: 'Hari ini', lines: ['4 kerja ditempah', '2 sebut harga dihantar', 'RM 1,240 diterima'] },
    demo: {
      boardTitle: 'Papan kerja',
      day: 'Sabtu',
      techA: 'Hafiz',
      techB: 'Wei Jie',
      jobExisting: 'Cuci kimia, 2 unit',
      jobExistingTime: '9:00 pagi',
      jobNew: 'Servis biasa, 3 unit',
      jobTime: '10:00 pagi',
      jobNewTag: 'Baharu',
      paid: 'Dibayar',
    },
  },

  trades: [
    'Servis aircon',
    'Pembersihan',
    'Kawalan perosak',
    'Paip',
    'Elektrik',
    'Ubah suai',
    'Kerja am rumah',
    'Car detailing',
    'Kutipan dobi',
    'Landskap',
  ],

  pain: {
    title: 'Di mana masa anda bocor',
    lead: 'Setiap satu nampak kecil. Bila dikumpul, ia makan kerja, bayaran dan waktu malam anda.',
    items: [
      'Tempahan tenggelam dalam WhatsApp, dijumpa semula bila pelanggan telefon tanya anda di mana.',
      'Sebut harga ditaip satu per satu dalam Word, dengan harga bulan lepas.',
      'Tak pasti siapa belum bayar sampai anda selak penyata bank.',
      'Juruteknik telefon tanya alamat kerja seterusnya.',
      'Semua ada dalam kepala anda, jadi anda tak boleh ambil cuti.',
    ],
    resolve: 'Satu sistem menampung semuanya.',
  },

  story: {
    title: 'Lihat satu kerja berjalan sendiri',
    lead: 'Satu tempahan servis aircon, dari borang tempahan hingga invois dibayar. Teruskan menatal.',
    chapters: [
      {
        title: 'Pelanggan menempah melalui pautan anda',
        body: 'Kongsi satu pautan tempahan di WhatsApp, Facebook atau Google. Pelanggan mengisinya, dan tempahan disimpan ke dalam hamparan anda.',
      },
      {
        title: 'Ia masuk ke papan kerja',
        body: 'Hari yang betul, juruteknik yang betul. Tiada tempahan bertindih, tiada yang hilang dalam chat.',
      },
      {
        title: 'Peringatan sedia',
        body: 'Sehari sebelum, satu ketikan membuka WhatsApp dengan peringatan yang sudah ditulis. Anda hanya tekan hantar.',
      },
      {
        title: 'Sebut harga menjadi invois',
        body: 'Sebut harga berjenama dalam beberapa saat. Bila kerja selesai, ia bertukar menjadi invois.',
      },
      {
        title: 'Bayaran dipantau',
        body: 'Tandakan sebagai dibayar dan papan pemuka anda dikemas kini: diterima, belum dibayar dan lewat, sentiasa terkini.',
      },
    ],
    form: {
      title: 'Tempah servis',
      service: 'Servis',
      serviceValue: 'Servis biasa, 3 unit',
      date: 'Tarikh',
      dateValue: 'Sab 12 Dis, 10:00 pagi',
      name: 'Nama',
      submit: 'Tempah sekarang',
      saved: 'Disimpan ke hamparan tempahan',
    },
    reminder: 'Hai, peringatan untuk servis biasa 3 unit anda, Sabtu ini jam 10:00 pagi. Jumpa nanti.',
    reminderReady: 'Peringatan sedia',
    openWhatsApp: 'Buka di WhatsApp',
    paymentLabel: 'Ditanda sebagai dibayar',
    monthLabel: 'Diterima bulan ini',
    stepLabel: 'Langkah',
  },

  systems: {
    title: 'Tiga sistem yang paling kerap kami bina',
    lead: 'Susun atur sistem yang kami bina dengan Google Sheets dan Apps Script, ditunjukkan dengan data contoh. Butiran pelanggan disembunyikan.',
    proof: 'Sistem sebut harga, invois dan pemantauan yang sama seperti yang kami guna untuk operasi kami sendiri.',
    sample: 'Data contoh',
    redacted: 'Disembunyikan',
    tabsLabel: 'Contoh sistem',
    items: [
      {
        id: 'bookings',
        tab: 'Tempahan',
        name: 'Tempahan dan papan kerja',
        summary:
          'Pelanggan menempah melalui pautan. Setiap kerja masuk ke hari dan juruteknik yang betul, dan peringatan hanya satu ketikan.',
        points: [
          'Borang tempahan yang pelanggan isi sendiri',
          'Paparan mingguan setiap juruteknik, tiada tempahan bertindih',
          'Peringatan ditulis untuk anda sehari sebelum, satu ketikan untuk buka di WhatsApp',
          'Nota dan gambar kerja disimpan bersama setiap tempahan',
        ],
      },
      {
        id: 'quotes',
        tab: 'Sebut harga dan invois',
        name: 'Penjana sebut harga dan invois',
        summary:
          'Pilih pelanggan dan item. Sebut harga PDF berjenama siap dalam beberapa saat, dan menjadi invois bila kerja selesai.',
        points: [
          'Logo, senarai harga dan terma anda sendiri',
          'Nombor berjalan yang tidak pernah berulang',
          'Tukar sebut harga kepada invois dengan satu klik',
          'PDF disimpan dalam Google Drive, sedia untuk WhatsApp atau emel',
        ],
      },
      {
        id: 'dashboard',
        tab: 'Papan pemuka',
        name: 'Papan pemuka pemilik',
        summary:
          'Bulan ini dalam satu pandangan: kerja siap, wang diterima dan siapa yang masih berhutang.',
        points: [
          'Wang diterima dan tertunggak, dikemas kini semasa anda bekerja',
          'Invois lewat ditanda, dengan peringatan sedia untuk dihantar',
          'Hari dan servis paling sibuk, untuk rancang pekerja',
          'Boleh dibuka di telefon, tiada aplikasi perlu dipasang',
        ],
      },
    ],
    mock: {
      board: {
        title: 'Papan kerja',
        week: 'Minggu 49',
        days: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
        techs: ['Hafiz', 'Wei Jie', 'Kumar'],
        jobs: [
          'Servis biasa',
          'Cuci kimia',
          'Tambah gas',
          'Pemasangan',
          'Semak bocor',
          'Servis biasa',
          'Cuci kimia',
          'Lawatan baiki',
        ],
        incoming: 'Tempahan baharu dari borang',
        incomingJob: 'Servis biasa, 3 unit',
        remind: 'Hantar peringatan',
      },
      quote: {
        sheetTitle: 'Sebut harga',
        cols: ['No.', 'Pelanggan', 'Jumlah', 'Status'],
        statuses: ['Dibayar', 'Dihantar', 'Draf'],
        docQuote: 'Sebut harga',
        docInvoice: 'Invois',
        billTo: 'Kepada',
        date: 'Tarikh',
        valid: 'Sah',
        validValue: '14 hari',
        due: 'Tempoh',
        dueValue: '7 hari',
        item: 'Item',
        qty: 'Kuantiti',
        amount: 'Amaun',
        lines: ['Servis biasa, jenis dinding', 'Cuci kimia, 1.0 hp', 'Pengangkutan'],
        total: 'Jumlah',
        convert: 'Tukar kepada invois',
        converted: 'Invois dicipta',
        yourCompany: 'Syarikat Anda Sdn Bhd',
      },
      dash: {
        title: 'Disember',
        jobs: 'Kerja siap',
        collected: 'Diterima',
        outstanding: 'Tertunggak',
        overdue: 'Lewat',
        overdueUnit: 'invois',
        byDay: 'Kerja mengikut hari',
        days: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'],
        topServices: 'Servis teratas',
        services: ['Servis biasa', 'Cuci kimia', 'Lawatan baiki'],
        remind: 'Ingatkan',
      },
    },
  },

  plan: {
    title: 'Rancang sistem anda dalam masa kurang seminit',
    lead: 'Pilih kerja yang anda mahu lepaskan. Kami tukar jawapan anda kepada mesej WhatsApp, jadi anda hanya perlu tekan hantar.',
    tradeQ: 'Apakah jenis kerja anda?',
    teamQ: 'Berapa orang dalam pasukan anda?',
    teamOptions: ['Saya seorang', '2 hingga 5', '6 hingga 15', 'Lebih 15'],
    needsQ: 'Apa yang patut berjalan sendiri?',
    needsHint: 'Pilih seberapa banyak yang anda mahu.',
    needs: [
      'Tempahan pelanggan',
      'Jadual juruteknik',
      'Sebut harga',
      'Invois dan resit',
      'Susulan bayaran',
      'Gambar dan laporan kerja',
      'Rekod pelanggan',
      'Papan pemuka pemilik',
    ],
    preview: 'Mesej anda',
    send: 'Hantar di WhatsApp',
    note: 'Projek bermula dari RM 499. Anda terima sebut harga tetap selepas panggilan ringkas.',
    message: {
      intro: 'Hai OpsNest, saya mahukan sistem untuk perniagaan saya.',
      tradeLabel: 'Perniagaan',
      teamLabel: 'Saiz pasukan',
      needsLabel: 'Saya perlukan bantuan untuk',
      outro: 'Boleh kita atur panggilan ringkas?',
    },
    otherTrade: 'Lain-lain',
  },

  process: {
    title: 'Cara kerja',
    lead: 'Lima langkah dari mesej pertama hingga sistem milik anda. Anda tahu harganya sebelum kerja bermula.',
    steps: [
      {
        title: 'Hantar WhatsApp kepada kami',
        body: 'Ceritakan bagaimana kerja anda berjalan sekarang. Nota suara pun boleh.',
      },
      {
        title: 'Panggilan ringkas, tanpa komitmen',
        body: 'Kita petakan aliran kerja anda bersama, dan kami beritahu dengan jujur sama ada sistem akan membantu. Jika tidak, kami katakan begitu.',
      },
      {
        title: 'Sebut harga tetap, kemudian kami bina',
        body: 'Anda terima harga dan tempoh siap sebelum kerja bermula. Semuanya dibina dalam akaun Google anda sendiri.',
      },
      {
        title: 'Uji dengan kerja sebenar',
        body: 'Pasukan anda menggunakannya untuk tempahan dan pelanggan sebenar. Kami ubah suai sehingga ia sesuai dengan cara anda bekerja.',
      },
      {
        title: 'Serahan. Ia milik anda.',
        body: 'Akses penuh, video panduan dan panduan bertulis. Tiada yuran bulanan untuk terus menggunakannya.',
      },
    ],
  },

  pricing: {
    title: 'Satu harga. Bayar sekali.',
    from: 'Dari',
    amount: 'RM 499',
    per: 'setiap sistem, ikut skop',
    lead: 'Satu alat, seperti penjana sebut harga, bermula dari RM 499. Sistem yang saling berhubung lebih tinggi harganya kerana ia buat lebih banyak kerja. Anda terima sebut harga tetap sebelum kerja bermula.',
    includedTitle: 'Setiap projek termasuk',
    included: [
      'Dibina dalam akaun Google anda sendiri',
      'Pemilikan penuh dan akses pentadbir',
      'Video panduan dan panduan bertulis',
      'Pelarasan semasa pasukan anda mengujinya',
      'Tiada yuran bulanan kepada OpsNest',
    ],
    factorsTitle: 'Apa yang mengubah harga',
    factors: [
      'Berapa banyak langkah aliran kerja yang kami sambungkan, contohnya tempahan, sebut harga, invois dan peringatan bayaran',
      'Berapa ramai yang menggunakannya',
      'Automasi seperti peringatan dan emel',
      'Memindahkan rekod sedia ada anda',
    ],
    extras:
      'Semuanya berjalan dengan alat Google yang anda sudah ada: Sheets, Forms, Gmail, Calendar, Drive dan Apps Script. Tiada perkhidmatan pihak ketiga berbayar, jadi tiada bayaran bulanan baharu.',
    honest:
      'Secara jujur: sistem boleh berjalan dengan akaun Google percuma. Jika anda memilih untuk melanggan Google Workspace, yuran itu dibayar kepada Google, bukan kepada kami.',
    cta: 'Dapatkan sebut harga tetap',
    ctaMessage: 'Hai OpsNest, saya mahu sebut harga tetap untuk sistem perniagaan saya.',
  },

  about: {
    title: 'Tentang OpsNest',
    visionLabel: 'Visi kami',
    vision: 'Dunia di mana sesiapa sahaja boleh menjalankan perniagaan, kerana kerja remeh berjalan dengan sendirinya.',
    missionLabel: 'Misi kami',
    mission:
      'Setiap hari, kami mencari kerja berulang dalam perniagaan servis dan menjadikannya sistem milik mereka, dibina dalam alat yang mereka sudah guna.',
    storyLabel: 'Mengapa OpsNest wujud',
    story:
      'OpsNest bermula daripada sesuatu yang kami selalu lihat: perniagaan servis yang bagus kehilangan kerja, bayaran dan waktu malam, bukan kerana kerja yang teruk, tetapi kerana urusan pentadbiran yang tenggelam dalam chat WhatsApp dan hamparan.',
    body: 'OpsNest ialah studio Malaysia yang membina sistem operasi untuk perniagaan servis. Kami bekerja dalam alat Google yang anda sudah guna, jadi tiada langganan baharu, dan tiada apa yang terhenti jika kita berpisah.',
    principles: [
      {
        title: 'Milik anda',
        body: 'Sistem berada dalam akaun Google anda. Anda yang pegang kunci, bukan kami.',
      },
      {
        title: 'Ikut rutin harian anda',
        body: 'Kami bermula dari cara pasukan anda bekerja sekarang, kemudian buang langkah yang berulang.',
      },
      {
        title: 'Jawapan yang jelas',
        body: 'Jika perisian bukan penyelesaiannya, kami beritahu. Jika ada kos tambahan, anda tahu sebelum membayar.',
      },
    ],
    registered: 'Berdaftar di Malaysia',
    ssmLabel: 'Pendaftaran SSM',
  },

  faq: {
    title: 'Soalan daripada pemilik perniagaan',
    items: [
      {
        q: 'Perlukah saya tahu tentang teknologi?',
        a: 'Tidak. Ceritakan apa yang melambatkan kerja anda dengan bahasa anda sendiri. Kami uruskan persediaan dan tunjukkan cara guna kepada pasukan anda.',
      },
      {
        q: 'Adakah yuran bulanan?',
        a: 'Tiada kepada OpsNest. Anda bayar sekali untuk pembinaan. Jika sistem anda menggunakan perkhidmatan berbayar seperti Google Workspace, pembekal itu mengebil anda terus, dan kami beritahu sebelum anda bersetuju.',
      },
      {
        q: 'Perlukah saya ada Google Workspace?',
        a: 'Tidak. Sistem boleh berjalan dengan akaun Google percuma. Workspace menambah alamat emel perniagaan dan had penghantaran yang lebih tinggi, berguna apabila perniagaan anda berkembang.',
      },
      {
        q: 'Bolehkah juruteknik saya gunakannya di telefon?',
        a: 'Boleh. Mereka buka pautan dalam pelayar telefon untuk lihat kerja mereka, kemas kini status dan muat naik gambar. Tiada aplikasi perlu dipasang.',
      },
      {
        q: 'Bolehkah ia menghantar mesej WhatsApp secara automatik?',
        a: 'Tidak dengan sendirinya. Ia menulis setiap mesej untuk anda dan membuka WhatsApp dengan satu ketikan, sedia untuk anda tekan hantar. Penghantaran WhatsApp automatik sepenuhnya memerlukan perkhidmatan berbayar, yang kami tidak guna, jadi tiada kos berjalan tambahan. Emel pula boleh dihantar secara automatik melalui Gmail.',
      },
      {
        q: 'Bagaimana dengan Excel atau Google Sheets yang saya ada sekarang?',
        a: 'Kami boleh pindahkan rekod sedia ada anda, supaya anda bermula dengan senarai pelanggan, harga dan sejarah yang sudah lengkap.',
      },
      {
        q: 'Bagaimana jika ada masalah selepas serahan?',
        a: 'Sistem dan panduannya milik anda, jadi sesiapa pun boleh membaikinya. Jika anda mahu kami yang baiki, kami buat sebagai kerja sekali sahaja, tanpa kontrak.',
      },
      {
        q: 'Berapa lama sesebuah projek?',
        a: 'Bergantung pada skop. Sebut harga anda termasuk tempoh siap yang tetap, dipersetujui sebelum kerja bermula.',
      },
    ],
  },

  contact: {
    title: 'Beritahu kami apa yang patut berjalan sendiri.',
    lead: 'Hantar WhatsApp dan manusia yang akan membalas, bukan bot. Tanpa komitmen dan tanpa mesej jualan berulang.',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'Mula berbual',
    emailLabel: 'Emel',
    formToggle: 'Lebih suka borang? Tinggalkan butiran anda.',
    form: {
      name: 'Nama anda',
      phone: 'Nombor WhatsApp',
      phonePlaceholder: '012-345 6789',
      email: 'Emel',
      optional: 'Pilihan',
      business: 'Nama perniagaan',
      trade: 'Jenis perniagaan',
      tradePlaceholder: 'Pilih satu',
      problem: 'Apa yang anda mahu berhenti buat secara manual?',
      problemPlaceholder:
        'Contohnya: kami terima tempahan di WhatsApp dan selalu terlepas siapa datang hari apa.',
      submit: 'Hantar butiran saya',
      sending: 'Menghantar',
      privacy: 'Kami guna butiran anda hanya untuk membalas.',
      privacyLink: 'Notis privasi',
      errors: {
        name: 'Sila beritahu nama anda.',
        phone: 'Sila masukkan nombor telefon yang boleh kami WhatsApp.',
        email: 'Sila semak alamat emel.',
        business: 'Sila beritahu nama perniagaan anda.',
        trade: 'Sila pilih jenis perniagaan yang paling hampir.',
        problem: 'Satu atau dua ayat sudah memadai.',
      },
      failed: 'Mesej tidak berjaya dihantar. Sila cuba lagi, atau WhatsApp kami terus.',
      successTitle: 'Diterima.',
      successBody: 'Kami akan WhatsApp anda tidak lama lagi.',
    },
  },

  footer: {
    tagline: 'Sistem milik perniagaan anda.',
    privacy: 'Privasi',
    terms: 'Terma',
    rights: 'Hak cipta terpelihara.',
  },

  sticky: {
    cta: 'WhatsApp kami',
    price: 'Dari RM 499',
  },

  thanks: {
    title: 'Terima kasih | OpsNest',
    heading: 'Diterima.',
    body: 'Butiran anda telah sampai kepada kami. Kami akan WhatsApp anda tidak lama lagi.',
    back: 'Kembali ke laman utama',
  },

  notFound: {
    title: 'Halaman tidak dijumpai | OpsNest',
    heading: 'Halaman ini tiada.',
    body: 'Pautan mungkin lama atau tersalah taip. Semua tentang OpsNest ada di laman utama.',
    back: 'Pergi ke laman utama',
  },
};

export default ms;
