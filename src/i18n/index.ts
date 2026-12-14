import { computed, readonly, ref, watchEffect } from 'vue';
import nl from './nl';
import en from './en';

export type Messages = typeof nl;
export type Locale = 'nl' | 'en';

const messages: Record<Locale, Messages> = { nl, en };
const STORAGE_KEY = 'idc-locale';

function isLocale(value: unknown): value is Locale {
  return value === 'nl' || value === 'en';
}

/** An explicit choice from the switch wins; otherwise the first Dutch or English
 * entry in the browser's language preferences. Anyone else gets English. */
function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Storage blocked (private mode, disabled cookies): fall back to detection.
  }

  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of preferred) {
    const base = tag?.toLowerCase().split('-')[0];
    if (isLocale(base)) return base;
  }
  return 'en';
}

const locale = ref<Locale>(detectLocale());
const t = computed(() => messages[locale.value]);

watchEffect(() => {
  document.documentElement.lang = locale.value;
  document.title = t.value.meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', t.value.meta.description);
});

function setLocale(next: Locale) {
  locale.value = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Not persisted; the choice still applies for this visit.
  }
}

export function useI18n() {
  return { locale: readonly(locale), t, setLocale };
}
