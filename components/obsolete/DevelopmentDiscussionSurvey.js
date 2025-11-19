// import React from 'react'
// import { View } from 'react-native'

// import DevelopmentDiscussionStore from '../stores/DevelopmentDiscussionStore'
// import RadioButtonQuestion from './TypeComponents/RadioButtonQuestion'
// import TextBoxQuestion from './TypeComponents/TextBoxQuestion'
// import SliderQuestion from './TypeComponents/SliderQuestion'
// import MultipleTextBoxQuestion from './TypeComponents/MultipleTextBoxQuestion'
// import DateSelection from './TypeComponents/DateSelection'

// export default function DevelopmentDiscussionSurvey({ questions }) {
// 	const createQuestionList = q => {
// 		let list

// 		// Go through every question in the store and return the right component
// 		list = DevelopmentDiscussionStore.data[q].questions.map((item, index) => {
// 			if (item.type == 'radio') {
// 				return (
// 					<View key={index}>
// 						<RadioButtonQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'text') {
// 				return (
// 					<View key={index}>
// 						<TextBoxQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'range') {
// 				return (
// 					<View key={index}>
// 						<SliderQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'multiple-text') {
// 				return (
// 					<View key={index}>
// 						<MultipleTextBoxQuestion object={item} />
// 					</View>
// 				)
// 			} else if (item.type == 'date') {
// 				return (
// 					<View key={index}>
// 						<DateSelection object={item} />
// 					</View>
// 				)
// 			}
// 		})

// 		return <View>{[list]}</View>
// 	}

// 	return <View>{createQuestionList(questions)}</View>
// }
