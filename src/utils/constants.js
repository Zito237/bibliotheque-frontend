export const BOOK_CATEGORIES = [
  'Roman',
  'Policier',
  'Science-fiction',
  'Fantasy',
  'Biographie',
  'Histoire',
  'Science',
  'Philosophie',
  'Art',
  'Jeunesse',
  'Poésie',
  'Théâtre',
  'Essai',
  'Guide',
  'Manga',
  'BD',
  'Cuisine',
  'Voyage',
  'Sport',
  'Musique'
];

export const BOOK_STATUS = {
  AVAILABLE: 'disponible',
  BORROWED: 'emprunte',
  RESERVED: 'reserve',
  MAINTENANCE: 'maintenance'
};

export const MEMBER_STATUS = {
  ACTIVE: 'actif',
  INACTIVE: 'inactif',
  SUSPENDED: 'suspendu'
};

export const LOAN_STATUS = {
  ACTIVE: 'EN_COURS',
  RETURNED: 'RETOURNE',
  OVERDUE: 'EN_RETARD',
  EXTENDED: 'PROLONGE'
};

export const RESERVATION_STATUS = {
  ACTIVE: 'ACTIVE',
  WAITING: 'EN_ATTENTE',
  COMPLETED: 'TERMINEE',
  CANCELLED: 'ANNULEE'
};

export const LOAN_DURATION = 14; // jours
export const LOAN_EXTENSION_DURATION = 14; // jours
export const MAX_LOANS_PER_MEMBER = 5;
export const DAILY_PENALTY_RATE = 0.50; // euros
export const RESERVATION_DURATION = 7; // jours

export const DATE_FORMATS = {
  SHORT: 'dd/MM/yyyy',
  LONG: 'dd MMMM yyyy',
  WITH_TIME: 'dd/MM/yyyy HH:mm',
  ISO: 'yyyy-MM-dd'
};

export const API_ENDPOINTS = {
  BOOKS: '/livres',
  MEMBERS: '/membres',
  LOANS: '/emprunts',
  RESERVATIONS: '/reservations',
  STATS: '/stats'
};

export const PAGINATION_OPTIONS = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [10, 25, 50, 100]
};

export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.webp']
};

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Ce champ est obligatoire',
  EMAIL: 'Veuillez entrer une adresse email valide',
  PHONE: 'Veuillez entrer un numéro de téléphone valide',
  ISBN: 'ISBN invalide',
  MIN_LENGTH: (min) => `Minimum ${min} caractères`,
  MAX_LENGTH: (max) => `Maximum ${max} caractères`,
  MIN_VALUE: (min) => `La valeur doit être au moins ${min}`,
  MAX_VALUE: (max) => `La valeur ne doit pas dépasser ${max}`,
  INVALID_DATE: 'Date invalide',
  FUTURE_DATE: 'La date doit être dans le futur',
  PAST_DATE: 'La date doit être dans le passé',
  FILE_TOO_LARGE: (maxMB) => `Le fichier ne doit pas dépasser ${maxMB}MB`,
  FILE_TYPE: 'Type de fichier non autorisé'
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark'
};

export const SORT_ORDERS = {
  ASC: 'asc',
  DESC: 'desc'
};

export const export const STATISTICS_PERIODS = {
  TODAY: 'today',
  WEEK: 'week',
  MONTH: 'month',
  YEAR: 'year',
  ALL: 'all'
};