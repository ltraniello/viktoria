import type { ImageMetadata } from 'astro';
import type { Translations } from '../i18n/fr';

export interface Teacher {
  /** Key of the translated role/bio/languages in src/i18n/*.ts → teachers.items */
  id: keyof Translations['teachers']['items'];
  name: string;
  /** Optional portrait: import it from src/assets and set it here. Initials are shown otherwise. */
  photo?: ImageMetadata;
}

// TODO: replace the placeholder teachers with the real team and add portraits.
export const teachers: Teacher[] = [
  { id: 'viktoria', name: 'Viktoria' },
  { id: 'second', name: 'Prénom Nom' },
  { id: 'third', name: 'Prénom Nom' },
];
