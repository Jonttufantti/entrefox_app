import { useTranslation } from 'react-i18next'

// This file has functions related to giving correct skills feedback

// value range for correct feedback (14-20 points you get one feedback option, at 20-27 another etc..)
const values = {
	0: [14, 20, 27],
	1: [12, 18, 24],
	2: [9, 13, 17],
	3: [17, 25, 33],
	4: [12, 18, 24],
	5: [14, 20, 27],
}

export const skillsPoints = formData => {
	// Calculate the amount of points user got from their choices from questions
	const totalPoints = page => {
		return formData[page - 1].answers.reduce((prev, cur) => {
			if (cur.id !== 0) {
				// console.log('red', cur.value?.id)
				return prev + cur.value?.id
			}
			return 0
		}, 0)
	}

	const maxPoints = {
		marketing: (formData[1].answers.length - 1) * 4,
		economic: (formData[2].answers.length - 1) * 4,
		legal: (formData[3].answers.length - 1) * 4,
		development: (formData[4].answers.length - 1) * 4,
		leadership: (formData[5].answers.length - 1) * 4,
		selfInspection: 5 * 3 + 3 * 4, // this has five 3 point choice questions and three worth 4 points.
	}

	// used in radar chart
	const points = {
		marketing:
			maxPoints.marketing - totalPoints(2) + formData[1].answers.length - 1,
		economic:
			maxPoints.economic - totalPoints(3) + formData[2].answers.length - 1,
		legal: maxPoints.legal - totalPoints(4) + formData[3].answers.length - 1,
		development:
			maxPoints.development - totalPoints(5) + formData[4].answers.length - 1,
		leadership:
			maxPoints.leadership - totalPoints(6) + formData[5].answers.length - 1,
		selfInspection:
			maxPoints.selfInspection -
			totalPoints(7) +
			formData[6].answers.length -
			1,
	}

	return { points: points, maxPoints: maxPoints }
}

export const marketingFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('marketing', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}
export const economicFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('economic', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}
export const legalFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('legal', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}
export const developmentFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('development', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}
export const leadershipFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('leadership', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}
export const selfInspectionFeedback = value => {
	const { t: getTranslation } = useTranslation('feedback')
	const feedbackText = getTranslation('selfInspection', { returnObjects: true })

	if (value >= values[0][2]) {
		return feedbackText['id_1']
	} else if (value >= values[0][1]) {
		return feedbackText['id_2']
	} else if (value >= values[0][0]) {
		return feedbackText['id_3']
	} else {
		return feedbackText['id_4']
	}
}

export default marketingFeedback
