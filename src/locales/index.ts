import { en } from './en';
import { fr } from './fr';
import { de } from './de';
import { pt } from './pt';
import { lb } from './lb';

export type Language = 'en' | 'fr' | 'de' | 'pt' | 'lb';

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
  shortLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇬🇧', shortLabel: 'EN' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', shortLabel: 'FR' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', shortLabel: 'DE' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', shortLabel: 'PT' },
  { code: 'lb', name: 'Lëtzebuergesch', flag: '🇱🇺', shortLabel: 'LU' },
];

export const translations = {
  en,
  fr,
  de,
  pt,
  lb,
};

export type TranslationSchema = typeof en;
