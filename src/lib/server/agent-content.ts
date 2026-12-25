import { getCopy, type Language } from '$lib/i18n/copy';
import { getHeaderLinks } from '$lib/i18n/headerLinks';
import { getRoutePath } from '$lib/i18n/routes';
import { site } from '$lib/site';

export const llmsPath = '/llms.txt';
export const markdownType = 'text/markdown';

const languages = { es: 'Español', ca: 'Català', en: 'English' } as const;
const summaries: Record<Language, string> = {
  es: 'EIMA SALUT ofrece ejercicio adaptado y fisioterapia para personas con cáncer en Mallorca, durante y después del tratamiento. Empenta es un programa de 12 semanas con valoración inicial a domicilio, plan de ejercicio personalizado y seguimiento principalmente online por fisioterapeutas.',
  ca: 'EIMA SALUT ofereix exercici adaptat i fisioteràpia per a persones amb càncer a Mallorca, durant i després del tractament. Empenta és un programa de 12 setmanes amb valoració inicial a domicili, pla d’exercici personalitzat i seguiment principalment online per fisioterapeutes.',
  en: 'EIMA SALUT provides adapted exercise and physiotherapy for people with cancer in Mallorca, during and after treatment. Empenta is a 12-week programme with an initial assessment at home, a personalised exercise plan and mainly online follow-up from physiotherapists.'
};

export function getMarkdownPath(language: Language) {
  return language === 'es' ? '/index.md' : `/${language}/index.md`;
}

function listLinks(links: { href: string; label: string }[]) {
  return links.map(({ href, label }) => `- [${label}](${site.url}${href})`).join('\n');
}

function pageLinks(language: Language) {
  return getHeaderLinks(language).filter(({ href }) => href !== getRoutePath('home', language));
}

export function getHomepageMarkdown(language: Language) {
  const copy = getCopy(language);
  return [
    `# ${site.name}`,
    summaries[language],
    `## ${copy.footer.pageMenu}\n\n${listLinks(pageLinks(language))}`,
    `## ${copy.footer.contact}\n\n- [${site.email}](mailto:${site.email})\n- [${site.phone}](${site.phoneHref})`,
    `## ${copy.footer.legalPages}\n\n${listLinks(copy.footer.legalLinks)}`
  ].join('\n\n') + '\n';
}

export function getLlmsText() {
  return [
    `# ${site.name}`,
    `> ${summaries.es}`,
    ...(Object.keys(languages) as Language[]).map((language) => {
      return `## ${languages[language]}\n\n${listLinks([
        { href: getMarkdownPath(language), label: getCopy(language).nav.links[0].label },
        ...pageLinks(language)
      ])}`;
    }),
    `## Páginas legales\n\n${listLinks(getCopy('es').footer.legalLinks)}`
  ].join('\n\n') + '\n';
}

export function homepageMarkdownResponse(language: Language, head = false, headers = new Headers()) {
  headers.set('Content-Type', `${markdownType}; charset=utf-8`);
  headers.set('Content-Language', language === 'es' ? 'es-ES' : language);
  return new Response(head ? null : getHomepageMarkdown(language), { headers });
}
