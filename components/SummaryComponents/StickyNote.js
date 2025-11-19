import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { getAnswerByID } from '../../utils'

const StickyNote = ({ content }) => {
	const answer = getAnswerByID(content[0].answer)
	return (
		<>
			<Text style={styles.textSmall}>{content[0].text}</Text>
			<View style={styles.noteContainer}>
				<Text style={{ fontSize: 14 }}>{answer.value}</Text>
			</View>
		</>
	)
}

export default StickyNote

const styles = StyleSheet.create({
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginVertical: 10,
	},
	noteContainer: {
		justifyContent: 'center',
		alignSelf: 'center',
		marginBottom: 50,
		padding: 10,
		backgroundColor: '#cddc39',
		height: 200,
		width: 200,
		shadowColor: '#000000',
		shadowOpacity: 0.7,
		elevation: 7,
	},
})
