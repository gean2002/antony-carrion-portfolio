export type Language = 'it' | 'es';

export interface ServiceItem {
  id: string;
  index: string;
  icon: 'code' | 'layout' | 'cart' | 'support';
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  metricBadge: string;
  year: string;
  duration: string;
  client: string;
  results: string;
  previewType:
    | 'pietranova'
    | 'sushi'
    | 'chickencup'
    | 'olbia'
    | 'barber'
    | 'moretti'
    | 'rinaldi';
  liveUrl: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  filterGroup: 'hospitality' | 'food' | 'services';
  featured: boolean;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
  duration: string;
  details: string;
}

export interface TechItem {
  id: string;
  name: string;
  role: string;
  iconType:
    | 'html'
    | 'css'
    | 'js'
    | 'nextjs'
    | 'tailwind'
    | 'shopify'
    | 'stitch'
    | 'google-calendar';
}

export interface FaqItem {
  index: string;
  q: string;
  a: string;
}

export interface ScrubberBeat {
  index: string;
  kicker: string;
  title: string;
  body: string;
  at: number;
}

export interface ContactInfo {
  whatsapp: string;
  whatsappNumber: string;
  whatsappUrl: string;
  phone: string;
  phoneUrl: string;
  email: string;
  location: string;
}

export interface PortfolioLocaleData {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  locationLabel: string;
  availability: string;
  hero: {
    pill: string;
    title: string;
    roleLead: string;
    roleItalic: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustMetrics: string[];
  };
  scrubber: {
    label: string;
    beats: ScrubberBeat[];
  };
  about: {
    sectionTitle: string;
    headline: string;
    bio: string[];
    eduTitle: string;
    eduName: string;
    eduDesc: string;
    principles: { title: string; desc: string }[];
    whatYouGetTitle: string;
    guarantees: string[];
    storyCta: string;
    openTo: string;
    discussBtn: string;
    stats: { value: string; label: string; sub: string }[];
  };
  servicesSection: {
    sectionTitle: string;
    subtitle: string;
    requestServiceLabel: string;
    deliverablesLabel: string;
  };
  services: ServiceItem[];
  portfolioSection: {
    sectionTitle: string;
    featuredTitle: string;
    featuredSubtitle: string;
    archiveTitle: string;
    archiveSubtitle: string;
    archiveToggleOpen: string;
    archiveToggleClose: string;
    viewLive: string;
    openSheet: string;
    filters: {
      all: string;
      hospitality: string;
      food: string;
      services: string;
    };
    modal: {
      resultLabel: string;
      clientLabel: string;
      durationLabel: string;
      warrantyLabel: string;
      warrantyValue: string;
      pagespeedLabel: string;
      pagespeedValue: string;
      stackLabel: string;
      ctaTitle: string;
      ctaSub: string;
      openLive: string;
      requestSimilar: string;
    };
  };
  projects: ProjectItem[];
  processSection: {
    sectionTitle: string;
    subtitle: string;
    steps: ProcessStepItem[];
  };
  techAndCta: {
    techTitle: string;
    techSubtitle: string;
    ctaTitleLead: string;
    ctaTitleAccent: string;
    ctaDesc: string;
    ctaButton: string;
    ctaGuarantee: string;
    ctaImageAlt: string;
  };
  faqSection: {
    sectionTitle: string;
    subtitle: string;
    items: FaqItem[];
  };
  contactsSection: {
    sectionTitle: string;
    headline: string;
    headlineAccent: string;
    subtitle: string;
    cityLabel: string;
    guarantees: string[];
    quickWaTitle: string;
    quickWaDesc: string;
    quickWaBtn: string;
  };
  form: {
    title: string;
    subtitle: string;
    stepLabels: string[];
    nextStep: string;
    prevStep: string;
    fullName: string;
    fullNamePlaceholder: string;
    fullNameHelper: string;
    activityCity: string;
    activityCityPlaceholder: string;
    activityCityHelper: string;
    email: string;
    emailPlaceholder: string;
    emailHelper: string;
    phone: string;
    phonePlaceholder: string;
    phoneHelper: string;
    interestsTitle: string;
    interestsHint: string;
    interests: { id: string; label: string }[];
    hasSite: string;
    hasSitePlaceholder: string;
    hasSiteHelper: string;
    mainGoal: string;
    mainGoalPlaceholder: string;
    mainGoalHelper: string;
    optionalToggle: string;
    optionalLabel: string;
    businessName: string;
    businessNamePlaceholder: string;
    instagram: string;
    instagramPlaceholder: string;
    uploadLabel: string;
    uploadHint: string;
    uploadSelected: string;
    uploadRemove: string;
    uploadOrLink: string;
    logoLinkPlaceholder: string;
    privacyPre: string;
    privacyLink: string;
    privacyPost: string;
    submit: string;
    submitting: string;
    reassurance: string;
    requiredReminder: string;
    whatsappFallbackBtn: string;
    successTitle: string;
    successThanks: string;
    successDesc: string;
    sendAnother: string;
    close: string;
    errors: {
      required: string;
      email: string;
      phone: string;
      fileSize: string;
      spam: string;
      tooFast: string;
      cooldown: string;
      network: string;
      privacy: string;
    };
  };
  nav: {
    about: string;
    services: string;
    projects: string;
    process: string;
    faq: string;
    contact: string;
    quoteBtn: string;
    menuAria: string;
    homeAria: string;
  };
  footer: {
    rights: string;
    privacy: string;
    cookies: string;
    preferences: string;
    backToTop: string;
  };
  cookie: {
    title: string;
    text: string;
    readPolicy: string;
    acceptAll: string;
    rejectAll: string;
    customize: string;
    save: string;
    necessary: string;
    necessaryDesc: string;
    analytics: string;
    analyticsDesc: string;
    alwaysActive: string;
    close: string;
    lastUpdate: string;
  };
  whatsapp: {
    tooltip: string;
    aria: string;
  };
  contacts: ContactInfo;
  technologies: TechItem[];
}

const SHARED_CONTACTS = {
  whatsapp: '+39 345 418 4481',
  whatsappNumber: '393454184481',
  phone: '+39 345 418 4481',
  phoneUrl: 'tel:+393454184481',
  email: 'antonycarrion.dev@gmail.com',
};

export const ASSETS = {
  heroPortrait: { src: '/hero-cyberpunk.jpg', width: 1466, height: 1073 },
  aboutVideo: { src: '/video2.mp4' },
  ctaVolcanic: { src: '/cta-traveler.jpg', width: 1024, height: 686 },
  contactLaptop: { src: '/contact-laptop.jpg', width: 1024, height: 506 },
  logo: { src: '/logo-full.png', width: 376, height: 74 },
} as const;

export const TECHNOLOGIES: TechItem[] = [
  { id: 't1', name: 'HTML5', role: 'Semantica & Accessibilità', iconType: 'html' },
  { id: 't2', name: 'CSS3', role: 'Layout & Scroll Motion', iconType: 'css' },
  { id: 't3', name: 'JavaScript', role: 'Interattività & Logica', iconType: 'js' },
  { id: 't4', name: 'Next.js / React', role: 'App veloci & SSR', iconType: 'nextjs' },
  { id: 't5', name: 'Tailwind CSS', role: 'Design System', iconType: 'tailwind' },
  { id: 't6', name: 'Shopify', role: 'E-Commerce', iconType: 'shopify' },
  { id: 't7', name: 'Stitch', role: 'Prototipazione UI', iconType: 'stitch' },
  { id: 't8', name: 'Google Calendar', role: 'Booking 24/7', iconType: 'google-calendar' },
];

