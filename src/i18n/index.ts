import fr from './fr.json';
import es from './es.json';
import en from './en.json';

export const languages = ['fr', 'es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'fr';

const dict = { fr, es, en };
export const getT = (lang: Lang) => dict[lang];
