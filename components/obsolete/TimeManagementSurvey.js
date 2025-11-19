// import React from 'react'
// import { View } from 'react-native'

// import TimeManagementStore from '../stores/TimeManagementStore'
// import RadioButtonQuestion from './TypeComponents/RadioButtonQuestion'
// import DateSelection from './TypeComponents/DateSelection'
// import MultipleRadioQuestion from './TypeComponents/MultipleRadioQuestion'
// import MultipleSliderQuestion from './TypeComponents/MultipleSliderQuestion'
// import CheckboxQuestion from './TypeComponents/CheckboxQuestion'

// export default function TimeManagementSurvey({ questions }) {
// 	// Save two answers that we need to check into variables
// 	const checkAnswerTwo = TimeManagementStore.data[1].questions[0].answer
// 	const checkAnswerSeven = TimeManagementStore.data[3].questions[0].answer

// 	const createQuestionList = q => {
// 		let list

// 		// Go through every question in the store and return the right component
// 		// or in some cases no component at all so that specific questions don't show depending on the user's answers
// 		list = TimeManagementStore.data[q].questions.map((item, index) => {
// 			if (item.type == 'radio' && checkAnswerTwo == 3 && item.ID == 3) {
// 				return null
// 			} else if (
// 				item.type == 'radio' &&
// 				checkAnswerSeven == 3 &&
// 				item.ID == 8
// 			) {
// 				return null
// 			} else if (item.type == 'radio') {
// 				return (
// 					<View key={index}>
// 						<RadioButtonQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'date' && checkAnswerTwo == 3 && item.ID == 4) {
// 				return null
// 			} else if (item.type == 'date' && checkAnswerSeven == 3 && item.ID == 9) {
// 				return null
// 			} else if (item.type == 'date') {
// 				return (
// 					<View key={index}>
// 						<DateSelection object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'multiple-radio') {
// 				return (
// 					<View key={index}>
// 						<MultipleRadioQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'range' && checkAnswerTwo == 3 && item.ID == 5) {
// 				return null
// 			} else if (item.type == 'range') {
// 				return (
// 					<View key={index}>
// 						<MultipleSliderQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'checkbox') {
// 				return (
// 					<View key={index}>
// 						<CheckboxQuestion object={item} />
// 					</View>
// 				)
// 			}
// 		})

// 		return <View>{[list]}</View>
// 	}

// 	return <View>{createQuestionList(questions)}</View>
// }
