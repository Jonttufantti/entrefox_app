import React from 'react'
import {
	View,
	Text,
	ScrollView,
	Image,
	StyleSheet,
	Dimensions,
} from 'react-native'
import { useForm } from '../contexts/FormContext'
import moment from 'moment'
import { SummaryComponentSwitch } from '../components/SummaryComponents/'
import { useTranslation } from 'react-i18next'
import { General } from '../assets'
import { skillsPoints } from '../skills_functions'
const deviceWidth = Dimensions.get('window').width
import BottomTab from '../components/BottomTab'

export default function SurveyScreen({ route }) {
	const date = moment().format('DD.MM.YYYY')

	const { source } = route.params
	const { formData } = useForm()

	const { t: getTranslation } = useTranslation(source, {
		keyPrefix: source,
	})

	const summary = getTranslation('summary', { returnObjects: true })
	const { t: getGeneralT } = useTranslation('general')

	return (
		<View style={styles.container}>
			<ScrollView contentContainerStyle={styles.content}>
				<Image
					source={General['Business']}
					resizeMode={'contain'}
					style={[styles.image]}
				/>
				<Text style={styles.dateText}>
					{getGeneralT('form_done_on')} {date}.
				</Text>

				<View>
					{summary.map(section => {
						return (
							<View key={'sect' + section.id}>
								<Text style={styles.title}>{section.title}</Text>
								<SummaryComponentSwitch
									section_id={section.id + section.title}
									components={section.components}
									skillsPoints={
										source === 'skills'
											? skillsPoints(formData['skills'])
											: null // calculate points stuff elsewhere
									}
								/>
							</View>
						)
					})}
				</View>
			</ScrollView>
			<BottomTab />
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f5f5f5',
	},
	content: {
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#d0edcf',
		marginHorizontal: 10,
		marginBottom: 50,
		paddingVertical: 20,
		paddingHorizontal: 10,
	},
	textBig: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginVertical: 20,
	},
	image: {
		alignSelf: 'center',
		height: deviceWidth / 1.2,
		width: deviceWidth / 1.2,
	},
	businessImage: {
		width: '90%',
		height: 150,
		alignSelf: 'center',
	},
	dateText: {
		alignSelf: 'center',
		marginBottom: 20,
		fontSize: 14,
		color: '#868686',
		fontStyle: 'italic',
	},
	title: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#8f9a27',
		marginTop: 20,
	},
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		// marginBottom: 10,
	},
	textLink: {
		color: '#cddc39',
		textDecorationLine: 'underline',
	},
	gaugeDescription: {
		alignSelf: 'center',
		fontSize: 14,
		marginVertical: 10,
	},
	gaugeContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
	},
	leftGaugeNumber: {
		alignSelf: 'center',
		marginRight: 10,
	},
	rightGaugeNumber: {
		alignSelf: 'center',
		marginLeft: 10,
	},
	gaugeValue: {
		alignSelf: 'center',
		fontSize: 22,
		marginTop: -70,
		marginBottom: 20,
	},
	gaugeText: {
		alignSelf: 'center',
		fontSize: 16,
		marginTop: -60,
		marginBottom: 20,
	},
	noteContainer: {
		justifyContent: 'center',
		alignSelf: 'center',
		marginBottom: 50,
		padding: 10,
		backgroundColor: '#cddc39',
		height: 200,
		width: 200,
		shadowColor: '#000000',
		shadowOpacity: 0.7,
		elevation: 7,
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
		fontSize: 14,
		fontWeight: 'bold',
	},
	stocksImage: {
		width: '30%',
		height: 130,
		marginLeft: 20,
	},
	logos: {
		marginBottom: 50,
		alignSelf: 'center',
	},
	bottomLogo: {
		marginBottom: 50,
		alignSelf: 'center',
	},
	buttonContainer: {
		flexDirection: 'row',
		justifyContent: 'space-around',
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 150,
		height: 30,
		marginVertical: 20,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
	},
	navigationContainer: {
		backgroundColor: 'white',
		height: 50,
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
	},
})
