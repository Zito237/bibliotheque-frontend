export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/;
  return re.test(phone);
};

export const validateISBN = (isbn) => {
  // Supprimer les tirets et espaces
  const cleanIsbn = isbn.replace(/[-\s]/g, '');
  
  // ISBN-10 ou ISBN-13
  if (cleanIsbn.length === 10) {
    return validateISBN10(cleanIsbn);
  } else if (cleanIsbn.length === 13) {
    return validateISBN13(cleanIsbn);
  }
  
  return false;
};

const validateISBN10 = (isbn) => {
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const digit = parseInt(isbn[i]);
    if (isNaN(digit)) return false;
    sum += digit * (10 - i);
  }
  
  const lastChar = isbn[9];
  if (lastChar === 'X') {
    sum += 10;
  } else {
    const digit = parseInt(lastChar);
    if (isNaN(digit)) return false;
    sum += digit;
  }
  
  return sum % 11 === 0;
};

const validateISBN13 = (isbn) => {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = parseInt(isbn[i]);
    if (isNaN(digit)) return false;
    sum += digit * (i % 2 === 0 ? 1 : 3);
  }
  
  const checkDigit = parseInt(isbn[12]);
  if (isNaN(checkDigit)) return false;
  
  const calculatedCheckDigit = (10 - (sum % 10)) % 10;
  return checkDigit === calculatedCheckDigit;
};

export const validateYear = (year) => {
  const currentYear = new Date().getFullYear();
  const yearNum = parseInt(year);
  return !isNaN(yearNum) && yearNum >= 1000 && yearNum <= currentYear;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim().length > 0;
};

export const validateMinLength = (value, min) => {
  return value && value.length >= min;
};

export const validateMaxLength = (value, max) => {
  return value && value.length <= max;
};

export const validateNumber = (value, min = null, max = null) => {
  const num = parseFloat(value);
  if (isNaN(num)) return false;
  
  if (min !== null && num < min) return false;
  if (max !== null && num > max) return false;
  
  return true;
};

export const validateInteger = (value, min = null, max = null) => {
  const num = parseInt(value);
  if (isNaN(num) || !Number.isInteger(num)) return false;
  
  if (min !== null && num < min) return false;
  if (max !== null && num > max) return false;
  
  return true;
};

export const validateDate = (date) => {
  if (!date) return false;
  const dateObj = date instanceof Date ? date : new Date(date);
  return !isNaN(dateObj.getTime());
};

export const validateFutureDate = (date) => {
  if (!validateDate(date)) return false;
  const dateObj = date instanceof Date ? date : new Date(date);
  return dateObj > new Date();
};

export const validatePastDate = (date) => {
  if (!validateDate(date)) return false;
  const dateObj = date instanceof Date ? date : new Date(date);
  return dateObj < new Date();
};

export const validateDateRange = (startDate, endDate) => {
  if (!validateDate(startDate) || !validateDate(endDate)) return false;
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  return start <= end;
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateFile = (file, options = {}) => {
  if (!file) return false;
  
  const {
    maxSize = 5 * 1024 * 1024, // 5MB par défaut
    allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
    allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.pdf']
  } = options;
  
  // Vérifier la taille
  if (file.size > maxSize) {
    return { valid: false, error: `Le fichier ne doit pas dépasser ${maxSize / 1024 / 1024}MB` };
  }
  
  // Vérifier le type MIME
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Type de fichier non autorisé' };
  }
  
  // Vérifier l'extension
  if (allowedExtensions.length > 0) {
    const extension = '.' + file.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      return { valid: false, error: 'Extension de fichier non autorisée' };
    }
  }
  
  return { valid: true };
};

export const validatePassword = (password) => {
  // Au moins 8 caractères, une majuscule, une minuscule, un chiffre
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return re.test(password);
};