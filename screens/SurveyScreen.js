import React, { useEffect } from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { useForm } from '../contexts/FormContext'
import { validatedButton, getAnswerByID } from '../utils'

import Parts from '../components/Parts'
import ButtonHandler from '../components/ButtonHandler'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import test from '../test'
import BottomTab from '../components/BottomTab'
import { useRef } from 'react'


export default function SurveyScreen({ route }) {
	const navigation = useNavigation()

	const { source } = route.params
	const {
		currentPage,
		setCurrentPage,
		formData,
		currentForm,
		setCurrentForm,
		handleSubmitChange,
		setFormData,
	} = useForm()
	// setFormData(test)

	// console.log('## surveyscreen', formData[source], 'cur', currentForm)
	const { t: getTranslation } = useTranslation(source, {
		keyPrefix: 'questions',
	})
	const questionSets = getTranslation('questions', { returnObjects: true })
	const { t: getGeneralT } = useTranslation('general')

	const firstAnswer = getAnswerByID([1, 1]) // DEVELOP First question's value

	

	const secondAnswer = getAnswerByID([2, 2])?.value?.id // TIME second question's value
	const thirdAnswer = getAnswerByID([4, 7])?.value?.id // TIME third question's value

	const handleNextPage = () => {
		// Check if 'Seuraava' needs to skip one page based on first question's answer
		switch (source) {
			case 'develop':
				
				if (firstAnswer.value.text === questionSets[0].questions[0].choices[1].text && currentPage === 1) {
					setCurrentPage(currentPage + 2)
					return
				}
				else {
					setCurrentPage(currentPage + 1)
					return
				}
				return


			case 'time':
				// if user answered "NO"
				if (secondAnswer === 3 && currentPage === 2) {
					setCurrentPage(currentPage + 2)
					return
				}
				if (thirdAnswer === 3 && currentPage === 4) {
					setCurrentPage(currentPage + 2)
					return
				}
				setCurrentPage(currentPage + 1)

				return

			default:
				setCurrentPage(currentPage + 1)
		}
	}

	const handlePreviousPage = () => {
		// Check if 'Edellinen' needs to skip one page based on first question's answer
		switch (source) {
			case 'develop':
				firstAnswer === questionSets[0].questions[0].choices[1].text &&
				currentPage === 3
					? setCurrentPage(currentPage - 2)
					: setCurrentPage(currentPage - 1)
				return

			case 'time':
				// if user answered "NO"
				if (secondAnswer === 3 && currentPage === 4) {
					setCurrentPage(currentPage - 2)
					return
				}
				if (thirdAnswer === 3 && currentPage === 6) {
					setCurrentPage(currentPage - 2)
					return
				}
				setCurrentPage(currentPage - 1)

				return

			default:
				setCurrentPage(currentPage - 1)
		}
	}

	// Button handlers
	const handlePreviousButton = () => {
		// Remove 'Edellinen' button when viewing first page
		if (currentPage === 1) {
			return null
		} else {
			return (
				<ButtonHandler
					text={getGeneralT('previous')}
					handlePagination={() => handlePreviousPage()}
				/>
			)
		}
	}

	const handleNextButton = () => {
		// Last button to submit the survey with different styling
		if (questionSets.length === currentPage) {
			// if (true) {
			return (
				<ButtonHandler
					text={getGeneralT('im_ready')}
					handlePagination={() => {
						handleSubmitChange(source)
						navigation.navigate('SummaryScreen', { source: source })
					}}
					questionSets={questionSets}
				/>
			)
		}
		return (
			<ButtonHandler
				text={getGeneralT('next')}
				handlePagination={() => handleNextPage()}
				questionSets={questionSets}
			/>
		)
	}

	const scrollRef = useRef()
	useEffect(() => {
		scrollRef.current?.scrollTo({
			y: 0,
			animated: true,
		})
	}, [currentPage])

	return (
		<View style={styles.container}>
			<ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
				<View>
					{console.log('#####', questionSets, 'questions', currentPage)}
					<Parts
						questionSets={questionSets}
						currentPage={currentPage}
						answers={formData[source]}
					/>
				</View>
				{/* Helper text if button is disabled */}
				<View>
					{validatedButton() ? (
						<Text style={styles.answerAllText}>
							{getGeneralT('answer_all')}
						</Text>
					) : null}
				</View>
				{/* Previous and Next buttons */}
				<View style={styles.buttonContainer}>
					<View>{handlePreviousButton()}</View>
					<View>{handleNextButton()}</View>
				</View>
			</ScrollView>
			{/*Bottom navigation*/}
			<BottomTab />
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f5f5f5',
	},

	textBig: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginVertical: 20,
	},
	textSmall: {
		fontSize: 14,
		color: '#868686',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginBottom: 10,
	},
	answerAllText: {
		fontSize: 14,
		color: '#e06666',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginVertical: 20,
		textAlign: 'center',
	},
	buttonContainer: {
		flexDirection: 'row',
		justifyContent: 'space-around',
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 100,
		height: 30,
		marginVertical: 20,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
	},
	navigationContainer: {
		backgroundColor: 'white',
		height: 50,
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
	},
})
