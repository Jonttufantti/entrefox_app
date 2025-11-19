import React from 'react'

import Question from './Question'
import { StyleSheet, View, Text } from 'react-native'

const Parts = ({ questionSets, currentPage, answers }) => {
	// Return each part of the questions in their own div
	return (
		<View>
			{questionSets.map(
				part =>
					currentPage === part.id && (
						<View
							// Part is hidden if the currentPage is not the same as the part id
							// style={currentPage === part.id ? null : { display: 'none' }}
							key={part.id}
						>
							{/*page = Allow the question component to see which page it is located on*/}
							<Question
								questions={part.questions}
								page={part.id}
								answers={answers.find(answer => answer.page === part.id)}
							/>
						</View>
					)
			)}
		</View>
	)
}

export default Parts
