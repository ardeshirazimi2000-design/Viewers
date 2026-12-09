import moment from 'moment';
import i18n from 'i18next';

function isPersianLocale(locale) {
  return locale.toLowerCase().split('-')[0] === 'fa';
}

function formatPersianDate(date) {
  const utcDate = new Date(Date.UTC(date.year(), date.month(), date.date()));
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(utcDate);
}

/** Format date for display; stored DICOM values remain Gregorian. */
export default (date, format = i18n.t('Common:localDateFormat', 'DD-MMM-YYYY')) => {
  if (!date) return '';

  const locale = i18n.language || 'en';
  const parsed = moment(date, ['YYYYMMDD', 'YYYY.MM.DD'], true);
  if (parsed.isValid()) {
    return isPersianLocale(locale) ? formatPersianDate(parsed) : parsed.locale(locale).format(format);
  }

  const lenientParsed = moment(date);
  if (isPersianLocale(locale) && lenientParsed.isValid()) return formatPersianDate(lenientParsed);
  return lenientParsed.locale(locale).format(format);
};
