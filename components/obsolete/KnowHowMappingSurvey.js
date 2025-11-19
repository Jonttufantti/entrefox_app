// import React from 'react'
// import { View } from 'react-native'

// import KnowHowMappingStore from '../stores/KnowHowMappingStore'
// import RadioButtonQuestion from './TypeComponents/RadioButtonQuestion'
// import TextBoxQuestion from './TypeComponents/TextBoxQuestion'

// export default function KnowHowMappingSurvey({ questions }) {
// 	const createQuestionList = q => {
// 		let list

// 		// Go through every question in the store and return the right component
// 		list = KnowHowMappingStore.data[q].questions.map((item, index) => {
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
// 			}
// 		})

// 		return <View>{[list]}</View>
// 	}

// 	return <View>{createQuestionList(questions)}</View>
// }
