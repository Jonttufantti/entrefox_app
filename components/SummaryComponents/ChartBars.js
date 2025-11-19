import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { getAnswerByID } from '../../utils'

// This component is specifically for displaying data for the Development Discussion survey's results
export default function ChartBars({ content, colors, choices }) {
	// Save the needed answers into variables so that conditioning can be applied to the bars
	// and the color changes according to the answer

	// TODO: A better way to get present and future answers
	const present = getAnswerByID(content[0].answer).value?.id
	const future = getAnswerByID(content[1].answer).value?.id

	// Add more width for every bar
	const width = (index, amount) => 100 - index * (100 / amount) + '%'

	// TODO: Get bar color from colors prop

	if (choices === undefined) {
		const answer = getAnswerByID(content[0].answer).value
		return (
			<View style={{ flex: 1, marginTop: 10, flexDirection: 'column-reverse' }}>
				<View style={styles.barContainer}>
					<View style={{ width: '90%' }}>
						<Text
							style={{
								width: '90%',
								marginRight: 10,
								fontSize: 14,
								color: '#868686',
							}}
						>
							{content[1].text}
						</Text>
						<View
							style={[
								styles.bars,
								{ width: '100%', backgroundColor: '#AAD054' },
							]}
						></View>
						<Text
							style={{
								width: '90%',
								marginTop: 10,
								marginRight: 10,
								fontSize: 14,
								color: '#868686',
							}}
						>
							{answer.text}
						</Text>
						<View
							style={[
								styles.bars,
								{
									width: (answer.id / 5) * 100 + '%',
									backgroundColor: '#ffeb3b',
								},
							]}
						></View>
					</View>
				</View>
			</View>
		)
	}
	if (colors === undefined) {
		colors = [
			{
				background: '#AAD054',
			},
			{
				background: '#F6EEEE',
			},
		]
	}

	return (
		<View style={{ flex: 1, marginBottom: 30 }}>
			<View style={{ flex: 1, marginTop: 10, flexDirection: 'column-reverse' }}>
				{choices.map((choice, index) => (
					<View key={choice.id} style={styles.barContainer}>
						<Text style={styles.barText}>{choice.text}</Text>

						<View style={{ width: '65%' }}>
							<View
								style={[
									styles.bars,
									{ width: width(index, choices.length) },
									present == index + 1 ? styles.presentColor : styles.grey,
								]}
							></View>
							<View
								style={[
									styles.bars,
									{ width: width(index, choices.length) },
									future == index + 1 ? styles.futureColor : styles.grey,
								]}
							></View>
						</View>
					</View>
				))}
			</View>

			<View>
				{colors.map((color, index) => (
					<View key={index} style={styles.container}>
						<View
							style={{ ...styles.square, backgroundColor: color.background }}
						></View>
						<Text style={styles.text}>{color.text}</Text>
					</View>
				))}
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	barContainer: {
		flexDirection: 'row',
		marginVertical: 5,
	},
	barText: {
		width: '30%',
		marginRight: 10,
		fontSize: 14,
		color: '#868686',
	},
	presentColor: {
		backgroundColor: '#ffeb3b',
	},
	futureColor: {
		backgroundColor: '#cddc39',
	},
	grey: {
		backgroundColor: '#cacaca',
	},
	bars: {
		height: 20,
		marginBottom: 5,
		borderRadius: 5,
	},
	container: {
		flexDirection: 'row',
		marginTop: 10,
	},
	square: {
		width: 20,
		height: 20,
		borderRadius: 5,
		marginRight: 5,
	},
	text: {
		alignSelf: 'center',
		fontSize: 14,
		color: '#868686',
		fontStyle: 'italic',
	},
})
