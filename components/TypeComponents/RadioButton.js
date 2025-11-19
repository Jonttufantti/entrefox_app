import React, { useState } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { RadioButton as RBPaper } from 'react-native-paper'
import { useForm } from '../../contexts/FormContext'

export default function RadioButton({ question }) {
	const { handleInputChange, currentForm, currentPage } = useForm()

	// Stringify so that RBPpaper.Group knows what was answered.
	const [checked, setChecked] = useState(JSON.stringify(question.answer))
	return (
		<View style={styles.container}>
			{/* Goes through every choice of the question and returns a radio button for each choice */}
			<RBPaper.Group
				onValueChange={newValue => {
					setChecked(newValue)
					handleInputChange(question.id.toString(), newValue)
				}}
				value={checked}
			>
				{question.choices.map((choice, index) => (
					<View style={styles.choiceContainer} key={index}>
						{/* stringify because value cant be object */}
						<RBPaper
							value={JSON.stringify({ id: choice.id, text: choice.text })}
							color={'#cddc39'}
						/>

						<Text style={styles.text}>{choice.text}</Text>
					</View>
				))}
			</RBPaper.Group>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#d0edcf',
		marginHorizontal: 10,
		marginVertical: 10,
		paddingVertical: 20,
		paddingHorizontal: 10,
	},

	choiceContainer: {
		flexDirection: 'row',
		marginVertical: 5,
	},
	text: {
		alignSelf: 'center',
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		marginRight: 35,
	},
})
