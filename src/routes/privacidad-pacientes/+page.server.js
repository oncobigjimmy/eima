import { getLanguageFromPath } from '$lib/i18n/routes';
import { patientPrivacyHtml, patientPrivacyCaHtml, patientPrivacyEnHtml } from './content.server';

export const prerender = true;

const policies = {
  es: { title: 'Política de privacidad', html: patientPrivacyHtml },
  ca: { title: 'Política de privacitat', html: patientPrivacyCaHtml },
  en: { title: 'Privacy policy', html: patientPrivacyEnHtml }
};

export function load({ url }) {
  const language = getLanguageFromPath(url.pathname) ?? 'es';
  return { language, ...policies[language] };
}
