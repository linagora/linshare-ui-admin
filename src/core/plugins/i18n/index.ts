import { createI18n } from 'vue-i18n';
import i18nService from '@/core/services/I18nService';
import messages from '@/core/plugins/i18n/locales';
import { DATETIME_FORMATS as datetimeFormats } from './formats';

const locale = i18nService && i18nService.getLocale();

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  missingWarn: false,
  fallbackWarn: false,
  escapeParameter: true,
  datetimeFormats,
  locale,
  fallbackLocale: 'en',
  messages,
});

export default i18n;
