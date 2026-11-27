export type Lang = 'es' | 'en' | 'pt';

export interface Step {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    services: string;
    channels: string;
    brands: string;
    clients: string;
    about: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
  };
  footer: {
    tagline: string;
    explore: string;
    company: string;
    contact: string;
    phone: string;
    email: string;
    address: string;
    jobs: string;
    shop: string;
    shopNote: string;
    rights: string;
  };
  common: {
    seeMore: string;
    send: string;
    next: string;
    back: string;
    required: string;
    invalidEmail: string;
    demoNote: string;
    products: string;
    faqTitle: string;
  };
  home: {
    kicker: string;
    title: string;
    titleAccent: string;
    lead: string;
    ctaBrand: string;
    ctaRetail: string;
    bpaBadge: string;
    stats: { value: string; label: string }[];
    processKicker: string;
    processTitle: string;
    processLead: string;
    process: Step[];
    channelsKicker: string;
    channelsTitle: string;
    channelsLead: string;
    brandsKicker: string;
    brandsTitle: string;
    brandsLead: string;
    brandsCta: string;
    retailersTitle: string;
    testimonialsKicker: string;
    testimonialsTitle: string;
    teamTitle: string;
    teamText: string;
    ctaBandTitle: string;
    ctaBandText: string;
  };
  suppliers: {
    kicker: string;
    title: string;
    lead: string;
    whyTitle: string;
    why: Step[];
    journeyTitle: string;
    journey: Step[];
    formTitle: string;
    formLead: string;
    steps: [string, string, string];
    company: string;
    website: string;
    country: string;
    countries: string[];
    category: string;
    categories: string[];
    productLine: string;
    productLinePh: string;
    registry: string;
    registryOptions: string[];
    presence: string;
    presencePh: string;
    name: string;
    role: string;
    email: string;
    phone: string;
    message: string;
    successTitle: string;
    successText: string;
    faq: Faq[];
  };
  services: {
    kicker: string;
    title: string;
    lead: string;
    items: (Step & { image: string; points: string[] })[];
    bpaTitle: string;
    bpaText: string;
  };
  channels: {
    kicker: string;
    title: string;
    lead: string;
    items: (Step & { tag: string })[];
    coverageTitle: string;
    coverageText: string;
    perfectStoreTitle: string;
    perfectStoreText: string;
    retailersTitle: string;
  };
  brands: {
    kicker: string;
    title: string;
    lead: string;
    countriesTitle: string;
    countries: string[];
    productsLabel: string;
    categoriesLabel: string;
    registryLabel: string;
    requestPrices: string;
    backToBrands: string;
    noPricesNote: string;
    search: string;
    noResults: string;
  };
  clients: {
    kicker: string;
    title: string;
    lead: string;
    benefits: Step[];
    formTitle: string;
    businessType: string;
    businessTypes: string[];
    businessName: string;
    nit: string;
    city: string;
    cities: string[];
    zone: string;
    contactName: string;
    phone: string;
    email: string;
    interest: string;
    interestPh: string;
    successTitle: string;
    successText: string;
    faq: Faq[];
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    body: string[];
    missionTitle: string;
    mission: Step[];
    valuesTitle: string;
    values: string[];
    bpaTitle: string;
    bpaText: string;
    jobsTitle: string;
    jobsText: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    officeTitle: string;
    formTitle: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    topic: string;
    topics: string[];
    message: string;
    successTitle: string;
    successText: string;
  };
  notFound: { title: string; text: string; home: string };
}
