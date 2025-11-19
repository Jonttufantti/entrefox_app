import React, { useState, useEffect } from 'react'
import { StyleSheet, View, Text, Dimensions } from 'react-native'
import Slider from '@react-native-community/slider'
import { useForm } from '../../contexts/FormContext'

export default function Range({ question }) {
	const { handleInputChange, currentPage } = useForm()

	const [slider, setSlider] = useState(question.answer ?? 5)
	// const left = (slider * (Dimensions.get('window').width - 50)) / 10 - 190

	// Make number labels
	const makeLabels = () => {
		let labels = []

		for (let i = 1; i < 11; i++) {
			labels.push(
				<Text
					style={{
						textAlign: 'center',
						paddingHorizontal: 20,

						color: slider === i ? 'red' : 'black',
						fontSize: slider === i ? 20 : 14,
					}}
					key={'label' + i}
				>
					{i}
				</Text>
			)
		}
		return labels
	}
	return (
		<View>
			<View>
				<Slider
					style={{
						opacity: currentPage === 3 ? 100 : 0,

						width: '100%',
						padding: 10,
					}}
					minimumValue={1}
					maximumValue={10}
					minimumTrackTintColor={'#81d080'}
					maximumTrackTintColor={'#868686'}
					thumbTintColor={'#81d080'}
					step={1}
					value={slider} // The default value is 4
					onValueChange={newValue => {
						setSlider(newValue)
					}}
					onSlidingComplete={newValue => {
						handleInputChange(question.id.toString(), newValue)
					}}
					marginTop={10}
				/>
			</View>
			<View
				style={{
					justifyContent: 'space-evenly',
					left: 5,
					flexDirection: 'row',
				}}
			>
				{makeLabels()}
			</View>
		</View>
	)
}
