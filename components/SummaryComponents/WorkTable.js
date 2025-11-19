import React, { useState } from 'react'
import { View, ScrollView, Text } from 'react-native'
import { getAnswerByID } from '../../utils'
import { useTranslation } from 'react-i18next'

// This component is specifically for displaying data for Time Management survey's results for questions 6 & 10
export default function WorkTable({ content }) {
	const { t: getTranslation } = useTranslation('time', {
		keyPrefix: 'time',
	})

	const showPresent = getAnswerByID([2, 2]).id

	let presentAnswer = null
	if (showPresent === 3) presentAnswer = getAnswerByID(content[0].answer)

	// this is same as the other but it is one the other page
	presentAnswer = getAnswerByID(content[1].answer)

	const futureAnswer = getAnswerByID(content[2].answer)
	const showFuture = getAnswerByID([4, 7]).id

	return (
		<ScrollView horizontal={true}>
			<View style={{ marginBottom: 20 }}>
				<View
					style={{
						flexDirection: 'row',
						borderBottomWidth: 1,
						borderBottomColor: 'silver',
						paddingVertical: 15,
					}}
				>
					<Text
						style={{
							width: '40%',
							fontWeight: 'bold',
							color: '#8f9a27',
							fontSize: 14,
						}}
					>
						{getTranslation('work_table.id_1')}
					</Text>
					<Text
						style={{
							width: '30%',
							fontWeight: 'bold',
							color: '#8f9a27',
							fontSize: 14,
						}}
					>
						{getTranslation('work_table.id_2')}
					</Text>
					{/* Hides the last column when needed */}
					{showFuture !== 3 ? (
						<Text style={{ width: '30%' }}></Text>
					) : (
						<Text
							style={{
								width: '30%',
								fontWeight: 'bold',
								color: '#8f9a27',
								fontSize: 14,
							}}
						>
							{getTranslation('work_table.id_3')}
						</Text>
					)}
				</View>
				{presentAnswer.value.map((answerValue, index) => (
					<View
						key={index}
						style={{
							flexDirection: 'row',
							borderBottomWidth: 1,
							borderBottomColor: 'silver',
							paddingVertical: 15,
						}}
					>
						<Text
							style={{
								width: '40%',
								fontSize: 14,
								color: '#868686',
								lineHeight: 20,
							}}
						>
							{JSON.parse(answerValue.replace('*', '')).row}
						</Text>
						<Text
							style={{
								width: '30%',
								fontSize: 14,
								color: '#868686',
								lineHeight: 20,
							}}
						>
							{JSON.parse(answerValue).text}
						</Text>
						{showFuture !== 3 ? (
							<Text style={{ width: '30%' }}></Text>
						) : (
							<Text
								style={{
									width: '30%',
									fontSize: 14,
									color: '#868686',
									lineHeight: 20,
								}}
							>
								{JSON.parse(futureAnswer.value[index]).text}
							</Text>
						)}
					</View>
				))}
			</View>
		</ScrollView>
	)
}
