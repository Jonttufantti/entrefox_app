import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { VictoryPie } from 'victory-native'
import { getAnswerByID } from '../../utils'

const PieChart = ({ title, choices, content }) => {
	const answer = getAnswerByID(content[0].answer).value
	const secondAnswer =
		getAnswerByID([2, 2]).value.id === 3 && content[0].answer[0] === 3 // TIME third question's value

	// if user said no in page 2, dont show the other pie chart
	if (secondAnswer) return null

	let pieData = []
	let colors = ['#FF6384', '#FFCE56', '#36A2EB']

	// Make array to display data in pie chart
	answer.forEach(slider => {
		pieData.push({ x: slider.range, y: slider.range })
	})

	return (
		<View style={{ marginVertical: 30 }}>
			<Text style={styles.title}>{title}</Text>
			<View
				style={{
					flexDirection: 'column',
					justifyContent: 'space-evenly',
				}}
			>
				{choices.map((choice, index) => {
					return (
						<View key={'pie' + index} style={styles.squareContainer}>
							<View
								style={{
									width: 20,
									height: 20,
									backgroundColor: colors[index],
									borderRadius: 5,
									marginRight: 5,
								}}
							></View>
							<Text style={styles.text}>{choice}</Text>
						</View>
					)
				})}
			</View>
			<View style={styles.squareContainer}>
				<VictoryPie height={300} colorScale={colors} data={pieData} />
			</View>
		</View>
	)
}

export default PieChart

const styles = StyleSheet.create({
	title: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#8f9a27',
		alignSelf: 'center',
	},
	squareContainer: {
		flexDirection: 'row',
		marginTop: 5,
		alignSelf: 'center',
	},
})
