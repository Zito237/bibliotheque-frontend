import { 
  format, 
  formatDistanceToNow, 
  addDays, 
  differenceInDays,
  isPast,
  isToday,
  isWithinInterval,
  parseISO
} from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return '';
  const dateObj = date instanceof Date ? date : new Date(date);
  return format(dateObj, formatStr, { locale: fr });
};

export const formatDateTime = (date) => {
  return formatDate(date, 'dd/MM/yyyy HH:mm');
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  const dateObj = date instanceof Date ? date : new Date(date);
  return formatDistanceToNow(dateObj, { addSuffix: true, locale: fr });
};

export const calculateDueDate = (startDate, days = 14) => {
  const date = startDate instanceof Date ? startDate : new Date(startDate);
  return addDays(date, days);
};

export const calculateDaysOverdue = (dueDate) => {
  if (!dueDate) return 0;
  const due = dueDate instanceof Date ? dueDate : new Date(dueDate);
  const now = new Date();
  
  if (isPast(due)) {
    return differenceInDays(now, due);
  }
  return 0;
};

export const calculatePenalty = (dueDate, dailyRate = 0.50) => {
  const daysOverdue = calculateDaysOverdue(dueDate);
  return daysOverdue * dailyRate;
};

export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  const due = dueDate instanceof Date ? dueDate : new Date(dueDate);
  return isPast(due) && !isToday(due);
};

export const isDueToday = (dueDate) => {
  if (!dueDate) return false;
  const due = dueDate instanceof Date ? dueDate : new Date(dueDate);
  return isToday(due);
};

export const isValidDate = (date) => {
  if (!date) return false;
  const dateObj = date instanceof Date ? date : new Date(date);
  return !isNaN(dateObj.getTime());
};

export const parseDateString = (dateString) => {
  if (!dateString) return null;
  
  // Essayer différents formats
  const formats = [
    'yyyy-MM-dd',
    'dd/MM/yyyy',
    'MM/dd/yyyy',
    'yyyy/MM/dd'
  ];
  
  for (const formatStr of formats) {
    try {
      return parseISO(dateString);
    } catch {
      try {
        return new Date(dateString);
      } catch {
        continue;
      }
    }
  }
  
  return null;
};

export const formatDuration = (days) => {
  if (days === 1) return '1 jour';
  if (days < 7) return `${days} jours`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;
    if (remainingDays === 0) return `${weeks} semaine${weeks > 1 ? 's' : ''}`;
    return `${weeks} semaine${weeks > 1 ? 's' : ''} et ${remainingDays} jour${remainingDays > 1 ? 's' : ''}`;
  }
  
  const months = Math.floor(days / 30);
  const remainingDays = days % 30;
  if (remainingDays === 0) return `${months} mois`;
  return `${months} mois et ${remainingDays} jour${remainingDays > 1 ? 's' : ''}`;
};

export const getDateRange = (startDate, endDate) => {
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  
  const dates = [];
  let current = start;
  
  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  
  return dates;
};

export const isWithinBusinessHours = (date) => {
  const dateObj = date instanceof Date ? date : new Date(date);
  const hour = dateObj.getHours();
  const day = dateObj.getDay();
  
  // Lundi - Vendredi, 9h - 18h
  return day >= 1 && day <= 5 && hour >= 9 && hour < 18;
};