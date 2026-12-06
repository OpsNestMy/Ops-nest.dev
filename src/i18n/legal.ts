/**
 * Privacy notice and terms of use, in both languages.
 *
 * Each document is a list of sections; a section body is a list of
 * paragraphs or, when `list` is set, bullet items. Keep facts (entity name,
 * registration, email) in src/consts.ts and reference them through the
 * placeholders {legal}, {ssm}, {email} and {domain}, filled in by the page.
 */
import type { Lang } from '../consts';

export interface LegalSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDoc {
  title: string;
  metaTitle: string;
  description: string;
  updatedLabel: string;
  updated: string;
  sections: LegalSection[];
}

const privacy: Record<Lang, LegalDoc> = {
  en: {
    title: 'Privacy notice',
    metaTitle: 'Privacy notice | OpsNest',
    description: 'How OpsNest handles the information you send through this website, WhatsApp or email.',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    sections: [
      {
        paragraphs: [
          'This notice explains what happens to the information you share with {legal} (SSM {ssm}) through {domain}, by WhatsApp or by email. We handle personal data in line with the Personal Data Protection Act 2010 of Malaysia.',
        ],
      },
      {
        heading: 'What we collect',
        paragraphs: [
          'From the form on this site: your name, WhatsApp number, email address if you give one, business name, type of business, and what you tell us about your work. The form also records when the page loaded, which we use only to filter out automated spam.',
          'If you contact us by WhatsApp or email, we receive the messages you send.',
        ],
      },
      {
        heading: 'Why we collect it',
        list: [
          'To reply to you.',
          'To understand your workflow well enough to tell you whether we can help.',
          'To prepare a quotation if you ask for one.',
        ],
        paragraphs: ['We do not add you to a marketing list, and we do not sell or rent your information to anyone.'],
      },
      {
        heading: 'Where it goes',
        paragraphs: [
          'Form submissions are delivered by email to {email}. Our hosting provider (Cloudflare) and an email delivery provider process the message to deliver it, under their own terms. Messages you send on WhatsApp are carried by WhatsApp under its own terms.',
        ],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [
          'This site sets no cookies and runs no advertising trackers. We use Cloudflare Web Analytics, which counts visits in aggregate without cookies and without identifying you.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'We keep your messages while we are talking and for a reasonable period afterwards for business records. You can ask us to delete them at any time.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can ask what information we hold about you, ask us to correct it, or ask us to delete it. Email {email} and we will handle it directly.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['If this notice changes, the date at the top of the page changes with it.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['Questions about this notice: {email}.'],
      },
    ],
  },
  ms: {
    title: 'Notis privasi',
    metaTitle: 'Notis privasi | OpsNest',
    description: 'Cara OpsNest mengendalikan maklumat yang anda hantar melalui laman web ini, WhatsApp atau emel.',
    updatedLabel: 'Kemas kini terakhir',
    updated: 'Disember 2026',
    sections: [
      {
        paragraphs: [
          'Notis ini menerangkan apa yang berlaku kepada maklumat yang anda kongsi dengan {legal} (SSM {ssm}) melalui {domain}, WhatsApp atau emel. Kami mengendalikan data peribadi selaras dengan Akta Perlindungan Data Peribadi 2010 Malaysia.',
        ],
      },
      {
        heading: 'Apa yang kami kumpul',
        paragraphs: [
          'Daripada borang di laman ini: nama anda, nombor WhatsApp, alamat emel jika diberikan, nama perniagaan, jenis perniagaan, dan apa yang anda ceritakan tentang kerja anda. Borang ini juga merekod masa halaman dimuatkan, yang kami guna hanya untuk menapis spam automatik.',
          'Jika anda menghubungi kami melalui WhatsApp atau emel, kami menerima mesej yang anda hantar.',
        ],
      },
      {
        heading: 'Mengapa kami mengumpulnya',
        list: [
          'Untuk membalas anda.',
          'Untuk memahami aliran kerja anda supaya kami boleh beritahu sama ada kami dapat membantu.',
          'Untuk menyediakan sebut harga jika anda memintanya.',
        ],
        paragraphs: ['Kami tidak memasukkan anda ke dalam senarai pemasaran, dan kami tidak menjual atau menyewakan maklumat anda kepada sesiapa.'],
      },
      {
        heading: 'Ke mana ia pergi',
        paragraphs: [
          'Borang yang dihantar disampaikan melalui emel ke {email}. Penyedia hos kami (Cloudflare) dan penyedia penghantaran emel memproses mesej itu untuk menyampaikannya, tertakluk kepada terma mereka sendiri. Mesej yang anda hantar di WhatsApp dibawa oleh WhatsApp tertakluk kepada termanya sendiri.',
        ],
      },
      {
        heading: 'Kuki dan analitik',
        paragraphs: [
          'Laman ini tidak menetapkan kuki dan tidak menjalankan penjejak pengiklanan. Kami menggunakan Cloudflare Web Analytics, yang mengira lawatan secara agregat tanpa kuki dan tanpa mengenal pasti anda.',
        ],
      },
      {
        heading: 'Berapa lama kami menyimpannya',
        paragraphs: [
          'Kami menyimpan mesej anda sepanjang perbualan dan untuk tempoh munasabah selepasnya bagi rekod perniagaan. Anda boleh meminta kami memadamkannya pada bila-bila masa.',
        ],
      },
      {
        heading: 'Pilihan anda',
        paragraphs: [
          'Anda boleh bertanya maklumat apa yang kami simpan tentang anda, meminta kami membetulkannya, atau meminta kami memadamkannya. Emel {email} dan kami akan uruskannya terus.',
        ],
      },
      {
        heading: 'Perubahan',
        paragraphs: ['Jika notis ini berubah, tarikh di bahagian atas halaman turut berubah.'],
      },
      {
        heading: 'Hubungi',
        paragraphs: ['Soalan tentang notis ini: {email}.'],
      },
    ],
  },
};

const terms: Record<Lang, LegalDoc> = {
  en: {
    title: 'Terms of use',
    metaTitle: 'Terms of use | OpsNest',
    description: 'The terms that apply to the OpsNest website and the information published on it.',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    sections: [
      {
        paragraphs: [
          'These terms cover the use of {domain}, operated by {legal} (SSM {ssm}). They do not govern client projects, which are covered by a separate written agreement made before any work begins.',
        ],
      },
      {
        heading: 'About this website',
        paragraphs: [
          'This site describes the services OpsNest offers. Everything on it is general information. It is not a quotation, a proposal or a promise of a particular result.',
          'The sample systems shown on this site use made-up data. Any resemblance to a real business or person is coincidental.',
        ],
      },
      {
        heading: 'Prices',
        paragraphs: [
          'Prices shown as "from RM 499" are starting prices. The price for your project is the one in your written quotation, agreed before work starts.',
        ],
      },
      {
        heading: 'Enquiries',
        paragraphs: [
          'Sending an enquiry does not create a contract or a client relationship. It starts a conversation. We may decline work, and you are free to walk away at any point before an agreement is made.',
        ],
      },
      {
        heading: 'Ownership and handover',
        paragraphs: [
          'Ownership of what we build, access to accounts, handover, support and payment terms are set out in the written agreement for each project.',
          'What this site says about ownership and about having no monthly OpsNest fee describes how we work. The project agreement is what gives it effect.',
        ],
      },
      {
        heading: 'Third-party services',
        paragraphs: [
          'A system may rely on third-party services such as Google Workspace or WhatsApp. Those providers set their own prices, availability and terms, which can change. We tell you which ones a system depends on before you commit, but we do not control them.',
        ],
      },
      {
        heading: 'Accuracy and availability',
        paragraphs: [
          'We keep this site accurate and current, but we do not promise that it is free of errors or always available. Content may change without notice.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The OpsNest name, logo, and the text and design of this site belong to {legal}. Please do not reproduce them without permission.',
        ],
      },
      {
        heading: 'Liability',
        paragraphs: [
          'To the extent the law allows, OpsNest is not liable for loss arising from reliance on the general information on this website. Liability for delivered work is dealt with in the project agreement.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: ['These terms are governed by the laws of Malaysia.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['Questions about these terms: {email}.'],
      },
    ],
  },
  ms: {
    title: 'Terma penggunaan',
    metaTitle: 'Terma penggunaan | OpsNest',
    description: 'Terma yang terpakai kepada laman web OpsNest dan maklumat yang diterbitkan di dalamnya.',
    updatedLabel: 'Kemas kini terakhir',
    updated: 'Disember 2026',
    sections: [
      {
        paragraphs: [
          'Terma ini meliputi penggunaan {domain}, yang dikendalikan oleh {legal} (SSM {ssm}). Terma ini tidak mengawal projek pelanggan, yang diliputi oleh perjanjian bertulis berasingan sebelum sebarang kerja bermula.',
        ],
      },
      {
        heading: 'Tentang laman web ini',
        paragraphs: [
          'Laman ini menerangkan perkhidmatan yang ditawarkan oleh OpsNest. Semua kandungannya ialah maklumat am. Ia bukan sebut harga, cadangan atau janji hasil tertentu.',
          'Contoh sistem yang ditunjukkan di laman ini menggunakan data rekaan. Sebarang persamaan dengan perniagaan atau individu sebenar adalah kebetulan.',
        ],
      },
      {
        heading: 'Harga',
        paragraphs: [
          'Harga yang ditunjukkan sebagai "dari RM 499" ialah harga permulaan. Harga projek anda ialah harga dalam sebut harga bertulis anda, yang dipersetujui sebelum kerja bermula.',
        ],
      },
      {
        heading: 'Pertanyaan',
        paragraphs: [
          'Menghantar pertanyaan tidak mewujudkan kontrak atau hubungan pelanggan. Ia memulakan perbualan. Kami boleh menolak kerja, dan anda bebas untuk berhenti pada bila-bila masa sebelum perjanjian dibuat.',
        ],
      },
      {
        heading: 'Pemilikan dan serahan',
        paragraphs: [
          'Pemilikan apa yang kami bina, akses kepada akaun, serahan, sokongan dan terma pembayaran ditetapkan dalam perjanjian bertulis bagi setiap projek.',
          'Apa yang laman ini nyatakan tentang pemilikan dan tiada yuran bulanan OpsNest menerangkan cara kami bekerja. Perjanjian projek yang menguatkuasakannya.',
        ],
      },
      {
        heading: 'Perkhidmatan pihak ketiga',
        paragraphs: [
          'Sesebuah sistem mungkin bergantung pada perkhidmatan pihak ketiga seperti Google Workspace atau WhatsApp. Pembekal tersebut menetapkan harga, ketersediaan dan terma mereka sendiri, yang boleh berubah. Kami memberitahu anda perkhidmatan mana yang digunakan sebelum anda bersetuju, tetapi kami tidak mengawalnya.',
        ],
      },
      {
        heading: 'Ketepatan dan ketersediaan',
        paragraphs: [
          'Kami memastikan laman ini tepat dan terkini, tetapi kami tidak menjanjikan bahawa ia bebas daripada kesilapan atau sentiasa tersedia. Kandungan boleh berubah tanpa notis.',
        ],
      },
      {
        heading: 'Harta intelek',
        paragraphs: [
          'Nama OpsNest, logo, serta teks dan reka bentuk laman ini adalah milik {legal}. Sila jangan menghasilkan semula tanpa kebenaran.',
        ],
      },
      {
        heading: 'Liabiliti',
        paragraphs: [
          'Setakat yang dibenarkan oleh undang-undang, OpsNest tidak bertanggungjawab atas kerugian akibat bergantung pada maklumat am di laman web ini. Liabiliti bagi kerja yang diserahkan ditangani dalam perjanjian projek.',
        ],
      },
      {
        heading: 'Undang-undang yang terpakai',
        paragraphs: ['Terma ini tertakluk kepada undang-undang Malaysia.'],
      },
      {
        heading: 'Hubungi',
        paragraphs: ['Soalan tentang terma ini: {email}.'],
      },
    ],
  },
};

export const LEGAL = { privacy, terms };
