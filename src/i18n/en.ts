/**
 * English copy. The shape of this object is the contract: src/i18n/ms.ts must
 * match it key for key (enforced by the type and by tests/i18n.test.ts).
 *
 * House rules, from the brand guide: sentence case, no exclamation marks, no
 * emoji, no em dashes, English and Malay never mixed in one paragraph.
 */

const en = {
  lang: 'en',
  htmlLang: 'en-MY',
  ogLocale: 'en_MY',

  meta: {
    title: 'OpsNest | Booking, quotation and invoice systems for service businesses',
    description:
      'OpsNest builds booking, quotation and invoice systems inside your own Google account, for aircon, cleaning, pest control and other service businesses in Malaysia. From RM 499, paid once.',
    ogAlt: 'OpsNest. Systems your business owns.',
  },

  a11y: {
    skip: 'Skip to main content',
    menu: 'Menu',
    close: 'Close menu',
    mainNav: 'Main',
    footerNav: 'Footer',
    menuNav: 'Menu links',
    switchTo: 'Baca dalam Bahasa Malaysia',
    home: 'OpsNest home',
  },

  nav: {
    systems: 'Systems',
    pricing: 'Pricing',
    process: 'How it works',
    faq: 'FAQ',
    whatsapp: 'WhatsApp us',
    langShort: 'BM',
    langCurrent: 'EN',
  },

  whatsappDefault: "Hi OpsNest, I'd like to know more about a system for my business.",

  hero: {
    titleLines: ['Stop running', 'your business', 'from chat', 'history.'],
    lead: 'OpsNest builds booking, quotation and invoice systems inside your own Google account, for aircon, cleaning, pest control and other service teams.',
    priceLine: 'From RM 499, paid once. No monthly fee.',
    primary: 'WhatsApp us',
    secondary: 'See sample systems',
    assurances: ['SSM registered', 'You own the system', 'Runs on Google tools you already use'],
    chips: ['New booking', 'Reminder ready', 'Q-2026-014', 'INV-2026-014', 'RM 450.00 paid', 'Job done'],
    scrollCue: 'Scroll to see it work',
    core: { title: 'Today', lines: ['4 jobs booked', '2 quotations sent', 'RM 1,240 collected'] },
    demo: {
      boardTitle: 'Job board',
      day: 'Saturday',
      techA: 'Hafiz',
      techB: 'Wei Jie',
      jobExisting: 'Chemical wash, 2 units',
      jobExistingTime: '9:00 am',
      jobNew: 'General service, 3 units',
      jobTime: '10:00 am',
      jobNewTag: 'New',
      paid: 'Paid',
    },
  },

  trades: [
    'Aircon servicing',
    'Cleaning',
    'Pest control',
    'Plumbing',
    'Electrical',
    'Renovation',
    'Handyman',
    'Car detailing',
    'Laundry pickup',
    'Landscaping',
  ],

  pain: {
    title: 'Where the day leaks',
    lead: 'None of these feel big on their own. Together they cost you jobs, payments and evenings.',
    items: [
      'Bookings buried in WhatsApp, found again when the customer calls to ask where you are.',
      "Quotations typed one by one in Word, with last month's prices.",
      'Not sure who still owes you until you scroll through the bank statement.',
      'Technicians calling to ask for the next address.',
      'Everything lives in your head, so you can never take a day off.',
    ],
    resolve: 'One system catches all of it.',
  },

  story: {
    title: 'Watch one job run itself',
    lead: 'One aircon booking, from the booking form to a paid invoice. Keep scrolling.',
    chapters: [
      {
        title: 'A customer books through your link',
        body: 'Share one booking link on WhatsApp, Facebook or Google. The customer fills it in, and the booking is saved to your sheet.',
      },
      {
        title: 'It lands on the job board',
        body: 'Right day, right technician. Nothing double booked, nothing lost in a chat.',
      },
      {
        title: 'The reminder is ready',
        body: 'The day before, one tap opens WhatsApp with the reminder already written. You press send.',
      },
      {
        title: 'The quotation becomes the invoice',
        body: 'A branded quotation in seconds. When the job is done, it turns into the invoice.',
      },
      {
        title: 'The payment is tracked',
        body: 'Mark it paid and your dashboard updates: collected, pending and overdue, always current.',
      },
    ],
    form: {
      title: 'Book a service',
      service: 'Service',
      serviceValue: 'General service, 3 units',
      date: 'Date',
      dateValue: 'Sat 12 Dec, 10:00 am',
      name: 'Name',
      submit: 'Book now',
      saved: 'Saved to your bookings sheet',
    },
    reminder: 'Hi, a reminder of your general service, 3 units, this Saturday at 10:00 am. See you then.',
    reminderReady: 'Reminder ready',
    openWhatsApp: 'Open in WhatsApp',
    paymentLabel: 'Marked as paid',
    monthLabel: 'Collected this month',
    stepLabel: 'Step',
  },

  systems: {
    title: 'Three systems we build most often',
    lead: 'Layouts of systems we build in Google Sheets and Apps Script, shown with sample data. Customer details are redacted.',
    proof: 'The same quoting, invoicing and tracking systems we use to run our own operations.',
    sample: 'Sample data',
    redacted: 'Redacted',
    tabsLabel: 'Sample systems',
    items: [
      {
        id: 'bookings',
        tab: 'Bookings',
        name: 'Booking and job board',
        summary:
          'Customers book through a link. Each job lands on the right day and technician, and the reminder is one tap away.',
        points: [
          'A booking form your customers fill in themselves',
          'Week view per technician, so nobody is double booked',
          'Reminder written for you the day before, one tap to open in WhatsApp',
          'Job notes and photos saved with each booking',
        ],
      },
      {
        id: 'quotes',
        tab: 'Quotes and invoices',
        name: 'Quotation and invoice generator',
        summary:
          'Pick the customer and the items. A branded PDF quotation is ready in seconds, and becomes an invoice when the job is done.',
        points: [
          'Your logo, your price list, your terms',
          'Running numbers that never repeat',
          'Turn a quotation into an invoice in one click',
          'PDF saved to Google Drive, ready for WhatsApp or email',
        ],
      },
      {
        id: 'dashboard',
        tab: 'Dashboard',
        name: 'Owner dashboard',
        summary:
          'This month at a glance: jobs done, money collected and who still owes you.',
        points: [
          'Collected and outstanding, updated as you work',
          'Overdue invoices flagged with a reminder ready to send',
          'Busiest days and services, so you can plan staff',
          'Opens on your phone, nothing to install',
        ],
      },
    ],
    mock: {
      board: {
        title: 'Job board',
        week: 'Week 49',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        techs: ['Hafiz', 'Wei Jie', 'Kumar'],
        jobs: [
          'General service',
          'Chemical wash',
          'Gas top up',
          'Installation',
          'Leak check',
          'General service',
          'Chemical wash',
          'Repair visit',
        ],
        incoming: 'New booking from form',
        incomingJob: 'General service, 3 units',
        remind: 'Send reminder',
      },
      quote: {
        sheetTitle: 'Quotations',
        cols: ['No.', 'Customer', 'Total', 'Status'],
        statuses: ['Paid', 'Sent', 'Draft'],
        docQuote: 'Quotation',
        docInvoice: 'Invoice',
        billTo: 'Bill to',
        date: 'Date',
        valid: 'Valid',
        validValue: '14 days',
        due: 'Due',
        dueValue: '7 days',
        item: 'Item',
        qty: 'Qty',
        amount: 'Amount',
        lines: ['General service, wall mounted', 'Chemical wash, 1.0 hp', 'Transport'],
        total: 'Total',
        convert: 'Convert to invoice',
        converted: 'Invoice created',
        yourCompany: 'Your Company Sdn Bhd',
      },
      dash: {
        title: 'December',
        jobs: 'Jobs done',
        collected: 'Collected',
        outstanding: 'Outstanding',
        overdue: 'Overdue',
        overdueUnit: 'invoices',
        byDay: 'Jobs by day',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        topServices: 'Top services',
        services: ['General service', 'Chemical wash', 'Repair visit'],
        remind: 'Remind',
      },
    },
  },

  plan: {
    title: 'Plan your system in under a minute',
    lead: 'Pick what you want off your plate. We turn your answers into a WhatsApp message, so all you do is press send.',
    tradeQ: 'What kind of work do you do?',
    teamQ: 'How many people are on your team?',
    teamOptions: ['Just me', '2 to 5', '6 to 15', 'More than 15'],
    needsQ: 'What should run itself?',
    needsHint: 'Choose as many as you like.',
    needs: [
      'Customer bookings',
      'Technician schedule',
      'Quotations',
      'Invoices and receipts',
      'Payment follow-up',
      'Job photos and reports',
      'Customer records',
      'Owner dashboard',
    ],
    preview: 'Your message',
    send: 'Send on WhatsApp',
    note: 'Projects start from RM 499. You get a fixed quote after a short call.',
    message: {
      intro: "Hi OpsNest, I'd like a system for my business.",
      tradeLabel: 'Business',
      teamLabel: 'Team size',
      needsLabel: 'I want help with',
      outro: 'Can we arrange a short call?',
    },
    otherTrade: 'Something else',
  },

  process: {
    title: 'How it works',
    lead: 'Five steps from first message to a system you own. You know the price before any work starts.',
    steps: [
      {
        title: 'Send us a WhatsApp',
        body: 'Tell us how your jobs run today. A voice note is fine.',
      },
      {
        title: 'Short call, no obligation',
        body: 'We map your workflow together and tell you honestly whether a system will help. If it will not, we say so.',
      },
      {
        title: 'Fixed quote, then we build',
        body: 'You get the price and the timeline before work starts. Everything is built inside your own Google account.',
      },
      {
        title: 'Test it on real jobs',
        body: 'Your team uses it on real bookings and real customers. We adjust it until it fits how you work.',
      },
      {
        title: 'Handover. It is yours.',
        body: 'Full access, a video walkthrough and a written guide. No monthly fee to keep it running.',
      },
    ],
  },

  pricing: {
    title: 'One price. Paid once.',
    from: 'From',
    amount: 'RM 499',
    per: 'per system, based on scope',
    lead: 'A single tool, like a quotation generator, starts from RM 499. Connected systems cost more because they do more. You get a fixed quote before work starts.',
    includedTitle: 'Every project includes',
    included: [
      'Built inside your own Google account',
      'Full ownership and admin access',
      'Video walkthrough and written guide',
      'Adjustments while your team tests it',
      'No monthly fee to OpsNest',
    ],
    factorsTitle: 'What changes the price',
    factors: [
      'How many steps of your workflow we connect, for example booking, quotation, invoice and payment reminder',
      'How many people use it',
      'Automations such as reminders and emails',
      'Bringing in your existing records',
    ],
    extras:
      'Everything runs on Google tools you already have: Sheets, Forms, Gmail, Calendar, Drive and Apps Script. No paid third-party services, so there is nothing new to pay for every month.',
    honest:
      'The honest part: systems can run on a free Google account. If you choose to pay for Google Workspace, that fee goes to Google, not to us.',
    cta: 'Get my fixed quote',
    ctaMessage: "Hi OpsNest, I'd like a fixed quote for a system for my business.",
  },

  about: {
    title: 'About OpsNest',
    visionLabel: 'Our vision',
    vision: 'A world where anyone can run a business, because the busywork runs itself.',
    missionLabel: 'Our mission',
    mission:
      'Every day, we find the repetitive work inside service businesses and turn it into systems they own, built in the tools they already use.',
    storyLabel: 'Why OpsNest exists',
    story:
      'OpsNest started with something we kept seeing: good service businesses losing jobs, payments and evenings, not to bad work, but to admin buried in WhatsApp chats and spreadsheets.',
    body: 'OpsNest is a Malaysian studio that builds operations systems for service businesses. We work inside the Google tools you already use, so there is nothing new to subscribe to, and nothing switches off if we part ways.',
    principles: [
      {
        title: 'You own it',
        body: 'The system lives in your Google account. You hold the keys, not us.',
      },
      {
        title: 'Built around your day',
        body: 'We start from how your team already works, then take out the repeated steps.',
      },
      {
        title: 'Plain answers',
        body: 'If software is not the fix, we tell you. If something costs extra, you hear it before you pay.',
      },
    ],
    registered: 'Registered in Malaysia',
    ssmLabel: 'SSM registration',
  },

  faq: {
    title: 'Questions owners ask',
    items: [
      {
        q: 'Do I need to know anything about tech?',
        a: 'No. Tell us what is slowing you down in your own words. We handle the setup and show your team how to use it.',
      },
      {
        q: 'Is there a monthly fee?',
        a: 'Not to OpsNest. You pay once for the build. If your system uses a paid service such as Google Workspace, the provider bills you directly, and we tell you before you commit.',
      },
      {
        q: 'Do I need Google Workspace?',
        a: 'No. Systems can run on a free Google account. Workspace adds a business email address and higher sending limits, which helps once you grow.',
      },
      {
        q: 'Can my technicians use it on their phones?',
        a: 'Yes. They open a link in their phone browser to see their jobs, update the status and upload photos. There is no app to install.',
      },
      {
        q: 'Can it send WhatsApp messages automatically?',
        a: 'Not by itself. It writes each message for you and opens WhatsApp with one tap, ready for you to press send. Fully automatic WhatsApp sending needs a paid service, which we do not use, so you have no extra running costs. Emails can go out automatically through Gmail.',
      },
      {
        q: 'What about my existing Excel or Google Sheets?',
        a: 'We can bring your existing records in, so you start with your customer list, prices and history already in place.',
      },
      {
        q: 'What if something breaks after handover?',
        a: 'You own the system and its guide, so anyone can work on it. If you want us to fix it, we do it as a one-off job, with no contract.',
      },
      {
        q: 'How long does a project take?',
        a: 'It depends on the scope. Your quote includes a fixed timeline, agreed before work starts.',
      },
    ],
  },

  contact: {
    title: 'Tell us what should run itself.',
    lead: 'Send a WhatsApp and a person replies, not a bot. No obligation and no sales sequence.',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'Start the chat',
    emailLabel: 'Email',
    formToggle: 'Prefer a form? Leave your details instead.',
    form: {
      name: 'Your name',
      phone: 'WhatsApp number',
      phonePlaceholder: '012-345 6789',
      email: 'Email',
      optional: 'Optional',
      business: 'Business name',
      trade: 'Type of business',
      tradePlaceholder: 'Choose one',
      problem: 'What would you like to stop doing by hand?',
      problemPlaceholder:
        'For example: we take bookings on WhatsApp and lose track of who is coming on which day.',
      submit: 'Send my details',
      sending: 'Sending',
      privacy: 'We use your details only to reply to you.',
      privacyLink: 'Privacy notice',
      errors: {
        name: 'Please tell us your name.',
        phone: 'Please enter a phone number we can WhatsApp.',
        email: 'Please check the email address.',
        business: 'Please tell us your business name.',
        trade: 'Please choose the closest type of business.',
        problem: 'A sentence or two is enough.',
      },
      failed: 'That did not send. Please try again, or WhatsApp us directly.',
      successTitle: 'Got it.',
      successBody: 'We will WhatsApp you soon.',
    },
  },

  footer: {
    tagline: 'Systems your business owns.',
    privacy: 'Privacy',
    terms: 'Terms',
    rights: 'All rights reserved.',
  },

  sticky: {
    cta: 'WhatsApp us',
    price: 'From RM 499',
  },

  thanks: {
    title: 'Thank you | OpsNest',
    heading: 'Got it.',
    body: 'Your details reached us. We will WhatsApp you soon.',
    back: 'Back to the home page',
  },

  notFound: {
    title: 'Page not found | OpsNest',
    heading: 'This page is not here.',
    body: 'The link may be old or mistyped. Everything OpsNest does is on the home page.',
    back: 'Go to the home page',
  },
};

export type Dict = typeof en;
export default en;
