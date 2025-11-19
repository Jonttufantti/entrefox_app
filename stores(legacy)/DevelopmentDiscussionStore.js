import {decorate, observable, action} from 'mobx';
import {create, persist} from 'mobx-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class DevelopmentDiscussionStore {

  data = [
    {
      ID: 0,
      questions: [
        {
          title: 'Oletko tehnyt yrittäjän kehityskeskustelun työkalullamme aikaisemmin?',
          description: 'Mikäli olet, vastaa "kyllä", niin seuraa jatkokysymyksiä. Mikäli et ole, pääset aloittamaan kehityskeskustelun.',
          choices: [
            {
              text: 'Kyllä',
              ID: 1,
            },
            {
              text: 'En',
              ID: 2,
            },
          ],
          type: 'radio',
          ID: 1,
          answer: null,
        },
      ],
    },
    {
      ID: 1,
      questions: [
        {
          title: 'Koska olet viimeksi käynyt kehityskeskustelun?',
          description: '',
          type: 'date',
          ID: 2,
          answer: null,
        },
        {
          title: 'Millaisia tavoitteita ja askelmerkkejä asetit itsellesi viime kehityskeskustelussa?',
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
          title: 'Miten tavoitteet ovat toteutuneet?',
          description: '',
          fields: [
            {
              text: '',
              ID: 0,
            },
          ],
          type: 'text',
          ID: 4,
          answer: null,
        },
      ],
    },
    {
      ID: 2,
      questions: [
        {
          title: 'Millä tasolla omat voimavarasi yrittäjänä ovat tällä hetkellä?',
          description: 'Voimavarat ovat hyvää oloa ja innostusta tuottavia asioita, jotka liittyvät joko työhösi tai sen ulkopuolisiin asioihin esim. viihtyisä ja toimiva koti tai työtila, verkostot, ystävät ja omat taidot ja vahvuudet.',
          choices: [
            {
              text: 'Erinomaisella tasolla',
              ID: 1,
            },
            {
              text: 'Hyvällä tasolla',
              ID: 2,
            },
            {
              text: 'Riittävällä tasolla',
              ID: 3,
            },
            {
              text: 'Kehitettävää on',
              ID: 4,
            },
            {
              text: 'Heikolla tasolla',
              ID: 5,
            },
          ],
          type: 'radio',
          ID: 5,
          answer: null,
        },
        {
          title: 'Millä tasolla omat voimavarasi ovat suhteessa tulevaisuuden tarjoamiin vaatimuksiin ja mahdollisuuksiin?',
          description: 'Työkyky on työn vaatimusten ja ihmisen voimavarojen välinen suhde.',
          choices: [
            {
              text: 'Erinomaisella tasolla',
              ID: 1,
            },
            {
              text: 'Hyvällä tasolla',
              ID: 2,
            },
            {
              text: 'Riittävällä tasolla',
              ID: 3,
            },
            {
              text: 'Kehitettävää on',
              ID: 4,
            },
            {
              text: 'Heikolla tasolla',
              ID: 5,
            },
          ],
          type: 'radio',
          ID: 6,
          answer: null,
        },
        {
          title: 'Oletetaan, että työkykysi on parhaimmillaan saanut 10 pistettä. Minkä pistemäärän antaisit nykyiselle työkyvyllesi? Valitse kokemustasi parhaiten kuvaava vaihtoehto.',
          description: '',
          choices: {
            min: 1,
            max: 10,
            ID: 1,
          },
          marks: [
            {
              value: 1,
              label: 1,
            },
            {
              value: 2,
              label: 2,
            },
            {
              value: 3,
              label: 3,
            },
            {
              value: 4,
              label: 4,
            },
            {
              value: 5,
              label: 5,
            },
            {
              value: 6,
              label: 6,
            },
            {
              value: 7,
              label: 7,
            },
            {
              value: 8,
              label: 8,
            },
            {
              value: 9,
              label: 9,
            },
            {
              value: 10,
              label: 10,
            },
          ],
          step: 1,
          type: 'range',
          ID: 7,
          answer: null,
        },
        {
          title: 'Missä määrin työ, vapaa-aika ja lepo ovat tasapainossa elämässäsi?',
          description: '',
          choices: [
            {
              text: 'Erinomaisella tasolla',
              ID: 1,
            },
            {
              text: 'Hyvällä tasolla',
              ID: 2,
            },
            {
              text: 'Riittävällä tasolla',
              ID: 3,
            },
            {
              text: 'Heikolla tasolla',
              ID: 4,
            },
            {
              text: 'Erittäin heikolla tasolla',
              ID: 5,
            },
          ],
          type: 'radio',
          ID: 8,
          answer: null,
        },
        {
          title: 'Miten hoidat työtehtäväsi?',
          description: '',
          choices: [
            {
              text: 'Teen tehtäviäni yleensä sitä mukaa, kun niitä ilmestyy.',
              ID: 1,
            },
            {
              text: 'Teen yleensä töistäni aikataulun, jota pyrin noudattamaan.',
              ID: 2,
            },
            {
              text: 'Suunnittelen ja priorisoin säännöllisesti työtehtäväni keskittyen olennaiseen.',
              ID: 3,
            },
          ],
          type: 'radio',
          ID: 9,
          answer: null,
        },
        {
          title: 'Millä tasolla työhön liittyvät tietosi ja taitosi ovat tällä hetkellä?',
          description: '',
          fields: [
            {
              text: '',
              ID: 0,
            },
          ],
          type: 'text',
          ID: 10,
          answer: null,
        },
        {
          title: 'Miten käytät digitaalisia työkaluja työssäsi?',
          description: '',
          choices: [
            {
              text: 'En tiedä lainkaan, kuinka hyödyntää digitaalisia työkaluja (esim. sovelluksia, ohjelmia, verkkosivuja) yrityksessäni.',
              ID: 1,
            },
            {
              text: 'Tiedän, millaisia digitaalisia työkaluja voisin hyödyntää yrityksessäni ja olen kokeillut muutamia.',
              ID: 2,
            },
            {
              text: 'Osaan käyttää useita digitaalisia työkaluja sekä hyödyntää niiden ominaisuuksia.',
              ID: 3,
            },
            {
              text: 'Seuraan aktiivisesti erilaisten digitaalisten palvelujen kehittymistä ja otan uusia työkaluja käyttöön tarpeen mukaan.',
              ID: 4,
            },
          ],
          type: 'radio',
          ID: 11,
          answer: null,
        },
      ],
    },
    {
      ID: 3,
      questions: [
        {
          title: 'Mieti arvioita, jotka teit äsken koskien omaa osaamista ja hyvinvointiasi. Mihin asiaan aiot panostaa tulevan 6 kk aikana? Valitse max. 3 asiaa.',
          description: '',
          fields: [
            {
              ID: 0,
              innerFields: [
                {
                  text: 'Tavoite 1.',
                  ID: 0,
                  answer: null,
                },
                {
                  text: 'Tavoite 1. on tärkeä, koska ',
                  ID: 1,
                  answer: null,
                },
                {
                  text: 'Päätä askelmerkit tavoitteeseen 1. Mitä? Milloin? Missä? Kenen kanssa? ',
                  ID: 2,
                  answer: null,
                },
              ],
            },
            {
              ID: 1,
              innerFields: [
                {
                  text: 'Tavoite 2.',
                  ID: 0,
                  answer: null,
                },
                {
                  text: 'Tavoite 2. on tärkeä, koska ',
                  ID: 1,
                  answer: null,
                },
                {
                  text: 'Päätä askelmerkit tavoitteeseen 2. Mitä? Milloin? Missä? Kenen kanssa? ',
                  ID: 2,
                  answer: null,
                },
              ],
            },
            {
              ID: 2,
              innerFields: [
                {
                  text: 'Tavoite 3.',
                  ID: 0,
                  answer: null,
                },
                {
                  text: 'Tavoite 3. on tärkeä, koska ',
                  ID: 1,
                  answer: null,
                },
                {
                  text: 'Päätä askelmerkit tavoitteeseen 3. Mitä? Milloin? Missä? Kenen kanssa? ',
                  ID: 2,
                  answer: null,
                },
              ],
            },
          ],
          type: 'multiple-text',
          ID: 12,
          answer: null,
        },
      ],
    },
    {
      ID: 4,
      questions: [
        {
          title: 'Anna itsellesi mojovat kehut tämän kehityskeskustelun tekemisestä!',
          description: '',
          fields: [
            {
              text: '',
              ID: 0,
            },
          ],
          type: 'text',
          ID: 18,
          answer: null,
        },
      ],
    },
  ];
}

decorate(DevelopmentDiscussionStore, {
  data: [observable, persist('list')],
});

const hydrate = create({ storage: AsyncStorage });
const developmentDiscussionStore = new DevelopmentDiscussionStore();
export default developmentDiscussionStore;
hydrate('developmentDiscussionStore', developmentDiscussionStore);
