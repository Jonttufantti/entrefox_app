import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { getAnswerByID } from '../../utils'

const CheckboxText = ({ content }) => {
	return content.map(item => {
		const answer = getAnswerByID(item.answer[0].answer).value.filter(
			item => item.isChecked
		)
		const answer2 = getAnswerByID(item.answer[1].answer).value
		return (
			<View key={item.id}>
				<Text style={styles.textSmall}>
					{item.text}{' '}
					{answer.map((box, index) => {
						return index + 1 === answer.length ? (
							<Text key={box.text}>ja {box.text}. </Text>
						) : (
							<Text key={box.text}>
								{box.text}
								{index + 1 === answer.length && ','}{' '}
							</Text>
						)
					})}
					{item.outcomes[answer2.id - 1]}
				</Text>
			</View>
		)
	})
}

export default CheckboxText

const styles = StyleSheet.create({
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
	},
})
