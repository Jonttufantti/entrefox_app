import {decorate, observable, action} from 'mobx';
import {create, persist} from 'mobx-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class KnowHowMappingStore {

  data = [
    {
      ID: 0,
      section: [
        {
        title: 'Myynti- ja markkinointiosaaminen',
        description: 'Tämä osion kysymyksiin vastaamalla pääset kartoittamaan myynnin ja markkinoinnin osaamistasi. Voit valita useampia vaihtoehtoja jokaisen kysymyksen kohdalla.',
        ID: 1,
        }
      ],
      questions: [
        {
          title: 'Kirjaa ylös vähintään kolme myönteistä asaa omasta ammattiosaamisestasi. \n\n Osaan erityisen hyvin...',
          description: '',
          fields: [
                {
                  text: '',
                  ID: 0,
                }
          ],
          type: 'text',
          ID: 1,
          answer: null,
        },
        {
          title: 'Tiedän paljon...',
          description: '',
          fields: [
            {
              text: '',
              ID: 0,
            },
          ],
          type: 'text',
          ID: 2,
          answer: null,
        },
        {
          title: 'Olen taitava...',
          description: '',
          fields: [
            {
              text: '',
              ID: 0,
            },
          ],
          type: 'text',
          ID: 3,
          answer: null,
        },
        {
          title: 'Myyntiosaaminen',
          description: '',
          choices: [
            {
              text: 'Olen tyytyväinen yritykseni myyntiin ja tulokseen. Osaan kertoa tuotteestani niin vakuuttavasti, että asiakas on valmis maksamaan siitä.',
              ID: 1,
            },
            {
              text: 'Mielestäni minulla on hyvä tuote, mutta tarvitsen lisää myyntiä ja myyntiosaamista.',
              ID: 2,
            },
            {
              text: 'Myyntiä on liian vähän ja yritykseni kamppailee olemassaolostaan.',
              ID: 3
            },
          ],
          type: 'radio',
          ID: 4,
          answer: null,
        },
        {
          title: 'Asiakasymmärrys ja markkinointi',
          description: '',
          choices: [
            {
              text: 'Ymmärrän useita eri asiakasryhmiä, heidän palvelupolkujaan ja osaan tehostaa myyntiä tiedon avulla.',
              ID: 1,
            },
            {
              text: 'Osaan kerätä tietoa asiakkaistani ja hyödyntää sitä markkinoinnissa.',
              ID: 2,
            },
            {
              text: 'En tiedä, miten saisin tietoa asiakkaistani tai miten hyödyntäisin tietoa markkinoinnissa.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 5,
          answer: null,
        },
        {
          title: 'Yhteydenpito nykyisiin asiakkaisiin',
          description: '',
          choices: [
            {
              text: 'Kuuntelen asiakkaiden tarpeita eri tavoin ja hyödynnän tätä kautta saatua tietoa systemaattisesti.',
              ID: 1,
            },
            {
              text: 'Hyödynnän useita eri tapoja olla yhteydessä asiakkaisiini.',
              ID: 2,
            },
            {
              text: 'En tiedä, kuinka voisin olla aktiivisesti yhteydessä asiakkaisiin.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 6,
          answer: null,
        },
        {
          title: 'Markkinointisuunnittelu',
          description: '',
          choices: [
            {
              text: 'Osaan seurata ja mitata markkinoinnin kohdentumista ja tiedän kuinka paljon panostuksia yksi myyntitapahtuma vaatii.',
              ID: 1,
            },
            {
              text: 'Osaan kohdentaa ja aikatauluttaa markkinointia oikeille asiakkaille.',
              ID: 2,
            },
            {
              text: 'Yritykselläni ei ole markkinointisuunnitelmaa enkä osaa tehdä sellaista.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 7,
          answer: null,
        },
        {
          title: 'Markkinoinnin kanavat: Missä ja miten markkinoin?',
          description: '',
          choices: [
            {
              text: 'Osaan tavoittaa asiakkaat heidän suosimissaan kanavissa ja lukea heidän tarpeitaan.',
              ID: 1,
            },
            {
              text: 'Osaan hyödyntää eri markkinointikeinoja, mutta kaipaan lisää tietoa ja taitoja.',
              ID: 2,
            },
            {
              text: 'En tunne riittävästi markkinointikanavia.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 8,
          answer: null,
        },
        {
          title: 'Mielikuva, tunnettuus ja maine (brändiosaaminen)',
          description: '',
          choices: [
            {
              text: 'Yritykselläni on vahva ja toimiva brändi, jota osaan ylläpitää. Osaan myös reagoida muutoksiin.',
              ID: 1,
            },
            {
              text: 'Tiedän minkälaista brändiä tavoittelen, mutta tarvitsen lisää osaamista sen viestimisessä muille.',
              ID: 2,
            },
            {
              text: 'En tiedä, kuinka rakentaisin mielikuvaa, tunnettuutta ja mainetta yritykselleni.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 9,
          answer: null,
        },
        {
          title: 'Kilpailijaymmärrys',
          description: '',
          choices: [
            {
              text: 'Tunnen kilpailevat tuotteet tai palvelut ja kehitän oman yritykseni tarjontaa tiedon pohjalta.',
              ID: 1,
            },
            {
              text: 'Tunnistan kilpailevat tuotteet ja palvelut, mutta se ei vaikuta omaan palvelu- tai tuotekehitykseeni.',
              ID: 2,
            },
            {
              text: 'En tiedä, mikä minun tuotteissani/palveluissani on erilaista kuin kilpailijoilla.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 10,
          answer: null,
        },
        {
          title: 'Digitaaliset työkalut myynnissä ja markkinoinnissa (esimerkiksi sähköinen ajanvaraus, verkkokauppa, hakukoneoptimointi)',
          description: '',
          choices: [
            {
              text: 'Osaan hyödyntää digitaalisia työkaluja myynnissä ja markkinoinnissa varmalla kädellä.',
              ID: 1,
            },
            {
              text: 'Kaipaan osaamisen päivittämistä digityökalujen käyttöönotossa tai tehokkaammassa hyödyntämisessä.',
              ID: 2,
            },
            {
              text: 'En juurikaan tunne myynnin ja markkinoinnin digitaalisia työkaluja, enkä ole innostunut tutustumaan niihin.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 11,
          answer: null,
        },
        {
          title: 'Sosiaalinen media markkinoinnissa ja myynnissä',
          description: '',
          choices: [
            {
              text: 'Tuotan aktiivisesti yritykseeni liittyviä sisältöjä sosiaaliseen mediaan ja käytän sosiaalista mediaa tavoitteellisesti.',
              ID: 1
            },
            {
              text: 'Seuraan yritykseni toimintaan liittyviä kanavia ja henkilöitä eri sosiaalisissa medioissa ja tuotan välillä omia sisältöjä.',
              ID: 2
            },
            {
              text: 'Tunnen hyödyt ja haitat, ja olen päättänyt välttää yritykseni esiintuomista sosiaalissa mediassa.',
              ID: 3
            },
            {
              text: 'En ole pohtinut mitä hyötyjä tai haittoja sosiaalisen median käytöstä olisi yritykselleni.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 12,
          answer: null,
        },
        {
          title: 'Sisältömarkkinointi (blogit, näkyvyys mediassa)',
          description: '',
          choices: [
            {
              text: 'Osaan tuottaa ja kehittää sisältöjä eri kanavilla, niin että se myös tukee yritykseni brändiä ja lisää myyntiä.',
              ID: 1
            },
            {
              text: 'Seuraan sisältömarkkinointia omalla alallani ja voisin hyödyntää sitä paljon enemmän.',
              ID: 2
            },
            {
              text: 'En hyödynnä sisältömarkkinointia yrityksessäni.',
              ID: 3
            }
          ],
          type: 'radio',
          ID: 13,
          answer: null,
        },
      ],
    },
    {
      ID: 1,
      section: [
        {
        title: 'Talousosaaminen',
        description: 'Monelle pienyrittäjälle yrittäjyys on mahdollisuus tehdä itselle ja asiakkaille merkityksellistä työtä. Samalla yrittäjä työllistää itsensä ja mahdollisesti muita. Tämä helpottuu, kun yrityksen keskeiset luvut ja talouden suunnittelu ovat hallussa. ',
        ID: 2,
        }
      ],
      questions: [
        {
          title: 'Kirjanpito',
          description: '',
          choices: [
            {
              text: 'Analysoin ja suunnittelen yritykseni toimintaa kirjanpidon, raportoinnin ja tilinpäätöksen avulla.',
              ID: 1
            },
            {
              text: 'Hyödynnän kirjanpitotietoa talouden seurannassa.',
              ID: 2
            },
            {
              text: 'Tunnen lakisääteiset velvoitteeni kirjanpidossa (veroilmoitus, tilinpäätöksen toimittaminen Patentti- ja rekisterihallitukseen, työnantajavelvoitteet, jne.)',
              ID: 3
            },
            {
              text: 'Kaipaisin lisää tietoa kirjanpidosta.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 14,
          answer: null,
        },
        {
          title: 'Taloudelliset tunnusluvut',
          description: '',
          choices: [
            {
              text: 'Analysoin ja kykenen vertailemaan yritykseni suorituskykyä talouden tunnuslukujen avulla.',
              ID: 1
            },
            {
              text: 'Minulla on hyvä käsitys yritykseni taloudellisesta tilanteesta ja siihen liittyvistä tunnusluvuista: kassatilanne, myyntikate, liikevaihto, tulos, omavaraisuus.',
              ID: 2
            },
            {
              text: 'Seuraan säännöllisesti kassatilannetta.',
              ID: 3
            },
            {
              text: 'Talouden tunnusluvut ovat minulle vieraita.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 15,
          answer: null,
        },
        {
          title: 'Budjetointi',
          description: '',
          choices: [
            {
              text: 'Ennakoin yritykseni toimintaa budjetoinnin keinoin (esim. tuote- tai asiakasryhmäkohtainen).',
              ID: 1
            },
            {
              text: 'Laadin yritykselleni budjetin ja seuraan sen toteutumista.',
              ID: 2
            },
            {
              text: 'Tunnen budjetoinnin tekemisen perusteet, eli osaan arvioida yritykseni tulot ja menot.',
              ID: 3
            },
            {
              text: 'Kaipaisin lisää tietoa budjetoinnista.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 16,
          answer: null,
        },
        {
          title: 'Digitaalinen taloushallinto',
          description: '',
          choices: [
            {
              text: 'Suunnittelen ja seuraan yritykseni taloutta sähköisten taloushallinnon järjestelmien ja tekoälyn avulla.',
              ID: 1
            },
            {
              text: 'Minulla on käytössäni toimiva digitaalinen taloushallinnon tietojärjestelmä laskutukseen, tiliöintiin, reskontraan, kassahallintaan, palkanmaksuun jne.).',
              ID: 2
            },
            {
              text: 'Tiedän, millaisia digitaalisia työkaluja voisin hyödyntää yrityksessäni ja olen kokeillut muutamia.',
              ID: 3
            },
            {
              text: 'Kaipaan tietoa digitaalisten työkalujen hyödyntämisestä taloushallinnossa.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 17,
          answer: null,
        },
        {
          title: 'Verotus',
          description: '',
          choices: [
            {
              text: 'Verotus',
              ID: 1
            },
            {
              text: 'Osaan suunnitella yritykseni verotusta ennakoivasti, jotta yritykseni pystyy maksamaan verot ajallaan ja kassa riittää.',
              ID: 2
            },
            {
              text: 'Tunnen yritykseni kannalta oleelliset verot. (ml. arvonlisävero, ennakkovero, tullit, työnantajan ilmoitukset ja maksut)',
              ID: 3
            },
            {
              text: 'Tarvitsen perustietoa yritysverotuksesta.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 18,
          answer: null,
        },
        {
          title: 'Rahoitus',
          description: '',
          choices: [
            {
              text: 'Luotan siihen, että kaikissa tilanteissa löydän tarkoituksenmukaisimman rahoituksen yritykseni toiminnan turvaamiseksi.',
              ID: 1,
            },
            {
              text: 'Hallitsen yritysrahoituksen suunnitteluun ja hakemiseen liittyvät menettelyt.',
              ID: 2,
            },
            {
              text: 'Tiedän, mistä voisin saada yritykselleni lisää rahaa, jos tulorahoitus ei riitä.',
              ID: 3,
            },
            {
              text: 'Kaipaisin tietoa rahoituksesta.',
              ID: 4,
            }
          ],
          type: 'radio',
          ID: 19,
          answer: null,
        },
        {
          title: 'Investoinnit',
          description: '',
          choices: [
            {
              text: 'Yritykseni investoinnit ovat realistisia, onnistuneita ja pitkäjänteisen suunnitelman mukaan tehtyjä.',
              ID: 1
            },
            {
              text: 'Osaan arvioida jonkin investoinnin kannattavuutta ja oikea-aikaisuutta yritykselleni.',
              ID: 2
            },
            {
              text: 'Olen miettinyt eri investointien tarpeellisuutta.',
              ID: 3
            },
            {
              text: 'Kaipaisin tietoa ja työkaluja investointien suunnitteluun.',
              ID: 4,
            }
          ],
          type: 'radio',
          ID: 20,
          answer: null,
        },
      ],
    },
    {
      ID: 2,
      section: [
        {
        title: 'Lakiosaaminen',
        description: 'Lakiosaaminen-osiossa käyt läpi yrityksesi sopimusten laatimista, miten yrityksessäsi toteutetaan tietosuojaan ja tekijänoikeuksiin liittyviä lakeja sekä miten yrityksessäsi varmistetaan tietoturva, jotta tietosuojarekisteri pysyy turvassa mahdollisilta tietoturvahyökkäyksiltä.',
        ID: 3,
        }
      ],
      questions: [
        {
          title: 'Sopimukset ja niiden laatiminen',
          description: '',
          choices: [
            {
              text: 'Yritykselläni on käytössä useita sopimuksia erilaisiin tilanteisiin ja niissä on hyödynnetty sekä alani yleisiä sopimusehtoja että yritystoimintaani soveltuvia yksilöllisiä ehtoja.',
              ID: 1,
            },
            {
              text: 'Olen laatinut yritykselleni yleisesti tärkeimmät sopimuspohjat ja tiedän alani yleisistä sopimusehdoista.',
              ID: 2,
            },
            {
              text: 'Käytössäni on valmissopimuspohjia, joita sovellan eri tarkoituksiin.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa erilaisista sopimuksista ja yleisistä sopimusehdoista.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 21,
          answer: null,
        },
        {
          title: 'Asiakastietojen tietosuoja',
          description: '',
          choices: [
            {
              text: 'Osaan soveltaa asiakastiedon tietosuojaa koskevia ohjeita eri tilanteissa.',
              ID: 1,
            },
            {
              text: 'Tunnistan asiakastiedon tietosuojaan liittyviä riskejä ja osaan ehkäistä niiden toteutumista.',
              ID: 2,
            },
            {
              text: 'Tiedän asiakastietoon liittyvät keskeiset tietosuojaa koskevat lait ja ohjeet.',
              ID: 3,
            },
            {
              text: 'En ole varma, noudatanko yritystoiminnassani uusimpia asiakastietosuojaa koskevia lakeja ja ohjeita.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 22,
          answer: null,
        },
        {
          title: 'Tietosuojarekisteriin rekisteröidyn oikeudet',
          description: '',
          choices: [
            {
              text: 'Tiedän, mitä oikeuksia yritykseni tietosuojarekisteriin rekisteröidyllä henkilöllä on ja osaan täyttää velvollisuuteni rekisterinpitäjänä.',
              ID: 1,
            },
            {
              text: 'Pystyn tarvittaessa toteuttamaan tietosuojarekisteriin rekisteröidyn henkilön oikeuksia.',
              ID: 2,
            },
            {
              text: 'Tiedän joitakin tietosuojarekisteriin rekisteröidyn henkilön oikeuksia.',
              ID: 3,
            },
            {
              text: 'Tarvitsen lisää tietoa tietosuojarekisteriin rekisteröidyn henkilön oikeuksista.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 23,
          answer: null,
        },
        {
          title: 'Tietoturva',
          description: '',
          choices: [
            {
              text: 'Päivitän säännöllisesti tietoturvaosaamistani ja osaan ehkäistä väärinkäyttöä tietoturvallisten toimintatapojen sekä tietoturvatyökalujen avulla.',
              ID: 1,
            },
            {
              text: 'Tiedän, kuinka turvata järjestelmät ja niiden sisällöt ohjeiden mukaisesti sekä hallinnoida salasanojani luotettavasti.',
              ID: 2,
            },
            {
              text: 'Tiedän yleiset yritystoimintaan liittyvät tietoturvasäännöt ja -ohjeet.',
              ID: 3,
            },
            {
              text: 'Olen epävarma yritykseni tietoturvasta.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 24,
          answer: null,
        },
        {
          title: 'Tekijänoikeudet ja lisenssisäännöt',
          description: '',
          choices: [
            {
              text: 'Osaan soveltaa alani tekijänoikeus- ja lisenssisääntöjä erilaisissa tilanteissa.',
              ID: 1,
            },
            {
              text: 'Osaan noudattaa keskeisiä tekijänoikeus- ja lisenssisääntöjä yrityksessäni.',
              ID: 2,
            },
            {
              text: 'Tiedän, minkälaisia tekijänoikeus- ja lisenssisäännöt ovat.',
              ID: 3,
            },
            {
              text: 'En tunne yritystoimintaan liittyviä tekijänoikeuksia tai lisenssisääntöjä.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 25,
          answer: null,
        },
      ],
    },
    {
      ID: 3,
      section: [
        {
        title: 'Liiketoiminnan kehittäminen',
        description: 'Maailma muuttuu ja yritysten on muututtava sen mukana. Tässä osiossa pääset pohtimaan erilaisia yritystoiminnan kehittämisen tapoja ja osa-alueita.',
        ID: 4,
        }
      ],
      questions: [
        {
          title: 'Ideasta palveluksi tai tuotteeksi',
          description: '',
          choices: [
            {
              text: 'Osaan uudistaa palveluja ja tuotteita jatkuvassa vuorovaikutuksessa asiakkaan kanssa.',
              ID: 1,
            },
            {
              text: 'Osaan uudistaa yritykseni palveluja ja tuotteita.',
              ID: 2,
            },
            {
              text: 'Minulla on käsitys tuotteeni tai palveluni kehittämistarpeesta tällä hetkellä.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa palvelujen tai tuotteiden kehittämisestä.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 26,
          answer: null,
        },
        {
          title: 'Oma liiketoimintamalli',
          description: '',
          choices: [
            {
              text: 'Pystyn kehittämään oman yritykseni liiketoimintamalleja uusinta tietoa ja teknologiaa hyödyntäen.',
              ID: 1,
            },
            {
              text: 'Tarvittaessa osaan vaihtaa yritykseni liiketoimintamallia tai -malleja.',
              ID: 2,
            },
            {
              text: 'Tunnen keskeiset liiketoimintani menestystekijät sekä vaihtoehtoisia tapoja saada yritykseni toimimaan (hinnoittelu, jakelukanavat, markkinointi, jne).',
              ID: 3,
            },
            {
              text: 'En ole miettinyt vaihtoehtoisia liiketoimintamalleja.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 27,
          answer: null,
        },
        {
          title: 'Ennakointi ja toimintaympäristön tarkastelu',
          description: '',
          choices: [
            {
              text: 'Olen suunnannäyttäjä alallani.',
              ID: 1,
            },
            {
              text: 'Muokkaan yritykseni toimintaa alani kehityksestä tekemieni havaintojen perusteella.',
              ID: 2,
            },
            {
              text: 'Seuraan yritykseni kannalta tärkeitä tapahtumia ja kehitystä alallani, paikkakunnallani ja maailmassa.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa ennakoinnista ja toimintaympäristön seuraamisesta.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 28,
          answer: null,
        },
        {
          title: 'Strateginen ajattelu ja strategiatyö',
          description: '',
          choices: [
            {
              text: 'Yritykseni strategia tuottaa asiakkaille arvoa kiteyttämällä yritykseni keskeiset vahvuudet ja ydinosaamiset.',
              ID: 1,
            },
            {
              text: 'Jatkuva strategiatyö auttaa yritystäni selkiyttämään ja viestimään, mitä yritykseni tekee.',
              ID: 2,
            },
            {
              text: 'Minulla on selkeä käsitys siitä, mitä haluan, että yritykseni tekee ja valitsen sen mukaan työni.',
              ID: 3,
            },
            {
              text: 'Haluaisin osata tehdä hyvän, jatkuvasti päivittyvän strategian.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 29,
          answer: null,
        },
        {
          title: 'Riskienhallinta',
          description: '',
          choices: [
            {
              text: 'Olen varautunut tunnistettavissa oleviin riskeihin.',
              ID: 1,
            },
            {
              text: 'Minulla on arvio siitä, mitkä ovat yritystoimintaani kohdistuvat keskeiset riskit.',
              ID: 2,
            },
            {
              text: 'Osaan kuvitella, mitä kaikkea epätoivottavaa, yritykseni toimintaa haittaavaa voisi tapahtua.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa riskien ennakoinnista.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 30,
          answer: null,
        },
        {
          title: 'Yrityksestä luopuminen',
          description: '',
          choices: [
            {
              text: 'Olen valmistautunut hyvin yrityksestäni luopumiseen, sitten kun se on ajankohtaista.',
              ID: 1,
            },
            {
              text: 'Olen kartoittanut erilaisia vaihtoehtoja yrityksestäni luopumiseen, kun se on ajankohtaista.',
              ID: 2,
            },
            {
              text: 'Kaipaisin lisää tietoa yrityksestä luopumiseen liittyvistä vaihtoehdoista (myynti tai yritystoiminnan lopettaminen).',
              ID: 3,
            },
          ],
          type: 'radio',
          ID: 31,
          answer: null,
        },
        {
          title: 'Verkostoitumistaidot',
          description: '',
          choices: [
            {
              text: 'Kehitän liiketoimintaa verkostojeni kanssa.',
              ID: 1,
            },
            {
              text: 'Osaan luoda uusia kontakteja ja hyödyntää olemassaolevia verkostojani tavoitteellisesti yrittäjänä.',
              ID: 2,
            },
            {
              text: 'Olen tunnistanut yritystoimintani kannalta tärkeitä verkostoja.',
              ID: 3,
            },
            {
              text: 'Minun pitäisi verkostoitua lisää.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 32,
          answer: null,
        },
        {
          title: 'Ympäristövastuu',
          description: '',
          choices: [
            {
              text: 'Pyrin jatkuvasti löytämään kestävämpiä ja energiatehokkaampia ratkaisuja, sekä oman toimintani kautta edistämään ilmastonmuutoksen torjuntaa sekä ympäristön kestävyyttä.',
              ID: 1,
            },
            {
              text: 'Tunnen ja tiedän oman yritykseni ympäristövaikutukset, olen tutustunut lainsäädäntöön sekä tunnistan yritykseni kehitystarpeet.',
              ID: 2,
            },
            {
              text: 'Olen jonkin verran tutustunut kestävän kehityksen ja ympäristövastuun teemoihin.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa siitä, miten voisin yritystoiminnassani edistää ympäristöasioita.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 33,
          answer: null,
        },
        {
          title: 'Sosiaalinen ja taloudellinen vastuu',
          description: '',
          choices: [
            {
              text: 'Yritykseni on olemassa ratkaistakseen kestävän kehityksen kysymyksiä.',
              ID: 1,
            },
            {
              text: 'Osaan toimia niin, että yritystoimintani edistää myös yhteistä hyvinvointia.',
              ID: 2,
            },
            {
              text: 'Olen kiinnostunut siitä, miten oma liiketoimintani voisi olla taloudellisesti ja sosiaalisesti vastuullista.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa siitä, miten voisin yritystoiminnassani edistää taloudellista ja sosiaalista oikeudenmukaisuutta.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 34,
          answer: null,
        },
        {
          title: 'Automatiikka, robotiikka ja tekoäly',
          description: '',
          choices: [
            {
              text: 'Kehitän aktiivisesti yritystäni automatiikan, robotiikan ja/tai tekoälyn avulla.',
              ID: 1,
            },
            {
              text: 'Pohdin kuinka voisin hyödyntää näitä uuden teknologian mahdollisuuksia liiketoimintani kehittämisessä.',
              ID: 2,
            },
            {
              text: 'Tunnistan kuinka automatisaatio, robotisaatio ja tekoäly vaikuttavat työhöni ja toimialaani',
              ID: 3,
            },
            {
              text: 'En osaa edes kuvitella mitä mahdollisuuksia automatiikka, robotiikka ja tekoäly voisivat tarjota yritykselleni..',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 35,
          answer: null,
        },
      ],
    },
    {
      ID: 4,
      section: [
        {
        title: 'Ihmisten johtaminen',
        description: 'Tämä osio on tarkoitettu sinulle, jolla on yrityksessäsi harjoittelijoita, palkattuja työntekijöitä tai harkitset ensimmäisten työntekijöiden palkkaamista.',
        ID: 5,
        }
      ],
      questions: [
        {
          title: 'Kaikki mukaan!',
          description: '',
          choices: [
            {
              text: 'Yritykseni menestys perustuu kykyymme yhdistää kaikkien paras osaaminen, ammattitaito, luovuus, kehitysideat ja asiakasymmärrys.',
              ID: 1,
            },
            {
              text: 'Ymmärrän, että kaikkien osallistuminen hioo työporukkaa yhteen ja tuottaa parempia tuloksia.',
              ID: 2,
            },
            {
              text: 'Kuuntelen ideoita, annan palautetta ja kysyn työntekijöiden mielipiteitä arjessa.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa siitä, miten voisin osallistaa ihmisiä yrityksen asioiden pohtimiseen.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 36,
          answer: null,
        },
        {
          title: 'Henkilöstösuunnittelu ',
          description: '',
          choices: [
            {
              text: 'Yritykseni työprosessien ja henkilöstön osaamisen kehittyminen on strateginen menestystekijämme.',
              ID: 1,
            },
            {
              text: 'Olen pohtinut, millä henkilöstöllä ja osaamisella yritykseni menestyy tulevaisuudessa ja olen varautunut pieniin poikkeamiin.',
              ID: 2,
            },
            {
              text: 'Osaan suunnitella henkilöstön työaikoja, työtehtäviä ja niissä tarvittavaa osaamista.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa henkilöstösuunnittelusta.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 37,
          answer: null,
        },
        {
          title: 'Työhyvinvointi ja yrityksen toimintatavat',
          description: '',
          choices: [
            {
              text: 'Liiketoimintamme on menestyksekästä, koska työyhteisössämme koetaan työ mielekkääksi ja työ tukee kokonaisvaltaista elämänhallintaa.',
              ID: 1,
            },
            {
              text: 'Osaan vahvistaa työyhteisöni ja henkilöstöni hyvinvointia. Keskustelemme avoimesti tavastamme työskennellä yhdessä sekä siitä, miten se vaikuttaa hyvinvointiimme.',
              ID: 2,
            },
            {
              text: 'Tiedän, että turvallisuuden tunne, oikeudenmukaisuus, tasa-arvoinen kohtelu, mielekkäät työtehtävät, mahdollisuus kehittyä työssään ja hyvä yhteistyö parantavat henkilöstön hyvinvointia.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa työhyvinvoinnin kehittämisestä.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 38,
          answer: null,
        },
        {
          title: 'Työturvallisuus ja työterveys ',
          description: '',
          choices: [
            {
              text: 'Työterveysyhteistyömme on aktiivista ja huolehdimme säännöllisesti riskien arvioinnista, ennakoimme työkykyyn liittyviä pulmatilanteita ja riskejä yhdessä koko henkilöstön kanssa.',
              ID: 1,
            },
            {
              text: 'Henkilöstöllämme on turvallinen olo tulla töihin ja he saavat halutessaan apua ja neuvoa työterveyteen ja työturvallisuuteen liittyvissä kysymyksissään.',
              ID: 2,
            },
            {
              text: 'Yrityksessäni on tunnistettu työn haitta- ja vaaratekijät ja mietitty yhdessä työterveyshuollon kanssa, miten niitä ehkäistään.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa työmme riskeistä, työturvallisuudesta ja työterveyshuollon toiminnasta.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 39,
          answer: null,
        },
        {
          title: 'Kehityskeskustelut',
          description: '',
          choices: [
            {
              text: 'Kehityskeskustelut/sparrauskeskustelut ovat arvokas keino saada tietoa yrityksen kehittämiseen.',
              ID: 1,
            },
            {
              text: 'Yrityksessäni jokaisella on mahdollisuus halutessaan saada sparrausta oman työnsä ja osaamisensa kehittämiseen.',
              ID: 2,
            },
            {
              text: 'Tiedän, että kannattaa järjestää säännöllisiä pysähtymisen paikkoja jokaisen oman toiminnan kehitättämiseen ja yrityksen toiminnan tarkasteluun.',
              ID: 3,
            },
            {
              text: 'Kaipaisin lisää tietoa kehityskeskusteluista tai muista sparraavista keskusteluista.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 40,
          answer: null,
        },
        {
          title: 'Tasa-arvo ja yhdenvertaisuus',
          description: '',
          choices: [
            {
              text: 'Osaan edistää omalla toiminnallani tasa-arvoa ja yhdenvertaisuutta, ja rakennan yrityksen arvomaailman sen pohjalle.',
              ID: 1,
            },
            {
              text: 'Osaan toimi niin, että yrityksessäni on ja hyvät työskentelyolosuhteet kaikille iästä, sukupuolesta, kulttuurisesta taustasta tai poliittisesta/uskonnollisesta vakaumuksesta riippumatta.',
              ID: 2,
            },
            {
              text: 'Tiedän, että yrittäjänä minulla on velvollisuus kohdella henkilöstöäni tasa-arvoisesti ja välttää syrjintää esim. iän, sukupuolen, terveydentilan, poliittisen tai uskonnollisen vakaumuksen tai syntyperän perusteella.',
              ID: 3,
            },
            {
              text: 'Tiedän, että yrittäjänä minulla on velvollisuus kohdella henkilöstöäni tasa-arvoisesti ja välttää syrjintää esim. iän, sukupuolen, terveydentilan, poliittisen tai uskonnollisen vakaumuksen tai syntyperän perusteella.',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 41,
          answer: null,
        },
        {
          title: 'Työnantajan oikeudet ja velvollisuudet',
          description: '',
          choices: [
            {
              text: 'Osaan noudattaa työnantajavelvoitteita.',
              ID: 1,
            },
            {
              text: 'Olen tietoinen työnantajan lakisääteisistä velvollisuuksista, jotka on perustuvat mm. työsopimuslakiin, työaikalakiin, vuosilomalakiin, lakiin työterveyshuollosta, työturvallisuuslakiin jne. sekä alaani mahdollisesti koskevaan työehtosopimukseen.',
              ID: 2,
            },
            {
              text: 'Tarvitsen lisää tietoa työnantajan oikeuksista ja velvollisuuksista.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 42,
          answer: null,
        }
      ],
    },
    {
      ID: 5,
      section: [
        {
        title: 'Oman työn johtaminen',
        description: 'Oman työn johtamisella tarkoitetaan niitä taitoja, joiden avulla yrittäjä tietoisesti suuntaa toimintaansa tavoitteidensa saavuttamiseksi. Kyse on itsensä ohjaamisesta, vastuunottamisesta, itsensä tuntemisesta ja itseensä vaikuttamisesta.',
        ID: 6,
        }
      ],
      questions: [
        {
          title: 'Osaamisen tunnistaminen',
          description: '',
          choices: [
            {
              text: 'Osaan rakentaa toimintani vahvuuksieni varaan ja hyödynnän saamani palautteen kehittymisessäni.',
              ID: 1,
            },
            {
              text: 'Tunnistan omat vahvuuteni, osaamiseni ja kehittämiskohteeni.',
              ID: 2,
            },
            {
              text: 'En tunne omia vahvuuksiani, osaamistani tai kehittämiskohteitani.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 43,
          answer: null,
        },
        {
          title: 'Itseni motivoimisen taidot',
          description: '',
          choices: [
            {
              text: 'Nautin työstäni. Osaan motivoida itseäni tekemään myös vähemmän innostavia mutta välttämättömiä asioita.',
              ID: 1,
            },
            {
              text: 'Tiedän kiinnostuksen kohteeni yrittäjänä ja tunnistan, mikä motivoi minua työssäni.',
              ID: 2,
            },
            {
              text: 'En ole pysähtynyt miettimään, mikä minua työssäni motivoi.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 44,
          answer: null,
        },
        {
          title: 'Oman osaamisen kehittämisen tarve ja keinot',
          description: '',
          choices: [
            {
              text: 'Tarkastelen säännöllisesti osaamisen kehittymistarvetta ja kehitän osaamistani monipuolisesti',
              ID: 1,
            },
            {
              text: 'Kehitän aika ajoin osaamistani kouluttautumalla tai hyödynnän työssä oppimisen mahdollisuuksia',
              ID: 2,
            },
            {
              text: 'Tunnistan lisäosaamisen tarpeen, mutta en ole saanut aikaiseksi tai en oikein tiedä, miten kehittäisin osaamistani.',
              ID: 3,
            },
            {
              text: 'En tunne tarvetta lisäkouluttautumiselle tai muulle osaamisen kehittämiselle.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 45,
          answer: null,
        },
        {
          title: 'Ajan ja tehtävien hallinta',
          description: '',
          choices: [
            {
              text: 'Ajankäyttöni on niin hyvin hallinnassa, että minulle jää aikaa itseni ja yritykseni kehittämiseen.',
              ID: 1,
            },
            {
              text: 'Osaan priorisoida töitäni ja arvioida ajankäyttöäni realistisesti.',
              ID: 2,
            },
            {
              text: 'Tiedän, mihin aikani kuluu.',
              ID: 3,
            },
            {
              text: 'Kaipaisin tukea ajankäytön hallintaan.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 46,
          answer: null,
        },
        {
          title: 'Stressinhallinta',
          description: '',
          choices: [
            {
              text: 'Koen stressiä usein, eikä minulla ole välineitä hallita sitä.',
              ID: 1,
            },
            {
              text: 'Koen stressiä usein, eikä minulla ole välineitä hallita sitä..',
              ID: 2,
            },
            {
              text: 'En koe juurikaan haitallista stressiä työssäni.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 47,
          answer: null,
        },
        {
          title: 'Pulmatilanteiden ratkaisu',
          description: '',
          choices: [
            {
              text: 'Löydän tukea esim. keskustelukumppaneilta auttamaan ongelmanratkaisussa',
              ID: 1,
            },
            {
              text: 'Osaan punnita eri ratkaisuvaihtoehtojen hyviä ja huonoja puolia ennen päätöksentekoa',
              ID: 2,
            },
            {
              text: 'Osaan hankkia tietoa pulmatilanteiden ratkaisemiseksi',
              ID: 3,
            },
            {
              text: 'Työssä kohtaamani ongelmat jumittavat työskentelyäni',
              ID: 4
            }
          ],
          type: 'radio',
          ID: 48,
          answer: null,
        },
        {
          title: 'Itsensä arvostamisen taito',
          description: '',
          choices: [
            {
              text: 'Osaan palkita itseäni ja olla myötätuntoinen itseäni kohtaan vaikeissa paikoissa.',
              ID: 1,
            },
            {
              text: 'Muistan säännöllisesti pysähtyä onnistumisten äärelle ja osaan erotella ne vaikuttavat tekijät, jotka eivät ole kiinni minusta ja työpanoksestani.',
              ID: 2,
            },
            {
              text: 'Huomaan, että minun on vaikea kokea itseäni riittävän hyväksi työssäni.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 49,
          answer: null,
        },
        {
          title: 'Palveluiden hyödyntäminen',
          description: '',
          choices: [
            {
              text: 'Osaan verrata ja valita itselleni tarvittavat palvelut, että minulla jää aikaa yrityksen ydintoimintojen hoitamiseen.',
              ID: 1,
            },
            {
              text: 'Voisin tarvita palveluja (esim. kirjanpito, siivous, myynti ja markkinointi) mutta minulla ei ole tarpeeksi tietoa eri vaihtoehdoidsta.',
              ID: 2,
            },
            {
              text: 'Hoidan itse kaiken, minun ei tarvitse ostaa palveluita.',
              ID: 3,
            }
          ],
          type: 'radio',
          ID: 50,
          answer: null,
        }
      ],
    },
  ];
}

decorate(KnowHowMappingStore, {
  data: [observable, persist('list')],
});

const hydrate = create({ storage: AsyncStorage });
const knowHowMappingStore = new KnowHowMappingStore();
export default knowHowMappingStore;
hydrate('knowHowMappingStore', knowHowMappingStore);
