import {decorate, observable, action} from 'mobx';
import {create, persist} from 'mobx-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class TimeManagementStore {
	data = [
		{
			ID: 0,
			questions: [
				{
					subtitle: 'Ajankäyttö elämän eri osa-alueiden välillä',
					title:
						'Kuinka arvioisit aikasi jakautuvan elämän eri osa-alueiden välillä vuorokauden aikana? (max. 24h)',
					description: '',
					sliders: [
						{
							text: 'Työ',
							ID: 1,
							answer: null,
						},
						{
							text: 'Uni',
							ID: 2,
							answer: null,
						},
						{
							text: 'Muu aika (esim. perhe, harrastukset, lepo, kotityöt)',
							ID: 3,
							answer: null,
						},
					],
					type: 'range',
					ID: 1,
				},
			],
		},
		{
			ID: 1,
			questions: [
				{
					title: 'Haluatko muutosta ajankäyttöösi?',
					description: '',
					choices: [
						{
							text: 'Kyllä, haluan',
							ID: 1,
						},
						{
							text: 'Ehkä, olen kiinnostunut pohtimaan asiaa',
							ID: 2,
						},
						{
							text: 'En, kaikki on hyvin juuri nyt',
							ID: 3,
						},
					],
					type: 'radio',
					ID: 2,
					answer: null,
				},
			],
		},
		{
			ID: 2,
			questions: [
				{
					title: 'Mieti ensin, millä aikavälillä haluat muutoksen tapahtuvan?',
					description: '',
					choices: [
						{
							text: 'Lähikuukausina tai aikaisemmin',
							ID: 1,
						},
						{
							text: 'Muutaman vuoden päästä',
							ID: 2,
						},
						{
							text: 'Noin viiden vuoden kuluttua',
							ID: 3,
						},
						{
							text: 'Myöhemmin kuin viiden vuoden kuluttua',
							ID: 4,
						},
					],
					type: 'radio',
					ID: 3,
					answer: null,
				},
				{
					title:
						'Halutessasi, aseta itsellesi tavoitepäivämäärä muutosten toteuttamiselle.',
					description: '',
					type: 'date',
					ID: 4,
					answer: null,
				},
				{
					title:
						'Miten toivoisit aikasi jakaantuvan tulevaisuudessa eri osa-alueiden kesken?',
					description: '(max 24h)',
					sliders: [
						{
							text: 'Työ',
							ID: 1,
							answer: null,
						},
						{
							text: 'Uni',
							ID: 2,
							answer: null,
						},
						{
							text: 'Muu aika (esim. perhe, harrastukset, lepo, kotityöt)',
							ID: 3,
							answer: null,
						},
					],
					type: 'range',
					ID: 5,
				},
				{
					title:
						'Miten työaikasi jakautuu normaalina työpäivänä tällä hetkellä?',
					description: '',
					activities: [
						{
							text: 'Asiakastyöt',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 1,
							answer: null,
						},
						{
							text: 'Hallinnolliset työt',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 2,
							answer: null,
						},
						{
							text: 'Myynti ja markkinointi',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 3,
							answer: null,
						},
						{
							text: 'Osaamisen kehittäminen',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 4,
							answer: null,
						},
						{
							text: 'Oman työn suunnittelu',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 5,
							answer: null,
						},
						{
							text: 'Työtehtävien väliset siirtymät',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 6,
							answer: null,
						},
						{
							text: 'Tauot ja palautuminen  (esim. ruokatauko, kahvitauko, sometauko, jumppa)',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 7,
							answer: null,
						},
						{
							text: 'Muu toiminta',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 8,
							answer: null,
						},
					],
					type: 'multiple-radio',
					ID: 6,
				},
			],
		},
		{
			ID: 3,
			questions: [
				{
					title: 'Haluatko muutosta työtehtävien ajankäyttöösi?',
					description: '',
					choices: [
						{
							text: 'Kyllä, haluan',
							ID: 1,
						},
						{
							text: 'Ehkä, olen kiinnostunut pohtimaan asiaa',
							ID: 2,
						},
						{
							text: 'En, kaikki on hyvin juuri nyt',
							ID: 3,
						},
					],
					type: 'radio',
					ID: 7,
					answer: null,
				},
			],
		},
		{
			ID: 4,
			questions: [
				{
					title: 'Mieti ensin, millä aikavälillä haluat muutoksen tapahtuvan?',
					description: '',
					choices: [
						{
							text: 'Lähikuukausina tai aikaisemmin',
							ID: 1,
						},
						{
							text: 'Muutaman vuoden päästä',
							ID: 2,
						},
						{
							text: 'Noin viiden vuoden kuluttua',
							ID: 3,
						},
						{
							text: 'Myöhemmin kuin viiden vuoden kuluttua',
							ID: 4,
						},
					],
					type: 'radio',
					ID: 8,
					answer: null,
				},
				{
					title:
						'Halutessasi, aseta itsellesi tavoitepäivämäärä muutosten toteuttamiselle.',
					description: '',
					type: 'date',
					ID: 9,
					answer: null,
				},
				{
					title: 'Miten toivoisit työtehtäviesi jakautuvan tulevaisuudessa?',
					description: '',
					activities: [
						{
							text: 'Asiakastyöt',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 1,
							answer: null,
						},
						{
							text: 'Hallinnolliset työt',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 2,
							answer: null,
						},
						{
							text: 'Myynti ja markkinointi',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 3,
							answer: null,
						},
						{
							text: 'Osaamisen kehittäminen',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 4,
							answer: null,
						},
						{
							text: 'Oman työn suunnittelu',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 5,
							answer: null,
						},
						{
							text: 'Työtehtävien väliset siirtymät',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 6,
							answer: null,
						},
						{
							text: 'Tauot ja palautuminen  (esim. ruokatauko, kahvitauko, sometauko, jumppa)',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 7,
							answer: null,
						},
						{
							text: 'Muu toiminta',
							choices: [
								{
									text: 'Ei kulu aikaa',
									ID: 1,
								},
								{
									text: 'Kuluu sopivasti aikaa',
									ID: 2,
								},
								{
									text: 'Kuluu liikaa aikaa',
									ID: 3,
								},
								{
									text: 'Kuluu lähes koko työaika',
									ID: 4,
								},
								{
									text: 'Ei jää tarpeeksi aikaa',
									ID: 5,
								},
							],
							ID: 8,
							answer: null,
						},
					],
					type: 'multiple-radio',
					ID: 10,
				},
				{
					title:
						'Millä tasolla suunnittelet ajankäyttöä työssäsi? Voit valita yhden tai useampia vaihtoehtoja.',
					description: '',
					choices: [
						{
							text: 'Päivätasolla',
							ID: 1,
							answer: null,
						},
						{
							text: 'Viikkotasolla',
							ID: 2,
							answer: null,
						},
						{
							text: 'Kvartaalitasolla',
							ID: 3,
							answer: null,
						},
						{
							text: 'Vuositasolla',
							ID: 4,
							answer: null,
						},
						{
							text: 'Suunnittelen töitä fiiliksen mukaan',
							ID: 5,
							answer: null,
						},
						{
							text: 'En suunnittele. Teen työtehtäviä sitä mukaa, kun niitä ilmaantuu',
							ID: 6,
							answer: null,
						},
					],
					type: 'checkbox',
					ID: 11,
				},
			],
		},
	]
}

decorate(TimeManagementStore, {
  data: [observable, persist('list')],
});

const hydrate = create({ storage: AsyncStorage });
const timeManagementStore = new TimeManagementStore();
export default timeManagementStore;
hydrate('timeManagementStore', timeManagementStore);
