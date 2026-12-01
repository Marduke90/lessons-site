/* ==========================================
   CONFIG.JS — Единый конфиг проекта
   Все константы, ID, контакты, цены — здесь.
   ========================================== */

window.ECOSROY_CONFIG = {
  // --- Аналитика ---
  METRIKA_ID: 'XXXXXXXX', // TODO: заменить на реальный ID Яндекс.Метрики

  // --- Контакты ---
  PHONE_MAIN: '+7 (495) 123-45-67',
  PHONE_DIRECTOR: '+7 (926) 123-45-67',
  PHONE_FOREMAN: '+7 (926) 234-56-78',
  EMAIL_MAIN: 'info@ecostroy-mo.ru',
  EMAIL_SMETA: 'smeta@ecostroy-mo.ru',
  EMAIL_PRIVACY: 'privacy@ecostroy-mo.ru',

  // --- Адреса ---
  ADDRESS_OFFICE: 'Московская область, г. Одинцово, ул. Маршала Жукова, 32',
  ADDRESS_LEGAL: '143000, Московская область, г. Одинцово, ул. Маршала Жукова, д. 32, офис 15',

  // --- Юридические ---
  COMPANY_NAME: 'ООО «ЭкоСтрой»',
  INN: '5024089347',
  OGRN: '1185074012456',
  KPP: '502401001',
  SRO_NUMBER: 'СРО-С-123-12345678',
  SRO_NAME: 'СРО «Союз строителей Московской области»',
  REG_DATE: '12.03.2016',
  INSURANCE_AMOUNT: 10000000,

  // --- Банковские реквизиты ---
  BANK_NAME: 'ПАО «Сбербанк»',
  BANK_RS: '40702810400000123456',
  BANK_KS: '30101810400000000225',
  BANK_BIK: '044525225',

  // --- Даты / Константы ---
  PROMO_END_YEAR: 2026,
  PROMO_END_DATE: '2026-12-31T23:59:59',
  COMPANY_FOUND_YEAR: 2016,

  // --- SEO / Соцсети ---
  OG_IMAGE: '/images/og-image.jpg',
  FAVICON: '/images/favicon.ico',
  WHATSAPP: 'https://wa.me/79261234567',
  TELEGRAM: 'https://t.me/ecostroy_mo',
  VK: 'https://vk.com/ecostroy_mo',
  OK: 'https://ok.ru/ecostroy',
  DZEN: 'https://dzen.ru/ecostroy',
  YOUTUBE: 'https://youtube.com/@ecostroy_mo',

  // --- Цены / Константы калькуляторов ---
  PRICING: {
    BASE_PRICES: {
      frame: { foundation: 15000, walls: 20000, turnkey: 35000 },
      timber: { foundation: 18000, walls: 25000, turnkey: 42000 },
      glulam: { foundation: 20000, walls: 35000, turnkey: 60000 },
      log: { foundation: 19000, walls: 30000, turnkey: 50000 }
    },
    FLOOR_COEFF: { 1: 1.0, 1.5: 1.05, 2: 1.1 },
    MORTGAGE_RATES: { family: 0.06, market: 0.14 },
    UTILITIES_PER_SQM: { apt: 120, house: 90 },
    TRANSPORT_COST: { apt: 2500, house: 8000 },
    DOWN_PAYMENT_DEFAULT: 15,
    TERM_DEFAULT: 20
  },

  // --- Тексты для UI ---
  TEXTS: {
    PHONE_MAIN_FORMATTED: '+7 (495) 123-45-67',
    PHONE_DIRECTOR_FORMATTED: '+7 (926) 123-45-67',
    EMAIL_MAIN: 'info@ecostroy-mo.ru',
    ADDRESS_OFFICE_SHORT: 'МО, Одинцово, ул. Маршала Жукова, 32',
    COMPANY_SHORT: 'ЭкоСтрой'
  }
};

// Удобный геттер для форматированных телефонов
window.ECOSROY_CONFIG.getPhone = function(key) {
  const phones = {
    main: this.PHONE_MAIN,
    director: this.PHONE_DIRECTOR,
    foreman: this.PHONE_FOREMAN
  };
  return phones[key] || this.PHONE_MAIN;
};

// Удобный геттер для email
window.ECOSROY_CONFIG.getEmail = function(key) {
  const emails = {
    main: this.EMAIL_MAIN,
    smeta: this.EMAIL_SMETA,
    privacy: this.EMAIL_PRIVACY
  };
  return emails[key] || this.EMAIL_MAIN;
};