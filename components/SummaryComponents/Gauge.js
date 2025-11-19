import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { getAnswerByID } from '../../utils'
import { useTranslation } from 'react-i18next'
import { Linking } from 'react-native'

const Gauge = ({ type, title, content, skillsPoints }) => {
	const answer = getAnswerByID(content[0].answer)
	if (type === 'number-gauge') {
		return (
			<View>
				<Text style={styles.gaugeDescription}>{title}</Text>
				<View style={styles.gaugeContainer}>
					<Text style={styles.leftGaugeNumber}>1</Text>
					<AnimatedCircularProgress
						size={120}
						width={15}
						fill={answer.value * 10}
						tintColor='#cddc39'
						backgroundColor='#e6ee9c'
						arcSweepAngle={180}
						rotation={270}
						style={{ alignSelf: 'center' }}
					/>
					<Text style={styles.rightGaugeNumber}>10</Text>
				</View>
				<Text style={styles.gaugeValue}>{answer.value} </Text>
			</View>
		)
	
	} else if (type === 'skills-gauge') {
		// SKILLS STUFF

		const page = content[0].answer.substr(2)
		const points_answer = skillsPoints.points[page]
		const max_points_answer = skillsPoints.maxPoints[page]

		const { t: getTranslation } = useTranslation('skills', {
			keyPrefix: 'skills',
		})

		const ratios = {
			marketing: [0.4375, 0.625, 0.843],
			economic: [0.45, 0.6, 0.84],
			legal: [0.45, 0.65, 0.85],
			development: [0.425, 0.625, 0.825],
			leadership: [0.428, 0.642, 0.857],
			selfInspection: [0.4375, 0.625, 0.843],
		}

		const values = {
			0: [14, 20, 27],
			1: [12, 18, 24],
			2: [9, 13, 17],
			3: [17, 25, 33],
			4: [12, 18, 24],
			5: [14, 20, 27],
		}

		const answerRatio = parseFloat(
			(points_answer / max_points_answer).toFixed(2)
		)
		const titleText = () => {
			if (ratios[page][2] <= answerRatio) {
				return getTranslation('grading.many_strengths')
			} else if (ratios[page][1] <= answerRatio) {
				return getTranslation('grading.strengths')
			} else if (ratios[page][0] <= answerRatio) {
				return getTranslation('grading.improve')
			} else {
				return getTranslation('grading.lots_to_improve')
			}
		}
		const { t: getFeedbackT } = useTranslation('skills', {
			keyPrefix: 'feedback',
		})
		const feedbackText = getFeedbackT(page, { returnObjects: true })

		const getFeedback = value => {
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

		const textOrLink = () => {
			let textOrArray = getFeedback(points_answer)

			if (Array.isArray(textOrArray))
				return textOrArray.map(text => {
					return text.substr(0, 2) === '<a' ? (
						<Text
							key={text}
							style={{ color: 'blue' }}
							onPress={() =>
								Linking.openURL(
									text.substr(
										text.search("<a href='") + 9,
										text.search("'>") - 9
									)
								)
							}
						>
							{text.replace(/<\/?[^>]+(>|$)/g, '')}{' '}
						</Text>
					) : (
						<Text key={text}>{text} </Text>
					)
				})
			return <Text>{textOrArray} </Text>
		}

		return (
			<View key={title}>
				<Text>{textOrLink()}</Text>
				{/* <Text>{getFeedback(points_answer)}</Text> */}
				<Text style={styles.gaugeDescription}>{title}</Text>
				<View style={styles.gaugeContainer}>
					<AnimatedCircularProgress
						size={120}
						width={15}
						fill={answerRatio * 100}
						tintColor='#cddc39'
						backgroundColor='#e6ee9c'
						arcSweepAngle={180}
						rotation={270}
						style={{ alignSelf: 'center' }}
					/>
				</View>
				<Text style={styles.gaugeText}>{titleText()}</Text>
			</View>
		)
		// SKILLS STUF ENDS
	}

	return (
		<View>
			<Text style={styles.gaugeDescription}>{title}</Text>
			<View style={styles.gaugeContainer}>
				<AnimatedCircularProgress
					size={120}
					width={15}
					fill={(6 - answer.value?.id) * 20}
					tintColor='#cddc39'
					backgroundColor='#e6ee9c'
					arcSweepAngle={180}
					rotation={270}
					style={{ alignSelf: 'center' }}
				/>
			</View>
			<Text style={styles.gaugeText}>{answer.value?.text}</Text>
		</View>
	)
}


export default Gauge

const styles = StyleSheet.create({
	gaugeDescription: {
		alignSelf: 'center',
		fontSize: 14,
		marginVertical: 20,
	},
	gaugeContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
	},
	leftGaugeNumber: {
		alignSelf: 'center',
		marginRight: 10,
	},
	rightGaugeNumber: {
		alignSelf: 'center',
		marginLeft: 10,
	},
	gaugeValue: {
		alignSelf: 'center',
		fontSize: 22,
		marginTop: -70,
		marginBottom: 20,
	},
	gaugeText: {
		alignSelf: 'center',
		fontSize: 16,
		marginTop: -60,
		marginBottom: 20,
	},
})
