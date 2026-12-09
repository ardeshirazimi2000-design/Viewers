import i18n from 'i18next';
import Backend from 'i18next-locize-backend';
import LastUsed from 'locize-lastused';
import Editor from 'locize-editor';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import customDebug from './debugger';
import pkg from '../package.json';
import { debugMode, detectionOptions } from './config';
import { getLanguageLabel, getAvailableLanguagesInfo } from './utils.js';
import locales from './locales';

function addLocales(newLocales) {
  customDebug(`Adding locales ${newLocales}`, 'info');
  Object.keys(newLocales).forEach(key => {
    Object.keys(newLocales[key]).forEach(namespace => {
      i18n.addResourceBundle(key, namespace, newLocales[key][namespace], true, true);
    });
  });
  customDebug('Locales added successfully', 'info');
}

const locizeOptions = {
  projectId: process.env.LOCIZE_PROJECTID,
  apiKey: process.env.LOCIZE_API_KEY,
  referenceLng: 'en-US',
  fallbacklng: 'en-US',
};
const envUseLocize = !!process.env.USE_LOCIZE;
const envApiKeyAvailable = !!process.env.LOCIZE_API_KEY;
const DEFAULT_LANGUAGE = 'fa';

function updateDocumentDirection(language = i18n.language) {
  if (typeof document === 'undefined') return;
  const baseLanguage = (language || DEFAULT_LANGUAGE).toLowerCase().split('-')[0];
  document.documentElement.dir = ['fa', 'ar', 'he', 'ur'].includes(baseLanguage) ? 'rtl' : 'ltr';
  document.documentElement.lang = language || DEFAULT_LANGUAGE;
}

i18n.on('languageChanged', updateDocumentDirection);

function initI18n(detection = detectionOptions, useLocize = envUseLocize, apiKeyAvailable = envApiKeyAvailable) {
  const options = {
    fallbackLng: 'en-US',
    lng: DEFAULT_LANGUAGE,
    debug: debugMode,
    keySeparator: false,
    interpolation: { escapeValue: false },
    detection,
    react: { useSuspense: true },
  };
  let initialized;

  if (useLocize) {
    initialized = i18n
      .use(Backend)
      .use(LastUsed)
      .use(Editor)
      .use(LanguageDetector)
      .use(initReactI18next)
      .init({
        ...options,
        saveMissing: apiKeyAvailable,
        backend: locizeOptions,
        locizeLastUsed: locizeOptions,
        editor: {
          ...locizeOptions,
          onEditorSaved: async (lng, ns) => {
            await i18n.reloadResources(lng, ns);
            i18n.emit('editorSaved');
          },
        },
        react: { useSuspense: true, bindI18n: 'languageChanged editorSaved' },
      });
  } else {
    initialized = i18n.use(LanguageDetector).use(initReactI18next).init({ ...options, resources: locales });
  }

  return initialized.then(t => {
    i18n.T = t;
    updateDocumentDirection(i18n.language);
    customDebug('T function available.', 'info');
  });
}

customDebug(`version ${pkg.version} loaded.`, 'info');
i18n.initializing = initI18n();
i18n.initI18n = initI18n;
i18n.addLocales = addLocales;
i18n.availableLanguages = getAvailableLanguagesInfo(locales);
i18n.defaultLanguage = { label: getLanguageLabel(DEFAULT_LANGUAGE), value: DEFAULT_LANGUAGE };
i18n.currentLanguage = () => ({ label: getLanguageLabel(i18n.language), value: i18n.language });

export default i18n;
