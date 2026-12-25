import Negotiator from 'negotiator';
import { site } from '$lib/site';
import { getLanguageFromPath, getRouteKey, getRoutePath } from '$lib/i18n/routes';
import {
  getMarkdownPath,
  homepageMarkdownResponse,
  llmsPath,
  markdownType
} from '$lib/server/agent-content';

const htmlLanguageByCode = {
  es: 'es-ES',
  ca: 'ca',
  en: 'en'
};
const htmlMediaType = 'text/html; charset=utf-8';
const markdownMediaType = `${markdownType}; charset=utf-8`;

/** @type {import('@sveltejs/kit/hooks').Handle} */
export const handle = async ({ event, resolve }) => {
  const language = getLanguageFromPath(event.url.pathname) ?? 'es';
  const htmlLanguage = htmlLanguageByCode[language] ?? htmlLanguageByCode.es;

  const isHomepage =
    getRouteKey(event.url.pathname) === 'home' &&
    event.url.pathname === getRoutePath('home', language) &&
    !event.isDataRequest &&
    ['GET', 'HEAD'].includes(event.request.method);
  const links = isHomepage
    ? [
        `<${llmsPath}>; rel="describedby"; type="text/plain"`,
        `<${getMarkdownPath(language)}>; rel="alternate"; type="${markdownType}"`,
        `<${getRoutePath('about', language)}>; rel="about"`,
        '</terminos>; rel="terms-of-service"'
      ]
    : [];
  if (isHomepage) {
    const accept = event.request.headers.get('accept') ?? undefined;
    const negotiator = new Negotiator({ headers: { accept } });
    if (
      negotiator.mediaTypes().some((type) => type.toLowerCase() === markdownType) &&
      negotiator.mediaType([htmlMediaType, markdownMediaType]) === markdownMediaType
    ) {
      return homepageMarkdownResponse(
        language,
        event.request.method === 'HEAD',
        new Headers({ Vary: 'Accept', Link: links.join(', ') })
      );
    }
  }

  const response = await resolve(event, {
    transformPageChunk: ({ html }) =>
      html
        .replaceAll('%eima.url%', site.url)
        .replaceAll('%eima.email%', site.email)
        .replaceAll('%eima.phone%', site.phone)
        .replaceAll('%eima.instagram%', site.socials.instagram)
        .replaceAll('%eima.name%', site.name)
        .replaceAll('%eima.logoDark%', site.logoDark)
        .replaceAll('%eima.themeColor%', site.themeColor)
        .replace('<html lang="es-ES">', `<html lang="${htmlLanguage}">`)
        .replace(
          '<meta http-equiv="content-language" content="es-ES" />',
          `<meta http-equiv="content-language" content="${htmlLanguage}" />`
        )
  });
  if (isHomepage && response.ok) {
    response.headers.append('Vary', 'Accept');
    response.headers.append('Link', links.join(', '));
  }
  return response;
};
