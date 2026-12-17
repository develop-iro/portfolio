import { useTranslations, type Lang } from '../../shared/i18n/translations';
import type { ExperiencePeriod } from './data';

function formatExperienceDate(date: string, lang: Lang): string {
  const [year, month, day] = date.split('-');
  return new Date(Number(year), Number(month) - 1, Number(day ?? 1)).toLocaleDateString(
    lang === 'es' ? 'es-ES' : 'en-GB',
    { day: day ? 'numeric' : undefined, month: 'short', year: 'numeric' }
  );
}

export function formatExperiencePeriod(period: ExperiencePeriod, lang: Lang): string {
  const t = useTranslations(lang);
  const start = formatExperienceDate(period.startDate, lang);

  if (period.status === 'current') return `${start} – ${t('exp.present')}`;
  if (period.endDate) return `${start} – ${formatExperienceDate(period.endDate, lang)}`;
  return `${t('exp.started')} ${start}`;
}