export const PORTFOLIO_CONTENT: Record<Language, PortfolioLocaleData> = {
  it: {
    name: 'ANTONY CARRION',
    firstName: 'ANTONY',
    lastName: 'CARRION',
    role: 'Web Designer & Vibe Coder',
    locationLabel: 'Torino / Remoto',
    availability: 'DISPONIBILE PER NUOVI PROGETTI',
    hero: {
      pill: 'DISPONIBILE PER NUOVI PROGETTI · TORINO / REMOTO',
      title: 'ANTONY CARRION',
      roleLead: 'Web Designer &',
      roleItalic: 'Vibe Coder',
      subtitle:
        'Progetto siti web ed e-commerce su misura da zero: codice leggero, tempi di caricamento rapidi e struttura pensata per portare nuovi contatti e prenotazioni.',
      primaryCta: 'Richiedi Preventivo Gratuito',
      secondaryCta: 'Esplora i 7 Progetti',
      trustMetrics: ['< 0.8s Load', 'Risposta < 24h', '100% Su Misura'],
    },
    scrubber: {
      label: 'ARCHITETTURA DEL METODO',
      beats: [
        {
          index: '01 / DESIGN DIRECTION',
          kicker: '01 / DESIGN DIRECTION',
          title: 'Estetica magnetica, zero template preconfezionati.',
          body: 'Ogni pagina parte dal posizionamento reale dell’attività: gerarchia visiva netta, tipografia editoriale e ritmo pensato per distinguersi.',
          at: 0.15,
        },
        {
          index: '02 / VIBE CODING ENGINE',
          kicker: '02 / VIBE CODING ENGINE',
          title: 'Codice moderno Next.js & Tailwind, caricamento < 0.8s.',
          body: 'Niente temi appesantiti o plugin superflui: componenti puliti, animazioni a 60fps su GPU e punteggi PageSpeed 95+ su mobile.',
          at: 0.5,
        },
        {
          index: '03 / CONVERSION FIRST',
          kicker: '03 / CONVERSION FIRST',
          title: 'Ogni animazione guida l’utente verso il contatto.',
          body: 'Architettura costruita intorno all’azione finale: prenotazioni dirette, carrelli rapidi e moduli preventivo chiari senza attriti.',
          at: 0.82,
        },
      ],
    },
    about: {
      sectionTitle: 'Chi Sono',
      headline: 'Ingegneria moderna e direzione visiva da Torino.',
      bio: [
        'Sono Antony Carrion, Web Designer e Vibe Coder freelance con base a Torino. Lavoro con clienti in tutta Italia e all’estero.',
        'Mi sono diplomato all’Istituto Superiore Ettore Majorana di Grugliasco, costruendo basi tecniche solide in logica, progettazione e informatica.',
        'Oggi realizzo siti vetrina, landing page ad alta conversione e negozi online su misura, unendo codice moderno, velocità reale e cura visiva.',
      ],
      eduTitle: 'Formazione & Diploma',
      eduName: 'Istituto Superiore Ettore Majorana di Grugliasco',
      eduDesc:
        'Percorso tecnico superiore orientato a logica, progettazione e informatica: una base concreta per affrontare sviluppo frontend, backend e integrazioni con metodo.',
      principles: [
        {
          title: 'Codice Pulito',
          desc: 'Markup semantico, separazione chiara della logica e nessuna libreria superflua.',
        },
        {
          title: 'Velocità & SEO',
          desc: 'Caricamenti sotto 1.2 secondi, PageSpeed 95+ e struttura pronta per i motori di ricerca.',
        },
        {
          title: 'Scadenze Certe',
          desc: 'Calendario concordato per ogni fase, aggiornamenti costanti e consegna puntuale.',
        },
      ],
      whatYouGetTitle: 'Cosa include ogni progetto',
      guarantees: [
        'Adattamento completo su smartphone, tablet e desktop',
        'Ottimizzazione SEO tecnica e dati strutturati',
        'Integrazione form, WhatsApp e prenotazioni automatiche',
        '30 giorni di supporto tecnico gratuito dopo il lancio',
      ],
      storyCta: 'Leggi formazione e garanzie',
      openTo: 'Aperto a nuovi progetti commerciali',
      discussBtn: 'Parliamo del tuo progetto',
      stats: [
        { value: '2+', label: 'anni di attività', sub: 'pratica commerciale continua' },
        { value: '10+', label: 'progetti consegnati', sub: 'da landing page a e-commerce' },
        { value: '100%', label: 'codice su misura', sub: 'zero template preconfezionati' },
      ],
    },
    servicesSection: {
      sectionTitle: 'Servizi',
      subtitle: 'Quattro aree operative chiare: clicca su una riga per aprire deliverable, stack e richiedere una stima.',
      requestServiceLabel: 'Richiedi preventivo per questo servizio',
      deliverablesLabel: 'Cosa include',
    },
    services: [
      {
        id: 'web-dev',
        index: '01',
        icon: 'code',
        title: 'Sviluppo Siti Web',
        summary: 'Da landing page eleganti a negozi e portali ad alto traffico.',
        description:
          'Creazione di siti su misura di qualsiasi complessità: dalle landing page per acquisizione contatti ai siti aziendali multi-pagina.',
        deliverables: [
          'Codice semantico pulito e leggero',
          'Velocità di caricamento (PageSpeed 95+)',
          'Struttura e meta tag ottimizzati per la SEO',
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'markup',
        index: '02',
        icon: 'layout',
        title: 'Impaginazione',
        summary: 'Adattiva e cross-browser pixel-perfect da Figma, PSD, XD.',
        description:
          'Traduzione fedele di layout grafici Figma, Photoshop o Adobe XD in interfacce reattive, accessibili e fluide su ogni browser.',
        deliverables: [
          'Adattamento mobile per tutti gli schermi',
          'Micro-animazioni e transizioni fluide a 60fps',
          'Compatibilità verificata sui browser moderni',
        ],
        stack: ['HTML5', 'CSS3', 'Responsive Grid', 'WCAG AA'],
      },
      {
        id: 'ecommerce',
        index: '03',
        icon: 'cart',
        title: 'Negozi Online',
        summary: 'Shopify, CMS e framework moderni con catalogo ottimizzato.',
        description:
          'Sviluppo di e-commerce completi su Shopify o stack React/Next.js con navigazione rapida, schede prodotto chiare e checkout diretto.',
        deliverables: [
          'Integrazione pagamenti online sicuri',
          'Carrello veloce e filtri prodotto intuitivi',
          'Pannello ordinato per gestire cataloghi e ordini',
        ],
        stack: ['Shopify', 'Liquid', 'Stripe / PayPal', 'Headless UI'],
      },
      {
        id: 'support',
        index: '04',
        icon: 'support',
        title: 'Supporto e Miglioramento',
        summary: 'Ottimizzazione velocità, bug fixing ed evolutiva su siti esistenti.',
        description:
          'Interventi mirati su siti già pubblicati per risolvere blocchi tecnici, accelerare il caricamento e aggiungere nuove funzioni.',
        deliverables: [
          'Ottimizzazione tempi di caricamento e Core Web Vitals',
          'Aggiornamento moduli e messa in sicurezza',
          'Sviluppo di nuove sezioni o integrazioni',
        ],
        stack: ['Audit Performance', 'Security Hardening', 'Refactoring'],
      },
    ],
    portfolioSection: {
      sectionTitle: 'Portfolio Selezionato',
      featuredTitle: 'Progetti in Evidenza',
      featuredSubtitle:
        'Tre piattaforme reali pubblicate in produzione su Vercel. Scorri per ispezionarle o apri la versione live.',
      archiveTitle: 'Archivio Completo · 7 Siti in Produzione',
      archiveSubtitle:
        'Esplora tutti i 7 progetti realizzati: ospitalità di lusso, ristorazione e studi professionali.',
      archiveToggleOpen: 'Mostra tutti i 7 progetti',
      archiveToggleClose: 'Comprimi archivio',
      viewLive: 'Vedi Live',
      openSheet: 'Scheda tecnica',
      filters: {
        all: 'Tutti (7)',
        hospitality: 'Hospitality & Luxury',
        food: 'Ristorazione & Food',
        services: 'Servizi & Studi Clinici',
      },
      modal: {
        resultLabel: 'Risultato rilevato',
        clientLabel: 'Cliente',
        durationLabel: 'Tempi',
        warrantyLabel: 'Garanzia',
        warrantyValue: '30 gg supporto',
        pagespeedLabel: 'PageSpeed',
        pagespeedValue: '98/100 Mobile',
        stackLabel: 'Stack & Metodologia',
        ctaTitle: 'Vuoi un sito con questo standard?',
        ctaSub: 'Analisi gratuita, tempi certi e proposta entro 24 ore.',
        openLive: 'Apri Sito Live',
        requestSimilar: 'Richiedi Progetto Simile',
      },
    },
    projects: [
      {
        id: 'p1',
        index: '01',
        category: 'RESIDENCE & LUXURY SUITES',
        title: 'CORTE PIETRANOVA',
        subtitle: 'Boutique residence con piscina a sfioro nel Salento (Gallipoli)',
        description:
          'Piattaforma per boutique residence a Sannicola (Gallipoli). Presentazione suite storiche con volte a stella, gallery fotografica immersiva, virtual tour e richiesta prenotazione diretta senza commissioni.',
        tags: ['Next.js 14', 'Tailwind CSS', 'Direct Booking', 'PageSpeed 98'],
        metricBadge: 'PageSpeed 98',
        year: '2026',
        duration: '14 giorni',
        client: 'Pietranova Hospitality',
        results: '+65% di richieste dirette ricevute senza commissioni di intermediari',
        previewType: 'pietranova',
        liveUrl: 'https://corte-pietranova.vercel.app',
        image: '/project-pietranova.jpg',
        imageWidth: 2400,
        imageHeight: 1600,
        filterGroup: 'hospitality',
        featured: true,
      },
      {
        id: 'p2',
        index: '02',
        category: 'RISTORAZIONE & FOOD',
        title: 'Q SUSHI BAR',
        subtitle: 'Cucina giapponese contemporanea, Noodle Bar & Poke a Torino',
        description:
          'Sito web dinamico con menu digitale interattivo, selezione ingredienti, allergeni chiari, prenotazione tavoli rapida e integrazione delivery.',
        tags: ['Frontend Creativo', 'Menu Digitale', 'Mobile First', 'Fast Load'],
        metricBadge: 'Fast Load',
        year: '2026',
        duration: '10 giorni',
        client: 'Q Sushi Bar Torino',
        results: '+45% di prenotazioni online e menu visualizzato da oltre 15.000 utenti/mese',
        previewType: 'sushi',
        liveUrl: 'https://q-sushi-bar.vercel.app',
        image: '/project-sushi.jpg',
        imageWidth: 1200,
        imageHeight: 800,
        filterGroup: 'food',
        featured: true,
      },
      {
        id: 'p5',
        index: '03',
        category: 'BARBERSHOP & DARK LUXURY',
        title: 'JM BARBER CLUB',
        subtitle: 'Barbershop stile Mayfair con prenotazione appuntamenti online',
        description:
          'Web app dall’estetica dark luxury con catalogo rituali di rasatura, scelta del barbiere, recensioni verificate e sincronizzazione agenda 24/7.',
        tags: ['Next.js', 'Online Booking', 'Dark Aesthetic', 'Performance 99'],
        metricBadge: 'Performance 99',
        year: '2026',
        duration: '14 giorni',
        client: 'J.M Barber Club',
        results: 'Oltre il 75% degli appuntamenti fissati autonomamente dai clienti online',
        previewType: 'barber',
        liveUrl: 'https://demo-barberia-jm.vercel.app',
        image: '/project-barber-final.png',
        imageWidth: 1024,
        imageHeight: 580,
        filterGroup: 'services',
        featured: true,
      },
      {
        id: 'p4',
        index: '04',
        category: 'AFFITTI TURISTICI DI LUSSO',
        title: 'OLBIA LUXURY STAYS',
        subtitle: 'Ville e attici di lusso a Olbia e in Costa Smeralda',
        description:
          'Portale luxury per affitti vacanze in Sardegna: cataloghi ville con piscina, filtri per zona e servizi, calcolatore preventivi e supporto multilingua.',
        tags: ['Next.js App Router', 'TypeScript', 'SEO Multilingua', 'Luxury UI'],
        metricBadge: 'SEO Multilingua',
        year: '2026',
        duration: '18 giorni',
        client: 'Olbia Luxury Hospitality',
        results: 'Prima pagina Google per ricerche "luxury stays Olbia" e oltre 80 prenotazioni stagionali',
        previewType: 'olbia',
        liveUrl: 'https://olbia-luxury-stays.vercel.app',
        image: '/project-olbia.jpg',
        imageWidth: 1200,
        imageHeight: 630,
        filterGroup: 'hospitality',
        featured: false,
      },
      {
        id: 'p3',
        index: '05',
        category: 'FAST CASUAL & STREET FOOD',
        title: "CUPCUP'S CHICKEN",
        subtitle: 'Pollo fritto premium e ordering online a Firenze',
        description:
          'Piattaforma street food ad alto impatto visivo per il locale di Via Nazionale a Firenze: visual menu, configuratore porzioni, takeaway e promo social.',
        tags: ['Brand Identity', 'Custom Cursor', 'High Conversion', 'Mobile First'],
        metricBadge: '9.2% Conv. Mobile',
        year: '2026',
        duration: '12 giorni',
        client: 'CupCup’s Chicken Firenze',
        results: 'Tasso di conversione mobile del 9.2% e raddoppio degli ordini da asporto',
        previewType: 'chickencup',
        liveUrl: 'https://chickencup-demo.vercel.app',
        image: '/project-chickencup.png',
        imageWidth: 1108,
        imageHeight: 684,
        filterGroup: 'food',
        featured: false,
      },
      {
        id: 'p6',
        index: '06',
        category: 'STUDIO DI PSICOLOGIA CLINICA',
        title: 'DOTT.SSA ELENA MORETTI',
        subtitle: 'Studio di Psicologia & Psicoterapia a Torino con primo consulto online',
        description:
          'Sito web professionale ottimizzato GDPR/privacy per studio clinico a Torino: presentazione ambiti di intervento, autovalutazione guidata e contatto WhatsApp.',
        tags: ['Clean Design', 'SEO Locale Torino', 'GDPR Compliant', 'Accessibilità'],
        metricBadge: 'Top 3 Torino',
        year: '2026',
        duration: '9 giorni',
        client: 'Studio Dott.ssa Moretti',
        results: 'Posizionamento top 3 a Torino e flusso costante di nuovi pazienti settimanali',
        previewType: 'moretti',
        liveUrl: 'https://dott-ssa-elena-moretti.vercel.app',
        image: '/project-moretti.jpg',
        imageWidth: 1024,
        imageHeight: 580,
        filterGroup: 'services',
        featured: false,
      },
      {
        id: 'p7',
        index: '07',
        category: 'STUDIO DI PSICOTERAPIA & BENESSERE',
        title: 'DOTT.SSA CHIARA RINALDI',
        subtitle: 'Psicologa e Psicoterapeuta a Torino · Terapia individuale e di coppia',
        description:
          'Piattaforma sanitaria ad orientamento Sistemico-Relazionale a Torino: percorsi terapeutici, test di autovalutazione emotiva, conformità GDPR e contatto diretto WhatsApp.',
        tags: ['Psicoterapia Torino', 'Clean Medical UI', 'GDPR Sanitari', 'Mobile First'],
        metricBadge: '40+ Contatti/Mese',
        year: '2026',
        duration: '8 giorni',
        client: 'Studio Dott.ssa Chiara Rinaldi',
        results: 'Oltre 40 richieste di primo colloquio ricevute nel primo mese e posizionamento Google Maps',
        previewType: 'rinaldi',
        liveUrl: 'https://dott-ssa-chiara-rinaldi.vercel.app',
        image: '/project-rinaldi.jpg',
        imageWidth: 512,
        imageHeight: 279,
        filterGroup: 'services',
        featured: false,
      },
    ],
    processSection: {
      sectionTitle: 'Fasi di Lavoro',
      subtitle: 'Un percorso trasparente in cinque passaggi, con tempistiche definite prima di iniziare.',
      steps: [
        {
          step: '01',
          title: 'Discussione',
          description: 'Analisi dell’idea, obiettivi commerciali, pubblico di riferimento e requisiti tecnici.',
          duration: '1-2 giorni',
          details: 'Brief operativo per definire funzionalità, priorità e specifiche preliminari del progetto.',
        },
        {
          step: '02',
          title: 'Progettazione',
          description: 'Architettura delle informazioni, wireframe e approvazione del concept visivo.',
          duration: '3-5 giorni',
          details: 'Prototipo interattivo della navigazione e direzione visiva coerente con il posizionamento del brand.',
        },
        {
          step: '03',
          title: 'Sviluppo',
          description: 'Codice pulito e reattivo, animazioni fluide e integrazione moduli, CMS o prenotazioni.',
          duration: '7-14 giorni',
          details: 'Sviluppo frontend e backend scalabile con attenzione a prestazioni, semantica HTML e accessibilità.',
        },
        {
          step: '04',
          title: 'Test',
          description: 'Verifica su dispositivi iOS/Android, browser principali, velocità e validazione form.',
          duration: '2-3 giorni',
          details: 'Controlli reali su schermi mobile e desktop, ottimizzazione immagini e verifica Core Web Vitals.',
        },
        {
          step: '05',
          title: 'Lancio',
          description: 'Pubblicazione su dominio del cliente, certificato SSL, monitoraggio e consegna.',
          duration: '1 giorno',
          details: 'Deploy finale in produzione, verifica DNS e avvio dei 30 giorni di supporto tecnico incluso.',
        },
      ],
    },
    techAndCta: {
      techTitle: 'Stack Tecnologico',
      techSubtitle: 'Strumenti collaudati scelti in base all’obiettivo reale del progetto.',
      ctaTitleLead: 'Il progetto pronto inizia',
      ctaTitleAccent: 'qui',
      ctaDesc: 'Raccontami cosa vuoi ottenere: preparo una proposta tecnica chiara con tempi e costi certi.',
      ctaButton: 'Richiedi Preventivo',
      ctaGuarantee: 'Risposta garantita entro 24 ore',
      ctaImageAlt: 'Antony Carrion su paesaggio vulcanico',
    },
    faqSection: {
      sectionTitle: 'Domande Frequenti',
      subtitle: 'Risposte dirette su tempi, pagamenti, modifiche e prestazioni.',
      items: [
        {
          index: '01',
          q: 'In quanto tempo consegni un sito web finito?',
          a: 'Le tempistiche dipendono dalla tipologia: per una Landing Page ad alta conversione servono circa 7-12 giorni lavorativi; per un e-commerce completo o un sito aziendale strutturato circa 14-25 giorni. Tutte le scadenze sono concordate nero su bianco prima di iniziare.',
        },
        {
          index: '02',
          q: "Come funzionano i pagamenti e l'anticipo?",
          a: '50% di anticipo all’avvio dei lavori, dopo aver definito brief e specifiche, e 50% solo a progetto completato, testato su tutti i dispositivi e pronto per la pubblicazione online.',
        },
        {
          index: '03',
          q: 'Chi si occupa di modificare testi, immagini e prodotti dopo il lancio?',
          a: 'Me ne occupo direttamente io al 100%, senza farti perdere tempo con pannelli complicati. Ti basterà inviarmi nuovi testi, foto o aggiornamenti via WhatsApp o email e applicherò le modifiche rapidamente mantenendo velocità e ordine visivo.',
        },
        {
          index: '04',
          q: 'Cosa include la garanzia di supporto tecnico di 30 giorni?',
          a: 'Dopo il rilascio online hai 30 giorni di assistenza tecnica gratuita al 100%: risoluzione rapida di qualsiasi anomalia, piccoli affinamenti e risposta diretta a ogni dubbio operativo.',
        },
        {
          index: '05',
          q: 'Il sito sarà veloce e ottimizzato per Google (SEO)?',
          a: 'Sì. Non uso template pesanti né codice superfluo: sviluppo architetture snelle con tempi di caricamento sotto 1.2 secondi, punteggi Google PageSpeed 95+ e conformità agli standard SEO moderni e Core Web Vitals.',
        },
      ],
    },
    contactsSection: {
      sectionTitle: 'Contatti',
      headline: 'Creo siti che lavorano',
      headlineAccent: 'per il tuo business',
      subtitle:
        'Hai un progetto da lanciare o vuoi rinnovare la tua presenza online? Compila il modulo o scrivimi su WhatsApp.',
      cityLabel: 'Sede operativa',
      guarantees: [
        'Preventivo gratuito e senza impegno',
        'Tempi di consegna certi',
        'Risposta entro 24 ore',
      ],
      quickWaTitle: 'Vuoi una risposta immediata?',
      quickWaDesc: 'Scrivimi su WhatsApp per un confronto diretto.',
      quickWaBtn: 'Apri WhatsApp',
    },
    form: {
      title: 'Richiedi Preventivo & Anteprima Progetto',
      subtitle: 'Analisi gratuita, stima dei tempi e proposta studiata per la tua attività.',
      stepLabels: ['01 Contatti', '02 Progetto', '03 Invio'],
      nextStep: 'Continua',
      prevStep: 'Indietro',
      fullName: 'Nome e Cognome',
      fullNamePlaceholder: 'Es. Alessandro Conti',
      fullNameHelper: 'Il tuo nome o referente del progetto',
      activityCity: 'Attività / Brand & Città',
      activityCityPlaceholder: 'Es. Studio Medico a Milano / Brand moda a Torino',
      activityCityHelper: 'Settore e città di riferimento',
      email: 'Email',
      emailPlaceholder: 'contatto@azienda.it',
      emailHelper: 'Dove inviare preventivo e anteprima',
      phone: 'WhatsApp / Telefono',
      phonePlaceholder: '+39 347 123 4567',
      phoneHelper: 'Per inviarti l’anteprima o chiarimenti rapidi',
      interestsTitle: 'Cosa ti serve realizzare?',
      interestsHint: 'seleziona una o più opzioni',
      interests: [
        { id: 'website', label: 'Sito Vetrina / Corporate' },
        { id: 'ecommerce', label: 'Shopify / E-Commerce' },
        { id: 'software', label: 'Web App su misura' },
        { id: 'ai', label: 'AI & Automazioni' },
        { id: 'seo', label: 'SEO & Visibilità' },
      ],
      hasSite: 'Sito da rinnovare o progetto da zero?',
      hasSitePlaceholder: "Incolla il link attuale oppure scrivi 'nuovo da zero'",
      hasSiteHelper: 'Indica il dominio attuale o specifica se parti da zero',
      mainGoal: 'Obiettivo principale del progetto',
      mainGoalPlaceholder:
        'Es. generare più richieste dirette, rinnovare il brand, lanciare un nuovo e-commerce...',
      mainGoalHelper: 'Il risultato concreto che vuoi ottenere con il nuovo sito',
      optionalToggle: 'Materiali grafici / Instagram / Logo',
      optionalLabel: 'facoltativo',
      businessName: 'Nome ufficiale del brand',
      businessNamePlaceholder: 'Es. Lumina Studio',
      instagram: 'Profilo Instagram o social',
      instagramPlaceholder: '@tuobrand',
      uploadLabel: 'Carica logo o materiali grafici',
      uploadHint: 'Trascina qui o clicca per selezionare (PNG, JPG, WEBP, SVG, PDF, ZIP max 10MB)',
      uploadSelected: 'File pronto per il caricamento',
      uploadRemove: 'Rimuovi file',
      uploadOrLink: 'Oppure incolla un link Drive / Dropbox',
      logoLinkPlaceholder: 'https://drive.google.com/...',
      privacyPre: "Ho letto l'",
      privacyLink: 'Informativa Privacy',
      privacyPost: ' e acconsento al trattamento dei dati per ricevere preventivo e anteprima.',
      submit: 'Richiedi Preventivo & Anteprima',
      submitting: 'Invio richiesta in corso...',
      reassurance: 'Preventivo 100% gratuito · Tempi certi · Risposta entro 24 ore',
      requiredReminder: 'Compila i campi obbligatori (*) e accetta la privacy per inviare.',
      whatsappFallbackBtn: 'Invia i dati su WhatsApp',
      successTitle: 'Richiesta inviata',
      successThanks: 'Grazie',
      successDesc:
        'Ho ricevuto i dettagli del tuo progetto. Ti risponderò entro poche ore con una prima analisi e le tempistiche.',
      sendAnother: 'Invia un’altra richiesta',
      close: 'Chiudi',
      errors: {
        required: 'Controlla tutti i campi obbligatori contrassegnati con asterisco (*).',
        email: 'Inserisci un indirizzo email valido (es. nome@azienda.it).',
        phone: 'Inserisci un numero WhatsApp o telefono valido.',
        fileSize: 'Il file selezionato supera il limite massimo di 10MB.',
        spam: 'Invio bloccato dal filtro antispam.',
        tooFast: 'Invio troppo rapido. Attendi qualche secondo e riprova.',
        cooldown: 'Hai appena inviato una richiesta. Attendi un minuto prima di inviarne un’altra.',
        network: 'Errore di connessione durante l’invio. Riprova o usa il pulsante WhatsApp qui sotto.',
        privacy: "Devi accettare l'Informativa Privacy per proseguire.",
      },
    },
    nav: {
      about: 'Chi Sono',
      services: 'Servizi',
      projects: 'Progetti',
      process: 'Fasi',
      faq: 'FAQ',
      contact: 'Contatti',
      quoteBtn: 'Preventivo',
      menuAria: 'Apri menu di navigazione',
      homeAria: 'Torna all’inizio',
    },
    footer: {
      rights: 'Tutti i diritti riservati.',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      preferences: 'Preferenze cookie',
      backToTop: 'Torna su',
    },
    cookie: {
      title: 'Rispettiamo la tua privacy',
      text: 'Questo sito usa solo strumenti tecnici necessari al funzionamento (lingua, preferenze) e, solo con il tuo consenso, statistiche anonime sulle visite. Nessun cookie pubblicitario o di profilazione.',
      readPolicy: 'Leggi la Cookie Policy',
      acceptAll: 'Accetta tutti',
      rejectAll: 'Solo necessari',
      customize: 'Personalizza',
      save: 'Salva preferenze',
      necessary: 'Necessari',
      necessaryDesc:
        'Indispensabili per il funzionamento del sito: lingua scelta e memorizzazione delle preferenze sui cookie.',
      analytics: 'Statistiche',
      analyticsDesc:
        'Vercel Web Analytics: conteggio anonimo e aggregato delle visite. Non usa cookie di tracciamento né identifica la persona.',
      alwaysActive: 'Sempre attivi',
      close: 'Chiudi',
      lastUpdate: 'Ultimo aggiornamento',
    },
    whatsapp: {
      tooltip: 'Online · Chatta su WhatsApp',
      aria: 'Contatta Antony Carrion su WhatsApp',
    },
    contacts: {
      ...SHARED_CONTACTS,
      location: 'Torino / Remoto',
      whatsappUrl: `https://wa.me/393454184481?text=${encodeURIComponent(
        'Ciao Antony! Ho visto il tuo portfolio e vorrei informazioni/preventivo per un nuovo progetto per la mia attività. Sei disponibile per parlarne?'
      )}`,
    },
    technologies: TECHNOLOGIES,
  },
  es: {
    name: 'ANTONY CARRION',
    firstName: 'ANTONY',
    lastName: 'CARRION',
    role: 'Web Designer & Vibe Coder',
    locationLabel: 'Turín / Remoto',
    availability: 'DISPONIBLE PARA NUEVOS PROYECTOS',
    hero: {
      pill: 'DISPONIBLE PARA NUEVOS PROYECTOS · TURÍN / REMOTO',
      title: 'ANTONY CARRION',
      roleLead: 'Web Designer &',
      roleItalic: 'Vibe Coder',
      subtitle:
        'Diseño y programo sitios web y tiendas online a medida desde cero: código ligero, carga rápida y estructura orientada a generar contactos y reservas directas.',
      primaryCta: 'Solicitar Presupuesto Gratuito',
      secondaryCta: 'Explorar los 7 Proyectos',
      trustMetrics: ['< 0.8s Carga', 'Respuesta < 24h', '100% A Medida'],
    },
    scrubber: {
      label: 'ARQUITECTURA DEL MÉTODO',
      beats: [
        {
          index: '01 / DESIGN DIRECTION',
          kicker: '01 / DESIGN DIRECTION',
          title: 'Estética magnética, cero plantillas prefabricadas.',
          body: 'Cada página nace del posicionamiento real del negocio: jerarquía visual clara, tipografía editorial y ritmo propio para diferenciarse.',
          at: 0.15,
        },
        {
          index: '02 / VIBE CODING ENGINE',
          kicker: '02 / VIBE CODING ENGINE',
          title: 'Código moderno Next.js & Tailwind, carga < 0.8s.',
          body: 'Sin temas pesados ni plugins innecesarios: componentes limpios, animaciones fluidas a 60fps en GPU y puntuación PageSpeed 95+ en móvil.',
          at: 0.5,
        },
        {
          index: '03 / CONVERSION FIRST',
          kicker: '03 / CONVERSION FIRST',
          title: 'Cada animación guía al usuario hacia el contacto.',
          body: 'Arquitectura diseñada en torno a la acción final: reservas directas, carritos rápidos y formularios claros sin fricciones.',
          at: 0.82,
        },
      ],
    },
    about: {
      sectionTitle: 'Sobre Mí',
      headline: 'Ingeniería moderna y dirección visual desde Turín.',
      bio: [
        'Soy Antony Carrion, Web Designer y Vibe Coder freelance basado en Turín. Trabajo con clientes en toda Italia y en el extranjero.',
        'Me gradué en el Instituto Superior Ettore Majorana de Grugliasco, construyendo una base técnica sólida en lógica, diseño e informática.',
        'Hoy desarrollo sitios corporativos, landing pages de alta conversión y tiendas online a medida, combinando código moderno, velocidad real y diseño cuidado.',
      ],
      eduTitle: 'Formación & Diploma',
      eduName: 'Instituto Superior Ettore Majorana de Grugliasco',
      eduDesc:
        'Trayectoria técnica superior enfocada en lógica, metodologías de diseño e informática: una base sólida para abordar desarrollo frontend, backend e integraciones con rigor.',
      principles: [
        {
          title: 'Código Limpio',
          desc: 'Maquetación semántica, separación clara de la lógica y cero librerías pesadas innecesarias.',
        },
        {
          title: 'Velocidad & SEO',
          desc: 'Cargas por debajo de 1.2 segundos, PageSpeed 95+ y estructura preparada para buscadores.',
        },
        {
          title: 'Plazos Garantizados',
          desc: 'Calendario definido para cada fase, seguimiento constante y entrega puntual.',
        },
      ],
      whatYouGetTitle: 'Qué incluye cada proyecto',
      guarantees: [
        'Adaptación completa a móvil, tablet y escritorio',
        'Optimización SEO técnica y datos estructurados',
        'Integración de formularios, WhatsApp y reservas online',
        '30 días de soporte técnico gratuito tras el lanzamiento',
      ],
      storyCta: 'Ver formación y garantías',
      openTo: 'Abierto a nuevos proyectos comerciales',
      discussBtn: 'Hablemos de tu proyecto',
      stats: [
        { value: '2+', label: 'años de actividad', sub: 'práctica comercial continua' },
        { value: '10+', label: 'proyectos entregados', sub: 'desde landing pages hasta e-commerce' },
        { value: '100%', label: 'código a medida', sub: 'cero plantillas prefabricadas' },
      ],
    },
    servicesSection: {
      sectionTitle: 'Servicios',
      subtitle: 'Cuatro áreas operativas claras: pulsa una fila para ver entregables, stack y solicitar estimación.',
      requestServiceLabel: 'Solicitar presupuesto para este servicio',
      deliverablesLabel: 'Qué incluye',
    },
    services: [
      {
        id: 'web-dev',
        index: '01',
        icon: 'code',
        title: 'Desarrollo Web',
        summary: 'Desde landing pages elegantes hasta tiendas y portales de alto tráfico.',
        description:
          'Creación de sitios a medida de cualquier complejidad: desde landing pages enfocadas en captación hasta portales corporativos multipágina.',
        deliverables: [
          'Código semántico limpio y ligero',
          'Alta velocidad de carga (PageSpeed 95+)',
          'Estructura y metaetiquetas optimizadas para SEO',
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'markup',
        index: '02',
        icon: 'layout',
        title: 'Maquetación',
        summary: 'Adaptativa y multiplataforma pixel-perfect desde Figma, PSD, XD.',
        description:
          'Traducción fiel de diseños Figma, Photoshop o Adobe XD en interfaces responsivas, accesibles y fluidas en cada navegador.',
        deliverables: [
          'Adaptación móvil para todas las pantallas',
          'Microanimaciones y transiciones fluidas a 60fps',
          'Compatibilidad verificada en navegadores modernos',
        ],
        stack: ['HTML5', 'CSS3', 'Responsive Grid', 'WCAG AA'],
      },
      {
        id: 'ecommerce',
        index: '03',
        icon: 'cart',
        title: 'Tiendas Online',
        summary: 'Shopify, CMS y frameworks modernos con catálogo optimizado.',
        description:
          'Desarrollo de e-commerce completos en Shopify o stack React/Next.js con navegación rápida, fichas de producto claras y checkout directo.',
        deliverables: [
          'Integración de pagos online seguros',
          'Carrito ágil y filtrado de productos intuitivo',
          'Panel ordenado para gestionar catálogo y pedidos',
        ],
        stack: ['Shopify', 'Liquid', 'Stripe / PayPal', 'Headless UI'],
      },
      {
        id: 'support',
        index: '04',
        icon: 'support',
        title: 'Soporte y Mejora',
        summary: 'Optimización de velocidad, corrección de errores y evolutivos.',
        description:
          'Intervenciones técnicas en sitios ya publicados para resolver incidencias, acelerar tiempos de carga e incorporar nuevas funciones.',
        deliverables: [
          'Aceleración de carga y Core Web Vitals',
          'Actualización de módulos y refuerzo de seguridad',
          'Desarrollo de nuevas secciones o integraciones',
        ],
        stack: ['Audit Performance', 'Security Hardening', 'Refactoring'],
      },
    ],
    portfolioSection: {
      sectionTitle: 'Portfolio Seleccionado',
      featuredTitle: 'Proyectos Destacados',
      featuredSubtitle:
        'Tres plataformas reales publicadas en producción en Vercel. Desplázate para explorarlas o ábrelas en vivo.',
      archiveTitle: 'Archivo Completo · 7 Sitios en Producción',
      archiveSubtitle:
        'Explora los 7 proyectos reales desarrollados: hostelería de lujo, gastronomía y clínicas profesionales.',
      archiveToggleOpen: 'Ver los 7 proyectos',
      archiveToggleClose: 'Ocultar archivo',
      viewLive: 'Ver Live',
      openSheet: 'Ficha técnica',
      filters: {
        all: 'Todos (7)',
        hospitality: 'Hostelería & Lujo',
        food: 'Gastronomía & Food',
        services: 'Servicios & Clínicas',
      },
      modal: {
        resultLabel: 'Resultado obtenido',
        clientLabel: 'Cliente',
        durationLabel: 'Plazo',
        warrantyLabel: 'Garantía',
        warrantyValue: '30 días soporte',
        pagespeedLabel: 'PageSpeed',
        pagespeedValue: '98/100 Móvil',
        stackLabel: 'Stack & Metodología',
        ctaTitle: '¿Quieres una web con este estándar?',
        ctaSub: 'Análisis gratuito, plazos claros y propuesta en 24 horas.',
        openLive: 'Abrir Sitio Live',
        requestSimilar: 'Solicitar Proyecto Similar',
      },
    },
    projects: [
      {
        id: 'p1',
        index: '01',
        category: 'RESIDENCIA Y SUITES DE LUJO',
        title: 'CORTE PIETRANOVA',
        subtitle: 'Boutique residence con piscina infinita en Salento (Gallipoli)',
        description:
          'Plataforma para boutique residence en Sannicola (Gallipoli). Presentación de suites históricas con bóvedas de estrella, galería inmersiva, virtual tour y sistema de reservas directas sin comisiones.',
        tags: ['Next.js 14', 'Tailwind CSS', 'Reservas Directas', 'PageSpeed 98'],
        metricBadge: 'PageSpeed 98',
        year: '2026',
        duration: '14 días',
        client: 'Pietranova Hospitality',
        results: '+65% de reservas directas obtenidas sin intermediarios',
        previewType: 'pietranova',
        liveUrl: 'https://corte-pietranova.vercel.app',
        image: '/project-pietranova.jpg',
        imageWidth: 2400,
        imageHeight: 1600,
        filterGroup: 'hospitality',
        featured: true,
      },
      {
        id: 'p2',
        index: '02',
        category: 'RESTAURANTE Y GASTRONOMÍA',
        title: 'Q SUSHI BAR',
        subtitle: 'Cocina japonesa contemporánea, Noodle Bar & Poke en Turín',
        description:
          'Sitio web dinámico con carta digital interactiva, selección de ingredientes, alérgenos claros, reserva inmediata de mesas e integración con pedidos.',
        tags: ['Frontend Creativo', 'Carta Digital', 'Mobile First', 'Fast Load'],
        metricBadge: 'Fast Load',
        year: '2026',
        duration: '10 días',
        client: 'Q Sushi Bar Torino',
        results: '+45% de reservas online y más de 15.000 visitas al menú al mes',
        previewType: 'sushi',
        liveUrl: 'https://q-sushi-bar.vercel.app',
        image: '/project-sushi.jpg',
        imageWidth: 1200,
        imageHeight: 800,
        filterGroup: 'food',
        featured: true,
      },
      {
        id: 'p5',
        index: '03',
        category: 'BARBERSHOP & DARK LUXURY',
        title: 'JM BARBER CLUB',
        subtitle: 'Barbershop de lujo estilo Mayfair con citas online 24/7',
        description:
          'Aplicación web con estética dark luxury con catálogo de rituales, elección de barbero, valoraciones verificadas y sincronización de agenda 24/7.',
        tags: ['Next.js', 'Reservas Online', 'Dark Aesthetic', 'Performance 99'],
        metricBadge: 'Performance 99',
        year: '2026',
        duration: '14 días',
        client: 'J.M Barber Club',
        results: 'Más del 75% de las citas reservadas directamente por los clientes online',
        previewType: 'barber',
        liveUrl: 'https://demo-barberia-jm.vercel.app',
        image: '/project-barber-final.png',
        imageWidth: 1024,
        imageHeight: 580,
        filterGroup: 'services',
        featured: true,
      },
      {
        id: 'p4',
        index: '04',
        category: 'ALQUILERES TURÍSTICOS DE LUJO',
        title: 'OLBIA LUXURY STAYS',
        subtitle: 'Villas y áticos exclusivos en Olbia y Costa Esmeralda',
        description:
          'Portal de lujo para alquileres vacacionales en Cerdeña: catálogo de villas con piscina, filtros por zona y servicios, cotizador y soporte multilingüe.',
        tags: ['Next.js App Router', 'TypeScript', 'SEO Multilingüe', 'Luxury UI'],
        metricBadge: 'SEO Multilingüe',
        year: '2026',
        duration: '18 días',
        client: 'Olbia Luxury Hospitality',
        results: 'Primera página en Google para búsquedas de villas de lujo y más de 80 reservas',
        previewType: 'olbia',
        liveUrl: 'https://olbia-luxury-stays.vercel.app',
        image: '/project-olbia.jpg',
        imageWidth: 1200,
        imageHeight: 630,
        filterGroup: 'hospitality',
        featured: false,
      },
      {
        id: 'p3',
        index: '05',
        category: 'FAST CASUAL Y STREET FOOD',
        title: "CUPCUP'S CHICKEN",
        subtitle: 'Pollo frito premium y pedidos online en Florencia',
        description:
          'Plataforma street food de alto impacto visual para el local en Via Nazionale en Florencia: menú visual, configurador de raciones, para llevar y promociones.',
        tags: ['E-Commerce', 'Identidad Visual', 'Custom Cursor', 'Mobile First'],
        metricBadge: '9.2% Conv. Móvil',
        year: '2026',
        duration: '12 días',
        client: 'CupCup’s Chicken Firenze',
        results: 'Tasa de conversión móvil del 9.2% y duplicación de pedidos para llevar',
        previewType: 'chickencup',
        liveUrl: 'https://chickencup-demo.vercel.app',
        image: '/project-chickencup.png',
        imageWidth: 1108,
        imageHeight: 684,
        filterGroup: 'food',
        featured: false,
      },
      {
        id: 'p6',
        index: '06',
        category: 'GABINETE DE PSICOLOGÍA CLÍNICA',
        title: 'DOTT.SSA ELENA MORETTI',
        subtitle: 'Gabinete de Psicología y Psicoterapia en Turín con primera cita online',
        description:
          'Web médica profesional adaptada a RGPD para gabinete clínico en Turín: áreas terapéuticas, autoevaluación guiada y contacto rápido por WhatsApp.',
        tags: ['Diseño Limpio', 'SEO Local Turín', 'Cumplimiento RGPD', 'Accesibilidad'],
        metricBadge: 'Top 3 Turín',
        year: '2026',
        duration: '9 días',
        client: 'Studio Dott.ssa Moretti',
        results: 'Posicionamiento top 3 en Turín y flujo constante de nuevos pacientes semanales',
        previewType: 'moretti',
        liveUrl: 'https://dott-ssa-elena-moretti.vercel.app',
        image: '/project-moretti.jpg',
        imageWidth: 1024,
        imageHeight: 580,
        filterGroup: 'services',
        featured: false,
      },
      {
        id: 'p7',
        index: '07',
        category: 'GABINETE DE PSICOLOGÍA Y BIENESTAR',
        title: 'DOTT.SSA CHIARA RINALDI',
        subtitle: 'Psicóloga y Psicoterapeuta en Turín · Terapia individual y de pareja',
        description:
          'Plataforma sanitaria con orientación Sistémico-Relacional en Turín: itinerarios terapéuticos, test emocional, cumplimiento RGPD y contacto directo por WhatsApp.',
        tags: ['Psicoterapia Turín', 'Diseño Médico', 'Cumplimiento RGPD', 'Mobile First'],
        metricBadge: '40+ Consultas/Mes',
        year: '2026',
        duration: '8 días',
        client: 'Gabinete Dott.ssa Chiara Rinaldi',
        results: 'Más de 40 solicitudes de consulta en el primer mes y posicionamiento en Google Maps',
        previewType: 'rinaldi',
        liveUrl: 'https://dott-ssa-chiara-rinaldi.vercel.app',
        image: '/project-rinaldi.jpg',
        imageWidth: 512,
        imageHeight: 279,
        filterGroup: 'services',
        featured: false,
      },
    ],
    processSection: {
      sectionTitle: 'Fases de Trabajo',
      subtitle: 'Un proceso transparente en cinco pasos, con plazos definidos desde el primer día.',
      steps: [
        {
          step: '01',
          title: 'Discusión',
          description: 'Análisis de la idea, objetivos del proyecto, público objetivo y requisitos técnicos.',
          duration: '1-2 días',
          details: 'Brief operativo para definir funcionalidades, prioridades y especificaciones preliminares.',
        },
        {
          step: '02',
          title: 'Diseño',
          description: 'Arquitectura de la información, wireframe y aprobación del concepto visual.',
          duration: '3-5 días',
          details: 'Prototipo interactivo de navegación y dirección visual coherente con el posicionamiento de marca.',
        },
        {
          step: '03',
          title: 'Desarrollo',
          description: 'Código limpio y adaptativo, animaciones fluidas e integración de formularios, CMS o reservas.',
          duration: '7-14 días',
          details: 'Desarrollo frontend y backend escalable cuidando rendimiento, semántica HTML y accesibilidad.',
        },
        {
          step: '04',
          title: 'Pruebas',
          description: 'Revisión en dispositivos iOS/Android, navegadores principales, velocidad y validación.',
          duration: '2-3 días',
          details: 'Pruebas reales en pantallas móviles y escritorio, optimización de medios y Core Web Vitals.',
        },
        {
          step: '05',
          title: 'Lanzamiento',
          description: 'Publicación en el dominio del cliente, certificado SSL, monitorización y entrega.',
          duration: '1 día',
          details: 'Despliegue final en producción, verificación DNS y arranque de los 30 días de soporte técnico.',
        },
      ],
    },
    techAndCta: {
      techTitle: 'Stack Tecnológico',
      techSubtitle: 'Herramientas contrastadas elegidas según el objetivo real del proyecto.',
      ctaTitleLead: 'El proyecto listo comienza',
      ctaTitleAccent: 'aquí',
      ctaDesc: 'Cuéntame qué quieres lograr: preparo una propuesta técnica clara con plazos y presupuesto definidos.',
      ctaButton: 'Solicitar Presupuesto',
      ctaGuarantee: 'Respuesta garantizada en menos de 24 horas',
      ctaImageAlt: 'Antony Carrion en paisaje volcánico',
    },
    faqSection: {
      sectionTitle: 'Preguntas Frecuentes',
      subtitle: 'Respuestas directas sobre plazos, pagos, cambios y rendimiento.',
      items: [
        {
          index: '01',
          q: '¿En cuánto tiempo entregas una página web terminada?',
          a: 'Los plazos dependen del alcance: para una Landing Page de alta conversión se requieren entre 7 y 12 días laborables; para un e-commerce completo o web corporativa entre 14 y 25 días. Todos los plazos quedan acordados por escrito antes de empezar.',
        },
        {
          index: '02',
          q: '¿Cómo funcionan los pagos y el anticipo?',
          a: '50% de anticipo al inicio de los trabajos, tras definir brief y especificaciones, y el 50% restante solo cuando el proyecto está terminado, probado en todos los dispositivos y listo para publicar.',
        },
        {
          index: '03',
          q: '¿Quién se encarga de modificar textos, fotos y productos tras el lanzamiento?',
          a: 'Me encargo yo directamente al 100% para que no pierdas tiempo con paneles complejos. Solo tienes que enviarme los nuevos textos, fotos o actualizaciones por WhatsApp o email y los aplico rápidamente manteniendo el diseño y la velocidad intactos.',
        },
        {
          index: '04',
          q: '¿Qué incluye la garantía de soporte técnico de 30 días?',
          a: 'Tras la publicación online cuentas con 30 días de asistencia técnica gratuita al 100%: resolución ágil de cualquier incidencia, pequeños ajustes y respuesta directa a cualquier duda operativa.',
        },
        {
          index: '05',
          q: '¿La web será rápida y estará optimizada para Google (SEO)?',
          a: 'Sí. No utilizo plantillas pesadas ni código superfluo: desarrollo arquitecturas ligeras con cargas por debajo de 1.2 segundos, puntuación Google PageSpeed 95+ y cumplimiento de Core Web Vitals y SEO moderno.',
        },
      ],
    },
    contactsSection: {
      sectionTitle: 'Contacto',
      headline: 'Creo sitios que trabajan',
      headlineAccent: 'para tu negocio',
      subtitle:
        '¿Tienes un proyecto por lanzar o quieres renovar tu presencia online? Rellena el formulario o escríbeme por WhatsApp.',
      cityLabel: 'Base operativa',
      guarantees: [
        'Presupuesto gratuito y sin compromiso',
        'Plazos de entrega definidos',
        'Respuesta en menos de 24 horas',
      ],
      quickWaTitle: '¿Prefieres una respuesta inmediata?',
      quickWaDesc: 'Escríbeme por WhatsApp para hablar directamente.',
      quickWaBtn: 'Abrir WhatsApp',
    },
    form: {
      title: 'Solicitar Presupuesto & Demo del Proyecto',
      subtitle: 'Análisis gratuito, estimación de plazos y propuesta adaptada a tu negocio.',
      stepLabels: ['01 Contacto', '02 Proyecto', '03 Envío'],
      nextStep: 'Continuar',
      prevStep: 'Atrás',
      fullName: 'Nombre y Apellido',
      fullNamePlaceholder: 'Ej. Carlos Mendoza',
      fullNameHelper: 'Tu nombre o responsable del proyecto',
      activityCity: 'Actividad / Marca & Ciudad',
      activityCityPlaceholder: 'Ej. Clínica en Madrid / Marca de moda en Barcelona',
      activityCityHelper: 'Sector de actividad y ciudad de referencia',
      email: 'Email',
      emailPlaceholder: 'contacto@empresa.com',
      emailHelper: 'Dónde recibir el presupuesto y la propuesta',
      phone: 'WhatsApp / Teléfono',
      phonePlaceholder: '+34 612 345 678',
      phoneHelper: 'Para enviarte la demo o aclarar detalles rápidos',
      interestsTitle: '¿Qué necesitas desarrollar?',
      interestsHint: 'selecciona una o varias opciones',
      interests: [
        { id: 'website', label: 'Sitio Corporativo / Web' },
        { id: 'ecommerce', label: 'Shopify / E-Commerce' },
        { id: 'software', label: 'Web App a medida' },
        { id: 'ai', label: 'IA & Automatizaciones' },
        { id: 'seo', label: 'SEO & Visibilidad' },
      ],
      hasSite: '¿Web por renovar o proyecto desde cero?',
      hasSitePlaceholder: "Pega el enlace actual o escribe 'nuevo desde cero'",
      hasSiteHelper: 'Indica tu dominio actual o especifica si partes desde cero',
      mainGoal: 'Objetivo principal del proyecto',
      mainGoalPlaceholder:
        'Ej. captar más clientes cualificados, renovar la marca, lanzar un nuevo e-commerce...',
      mainGoalHelper: 'El resultado concreto que quieres lograr con la nueva web',
      optionalToggle: 'Materiales gráficos / Instagram / Logo',
      optionalLabel: 'opcional',
      businessName: 'Nombre oficial de la marca',
      businessNamePlaceholder: 'Ej. Nova Studio',
      instagram: 'Perfil de Instagram o red social',
      instagramPlaceholder: '@tumarca',
      uploadLabel: 'Sube tu logo o archivos gráficos',
      uploadHint: 'Arrastra aquí o haz clic para subir (PNG, JPG, WEBP, SVG, PDF, ZIP máx. 10MB)',
      uploadSelected: 'Archivo listo para subir',
      uploadRemove: 'Eliminar archivo',
      uploadOrLink: 'O pega un enlace de Drive / Dropbox',
      logoLinkPlaceholder: 'https://drive.google.com/...',
      privacyPre: 'He leído la ',
      privacyLink: 'Política de Privacidad',
      privacyPost: ' y acepto el tratamiento de mis datos para recibir presupuesto y propuesta.',
      submit: 'Solicitar Presupuesto & Demo',
      submitting: 'Enviando solicitud...',
      reassurance: 'Presupuesto 100% gratuito · Plazos definidos · Respuesta en 24 horas',
      requiredReminder: 'Completa los campos obligatorios (*) y acepta la privacidad para enviar.',
      whatsappFallbackBtn: 'Enviar datos por WhatsApp',
      successTitle: 'Solicitud enviada',
      successThanks: 'Gracias',
      successDesc:
        'He recibido los detalles de tu proyecto. Te responderé en unas horas con un primer análisis y los plazos estimados.',
      sendAnother: 'Enviar otra solicitud',
      close: 'Cerrar',
      errors: {
        required: 'Revisa todos los campos obligatorios marcados con asterisco (*).',
        email: 'Introduce un correo electrónico válido (ej. contacto@empresa.com).',
        phone: 'Introduce un número de WhatsApp o teléfono válido.',
        fileSize: 'El archivo seleccionado supera el límite máximo de 10MB.',
        spam: 'Envío bloqueado por el filtro antispam.',
        tooFast: 'Envío demasiado rápido. Espera unos segundos e inténtalo de nuevo.',
        cooldown: 'Acabas de enviar una solicitud. Espera un minuto antes de enviar otra.',
        network: 'Error de conexión al enviar. Inténtalo de nuevo o usa el botón de WhatsApp.',
        privacy: 'Debes aceptar la Política de Privacidad para continuar.',
      },
    },
    nav: {
      about: 'Sobre Mí',
      services: 'Servicios',
      projects: 'Proyectos',
      process: 'Fases',
      faq: 'FAQ',
      contact: 'Contacto',
      quoteBtn: 'Presupuesto',
      menuAria: 'Abrir menú de navegación',
      homeAria: 'Volver al inicio',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      privacy: 'Política de Privacidad',
      cookies: 'Política de Cookies',
      preferences: 'Preferencias de cookies',
      backToTop: 'Volver arriba',
    },
    cookie: {
      title: 'Respetamos tu privacidad',
      text: 'Este sitio solo utiliza herramientas técnicas necesarias para funcionar (idioma, preferencias) y, únicamente con tu consentimiento, estadísticas anónimas de visitas. Ninguna cookie publicitaria ni de perfilado.',
      readPolicy: 'Leer Política de Cookies',
      acceptAll: 'Aceptar todas',
      rejectAll: 'Solo necesarias',
      customize: 'Personalizar',
      save: 'Guardar preferencias',
      necessary: 'Necesarias',
      necessaryDesc:
        'Imprescindibles para el funcionamiento del sitio: idioma seleccionado y registro de tus preferencias sobre cookies.',
      analytics: 'Estadísticas',
      analyticsDesc:
        'Vercel Web Analytics: recuento anónimo y agregado de visitas. No utiliza cookies de seguimiento ni identifica al usuario.',
      alwaysActive: 'Siempre activas',
      close: 'Cerrar',
      lastUpdate: 'Última actualización',
    },
    whatsapp: {
      tooltip: 'En línea · Chatea por WhatsApp',
      aria: 'Contactar con Antony Carrion por WhatsApp',
    },
    contacts: {
      ...SHARED_CONTACTS,
      location: 'Turín / Remoto',
      whatsappUrl: `https://wa.me/393454184481?text=${encodeURIComponent(
        '¡Hola Antony! Vi tu portfolio y quisiera información/presupuesto para un nuevo proyecto para mi negocio. ¿Estás disponible para hablar?'
      )}`,
    },
    technologies: [
      { id: 't1', name: 'HTML5', role: 'Semántica & Accesibilidad', iconType: 'html' },
      { id: 't2', name: 'CSS3', role: 'Layout & Scroll Motion', iconType: 'css' },
      { id: 't3', name: 'JavaScript', role: 'Interactividad & Lógica', iconType: 'js' },
      { id: 't4', name: 'Next.js / React', role: 'Apps rápidas & SSR', iconType: 'nextjs' },
      { id: 't5', name: 'Tailwind CSS', role: 'Design System', iconType: 'tailwind' },
      { id: 't6', name: 'Shopify', role: 'E-Commerce', iconType: 'shopify' },
      { id: 't7', name: 'Stitch', role: 'Prototipado UI', iconType: 'stitch' },
      { id: 't8', name: 'Google Calendar', role: 'Reservas 24/7', iconType: 'google-calendar' },
    ],
  },
};

export const getPortfolioContent = (lang: Language): PortfolioLocaleData =>
  PORTFOLIO_CONTENT[lang] || PORTFOLIO_CONTENT.it;
