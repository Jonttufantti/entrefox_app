import React, { useState, useEffect } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { RadioButton as RBPaper } from 'react-native-paper'
import { useForm } from '../../contexts/FormContext'

// This component is specifically for questions 6 & 10 in Time Management survey

export default function TableRadioBox({ question }) {
	const { handleInputChange } = useForm()

	const [answer, setAnswer] = useState(question.answer ?? [])

	// Copy list and replace index with new value
	const updateValue = (id, newValue) => {
		let answerCopy = [...answer]

		answerCopy[id] = newValue
		setAnswer(answerCopy)
	}

	// Update value to formdata json
	useEffect(() => {
		handleInputChange(question.id.toString(), answer)
	}, [answer])

	return (
		<View>
			{question.rows.map((row, index) => {
				return (
					<View style={styles.container} key={index}>
						<Text style={styles.listText}>{row.text}</Text>
						{/* Goes through every column of the activity and returns a radio button for each column */}

						<RBPaper.Group
							onValueChange={newValue => {
								// TODO: maybe add json parse here
								updateValue(row.id - 1, newValue)
							}}
							value={answer[row.id - 1]}
						>
							{question.columns.map((column, index) => (
								<View style={styles.choiceContainer} key={index}>
									<RBPaper
										value={JSON.stringify({
											row: row.text,
											text: column.text,
											id: column.id,
										})}
										color={'#cddc39'}
									/>
									<Text style={styles.text}>{column.text}</Text>
								</View>
							))}
						</RBPaper.Group>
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
	listText: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginTop: 20,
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
		height: 50,
		borderWidth: 1,
		borderRadius: 10,
		borderColor: '#cddc39',
		marginVertical: 5,
		padding: 10,
		fontSize: 14,
		textAlignVertical: 'top',
	},
})
