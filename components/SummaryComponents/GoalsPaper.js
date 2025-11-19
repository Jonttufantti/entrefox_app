import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { getAnswerByID } from '../../utils'
import { General } from '../../assets'

const GoalsPaper = ({ type, content }) => {
	const answer = getAnswerByID(content[0].answer)

	if (type === 'skills-paper') {
		return (
			<View style={styles.badgeContainer}>
				<Image
					source={General.Badge}
					resizeMode={'contain'}
					style={styles.badge}
				/>
				<View style={{ padding: 10 }}>
					{content.map((field, index) => {
						return (
							<React.Fragment key={'black_text' + field.id}>
								<Text style={styles.blackText}>{field.text} </Text>
								<Text>
									{getAnswerByID(field.answer).value}
									{`\n`}
								</Text>
							</React.Fragment>
						)
					})}
				</View>
			</View>
		)
	} else if (type === 'health-paper') {
		// Dont show if correct checkbox is not checked
		const checkboxAnswer = getAnswerByID([3, 11]).value.filter(
			item => item.isChecked
		)
		if (
			checkboxAnswer.find(item => {
				return content[0].answer[1] === item.id * 2 + 10
			}) === undefined
		)
			return null

		return (
			<View>
				<Text style={styles.textSmall}>
					{content[0].text} {getAnswerByID(content[0].answer)?.value.text}{' '}
					{content[1].text}
				</Text>

				<View style={styles.badgeContainer}>
					<Image
						source={General.Badge}
						resizeMode={'contain'}
						style={styles.badge}
					/>
					<View style={{ padding: 10 }}>
						<Text>
							{getAnswerByID(content[1].answer).value} {`\n`}
						</Text>
					</View>
				</View>
			</View>
		)
	}

	const BadgeContainer = ({ field }) => {
		return (
			<View key={'view' + field.id} style={styles.badgeContainer}>
				<Image
					source={General.Badge}
					resizeMode={'contain'}
					style={styles.badge}
				/>
				<View style={{ padding: 10 }}>
					{field.innerFields.map((innerField, index) => {
						return (
							<React.Fragment key={field.id + 'inner' + innerField.id}>
								<Text style={styles.blackText}>
									{index + 1}. {content[1].text}:{' '}
								</Text>
								<Text>
									{innerField.value}
									{`\n`}
								</Text>
							</React.Fragment>
						)
					})}
				</View>
			</View>
		)
	}
	{
		return (
			answer.value?.map(field => {
				if (field.innerFields[0].value !== '') {
					console.log('badge' + field.id)
					return <BadgeContainer key={'badge' + field.id} field={field} />
				}
			}) ?? <Text>ERROR</Text>
		)
	}
}

export default GoalsPaper

const styles = StyleSheet.create({
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginBottom: 10,
	},
	badgeContainer: {
		flexDirection: 'row',
		backgroundColor: '#cddc39',
		margin: 10,
		borderRadius: 5,
	},
	badge: {
		width: '10%',
		marginLeft: 10,
		marginTop: -85,
	},
	blackText: {
		width: '90%',

		fontSize: 14,
		fontWeight: 'bold',
	},
})
