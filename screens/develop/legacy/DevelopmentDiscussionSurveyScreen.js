import React, { useState } from 'react'
import {
	StyleSheet,
	View,
	ScrollView,
	Text,
	TouchableOpacity,
	Image,
	Alert,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { AntDesign } from '@expo/vector-icons'
import { ProgressBar } from 'react-native-paper'
import { StatusBar } from 'expo-status-bar'

import DevelopmentDiscussionSurvey from '../../components/DevelopmentDiscussionSurvey'
import DevelopmentDiscussionStore from '../../stores/DevelopmentDiscussionStore'

export default function DevelopmentDiscussionSurveyScreen() {
	const navigation = useNavigation()

	// Default values for the question set ID and progress bar
	const [questions, setQuestions] = useState(0)
	const [progress, setProgress] = useState(0.2)

	return (
		<View style={styles.container}>
			<Text style={styles.textSmall}>Vastaathan jokaiseen kysymykseen.</Text>

			<ScrollView>
				<DevelopmentDiscussionSurvey questions={questions} />
			</ScrollView>

			<ProgressBar progress={progress} color={'#cddc39'} />

			<View style={styles.buttonContainer}>
				<TouchableOpacity
					style={
						questions != 0
							? styles.button
							: { ...styles.button, backgroundColor: '#a6a6a6' }
					}
					onPress={() => {
						if (
							DevelopmentDiscussionStore.data[0].questions[0].answer == 1 &&
							questions == 2
						) {
							setQuestions(questions - 1)
							setProgress(progress - 0.2)
						} else if (
							DevelopmentDiscussionStore.data[0].questions[0].answer == 2 &&
							questions == 2
						) {
							// Skip the second set of questions according to the first answer
							setQuestions(questions - 2)
							setProgress(progress - 0.4)
						} else {
							setQuestions(questions - 1)
							setProgress(progress - 0.2)
						}
					}}
					disabled={questions != 0 ? false : true}
				>
					<Text style={styles.buttonText}>Edellinen</Text>
				</TouchableOpacity>

				{/* If the user is in the last set of questions, display a different button */}
				{questions == 4 ? (
					<TouchableOpacity
						style={styles.button}
						onPress={() =>
							navigation.navigate('DevelopmentDiscussionResultsScreen')
						}
					>
						<Text style={styles.buttonText}>Olen valmis</Text>
					</TouchableOpacity>
				) : (
					<TouchableOpacity
						style={styles.button}
						onPress={() => {
							if (
								DevelopmentDiscussionStore.data[0].questions[0].answer == 1 &&
								questions == 0
							) {
								setQuestions(questions + 1)
								setProgress(progress + 0.2)
							} else if (
								DevelopmentDiscussionStore.data[0].questions[0].answer == 2 &&
								questions == 0
							) {
								// Skip the second set of questions according to the first answer
								setQuestions(questions + 2)
								setProgress(progress + 0.4)
							} else {
								setQuestions(questions + 1)
								setProgress(progress + 0.2)
							}
						}}
					>
						<Text style={styles.buttonText}>Seuraava</Text>
					</TouchableOpacity>
				)}
			</View>

			{/*Bottom navigation*/}
			<View style={styles.navigationContainer}>
				<TouchableOpacity
					onPress={() => {
						Alert.alert(
							'Huomio!',
							'Jos poistut tältä sivulta, joudut aloittamaan kehityskeskustelun alusta. Oletko varma, että haluat poistua?',
							[
								{ text: 'Ei' },
								{
									text: 'Kyllä',
									onPress: () => navigation.navigate('HomeScreen'),
								},
							]
						)
					}}
				>
					<AntDesign name={'home'} size={30} color={'black'} />
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() => {
						Alert.alert(
							'Huomio!',
							'Jos poistut tältä sivulta, joudut aloittamaan kehityskeskustelun alusta. Oletko varma, että haluat poistua?',
							[
								{ text: 'Ei' },
								{ text: 'Kyllä', onPress: () => navigation.goBack() },
							]
						)
					}}
				>
					<AntDesign name={'back'} size={30} color={'black'} />
				</TouchableOpacity>

				<TouchableOpacity onPress={() => alert('asetukset')}>
					<AntDesign name={'setting'} size={30} color={'black'} />
				</TouchableOpacity>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f5f5f5',
	},
	textBig: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginVertical: 20,
	},
	textSmall: {
		fontSize: 14,
		color: '#868686',
		fontWeight: 'bold',
		marginHorizontal: 20,
		marginBottom: 10,
	},
	buttonContainer: {
		flexDirection: 'row',
		justifyContent: 'space-around',
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 100,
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
