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
import moment from 'moment'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { StatusBar } from 'expo-status-bar'

import DevelopmentDiscussionStore from '../../stores/DevelopmentDiscussionStore'
import ChartBars from '../../components/SummaryComponents/ChartBars'

export default function DevelopmentDiscussionResultsScreen() {
	const navigation = useNavigation()

	// Today's date
	const date = useState(moment().format('DD.MM.YYYY'))

	// Functions for displaying the right data according to the answers from the store saved into the variables

	const questionTwo = answer => {
		if (answer == 'i do not know the date') {
			return 'Olet ennen tehnyt kehityskeskustelun, mutta tarkka päivämäärä ei ole tiedossa.'
		} else {
			return (
				'Olet edellisen kerran tehnyt kehityskeskustelun ' +
				moment(answer).format('DD.MM.YYYY') +
				'.'
			)
		}
	}
	const getAnswerTwo = DevelopmentDiscussionStore.data[1].questions[0].answer

	const getAnswerSeven =
		DevelopmentDiscussionStore.data[2].questions[2].answer * 10

	const questionEight = answer => {
		switch (answer) {
			case 1:
				return 'Erinomaisella tasolla'
			case 2:
				return 'Hyvällä tasolla'
			case 3:
				return 'Riittävällä tasolla'
			case 4:
				return 'Heikolla tasolla'
			case 5:
				return 'Erittäin heikolla tasolla'
		}
	}
	const getAnswerEight = DevelopmentDiscussionStore.data[2].questions[3].answer

	// Return the right percentage
	const correctValue = answer => {
		switch (answer) {
			case 1:
				return 100
			case 2:
				return 80
			case 3:
				return 60
			case 4:
				return 40
			case 5:
				return 20
		}
	}

	const questionNine = answer => {
		switch (answer) {
			case 1:
				return 'Hoidat työtehtäväsi sitä mukaa, kun niitä ilmestyy. '
			case 2:
				return 'Teet töistäsi aikataulun, jota pyrit noudattamaan. '
			case 3:
				return 'Suunnittelet ja priorisoit säännöllisesti työtehtäväsi keskittyen olennaiseen. '
		}
	}
	const getAnswerNine = DevelopmentDiscussionStore.data[2].questions[4].answer

	const getAnswerTen = DevelopmentDiscussionStore.data[2].questions[5].answer

	const questionEleven = answer => {
		switch (answer) {
			case 1:
				return 'et tiedä lainkaan, kuinka hyödyntää digitaalisia työkaluja (esim. sovelluksia, ohjelmia, verkkosivuja) yrityksessäsi.'
			case 2:
				return 'tiedät, millaisia digitaalisia työkaluja voisit hyödyntää yrityksessäsi ja olet kokeillut muutamia.'
			case 3:
				return 'osaat käyttää useita digitaalisia työkaluja sekä hyödyntää niiden ominaisuuksia.'
			case 4:
				return 'seuraat aktiivisesti erilaisten digitaalisten palvelujen kehittymistä ja otat uusia työkaluja käyttöön tarpeen mukaan.'
		}
	}
	const setQuestionEleven =
		DevelopmentDiscussionStore.data[2].questions[6].answer

	return (
		<View style={styles.container}>
			<ScrollView>
				<View style={styles.content}>
					<Image
						source={require('../../assets/business.png')}
						resizeMode={'contain'}
						style={styles.businessImage}
					/>
					<Text style={styles.dateText}>
						Olet käynyt kehityskeskustelun {date}.
					</Text>

					{/*Questions 5 & 6*/}
					<Text style={styles.title}>Tietoisuus nykyhetkellä</Text>
					<Text style={styles.textSmall}>
						Voimavarasi nykyhetkellä suhteessa tulevaisuuden voimavaroihin:
					</Text>

					<ChartBars />

					{/*Questions 7, 8 & 9*/}
					<Text style={styles.textSmall}>
						Arvioit työkykysi olevan asteikolla 1-10 tasolla{' '}
						{getAnswerSeven / 10}. Yrittäjän on tärkeää pitää huolta yrityksen
						pyörittämisen lisäksi myös itsestään, sillä hyvinvoiva yritys lähtee
						hyvinvoivasta yrittäjästä. Olemme koonneet{' '}
						<Text
							style={styles.textLink}
							onPress={() => navigation.navigate('HealthConditionScreen')}
						>
							tietoa terveyskunnosta
						</Text>
						, käy halutessasi hakemassa vinkkejä hyvinvointisi kehittämiseen ja
						ylläpitämiseen.
					</Text>
					<Text style={styles.gaugeDescription}>Työkyky</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>1</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={getAnswerSeven}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>10</Text>
					</View>
					<Text style={styles.gaugeValue}>{getAnswerSeven / 10}</Text>

					<Text style={styles.textSmall}>
						Arviosi mukaan työ, vapaa-aika ja lepo ovat tasapainossa elämässäsi{' '}
						<Text style={{ textTransform: 'lowercase' }}>
							{questionEight(getAnswerEight)}.
						</Text>{' '}
						{questionNine(getAnswerNine)}
						Voit syventyä ajankäyttöösi ja tutustua vinkkeihimme{' '}
						<Text
							style={styles.textLink}
							onPress={() => navigation.navigate('TimeManagementScreen')}
						>
							ajanhallinnan teemassa
						</Text>
						.
					</Text>
					<Text style={styles.gaugeDescription}>
						Työn, vapaa-ajan ja levon suhde elämässäsi
					</Text>
					<AnimatedCircularProgress
						size={120}
						width={15}
						fill={correctValue(getAnswerEight)}
						tintColor='#cddc39'
						backgroundColor='#e6ee9c'
						arcSweepAngle={180}
						rotation={270}
						style={{ alignSelf: 'center' }}
					/>
					<Text style={styles.gaugeText}>{questionEight(getAnswerEight)}</Text>

					{/*Questions 11 & 10*/}
					<Text style={styles.textSmall}>
						Digitaalisten työkalujen osalta {questionEleven(setQuestionEleven)}{' '}
						<Text
							style={styles.textLink}
							onPress={() => navigation.navigate('KnowledgeAreasScreen')}
						>
							Osaamisen teemassamme
						</Text>{' '}
						on käsitelty yrittäjän monipuolisia osaamisalueita. {`\n`}
					</Text>

					<Text style={styles.textSmall}>
						Työhösi liittyvistä tiedoista ja taidoista kerroit seuraavasti:
					</Text>
					<View style={styles.noteContainer}>
						<Text style={{ fontSize: 14 }}>{getAnswerTen}</Text>
					</View>

					{/*Question 12*/}
					<Text style={styles.title}>Tehdyt valinnat</Text>
					<Text style={styles.textSmall}>
						Valitsit seuraavat asiat, joihin haluat panostaa tulevan puolen
						vuoden aikana osaamisesi ja/tai hyvinvointisi kehittämiseksi.
					</Text>
					<View style={styles.badgeContainer}>
						<Image
							source={require('../../assets/badge.png')}
							resizeMode={'contain'}
							style={styles.badge}
						/>
						<View style={{ padding: 10 }}>
							<Text style={styles.blackText}>1. Tavoite: </Text>
							<Text>
								{
									DevelopmentDiscussionStore.data[3].questions[0].fields[0]
										.innerFields[0].answer
								}
								{`\n`}
							</Text>
							<Text style={styles.blackText}>Tavoite on tärkeä, koska:</Text>
							<Text>
								{
									DevelopmentDiscussionStore.data[3].questions[0].fields[0]
										.innerFields[1].answer
								}
								{`\n`}
							</Text>
							<Text style={styles.blackText}>
								Askelmerkit tavoitteen saavuttamiseksi:
							</Text>
							<Text>
								{
									DevelopmentDiscussionStore.data[3].questions[0].fields[0]
										.innerFields[2].answer
								}
								{`\n`}
							</Text>
						</View>
					</View>

					{/* Display answers only if the text boxes weren't empty */}

					{DevelopmentDiscussionStore.data[3].questions[0].fields[1]
						.innerFields[0].answer != null ? (
						<View style={styles.badgeContainer}>
							<Image
								source={require('../../assets/badge.png')}
								resizeMode={'contain'}
								style={styles.badge}
							/>
							<View style={{ padding: 10 }}>
								<Text style={styles.blackText}>2. Tavoite: </Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[1]
											.innerFields[0].answer
									}
									{`\n`}
								</Text>
								<Text style={styles.blackText}>Tavoite on tärkeä, koska:</Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[1]
											.innerFields[1].answer
									}
									{`\n`}
								</Text>
								<Text style={styles.blackText}>
									Askelmerkit tavoitteen saavuttamiseksi:
								</Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[1]
											.innerFields[2].answer
									}
									{`\n`}
								</Text>
							</View>
						</View>
					) : null}

					{DevelopmentDiscussionStore.data[3].questions[0].fields[2]
						.innerFields[0].answer != null ? (
						<View style={styles.badgeContainer}>
							<Image
								source={require('../../assets/badge.png')}
								resizeMode={'contain'}
								style={styles.badge}
							/>
							<View style={{ padding: 10 }}>
								<Text style={styles.blackText}>3. Tavoite: </Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[2]
											.innerFields[0].answer
									}
									{`\n`}
								</Text>
								<Text style={styles.blackText}>Tavoite on tärkeä, koska:</Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[2]
											.innerFields[1].answer
									}
									{`\n`}
								</Text>
								<Text style={styles.blackText}>
									Askelmerkit tavoitteen saavuttamiseksi:
								</Text>
								<Text style={{ fontSize: 14 }}>
									{
										DevelopmentDiscussionStore.data[3].questions[0].fields[2]
											.innerFields[2].answer
									}
									{`\n`}
								</Text>
							</View>
						</View>
					) : null}

					<View style={{ marginBottom: 50 }}></View>

					{/*Ending*/}
					<Text style={styles.title}>
						Seuraa tilannettasi ja muuta kurssia tarvittaessa
					</Text>
					<View style={{ flexDirection: 'row' }}>
						<Text style={{ ...styles.textSmall, width: '60%' }}>
							Seuraa kehittymistäsi, mutta muista kuunnella itseäsi matkan
							varrella. Onko tavoitteet edelleen oikeat, vai tarvitseeko kurssia
							muuttaa?
						</Text>
						<Image
							source={require('../../assets/stocks.png')}
							resizeMode={'contain'}
							style={styles.stocksImage}
						/>
					</View>

					{/*Questions 2, 3 & 4, displayed only if the answer to the first question was 'yes'*/}
					{DevelopmentDiscussionStore.data[0].questions[0].answer == 1 ? (
						<View style={{ marginTop: 50 }}>
							<Text style={styles.title}>Edellinen kehityskeskustelu</Text>
							<Text style={styles.textSmall}>{questionTwo(getAnswerTwo)}</Text>
							<Text style={{ fontSize: 14 }}>
								Edellisellä kerralla asetit itsellesi nämä tavoitteet ja
								askelmerkit:
							</Text>
							<Text style={styles.textSmall}>
								{DevelopmentDiscussionStore.data[1].questions[1].answer}
							</Text>
							<Text style={{ fontSize: 14 }}>Tavoitteesi toteutuivat:</Text>
							<Text style={styles.textSmall}>
								{DevelopmentDiscussionStore.data[1].questions[2].answer}
							</Text>
						</View>
					) : null}

					<View style={{ marginBottom: 50 }}></View>

					<Image
						source={require('../../assets/logos.png')}
						resizeMode={'contain'}
						style={styles.logos}
					/>

					<Image
						source={require('../../assets/Entrefox_logo.png')}
						resizeMode={'contain'}
						style={styles.bottomLogo}
					/>
				</View>
			</ScrollView>

			{/*Survey navigation*/}
			<View style={styles.buttonContainer}>
				<TouchableOpacity
					style={styles.button}
					onPress={() => navigation.goBack()}
				>
					<Text style={styles.buttonText}>Palaa takaisin</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={{ ...styles.button, backgroundColor: '#ffc400' }}
					onPress={() => navigation.navigate('HomeScreen')}
				>
					<Text style={styles.buttonText}>Päätä kehityskeskustelu</Text>
				</TouchableOpacity>
			</View>

			{/*Bottom navigation*/}
			<View style={styles.navigationContainer}>
				<TouchableOpacity
					onPress={() => {
						Alert.alert(
							'Huomio!',
							'Jos poistut tältä sivulta, päätät kehityskeskustelun. Oletko varma, että haluat poistua?',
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
							'Jos poistut tältä sivulta, päätät kehityskeskustelun. Oletko varma, että haluat poistua?',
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
	content: {
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#d0edcf',
		marginHorizontal: 10,
		marginBottom: 50,
		paddingVertical: 20,
		paddingHorizontal: 10,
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
	},
	textSmall: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginBottom: 10,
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
