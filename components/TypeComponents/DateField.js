import React, { useState } from 'react'
import { StyleSheet, View, Text, Modal } from 'react-native'
import CalendarPicker from 'react-native-calendar-picker'
import { Checkbox } from 'react-native-paper'
import Moment from 'moment'
import { extendMoment } from 'moment-range'
import { useTranslation } from 'react-i18next'
import { useForm } from '../../contexts/FormContext'

const moment = extendMoment(Moment)

export default function DateSelection({ question }) {
	const { t: getGeneralT } = useTranslation('general')
	const { handleInputChange, currentForm } = useForm()

	let date_text = ''

	/* Change the text according to the question id */
	switch (currentForm) {
		case 'develop':
			if (question.id === 2) {
				date_text = getGeneralT('idk_date')
			} else {
				date_text = getGeneralT('no_date')
			}
		default:
			date_text = getGeneralT('idk_date')
	}

	// Check the answer and change the checkbox's state accordingly
	const [checked, setChecked] = useState(
		question.answer === null ? true : false
	)
	const [date, setDate] = useState('')

	const shortDays = getGeneralT('shortDays', { returnObjects: true })
	const months = getGeneralT('months', { returnObjects: true })

	const disableDates = () => {
		if (checked) {
			const dates = [moment().subtract(7, 'years'), moment().add(7, 'years')]
			const range = moment.range(dates)

			return range
		}
	}

	return (
		<View>
			{/* <Text style={styles.title}>{question.title}</Text> */}
			{/* Display question's description if it has one */}
			{question.description != '' ? (
				<Text style={styles.description}>{question.description}</Text>
			) : null}

			<View style={{ marginVertical: 20 }}>
				<CalendarPicker
					weekdays={shortDays}
					months={months}
					startFromMonday={true}
					nextTitle={getGeneralT('next') + ' >'}
					previousTitle={'< ' + getGeneralT('previous')}
					nextTitleStyle={{ fontSize: 14, color: '#868686', marginRight: 20 }}
					previousTitleStyle={{
						fontSize: 14,
						color: '#868686',
						marginLeft: 20,
					}}
					selectedDayColor={'#cddc39'}
					todayBackgroundColor={'#ecf2b4'}
					monthTitleStyle={{
						fontSize: 16,
						color: '#cddc39',
						fontWeight: 'bold',
					}}
					yearTitleStyle={{
						fontSize: 16,
						color: '#cddc39',
						fontWeight: 'bold',
					}}
					disabledDates={disableDates}
					onDateChange={newDate => {
						setDate(newDate)
						handleInputChange(question.id.toString(), moment(newDate))
					}} // Save the selected date into the question's answer
					selectedStartDate={question.answer}
				/>
			</View>

			<View style={{ flexDirection: 'row' }}>
				<Checkbox
					status={checked ? 'checked' : 'unchecked'}
					color={'#81d080'}
					onPress={() => {
						setChecked(!checked) // Changes the state of 'checked' when pressed
						// Changes the question's answer according 'checked'
						if (!checked) {
							handleInputChange(question.id.toString(), date_text)
						} else if (checked) {
							handleInputChange(question.id.toString(), moment(date))
						}
					}}
				/>
				<Text style={styles.text}>{date_text}</Text>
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
	text: {
		alignSelf: 'center',
		fontSize: 14,
		color: '#868686',
	},
})
