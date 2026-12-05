import { dev } from '$app/env';
import { error } from '@sveltejs/kit';
import { patientPrivacyHtml } from './content.server';

export const prerender = false;

export function load({ setHeaders }) {
  if (!dev) error(404, 'Página no encontrada');

  setHeaders({ 'cache-control': 'no-store' });
  return { patientPrivacyHtml };
}
