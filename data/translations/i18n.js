import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { finnish } from './fi'
import { english } from './en'

i18n.use(initReactI18next).init({
		lng: 'fi',
		fallbackLng: 'fi',
		returnEmptyString: false,
		compatibilityJSON: 'v3',
		resources: {
			fi: finnish,
			en: english,
		},
		react: {
			/** In case of suspense errors */
			useSuspense: false,
		},
	})

export default i18n
