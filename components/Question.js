import React from 'react'
import { typeComponent } from '././TypeComponents/Typecomponent'
import { StyleSheet, View, Text } from 'react-native'
import { useForm } from '../contexts/FormContext'
import { getAnswerByID } from '../utils'

const Question = ({ questions, page, answers }) => {
	const { currentForm } = useForm()

	// skip question based on checkbox answer
	// todo: Refactor?
	const healthCheckbox = question => {
		// amount of radios in health is determined by this question
		if (currentForm === 'health' && page === 4) {
			const answer = getAnswerByID([3, 11]).value.filter(item => item.isChecked)

			const result = answer.find(item => {
				return item.id * 2 === question.id - 10
			})

			const result2 = answer.find(item => {
				return item.id * 2 === question.id - 11
			})

			if (result2 != undefined) return true
			if (result === undefined) return false
		}
		return true
	}

	// Render all questions on page
	return (
		<>
			{questions.map(
				question =>
					healthCheckbox(question) && (
						<View style={styles.container} key={question.id}>
							<Text style={styles.title}>{question.title}</Text>
							<Text style={styles.description}>{question.description}</Text>
							{/* Component is determined based on it's type in typeComponent */}
							{typeComponent({
								...question,
								page,
								answer: answers.answers.find(
									answer => answer.id === question.id
								).value,
							})}
						</View>
					)
			)}
		</>
	)
}
const styles = StyleSheet.create({
	title: {
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		fontWeight: 'bold',
	},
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
	description: {
		fontSize: 14,
		lineHeight: 20,
		color: '#868686',
		fontStyle: 'italic',
		marginBottom: 10,
	},
})
export default Question
