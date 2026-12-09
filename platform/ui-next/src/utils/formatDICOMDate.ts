import moment from 'moment';
import i18n from 'i18next';

function isPersianLocale(locale: string): boolean {
  return locale.toLowerCase().split('-')[0] === 'fa';
}

function formatPersianDate(date: moment.Moment): string {
  // Convert display only, using UTC so dates do not shift by timezone.
  const utcDate = new Date(Date.UTC(date.year(), date.month(), date.date()));
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(utcDate);
}

export interface FormatDICOMDateOptions {
  /** Explicit output format, overriding the locale's date format. */
  strFormat?: string;
  /** Format used when the active locale has no localDateFormat key. */
  fallbackFormat?: string;
  /** Returned for empty or unparseable dates when supplied. */
  invalidFallback?: string;
}

/** Formats a DICOM date without modifying the source Gregorian value. */
export function formatDICOMDate(date: string, options: FormatDICOMDateOptions = {}): string {
  const { strFormat, fallbackFormat = 'MMM D, YYYY', invalidFallback } = options;

  if (!date) return invalidFallback ?? '';

  const format = strFormat ?? i18n.t('Common:localDateFormat', fallbackFormat);
  const locale = i18n.language || 'en';
  const parsed = moment(date, ['YYYYMMDD', 'YYYY.MM.DD'], true);

  if (parsed.isValid()) {
    return isPersianLocale(locale) ? formatPersianDate(parsed) : parsed.locale(locale).format(format);
  }
  if (invalidFallback !== undefined) return invalidFallback;

  const lenientParsed = moment(date);
  if (isPersianLocale(locale) && lenientParsed.isValid()) return formatPersianDate(lenientParsed);
  return lenientParsed.locale(locale).format(format);
}
