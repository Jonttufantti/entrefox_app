import React, { useState } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { Checkbox } from 'react-native-paper'
import { useForm } from '../../contexts/FormContext'

export default function CheckBox({ question }) {
	
	const { handleInputChange } = useForm()

	// console.log(question.answer)
	const [checked, setChecked] = useState(question.answer)

	const updateState = id => {
		let copy = [...checked]

		copy[id].isChecked = !copy[id].isChecked

		setChecked(copy)

		handleInputChange(question.id.toString(), copy)
	}

	return (
		<View>
			{/* Goes through every choice of the question and returns a checkbox for each choice */}
			{question.choices.map((checkbox, index) => {
				return (
					<View style={styles.choiceContainer} key={index}>
						<Checkbox.Android
							value={checked[checkbox.id - 1].isChecked}
							status={
								checked[checkbox.id - 1].isChecked ? 'checked' : 'unchecked'
							}
							color={'#cddc39'}
							onPress={() => {
								updateState(checkbox.id - 1)
							}}
						/>
						<Text style={styles.text}>{checkbox.text}</Text>
					</View>
				)
			})}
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
	title: {
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		fontWeight: 'bold',
	},
	description: {
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		fontStyle: 'italic',
		marginBottom: 10,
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

