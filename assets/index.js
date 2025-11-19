import Badge from './badge.png'
import Business from './business.png'
import EntreFoxLogoSquare from './Entrefox_logo_square.png'
import EntreFoxLogo from './Entrefox_logo.png'
import Logos from './logos.png'
import Stocks from './stocks.png'
import YellowCardSmall from './yellow_small.png'
import YellowCard from './yellow.png'
import i18next from 'i18next'

export const General = {
	Badge,
	Business,
	EntreFoxLogoSquare,
	EntreFoxLogo,
	Logos,
	Stocks,
	YellowCardSmall,
	YellowCard,
}

export { default as EnglishImages } from './en'
import { default as EnglishImages } from './en'

export { default as DevelopImages } from './develop'
export { default as HealthImages } from './health'
export { default as SkillsImages } from './skills'
export { default as TimeImages } from './time'

import { default as DevelopImages } from './develop'
import { default as HealthImages } from './health'
import { default as SkillsImages } from './skills'
import { default as TimeImages } from './time'

export let AllImages

if (i18next.language == 'en') {
	AllImages = {
		general: General,
		develop: EnglishImages.DevelopEnglish,
		health: EnglishImages.HealthEnglish,
		skills: EnglishImages.SkillsEnglish,
		time: EnglishImages.TimeEnglish,
	}
}
AllImages = {
	general: General,
	develop: DevelopImages,
	health: HealthImages,
	skills: SkillsImages,
	time: TimeImages,
}
