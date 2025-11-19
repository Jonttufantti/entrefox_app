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
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import ChartBars from '../../components/SummaryComponents/ChartBars'
import { StatusBar } from 'expo-status-bar'

import KnowHowMappingStore from '../../stores/KnowHowMappingStore'

export default function KnowHowMappingResultsScreen() {
	const navigation = useNavigation()

	// Today's date
	const date = useState(moment().format('DD.MM.YYYY'))

	// Return the right text based on score

	const sectionOne = answer => {
		switch (true) {
			case answer >= 28:
				return (
					<Text style={styles.textSmall}>
						{' '}
						Onnittele itseäsi, myynti ja markkinointiosaamisesi on huipputasoa!
						Viime vuosina olemme nähneet, että maailma voi muuttua nopeastikin,
						joten myynnin ja markkinoinnin osaamista kannattaa päivittää
						jatkuvasti. Erityisesti sosiaalinen media on jatkuvassa muutoksessa,
						mutta nautit uuden oppimisesta, joten muutos on sinulle innostava
						haaste.
					</Text>
				)
			case answer >= 22:
				return (
					<Text style={styles.textSmall}>
						Onnittele itseäsi, myynti ja markkinointiosaamisesi on hyvää tasoa!
						Viime vuosina olemme nähneet, että maailma voi muuttua nopeastikin,
						joten myynnin ja markkinoinnin osaamista kannattaa päivittää
						jatkuvasti. Erityisesti sosiaalinen media on jatkuvassa muutoksessa,
						ja osaamisen ylläpitäminen on tärkeää ennakoinnin kannalta.
					</Text>
				)
			case answer >= 16:
				return (
					<Text style={styles.textSmall}>
						Vastaustesi perusteella tarvitset jonkin verran lisää tietoa ja
						osaamista myyntiin ja markkinointiin liittyen. Viime vuosina olemme
						nähneet, että maailma voi muuttua nopeastikin, joten myynnin ja
						markkinoinnin osaamista kannattaa päivittää jatkuvasti. Omat
						osaamistarpeet kannattaa suhteuttaa liiketoiminnan tavoitteisiin.
						Kannattaa miettiä, mitkä tiedot ja taidot ovat yrityksesi kannalta
						tärkeimpiä ja keskittyä niihin. Rakenna olemassa olevan osaamisen
						ympärille ja hyödynnä verkostoja, joissa olet jo mukana. Ehkä osaat
						paljon enemmän kuin miltä tuntuu? Kaikkea ei tarvitsekaan osata
						itse: myyntiin ja markkinointiin liittyvää osaamista voi myös ostaa
						tai ulkoistaa. Usein se kannattaa, jotta voi itse keskittyä
						yrityksen ydintoimintoihin.
					</Text>
				)
			case answer <= 15:
				return (
					<Text style={styles.textSmall}>
						Vastaustesi perusteella tarvitset selvästi lisää tietoa ja osaamista
						myyntiin ja markkinointiin liittyen. Tämän asian tunnistaminen on jo
						ensimmäinen askel kohti osaamisen parantamista: ajattelethan asiaa
						itsemyötätuntoisesti. Omat osaamistarpeet kannattaa suhteuttaa
						liiketoiminnan tavoitteisiin. On hyvä miettiä, mitkä tiedot ja
						taidot ovat yrityksesi kannalta tärkeimpiä ja keskittyä niihin.
						Rakenna olemassa olevan osaamisen ympärille ja hyödynnä verkostoja,
						joissa olet jo mukana. Kysy rohkeasti neuvoa yrittäjäjärjestöstä ja
						oman kuntasi yritysneuvojilta. Kaikkea ei tarvitsekaan osata itse:
						myyntiin ja markkinointiin liittyvää osaamista voi myös ostaa tai
						ulkoistaa. Usein se kannattaa, jotta voi itse keskittyä yrityksen
						ydintoimintoihin.
					</Text>
				)
		}
	}

	const sectionTwo = answer => {
		switch (true) {
			case answer >= 24:
				return (
					<Text style={styles.textSmall}>
						Hienoa! Talousjohtamisesi on ammattimaista, pätevää ja
						rutinoitunutta. Se on yrityksesi kilpailuetu.
					</Text>
				)
			case answer >= 18:
				return (
					<Text style={styles.textSmall}>
						Onnittelut! Yrityksesi taloudenpito on kunnossa. Sinulla on hyvä
						käsitys yrityksesi taloudellisesta tilanteesta. Talousjohtamisesi on
						ammattimaista.
					</Text>
				)
			case answer >= 12:
				return (
					<Text style={styles.textSmall}>
						Hyvä! Yrityksesi taloudenpito on kunnossa. Sinulla on hyvät
						perustiedot yrityksesi taloudesta ja taloushallinnosta. Hanki
						auktorisoitu kirjanpitäjä, ellei yritykselläsi vielä ole. Lisätukea
						voit saada myös yrityskummilta (linkki). Jos unelmiesi toteuttaminen
						vaatii rahaa, voit olla yhteydessä esimerkiksi yrittäjäjärjestöön
						tai alueesi yritysneuvojaan.
					</Text>
				)
			case answer <= 11:
				return (
					<Text style={styles.textSmall}>
						Voit saada yrityksesi talousasioihin apua alueesi yritysneuvojalta.
						Lisätukea voit saada myös yrityskummilta (linkki). Hanki
						auktorisoitu kirjanpitäjä, ellei yritykselläsi vielä ole. Varmista
						ainakin, että huolehdit veroihin liittyvistä velvollisuuksistasi.
					</Text>
				)
		}
	}

	const sectionThree = answer => {
		switch (true) {
			case answer >= 17:
				return (
					<Text style={styles.textSmall}>
						Lakitietoutesi on huippuluokkaa! Tiedät perin pohjin sopimusasioiden
						ja tekijänoikeuksien lakikiemurat. Yritykselläsi on käytössä
						tarkkaan laadittuja sopimuksia eri tilanteisiin. Tunnet myös hyvin
						tietosuoja- asetuksen lainsäädännön ja rekisterinpitäjän
						velvollisuudet sekä oikeudet. Pidät huolen yrityksesi tietoturvasta,
						käytössäsi on päivitetyimmät tietoturvatyökalut ja toivottavasti
						myös otat säännöllisesti varmuuskopioita yritystoimintasi
						keskeisistä tiedoista. Erinomaista!{' '}
					</Text>
				)
			case answer >= 13:
				return (
					<Text style={styles.textSmall}>
						Hienoa! Tunnet hyvin yrittäjän lainsäädännön ja pystyt soveltamaan
						osaamistasi yritystoimintaasi. Yritykselläsi on todennäköisesti
						käytössä tarkkaan laadittuja sopimuksia eri tilanteisiin ja olet
						aina varmistanut käyttämiesi materiaalien tekijänoikeudet. Olet
						tutustunut tarkkaan EU:n tietosuoja- asetukseen ja
						asiakastietorekisterisi on hyvin suojattu mahdollisilta
						tietoturvahyökkäyksiltä. Pidät muutenkin huolen yrityksesi
						tietoturvasta ja toivottavasti myös otat säännöllisesti
						varmuuskopioita yritystoimintasi keskeisistä tiedoista. Muista
						kuitenkin ylläpitää ja päivittää tietämystäsi!{' '}
					</Text>
				)
			case answer >= 9:
				return (
					<Text style={styles.textSmall}>
						Hyvä! Sinulla on perustietoa yrittäjyyteen liittyvistä lakiasioista
						ja todennäköisesti olet jo soveltanut tietouttasi yrityksesi
						toiminnassa. Sopimusasiat ovat yritykselläsi toivottavasti
						perustasolla kunnossa ja yrityksesi sopimukset vähintään yleisten
						sopimusehtojen mukaiset, tarkista kuitenkin Suomen Yrittäjien opas
						sopimusten tekemiseen. Mikäli tarvitset apua sopimusten
						laatimisessa, voit ottaa yhteyttä asianajotoimistoon. Kerätessäsi
						asiakastietoja varmista, että noudatat EU:n tietosuoja-asetusta ja
						olet tietoinen, mitä velvollisuuksia sinulle kuuluu
						rekisterinpitäjänä. Jos haluat enemmän tietoa tietosuoja-
						asetuksesta, tutustu Yrittäjien tietosuojaoppaaseen. Pidäthän huolta
						myös yrityksesi tietoturvasta, jotta olet varautunut mahdollisiin
						tietoturvahyökkäyksiin ja pystyt huolehtimaan sekä omasta että
						asiakkaidesi turvallisuudesta internetissä. Yrityksen tietoturvasta
						voit lukea lisää Kauppakamarin Tietoturvaoppaasta yrityksille.{' '}
					</Text>
				)
			case answer <= 8:
				return (
					<Text style={styles.textSmall}>
						Vastuullasi on varmistaa, että yritykselläsi on vähintään
						asiakkaisiisi ja yhteistyökumppaneihisi liittyvät sopimukset
						kunnossa ja tiedät, mitä velvollisuuksia sinulla on näiden
						sopimusten perusteella. Mikäli tarvitset apua sopimusten
						laatimisessa, voit ottaa yhteyttä asianajotoimistoon. Jos keräät
						asiakastietoja, muistathan, että sinun täytyy noudattaa EU:n
						tietosuoja-asetusta ja tarvittaessa ylläpitää tietosuojaselostetta.
						Jos haluat tietää lisää, mitä sinun kuuluu tehdä rekisterinpitäjänä,
						tutustu Yrittäjien tietosuojaoppaaseen. Yrityksesi tietoturvasta
						kannattaa huolehtia ainakin perustasolla, mutta tarkempikin
						huolehtiminen tietoturvasta ei ole pahitteeksi, koska näin varmistat
						sekä omasi että asiakkaidesi turvallisuuden internetissä. Yrityksen
						tietoturvasta voit lukea lisää Kauppakamarin Tietoturvaoppaasta
						yrityksille. Tutustu myös tekijänoikeuksien ja lisenssisääntöjen
						lainsäädäntöön Yrittäjien tekijänoikeuksien ABC:ssä ja varmista,
						että sinun käyttämiesi materiaalien tekijänoikeudet ovat kunnossa.{' '}
					</Text>
				)
		}
	}

	const sectionFour = answer => {
		switch (true) {
			case answer >= 33:
				return (
					<Text style={styles.textSmall}>
						Olet yritysjohtajana edelläkävijä. Kehität liiketoimintaa
						vastuullisesti, uusinta teknologiaa ja verkostoja hyödyntäen. Näin
						monipuolisen intohimoinen innovaattori ja kehittäjä nauttii uusista
						haasteista, joita tämän tason ylläpitäminen tuottaa.{' '}
					</Text>
				)
			case answer >= 25:
				return (
					<Text style={styles.textSmall}>
						Onnittelut! Yrityksesi strateginen johtaminen, vastuullisuus ja
						innovatiivisuus ovat sangen hyvällä tasolla. Sinulla on näkemys
						tulevaisuudesta ja seuraat, mitä maailmassa tapahtuu. Kehität
						yritystäsi kunnianhimoisesti ja tiedostavasti/valveutuneesti. Voit
						vielä tutustua tulevaisuuden megatrendeihin esimerkiksi [linkki
						Sitran megatrendeihin]{' '}
					</Text>
				)
			case answer >= 17:
				return (
					<Text style={styles.textSmall}>
						Hyvä! Seuraat monipuolisesti toimintaympäristöäsi. Sinulla on tietoa
						ja suunnitelmia. Tartu toimeen ja uusiin ideoihin ja
						kehittämissuuntiin rohkeasti. Kokeile itsellesi uusia
						toimintatapoja, ensin pienesti. Jos uusi tyyli näyttää toimivalta,
						voit laajentaa.{' '}
					</Text>
				)
			case answer <= 16:
				return (
					<Text style={styles.textSmall}>
						Hakeudu muiden yrittäjien seuraan saadaksesi uusia ideoita ja
						vertaistukea. Oletko harkinnut yrityskummia (linkki)? Pohdi, mitkä
						ovat asiakkaan tarpeet ja toiveet nyt ja tulevaisuudessa. Miten
						päivität tietojasi? Asiakkaidesi vaatimukset ja odotukset voivat
						muuttua, vaikka itse haluaisit jatkaa samalla linjalla
						vuosikymmenestä toiseen. Kysy asiakkailta, mitä he toivoisivat.{' '}
					</Text>
				)
		}
	}

	const sectionFive = answer => {
		switch (true) {
			case answer >= 24:
				return (
					<Text style={styles.textSmall}>
						Erinomaista! Olet edistyksellinen yritysjohtaja. Osaaminen,
						hyvinvointi ja tasa-arvo ovat yrityksesi menestyksen ytimessä, mikä
						luo ylivertaista kilpailuetua. Tällä tasolla on haastavaa pysyä,
						joten jatkakaa laadukasta viestintää ja yhteistyötä.{' '}
					</Text>
				)
			case answer >= 18:
				return (
					<Text style={styles.textSmall}>
						Erinomaista! Yrityksesi henkilöstöjohtaminen on hyvällä tasolla.
						Huolehdit kaikkien hyvinvoinnista ja työturvallisuudesta. Osaat myös
						yhdistää kaikkien ammattitaitoa ja yksilöllisiä mielenkiinnon
						kohteita yrityksesi ja työprosessien kehittämiseen. Yhteistä
						suunnittelua, keskustelua ja innostusta ei kuitenkaan ole koskaan
						liikaa. Jatkakaa hyvää viestintää ja yhteistyötä.{' '}
					</Text>
				)
			case answer >= 12:
				return (
					<Text style={styles.textSmall}>
						Hienoa! Sinulla on jo paljon tietoa henkilöstöjohtamiseen
						liittyvistä asioista. Lakisääteiset työhyvinvointiin ja
						työturvallisuuteen liittyvät asiat ovat yrityksessäsi varmaan
						kunnossa - tämän voit tarkistaa Työsuojeluhallinnon oppaasta
						työnantajuuteen (Tervettä ja turvallista työtä). Ideoita siihen,
						miten saat ihmisiä aktiivisemmin mukaan työn suunnitteluun ja
						toiminnan kehittämiseen, löydät esim. Onnistutaan yhdessä
						-työkirjasta tai Johtotähti -oppaasta.{' '}
					</Text>
				)
			case answer <= 11:
				return (
					<Text style={styles.textSmall}>
						Työnantajana olet vastuussa vähintään lakisääteisten velvoitteiden
						toteutumisesta: työsopimus, palkanmaksu, työajan suunnittelu ja
						seuranta, vuosilomat, työterveyshuolto, työturvallisuus. Näistä
						löytyy hyviä oppaita esim. Työsuojeluhallinnon opas työnantajuuteen:
						Tervettä ja turvallista työtä. Jos taa toivot ideoita siihen, miten
						saat ihmisiä aktiivisemmin mukaan työn suunnitteluun ja toiminnan
						kehittämiseen, voit tutustua esim. Onnistutaan yhdessä -työkirjaan
						tai Johtotähti -oppaaseen.{' '}
					</Text>
				)
		}
	}

	const sectionSix = answer => {
		switch (true) {
			case answer >= 23:
				return (
					<Text style={styles.textSmall}>
						Nyt voit onnitella itseäsi. Sinulla on oman työn johtamiseen
						liittyvät taidot erinomaisesti hallussa. Osaat tietoisesti suunnata
						toimintaa tavoitteiden saavuttamiseksi, ottaa vastuuta itsestäsi ja
						omasta työstä. Osaat myös tunnistaa työhön vaikuttavia tunnetiloja
						ja ohjata tunteita paremman jäljen saavuttamiseksi. On kuitenkin
						hyvä muistaa, että itsensä johtamisen taidot vaativat jatkuvaa
						harjoitusta ja ylläpitoa. Toisinaan on hyvä harjoittaa niin
						vastuullisuutta mutta myös armollisuutta itseä kohtaan.{' '}
					</Text>
				)
			case answer >= 18:
				return (
					<Text style={styles.textSmall}>
						Nyt voit onnitella itseäsi. Sinulla on oman työn johtamiseen
						liittyvät taidot hyvin hallussa. Osaat tietoisesti suunnata
						toimintaa tavoitteiden saavuttamiseksi, ottaa vastuuta itsestäsi ja
						omasta työstä. Osaat myös tunnistaa työhön vaikuttavia tunnetiloja
						ja ohjata tunteita paremman jäljen saavuttamiseksi. On kuitenkin
						hyvä muistaa, että itsensä johtamisen taidot vaativat jatkuvaa
						harjoitusta ja ylläpitoa. Toisinaan on hyvä harjoittaa niin
						vastuullisuutta mutta myös armollisuutta itseä kohtaan.{' '}
					</Text>
				)
			case answer >= 13:
				return (
					<Text style={styles.textSmall}>
						Oman työn johtaminen on yksi yrittäjyyden keskeisistä, mutta myös
						haasteellisimmista taidoista. Kysymys on paitsi työssä
						suoriutumisesta myös itsensä tuntemisesta. Omia kehittämistarpeita
						ei tule pelästyä, sillä myös oman työn ja itsen johtamista voi
						harjoittaa. Oppimisen lähtökohta on, että pystyt tunnistamaan omia
						vahvuuksia ja samalla kehittämistarpeita. Olemassa olevan osaamisen
						ympärille on helppo rakentaa. Tärkeää on myös, että osaamistarpeet
						tulevat suhteutetuiksi yrityksesi osaamistavoitteisiin. Kaikkea ei
						tarvitse eikä voi osata, ja itseään voi myös oppia johtamaan monin
						eri tavoin – ja ennen kaikkea itselle sopivalla tavalla.{' '}
					</Text>
				)
			case answer <= 12:
				return (
					<Text style={styles.textSmall}>
						Oman työn johtaminen on yksi yrittäjyyden keskeisistä, mutta myös
						haasteellisimmista taidoista. Kysymys on paitsi työssä
						suoriutumisesta myös itsensä tuntemisesta, jota ei toden totta opita
						koulunpenkillä. Älä siis pelästy jos oman työn johtamisen taidoissa
						on vielä kehitettävää. Itsetuntemusta ja oman työn johtamista voi
						harjoittaa ja nämä taidot myös karttuvat iän/yrittäjyyden myötä.
						Oppimisen lähtökohta on, että pystyt tunnistamaan omia vahvuuksia ja
						samalla kehittämistarpeita. Olemassa olevan osaamisen ympärille on
						helppo rakentaa. Tärkeää on myös, että osaamistarpeet tulevat
						suhteutetuiksi yrityksesi osaamistavoitteisiin. Kaikkea ei tarvitse
						eikä voi osata, ja itseään voi myös oppia johtamaan monin eri tavoin
						– ja ennen kaikkea itselle sopivalla tavalla.{' '}
					</Text>
				)
		}
	}

	// Go through each set of answer and add answer score to the list

	const getSectionAnswerScore = q => {
		let list = KnowHowMappingStore.data[q].questions.map(obj => {
			let score

			if (typeof obj.answer === 'number') {
				score = +(4 - obj.answer)
				return score
			} else {
				return (score = +0)
			}
		})
		const reducer = (previousValue, currentValue) =>
			previousValue + currentValue
		return list.reduce(reducer)
	}

	return (
		<View style={styles.container}>
			<StatusBar barStyle='light-content' />

			<ScrollView>
				<View style={styles.content}>
					{/* TODO <Image
            source={require('../assets/osaamiskartoitus-koonti.png')}
            resizeMode={'contain'}
            style={styles.resultsImage}
          /> */}
					<Text style={styles.dateTitle}>
						Olet arvioinut osaamistasi {date}.
					</Text>
					<Text style={styles.dateText}>
						Osaaminen on jokaisen ainutlaatuinen yhdistelmä kykyjä, taitoja ja
						ominaisuuksia, joita voi oppia ja kehittää. Osaamisen
						kartoittaminen, ylläpitäminen ja kehittäminen on tärkeää, jotta voit
						hyvin työssäsi, teet sinulle riittävää tulosta ja hallitset
						yritystoimintasi eri osa- alueita. Yhteenvedosta voit tarkastella
						osaamistasi suhteessa yrittäjän eri osaamisalueisiin.
					</Text>

					<Text style={styles.title}>Ammattiosaaminen</Text>
					<View style={styles.noteContainer}>
						<Text style={styles.blackText}>Osaan erityisen hyvin...</Text>
						<Text style={{ fontSize: 14 }}>
							{knowHowMappingStore.data[0].questions[0].answer}
						</Text>
						<Text style={styles.blackText}>Tiedän paljon...</Text>
						<Text style={{ fontSize: 14 }}>
							{knowHowMappingStore.data[0].questions[1].answer}
						</Text>
						<Text style={styles.blackText}>Olen taitava...</Text>
						<Text style={{ fontSize: 14 }}>
							{knowHowMappingStore.data[0].questions[2].answer}
						</Text>
					</View>

					<Text style={styles.title}>Myynti ja markkinointi</Text>
					{sectionOne(getSectionAnswerScore(0))}

					<Text style={styles.gaugeDescription}>Myynti ja markkinointi</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(0) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Talousosaaminen</Text>
					{sectionTwo(getSectionAnswerScore(1))}

					<Text style={styles.gaugeDescription}>Talousosaaminen</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(1) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Lakiosaaminen</Text>
					{sectionThree(getSectionAnswerScore(2))}

					<Text style={styles.gaugeDescription}>Lakiosaaminen</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(2) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Liiketoiminnan kehittäminen</Text>
					{sectionFour(getSectionAnswerScore(3))}

					<Text style={styles.gaugeDescription}>
						Liiketoiminnan kehittäminen
					</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(3) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Ihmisten johtaminen</Text>
					{sectionFive(getSectionAnswerScore(4))}

					<Text style={styles.gaugeDescription}>Ihmisten johtaminen</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(4) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Oman työn johtaminen</Text>
					{sectionSix(getSectionAnswerScore(5))}

					<Text style={styles.gaugeDescription}>Oman työn johtaminen</Text>
					<View style={styles.gaugeContainer}>
						<Text style={styles.leftGaugeNumber}>Paljon kehitettävää</Text>
						<AnimatedCircularProgress
							size={120}
							width={15}
							fill={(getSectionAnswerScore(5) / 32) * 100}
							tintColor='#cddc39'
							backgroundColor='#e6ee9c'
							arcSweepAngle={180}
							rotation={270}
						/>
						<Text style={styles.rightGaugeNumber}>Paljon vahvuuksia</Text>
					</View>

					<Text style={styles.title}>Osaamisen koonti</Text>

					<View style={styles.badgeContainer}>
						{/* <Image
							source={require('../assets/badge.png')}
							resizeMode={'contain'}
							style={styles.badge}
						/> */}
						<Text style={styles.summaryTitle}>Yhteenveto</Text>
						<View style={{ padding: 10 }}></View>
					</View>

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
					<Text style={styles.buttonText}>Päätä osaamiskartoitus</Text>
				</TouchableOpacity>
			</View>

			{/*Bottom navigation*/}
			<View style={styles.navigationContainer}>
				<TouchableOpacity
					onPress={() => {
						Alert.alert(
							'Huomio!',
							'Jos poistut tältä sivulta, päätät osaamiskartoituksen. Oletko varma, että haluat poistua?',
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
							'Jos poistut tältä sivulta, päätät osaamiskartoituksen. Oletko varma, että haluat poistua?',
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
	blackText: {
		fontSize: 14,
		fontWeight: 'bold',
		color: '#000000',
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
	resultsImage: {
		width: '90%',
		height: 150,
		alignSelf: 'center',
		marginBottom: 20,
	},
	dateTitle: {
		marginBottom: 20,
		fontWeight: 'bold',
		fontSize: 14,
		color: '#868686',
		fontStyle: 'italic',
	},
	dateText: {
		alignSelf: 'center',
		marginBottom: 20,
		fontSize: 14,
		color: '#868686',
		fontStyle: 'italic',
	},
	noteContainer: {
		flex: 1,
		justifyContent: 'center',
		alignSelf: 'center',
		marginBottom: 50,
		padding: 10,
		backgroundColor: '#cddc39',
		height: 'auto',
		width: 300,
		shadowColor: '#000000',
		shadowOpacity: 0.7,
		elevation: 7,
		marginTop: 10,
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
		marginBottom: 20,
		marginTop: 20,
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
	badgeContainer: {
		flexDirection: 'column',
		backgroundColor: '#cddc39',
		margin: 10,
		borderRadius: 5,
	},
	badge: {
		width: '10%',
		marginLeft: 10,
		marginTop: -85,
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
	gaugeDescription: {
		alignSelf: 'center',
		fontSize: 14,
		marginVertical: 10,
		fontWeight: 'bold',
	},
	gaugeContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
	},
	leftGaugeNumber: {
		alignSelf: 'center',
		marginRight: 5,
	},
	rightGaugeNumber: {
		alignSelf: 'center',
		marginLeft: 5,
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
	summaryTitle: {
		fontSize: 14,
		fontWeight: 'bold',
		color: '#000000',
	},
})
