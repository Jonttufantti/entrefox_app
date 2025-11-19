import { StyleSheet, Text, View, Linking } from 'react-native'
import React from 'react'
import { getAnswerByID } from '../../utils'
import Moment from 'moment'
import { extendMoment } from 'moment-range'

const SummaryText = ({ content }) => {
	const moment = extendMoment(Moment)

	// sometimes text is not a string and this checks that
	const textOrValue = answer => {
		const value = getAnswerByID(answer)?.value

		return String(value === undefined ? value : value?.text)
	}

	// todo: these could be added to time.json answers
	const secondAnswer = getAnswerByID([2, 2])?.value.id // TIME third question's value
	const thirdAnswer = getAnswerByID([4, 7])?.value.id // TIME third question's value
	const timeQuestion = getAnswerByID([5, 8])?.value // TIME for second date answer

	// Handles objects that have links
	const linkObject = (array, answer) => {
		if (thirdAnswer === 3) return null
		return array.map((item, index) => {
			return (
				<React.Fragment key={'link' + index}>
					<Text style={styles.textSmall}>{item.text} </Text>
					<Text
						style={[styles.textSmall, { color: 'blue' }]}
						key={item.id}
						onPress={() => Linking.openURL(item.link)}
					>
						{item.link}
						{item.id === 2 ? ' ' : '. '}
					</Text>
				</React.Fragment>
			)
		})
	}

	// Some outcomes are objects instead of arrays
	const outcomesObject = (outcomes, answer) => {
		return Object.entries(outcomes).map(([key, value]) => {
			if (typeof value[0] !== 'string') {
				return linkObject(value, answer)
			}

			return (
				// Chooses the correct outcome really badly, refactor
				<Text key={'outcome' + key} style={styles.textSmall}>
					{key !== 'id_2' && value[thirdAnswer - 1]}
					{thirdAnswer === 2 && ','}
				</Text>
			)
		})
	}

	// There are two date fields in time and they have different text outcomes that are handled here
	const dateText = (outcomes, answer, id) => {
		switch (id) {
			case 4:
				if (secondAnswer !== 3) {
					const date = moment(answer).format('DD.MM.YYYY')

					return Object.entries(outcomes).map(([key, value]) => {
						const choice =
							date === 'Invalid date' ? value[0] : value[1] + ' ' + date

						return (
							<Text key={'date' + key} style={styles.textSmall}>
								{key === 'id_2' ? choice + '.' : value[secondAnswer - 1]}
								{secondAnswer === 2 && ','}{' '}
							</Text>
						)
					})
				}
			case 9:
				if (thirdAnswer !== 3) {
					return Object.entries(outcomes).map(([key, value]) => {
						const date = moment(answer).format('DD.MM.YYYY')
						const choice =
							date === 'Invalid date'
								? ', ' + value[0]
								: ' ' + value[1] + ' ' + date

						return (
							// Chooses the correct outcome really badly, refactor
							<Text key={'outcome' + key} style={styles.textSmall}>
								{key !== 'id_2' && value[thirdAnswer - 1]}
								{key === 'id_1' && ' ' + timeQuestion?.text.toLowerCase()}
								{key === 'id_2' && choice + '. '}
								{thirdAnswer === 2 && ','}
							</Text>
						)
					})
				}
		}
		// In case user answered option 3, show outcome 3
		return <Text style={styles.textSmall}>{outcomes.id_1[2]} </Text>
	}

	const paragraph = content.map(item => {
		const answer = getAnswerByID(item.answer).value

		// If object has outcomes
		if ('outcomes' in item) {
			// IF item is object and not array
			if (item.outcomes.constructor.toString().indexOf('Array') == -1) {
				// THE ANSWER FOR THIS IS A DATE!
				if (answer.id === undefined)
					return dateText(item.outcomes, answer, item.answer[1])

				// if not date
				return outcomesObject(item.outcomes, answer)
			}

			return (
				<React.Fragment key={'para' + item.id}>
					<Text style={styles.textSmall}>{item.outcomes[answer.id - 1]}</Text>
				</React.Fragment>
			)
		}

		return (
			<React.Fragment key={item.id}>
				<Text style={styles.textSmall}>
					{item.text}{' '}
					{item.answer !== undefined ? (
						<Text>{textOrValue(item.answer)}</Text>
					) : null}
				</Text>
			</React.Fragment>
		)
	})

	return <Text style={{ marginBottom: 10 }}>{paragraph}</Text>
}

export default SummaryText

const styles = StyleSheet.create({
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
	},
})
