import React, { useState } from 'react'
import { StyleSheet, View, Text, TextInput } from 'react-native'
import { useForm } from '../../contexts/FormContext'

export default function TextBoxQuestion({ question }) {
	const { handleInputChange } = useForm()

	return (
		<View>
			{/* <Text style={styles.title}>{question.title}</Text> */}
			{/* Display question's description if it has one */}
			{/* {question.description != '' ? (
				<Text style={styles.description}>{question.description}</Text>
			) : null} */}

			<TextInput
				style={styles.textInput}
				multiline={true}
				defaultValue={question.answer}
				onChangeText={text => handleInputChange(question.id.toString(), text)} // Save the written text into the question's answer
			/>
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
		alignSelf: 'center',
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		marginRight: 35,
	},
})
