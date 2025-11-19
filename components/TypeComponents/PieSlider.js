import React, { useState, useEffect } from 'react'
import { StyleSheet, View, Text, Alert } from 'react-native'
import Slider from '@react-native-community/slider'
import { getAnswerByID } from '../../utils'
import { VictoryPie } from 'victory-native'
import { useForm } from '../../contexts/FormContext'
import { useTranslation } from 'react-i18next'

export default function PieSlider({ question }) {
	const { handleInputChange, currentPage } = useForm()
	const { t: getGeneralT } = useTranslation('general')

	// TODO: maybe ditch these and use question.answer?
	let answer1 = getAnswerByID([1, 1]).value
	let answer2 = getAnswerByID([3, 5]).value

	let initValue = question.id === 1 ? answer1 : answer2

	const [sliderArray, setSliderArray] = useState(
		initValue === null
			? [
					{ id: 1, range: 4 },
					{ id: 2, range: 4 },
					{ id: 3, range: 4 },
			  ]
			: initValue
	)
	const [oldValue, setOldValue] = useState(0)

	let total = initValue.reduce((a, b) => a + b.range, 0)

	// TODO: make it so slider stops at x value, maybe need to find another slider component.
	// TODO 2: refactor so that there is only sliderarray state?
	const changeSliderValue = (newValue, sliderID) => {
		const currentValue = initValue[sliderID - 1].range

		if (total < 24) {
			initValue[sliderID - 1].range = newValue
		} else if (currentValue > newValue) {
			initValue[sliderID - 1].range = newValue
		} else if (total - currentValue + newValue > 24 && newValue > oldValue) {
			Alert.alert(getGeneralT('alert'), getGeneralT('over_24'), [
				{
					text: 'Kyllä',
					onPress: () => {
						console.log('yes')
					},
				},
			])
		} else {
			initValue[sliderID - 1].range = currentValue
		}
		updateState(sliderID)
		total = initValue.reduce((a, b) => a + b.range, 0)

		setOldValue(newValue)
		if (total > 24) {
			initValue[sliderID - 1].range =
				initValue[sliderID - 1].range - (total - 24)
		}
	}

	// save when exiting page
	useEffect(() => {
		return () => handleInputChange(question.id.toString(), sliderArray)
	}, [])

	const updateState = sliderID => {
		let copy = [...sliderArray]

		copy[sliderID - 1].range = initValue[sliderID - 1].range

		setSliderArray(copy)
	}

	let pieData = []
	let colors = ['#FF6384', '#FFCE56', '#36A2EB']
	sliderArray.forEach(slider => {
		pieData.push({ x: slider.range, y: slider.range })
	})

	// Some weird bug makes sliders appaer at the top of screen without this
	// UPDATE: this is actually useless atm (problem was part component hiding) maybe delete?
	const hideSlider = currentPage === 1 || currentPage === 3

	return (
		<View>
			<Text style={styles.title}>{question.subtitle}</Text>
			{/* Display question's description if it has one */}
			{question.description != '' ? (
				<Text style={styles.description}>{question.description}</Text>
			) : null}
			{sliderArray.map(slider => {
				return (
					<View key={question.id + slider.id}>
						<Text style={[styles.text, { marginTop: 15 }]}>
							{question.sliders[slider.id - 1].text} ({slider.range}h)
						</Text>
						<View style={styles.range}>
							<Slider
								style={{
									width: '100%',
									opacity: hideSlider ? 100 : 0,
								}}
								minimumValue={0}
								maximumValue={24}
								minimumTrackTintColor={colors[slider.id - 1]}
								maximumTrackTintColor={'#ecf2b4'}
								thumbTintColor={'#81d080'}
								step={1}
								value={slider.range} // The default value is 4
								onValueChange={value => {
									changeSliderValue(value, slider.id)
								}}
								onSlidingComplete={() => {
									updateState(slider.id)
								}}
								marginTop={10}
							/>
						</View>
					</View>
				)
			})}
			<View style={styles.range}>
				<VictoryPie height={300} colorScale={colors} data={pieData} />
			</View>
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
	range: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
	},
	text: {
		marginLeft: 5,
		textAlignVertical: 'center',
		fontSize: 14,
		color: '#868686',
	},
})
