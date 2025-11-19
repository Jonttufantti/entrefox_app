// import React from 'react'
// import { View } from 'react-native'

// import HealthConditionDevelopmentStore from '../stores/HealthConditionDevelopmentStore'
// import RadioButtonQuestion from './TypeComponents/RadioButton'
// import TextBoxQuestion from './TypeComponents/TextBoxQuestion'
// import CheckboxQuestion from './TypeComponents/CheckboxQuestion'

// export default function HealthConditionSurvey({ questions }) {
// 	const createQuestionList = q => {
// 		let list

// 		// Go through every question in the store and return the right component
// 		list = HealthConditionDevelopmentStore.data[q].questions.map(
// 			(item, index) => {
// 				if (item.type == 'radio') {
// 					return (
// 						<View key={index}>
// 							<RadioButtonQuestion object={item} />
// 						</View>
// 					)
// 				} else if (item.type == 'checkbox') {
// 					return (
// 						<View key={index}>
// 							<CheckboxQuestion object={item} />
// 						</View>
// 					)
// 				} else if (item.type == 'text') {
// 					return (
// 						<View key={index}>
// 							<TextBoxQuestion object={item} />
// 						</View>
// 					)
// 				}
// 			}
// 		)

// 		return <View>{[list]}</View>
// 	}

// 	return <View>{createQuestionList(questions)}</View>
// }
