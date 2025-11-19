import React, { useState } from 'react'
import {
	StyleSheet,
	View,
	ScrollView,
	Text,
	TouchableOpacity,
	Image,
	Alert,
	Linking,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { AntDesign } from '@expo/vector-icons'
import moment from 'moment'
import { PieChart } from 'react-native-svg-charts'

import TimeManagementStore from '../../stores/TimeManagementStore'
import DataTable from '../../components/SummaryComponents/DataTable'
import { TimeImages } from '../../assets'

export default function TimeManagementResultsScreen() {
	const navigation = useNavigation()

	// Today's date
	const date = useState(moment().format('DD.MM.YYYY'))

	const sliceColors = ['#81d080', '#c0e1f9', '#cddc39']
	// Data for the pie charts
	const pieChartNow = [
		TimeManagementStore.data[0].questions[0].sliders[0].answer,
		TimeManagementStore.data[0].questions[0].sliders[1].answer,
		TimeManagementStore.data[0].questions[0].sliders[2].answer,
	]
	const pieChartFuture = [
		TimeManagementStore.data[2].questions[2].sliders[0].answer,
		TimeManagementStore.data[2].questions[2].sliders[1].answer,
		TimeManagementStore.data[2].questions[2].sliders[2].answer,
	]

	const pieDataNow = pieChartNow
		.filter(value => value > 0) // Filters the data out of the chart if the value is 0
		.map((value, index) => ({
			// Goes through every array item (from the above arrays) and fills them with color
			value,
			svg: {
				fill: sliceColors[index],
			},
			key: `pie-${index}`,
		}))

	const pieDataFuture = pieChartFuture
		.filter(value => value > 0) // Filters the data out of the chart if the value is 0
		.map((value, index) => ({
			// Goes through every array item (from the above arrays) and fills them with color
			value,
			svg: {
				fill: sliceColors[index],
			},
			key: `pie-${index}`,
		}))

	// Functions for displaying the right data according to the answers from the store saved into the variables

	const questionTwo = answer => {
		switch (answer) {
			case 1:
				return 'Olet vastannut haluavasi muutosta siihen, miten vuorokautesi tunnit jakautuvat työn, levon ja muun tekemisen välillä. Vaikka aikaa ei voi hallita, omaa ajankäyttöään voi suunnitella ja seurata. Näet alla, miten aikasi jakautuu nyt ja miten toivot, että se jakautuisi tulevaisuudessa.'
			case 2:
				return 'Sinussa kytee kiinnostus pohtia, miten vuorokautesi tunnit jakautuvat työn, levon ja muun tekemisen välillä. Vaikka aikaa ei voi hallita, omaa ajankäyttöään voi suunnitella ja seurata. Näet alla, miten aikasi jakautuu nyt ja miten toivot, että se jakautuisi tulevaisuudessa.'
			case 3:
				return 'Näin arvioit, että aikasi jakautuu tällä hetkellä työn, unen ja muun ajan välillä.'
		}
	}
	const getAnswerTwo = TimeManagementStore.data[1].questions[0].answer

	const questionOneAndFive = answer => {
		switch (answer) {
			case 1:
				return 'Todennäköisesti yllä olevissa kuvioissa on todella eroavaisuuksia. Sinulla on ehkä tarve levätä lisää, saada ajatukset irti työstä tekemällä jotain sinua ilahduttavaa tai viettää aikaa yhdessä muiden kanssa. Keinot muuttaa sitä, mihin aikasi kuluu voi olla vaikeaa, mutta se kannattaa. Kirjoita itsellesi ylös MITÄ tuo kaipaamasi muutos ajankäytössä tarkoittaa käytännössä: mitä tekemistä lisäät elämääsi ja mistä puolestaan vähennät. Ole konkreettinen ja rehellinen itsellesi.'
			case 2:
				return 'Jos yllä olevissa kuvioissa on eroja, sinulla ehkä on tarve levätä lisää, saada ajatukset irti työstä tekemällä jotain sinua ilahduttavaa tai viettää aikaa yhdessä muiden kanssa. Kirjoita itsellesi ylös, mitä tuo kaipaamasi muutos ajankäytössä tarkoittaa käytännössä: mitä tekemistä haluat enemmän elämääsi ja mitä haluat vähentää. Ole avoin omille ideoillesi ja kunnioita arvojasi.'
			case 3:
				return 'Et halua muutosta, joten vaikuttaa siltä, että olet tyytyväinen nykytilanteeseen. Nyt on oikea aika kehua itseäsi: sinulla on homma hanskassa. Hienoa, että käytettävissä oleva aika menee oikeisiin asioihin, saat riittävästi aikaa itsellesi, työlle ja levolle.'
		}
	}

	const questionThreeAndEight = answer => {
		switch (answer) {
			case 1:
				return 'lähikuukausina tai aikaisemmin'
			case 2:
				return 'muutaman vuoden päästä'
			case 3:
				return 'noin viiden vuoden kuluttua'
			case 4:
				return 'myöhemmin kuin vuoden kuluttua'
		}
	}
	const getAnswerThree = TimeManagementStore.data[2].questions[0].answer
	const getAnswerFour = TimeManagementStore.data[2].questions[1].answer
	const changeDate = useState(moment(getAnswerFour).format('DD.MM.YYYY')) // Change the format of the first date

	const questionSeven = answer => {
		switch (answer) {
			case 1:
				return 'Vastasit haluavasi muutosta myös siihen, kuinka aikasi jakautuu eri työtehtävien välillä. Alla näet vertailua siitä, miten työtehtäväsi jakautuvat tällä hetkellä ja miten toivoisit, että ne jakautuisivat.'
			case 2:
				return 'Olet kiinnostunut pohtimaan sitä, miten aikasi kuluu eri työtehtäviin. Ehkä kaipaat siihen muutosta. Tarkastele alla olevaa koostetta omista vastauksistasi.'
			case 3:
				return 'Näin arvioit, että aikasi jakautuu eri työtehtävien välillä:'
		}
	}
	const getAnswerSeven = TimeManagementStore.data[3].questions[0].answer

	const getAnswerEight = TimeManagementStore.data[4].questions[0].answer
	const getAnswerNine = TimeManagementStore.data[4].questions[1].answer
	const changeDate2 = useState(moment(getAnswerNine).format('DD.MM.YYYY')) // Change the format of the second date

	const questionEleven = () => {
		let list = []
		TimeManagementStore.data[4].questions[3].choices.forEach(choice => {
			if (choice.answer) {
				list.push(choice.text)
			}
		})
		return (
			<Text style={{ color: '#cddc39', fontWeight: 'bold' }}>
				{[list.join(', ')]}
			</Text>
		)
	}

	const addEndContent = answer => {
		switch (answer) {
			case 1:
				return (
					<View>
						<Text style={styles.textSmall}>
							Nyt voisi olla priorisoinnin tai töiden uudelleen järjestämisen
							paikka. Mieti, keskitytkö yrityksen ja oman jaksamisesi kannalta
							oikeisiin asioihin – myös pitkällä tähtäimellä. Ovatko kaikki
							aikaa syövät tehtävät välttämättömiä? Voiko niitä siirtää,
							delegoida tai jättää tekemättä? Ehkä tuttavapiirissäsi on
							yrittäjiä, joilla on energiaa vaikka muille jakaa. Kysy häneltä,
							miten hän on aikansa järjestänyt. Tekeekö hän ehkä yhteistyötä
							toisen yrittäjän kanssa markkinoinnissa ja myynnissä? Ehkä hän
							ostaa joitain palveluja yrityksensä pyörittämisen tueksi.
						</Text>
						<Text style={styles.textSmall}>
							Olet vastannut, että haluat muutosta{' '}
							{questionThreeAndEight(getAnswerEight)}
							{getAnswerNine == 'i do not know the date' ? (
								', mutta et ole asettanut muutoksen tavoitepäivää. '
							) : (
								<Text>
									ja asettanut muutoksen tavoitepäiväksi {changeDate2}.{' '}
								</Text>
							)}
							Aloita kartoittamalla tilanne: kirjaa viikon aikana ylös, mihin
							kaikkeen käytät omaa aikaasi. Merkitse asiat mahdollisimman
							tarkasti ja totuudenmukaisesti. Viikon päättyessä tarkastele omaa
							ajankäyttöäsi: mihin kaikkeen käytät aikasi ja löydätkö listasta
							niin sanottuja aikavarkaita? Tarkastelun jälkeen suunnittele
							haluamasi muutokset.
						</Text>
						<Text style={styles.textSmall}>
							Aseta itsellesi välitavoitteita ja hyödynnä apuvälineitä. Ota
							käyttöön neljän kohdan tehtävälista, joka viikoittain käytettynä
							säästää aikaasi ja parantaa töiden hallittavuutta:{' '}
							<Text
								style={styles.textLink}
								onPress={() =>
									navigation.navigate('WeekdayTimeManagementScreen')
								}
							>
								arjen ajanhallinta
							</Text>
							. Hyödynnä sovelluksia, joissa voit ajastaa työtehtäviä. Näitä
							ovat muun muassa{' '}
							<Text
								style={styles.textLink}
								onPress={() => {
									Linking.openURL('https://todoist.com/app/today')
								}}
							>
								Todoist
							</Text>{' '}
							ja{' '}
							<Text
								style={styles.textLink}
								onPress={() => {
									Linking.openURL('https://www.kitetech.co/keepmynotes')
								}}
							>
								Keep my notes
							</Text>
							. Etsi myös itsellesi ‘ajanhallintakaveri’. Tämä voi olla ystävä
							tai hengenheimolainen, jolta saat vertaistukea, tai
							vaihtoehtoisesti kokeneempi ’coach’, jolta saat kommentteja ja
							ideoita ajankäyttöösi.
						</Text>
						<Text style={styles.textSmall}>
							Vastasit myös, että suunnittelet työtehtäviäsi tällä hetkellä
							näin: {questionEleven()}
						</Text>
						<Text style={styles.textSmall}>
							Kysy itseltäsi, onko tämä suunnittelun aikaväli riittävä ja
							tukeeko nykyinen tapasi suunnitella haluamaasi muutosta.
						</Text>
					</View>
				)
			case 2:
				return (
					<View>
						<Text style={styles.textSmall}>
							Nyt voi olla priorisoinnin tai töiden uudelleen järjestämisen
							paikka. Mieti, keskitytkö yrityksen ja oman jaksamisesi kannalta
							oikeisiin asioihin – myös pitkällä tähtäimellä. Keinot muuttaa
							sitä, mihin työtehtäviin aikasi kuluu voi olla vaikeaa, etkä ole
							muutoksen tarpeellisuudesta täysin varma. Kartoita silti tilanne:
							ehkä tuttavapiirissäsi on yrittäjiä, joilla on energiaa vaikka
							muille jakaa. Kysy häneltä, miten hän on aikansa järjestänyt.
							Tekeekö hän ehkä yhteistyötä toisen yrittäjän kanssa
							markkinoinnissa ja myynnissä? Ehkä hän ostaa joitain palveluja
							yrityksensä pyörittämisen tueksi.
						</Text>
						<Text style={styles.textSmall}>
							Vastasit, että olet kiinnostunut tavoittelemaan muutosta
							työtehtävien ajankäytössä {questionThreeAndEight(getAnswerEight)}
							{getAnswerNine == 'i do not know the date' ? (
								', mutta et ole asettanut muutoksen tavoitepäivää. '
							) : (
								<Text>
									ja asettanut muutoksen tavoitepäiväksi {changeDate2}.{' '}
								</Text>
							)}
							Seuraa viikon aikana sitä, mihin työaikasi kuluu. Merkitse asiat
							mahdollisimman tarkasti ja totuudenmukaisesti. Viikon päättyessä
							voit tarkastella omaa ajankäyttöäsi: mihin kaikkeen käytät aikaasi
							ja löydätkö listasta niin sanottuja aikavarkaita? Tarkastelun
							jälkeen sinulla on parempi käsitys muutostarpeista.
						</Text>
						<Text style={styles.textSmall}>
							Välitavoitteiden asettaminen ja apuvälineiden käyttö tukee
							muutosta. Kokeile neljän kohdan tehtävälistaa, joka viikoittain
							käytettynä säästää aikaasi ja parantaa töiden hallittavuutta:{' '}
							<Text
								style={styles.textLink}
								onPress={() =>
									navigation.navigate('WeekdayTimeManagementScreen')
								}
							>
								arjen ajanhallinta
							</Text>
							. Hyödynnä kalenteria ja sovelluksia, joissa voit ajastaa
							työtehtäviä. Näitä ovat muun muassa{' '}
							<Text
								style={styles.textLink}
								onPress={() => {
									Linking.openURL('https://todoist.com/app/today')
								}}
							>
								Todoist
							</Text>{' '}
							ja{' '}
							<Text
								style={styles.textLink}
								onPress={() => {
									Linking.openURL('https://www.kitetech.co/keepmynotes')
								}}
							>
								Keep my notes
							</Text>
							. Juttele muiden samantapaista työtä tekevien kanssa siitä, miten
							he käyttävät työaikansa. Tämä voi olla ystävä tai
							hengenheimolainen, jolta saat vertaistukea, tai vaihtoehtoisesti
							kokeneempi ’coach’, jolta saat kommentteja ja ideoita
							ajankäyttöösi.
						</Text>
						<Text style={styles.textSmall}>
							Vastasit myös, että suunnittelet työtehtäviäsi tällä hetkellä
							näin: {questionEleven()}
						</Text>
						<Text style={styles.textSmall}>
							Kysy itseltäsi, onko tämä suunnittelun aikaväli sinulle ja
							pohtimallesi muutokselle sopiva.
						</Text>
					</View>
				)
			case 3:
				return (
					<View>
						<Text style={styles.textSmall}>
							Muutokset ja kausivaihtelut ovat yrittäjille hyvin tyyppilisiä.
							Nyt, kun aika on hallinnassa pohdi, voisitko varautua näihin
							muutoksiin jo etukäteen, esimerkiksi kehittämällä uutta tai
							syventämällä jo olemassa olevia taitojasi. Lisäksi voit miettiä
							pitkän aikavälin ajanhallintaa.
						</Text>
						<Text style={styles.textSmall}>
							Vastasit myös, että suunnittelet työtehtäviäsi tällä hetkellä
							näin: {questionEleven()}
						</Text>
						<Text style={styles.textSmall}>
							Kysy itseltäsi, onko tämä mielestäsi toimiva ratkaisu tällä
							hetkellä ja pidemmällä aikavälillä. Pitkän aikavälin suunnittelu
							on hyvä palauttaa niihin tekijöihin, mitkä ovat elämässä tärkeitä
							ja mihin haluaisit panostaa enemmän.
						</Text>
					</View>
				)
		}
	}

	return (
		<View style={styles.container}>
			<ScrollView>
				<View style={styles.content}>
					<Image
						source={TimeImages.TimeImage6}
						resizeMode={'contain'}
						style={styles.businessImage}
					/>
					<Text style={styles.dateText}>
						Olet tehnyt ajanhallinnankyselyn {date}.
					</Text>
					{/*Questions 1, 2, 3, 4 & 5*/}
					<Text style={styles.textSmall}>{questionTwo(getAnswerTwo)}</Text>
					{/*Pie Charts*/}
					<Text style={styles.title}>
						{getAnswerTwo == 3 ? 'Yleinen ajankäyttö' : 'Aikasi nykyhetkellä'}
					</Text>
					<View
						style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}
					>
						<View style={styles.squareContainer}>
							<View style={styles.workSquare}></View>
							<Text style={styles.text}>Työ, {pieChartNow[0]}h</Text>
						</View>
						<View style={{ ...styles.squareContainer }}>
							<View style={styles.sleepSquare}></View>
							<Text style={styles.text}>Uni, {pieChartNow[1]}h</Text>
						</View>
					</View>
					<View style={{ ...styles.squareContainer, marginBottom: 20 }}>
						<View style={styles.otherSquare}></View>
						<Text style={styles.text}>
							Muu aika (esim. perhe, harrastukset, lepo, kotityöt),{' '}
							{pieChartNow[2]}h
						</Text>
					</View>
					<PieChart
						style={{ height: 200, marginBottom: 20 }}
						data={pieDataNow}
						innerRadius={0}
					/>
					{/* Display the second pie chart according to question two's answer */}
					{getAnswerTwo == 3 ? null : (
						<View>
							<Text style={styles.title}>Aikasi tulevaisuudessa</Text>
							<View
								style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}
							>
								<View style={styles.squareContainer}>
									<View style={styles.workSquare}></View>
									<Text style={styles.text}>Työ, {pieChartFuture[0]}h</Text>
								</View>
								<View style={{ ...styles.squareContainer }}>
									<View style={styles.sleepSquare}></View>
									<Text style={styles.text}>Uni, {pieChartFuture[1]}h</Text>
								</View>
							</View>
							<View style={{ ...styles.squareContainer, marginBottom: 20 }}>
								<View style={styles.otherSquare}></View>
								<Text style={styles.text}>
									Muu aika (esim. perhe, harrastukset, lepo, kotityöt),{' '}
									{pieChartFuture[2]}h
								</Text>
							</View>
							<PieChart
								style={{ height: 200, marginBottom: 20 }}
								data={pieDataFuture}
								innerRadius={0}
							/>
						</View>
					)}
					{/*End of Pie Charts*/}
					<Text style={styles.textSmall}>
						{questionOneAndFive(getAnswerTwo)}
					</Text>
					{getAnswerTwo == 1 ? (
						<Text style={styles.textSmall}>
							Olet vastannut, että haluat muutosta{' '}
							{questionThreeAndEight(getAnswerThree)}
							{getAnswerFour == 'i do not know the date' ? (
								', mutta et ole asettanut muutoksen tavoitepäivää.'
							) : (
								<Text>
									ja asettanut muutoksen tavoitepäiväksi {changeDate}.{' '}
								</Text>
							)}
							Mitä tämä tarkoittaa lyhyellä aikavälillä? Kirjaa ylös ensin
							askeleet muutoksen tiellä ja listaa muutosta. Mitkä ovat
							ensimmäiset askeleet muutoksen tiellä ja mikä tai kuka tukee sinua
							muutoksessa. Oman etenemisen seurannassa on hyvä laittaa itselle
							välitavoitteita ja kiittää itseään etenemisestä.
						</Text>
					) : null}
					{getAnswerTwo == 2 ? (
						<Text style={styles.textSmall}>
							Vastasit, että olet kiinnostunut tavoittelemaan muutosta{' '}
							{questionThreeAndEight(getAnswerThree)}
							{getAnswerFour == 'i do not know the date' ? (
								', mutta et ole asettanut muutoksen tavoitepäivää.'
							) : (
								<Text>
									ja asettanut muutoksen tavoitepäiväksi {changeDate}.{' '}
								</Text>
							)}
							Ideoi ensin askeleita kohti muutosta, kartoita muutoksen hidasteet
							ja kirjaa ylös, mikä tai kuka voisi tukea sinua muutoksen
							toteuttamisessa. Oman etenemisen seurannassa on hyvä laittaa
							itselle välitavoitteita ja kiittää itseään etenemisestä.
						</Text>
					) : null}
					<View
						style={{
							borderTopWidth: 1,
							borderTopColor: 'silver',
							marginVertical: 20,
						}}
					></View>
					{/*Question 7*/}
					<Text style={styles.textSmall}>{questionSeven(getAnswerSeven)}</Text>
					<DataTable answer={getAnswerSeven} />
					{addEndContent(getAnswerSeven)}
					<View style={{ marginBottom: 50 }}></View>
					{/* <Image
						source={require('../assets/logos.png')}
						resizeMode={'contain'}
						style={styles.logos}
					/>

					<Image
						source={require('../assets/Entrefox_logo.png')}
						resizeMode={'contain'}
						style={styles.bottomLogo}
					/> */}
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
					<Text style={styles.buttonText}>Päätä ajanhallinnankysely</Text>
				</TouchableOpacity>
			</View>

			{/*Bottom navigation*/}
			<View style={styles.navigationContainer}>
				<TouchableOpacity
					onPress={() => {
						Alert.alert(
							'Huomio!',
							'Jos poistut tältä sivulta, päätät ajanhallinnankyselyn. Oletko varma, että haluat poistua?',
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
							'Jos poistut tältä sivulta, päätät ajanhallinnankyselyn. Oletko varma, että haluat poistua?',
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
		alignSelf: 'center',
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
	squareContainer: {
		flexDirection: 'row',
		marginTop: 10,
		alignSelf: 'center',
	},
	workSquare: {
		width: 20,
		height: 20,
		backgroundColor: '#81d080',
		borderRadius: 5,
		marginRight: 5,
	},
	sleepSquare: {
		width: 20,
		height: 20,
		backgroundColor: '#c0e1f9',
		borderRadius: 5,
		marginRight: 5,
	},
	otherSquare: {
		width: 20,
		height: 20,
		backgroundColor: '#cddc39',
		borderRadius: 5,
		marginRight: 5,
	},
	text: {
		alignSelf: 'center',
		fontSize: 14,
		color: '#868686',
		fontStyle: 'italic',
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
