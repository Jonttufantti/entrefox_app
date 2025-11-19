import React, { useState, useEffect } from 'react'
import {
	StyleSheet,
	View,
	Text,
	TextInput,
	TouchableOpacity,
} from 'react-native'
import { useForm } from '../../contexts/FormContext'
import { useTranslation } from 'react-i18next'

// This component is specifically for question 12 in the Development Discussion survey
export default function MultiText({ question }) {
	const { handleInputChange } = useForm()
	const { t: getGeneralT } = useTranslation('general')

	// Todo: put this into initialformstate.js?
	const [answer, setAnswer] = useState(
		question.answer.length !== 0
			? question.answer
			: [
				{
					id: 0,
					innerFields: [
						{ id: 0, value: '' },
						{ id: 1, value: '' },
						{ id: 2, value: '' },
					],
				},
				{
					id: 1,
					innerFields: [
						{ id: 0, value: '' },
						{ id: 1, value: '' },
						{ id: 2, value: '' },
					],
				},
				{
					id: 2,
					innerFields: [
						{ id: 0, value: '' },
						{ id: 1, value: '' },
						{ id: 2, value: '' },
					],
				},
			]
	)

	// Default value for how many text boxes are displayed
	// Todo: this is leagcy and should be done differently
	const [amount, setAmount] = useState(
		answer.filter(field => field.innerFields[0].value != '').length - 1
	)

	const updateValue = (field, innerField, newValue) => {
		let answerCopy = [...answer]

		answerCopy[field].innerFields[innerField].value = newValue
		setAnswer(answerCopy)
	}

	useEffect(() => {
		handleInputChange(question.id.toString(), answer)
	}, [answer])

	// Creates text input boxes according to i (index)
	// Todo: refactor
	const createBoxes = i => {
		let list

		// Go through the inner fields and return text boxes
		list = question.fields[i].innerFields.map((innerField, index) => (
			<View key={innerField.id}>
				<Text style={styles.text}>{innerField.text}</Text>
				<TextInput
					style={styles.textInput}
					multiline={true}
					defaultValue={question.answer[i]?.innerFields[innerField.id].value}
					onChangeText={text => updateValue(i, innerField.id, text)} // Save the written text into the inner field's answer
				/>
			</View>
		))

		return <View key={i}>{[list]}</View>
	}

	return (
		<View>
			{/* <Text style={styles.title}>{question.title}</Text> */}
			{/* Display question's description if it has one */}
			{/*/ Keep this for now*/}
			{question.description != '' ? (
				<Text style={styles.description}>{question.description}</Text>
			) : null}
			{/*/ Keep this for now*/}
			{/* Check the 'amount' and create the correct amount of text boxes */}
			{amount == 0 ? createBoxes(0) : null}
			{amount == 1 ? [createBoxes(0), createBoxes(1)] : null}
			{amount == 2 ? [createBoxes(0), createBoxes(1), createBoxes(2)] : null}

			{/* Check the 'amount' and change the buttons accordingly */}
			{/* Pressing the buttons changes the 'amount' and also the question's general answer */}

			{/* Todo: clean all this */}
			
			<View style={styles.buttonContainer}>
				{amount < 2 ? (
					<TouchableOpacity
						style={styles.button}
						onPress={() => {
							setAmount(amount + 1)
						}}
					>
						<Text style={styles.buttonText}>
							+ {getGeneralT('add_new_objective')}
						</Text>
					</TouchableOpacity>
				) : null}

				{amount > 0 ? (
					<TouchableOpacity
						style={{ ...styles.button, backgroundColor: '#ffc400' }}
						onPress={() => {
							setAmount(amount - 1)
							question.fields[1].innerFields.forEach(element => {
								element.answer = null
							})
						}}
					>
						<Text style={styles.buttonText}>
							- {getGeneralT('delete_new_objective')}
						</Text>

					</TouchableOpacity>
				) : null}
			</View>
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
	textInput: {
		height: 150,
		borderWidth: 1,
		borderRadius: 10,
		borderColor: '#cddc39',
		marginVertical: 5,
		padding: 10,
		fontSize: 14,
		textAlignVertical: 'top',
	},
	text: {
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		marginRight: 20,
		marginTop: 10,
	},
	buttonContainer: {
		justifyContent: 'space-around',
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 150,
		height: 30,
		marginVertical: 10,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
	},
})
