import { decorate, observable, action } from 'mobx';
import { create, persist } from 'mobx-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class HealthConditionDevelopmentStore {

    data = [
        {
            ID: 0,
            section: [
                {
                    title: 'Askel 1: Arvioi liikkumisen nykytilasi',
                    description: '',
                    ID: 1,
                }
            ],
            questions: [
                {
                    title: 'Lihaskunto ja liikkeenhallinta',
                    description: '',
                    choices: [
                        {
                            text: 'Ei juurikaan',
                            ID: 1,
                        },
                        {
                            text: 'Kerran viikossa',
                            ID: 2,
                        },
                        {
                            text: '2-3 viikossa',
                            ID: 3,
                        },
                        {
                            text: '4-5 kertaa viikossa',
                            ID: 4,
                        },
                        {
                            text: 'Joka päivä tai lähes joka päivä',
                            ID: 5,
                        },
                    ],
                    type: 'radio',
                    ID: 1,
                    answer: null,
                },
                {
                    title: 'Rasittava liikkuminen',
                    description: '',
                    choices: [
                        {
                            text: '0-30 min/vko',
                            ID: 1,
                        },
                        {
                            text: '31-60 min/vko',
                            ID: 2,
                        },
                        {
                            text: '61-90 min/vko',
                            ID: 3,
                        },
                        {
                            text: '91-120 min/vko',
                            ID: 4,
                        },
                        {
                            text: '120+ min/vko',
                            ID: 5,
                        },
                    ],
                    type: 'radio',
                    ID: 2,
                    answer: null,
                },
                {
                    title: 'Reipas liikkuminen',
                    description: '',
                    choices: [
                        {
                            text: '0-30 min/vko',
                            ID: 1,
                        },
                        {
                            text: '31-60 min/vko',
                            ID: 2,
                        },
                        {
                            text: '61-90 min/vko',
                            ID: 3,
                        },
                        {
                            text: '120-150 min/vko',
                            ID: 4,
                        },
                        {
                            text: '150+ min/vko',
                            ID: 5,
                        },
                    ],
                    type: 'radio',
                    ID: 3,
                    answer: null,
                },
                {
                    title: 'Kevyt liikkuminen',
                    description: '',
                    choices: [
                        {
                            text: 'Ei juurikaan',
                            ID: 1,
                        },
                        {
                            text: 'Kerran viikossa',
                            ID: 2,
                        },
                        {
                            text: '2-3 kertaa viikossa',
                            ID: 3,
                        },
                        {
                            text: '4-5 kertaa viikossa',
                            ID: 4,
                        },
                        {
                            text: 'Joka päivä tai lähes joka päivä',
                            ID: 5,
                        },
                    ],
                    type: 'radio',
                    ID: 4,
                    answer: null,
                },
                {
                    title: 'Taukoja paikallaanoloon',
                    description: '',
                    choices: [
                        {
                            text: 'Ei juurikaan',
                            ID: 1,
                        },
                        {
                            text: 'Kerran viikossa',
                            ID: 2,
                        },
                        {
                            text: '2-3 kertaa viikossa',
                            ID: 3,
                        },
                        {
                            text: '4-5 kertaa viikossa',
                            ID: 4,
                        },
                        {
                            text: 'Joka päivä tai lähes joka päivä',
                            ID: 5,
                        },
                    ],
                    type: 'radio',
                    ID: 5,
                    answer: null,
                },
            ],
        },
        {
            ID: 1,
            section: [
                {
                    title: 'Askel 2: Kartoita keinot',
                    description: 'Vinkkejä erilaisiin tapoihin harrastaa liikuntaa, tehdä lihaskunto- tai liikkuvuusharjoitteita kotioloissa, tauottaa paikallaanoloa tai lisätä arkiliikkumista on lukuisia. Voit lukea joitain esimerkkejä EntreFoxin verkkosivuilta.',
                    ID: 2,
                }
            ],
            questions: [
                {
                    title: 'Lihaskunto ja liikkeenhallinta',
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
                    title: 'Rasittava liikkuminen',
                    description: '',
                    fields: [
                        {
                            text: '',
                            ID: 0,
                        }
                    ],
                    type: 'text',
                    ID: 2,
                    answer: null,
                },
                {
                    title: 'Reipas liikkuminen',
                    description: '',
                    fields: [
                        {
                            text: '',
                            ID: 0,
                        }
                    ],
                    type: 'text',
                    ID: 3,
                    answer: null,
                },
                {
                    title: 'Kevyt liikkuminen',
                    description: '',
                    fields: [
                        {
                            text: '',
                            ID: 0,
                        }
                    ],
                    type: 'text',
                    ID: 4,
                    answer: null,
                },
                {
                    title: 'Tauot paikallaanoloon',
                    description: '',
                    fields: [
                        {
                            text: '',
                            ID: 0,
                        }
                    ],
                    type: 'text',
                    ID: 5,
                    answer: null,
                },
            ],
        },
        {
            ID: 2,
            section: [
                {
                    title: 'Askel 3: Aseta tavoitteet',
                    description: 'Valitse osa-alueet liikkumisessasi, jotka kaipaavat erityisesti kehittämistä ja aseta niille tavoitteet.',
                    ID: 3,
                }
            ],
            questions: [
                {
                    title: 'Mitkä osa-alueet liikkumisessasi kaipaisivat erityisesti kehittämistä? Voit valita yhden tai useampia.',
                    description: '',
                    choices: [
                        {
                            text: 'Lihaskunto ja liikkeenhallinta',
                            ID: 1,
                        },
                        {
                            text: 'Rasittava liikkuminen',
                            ID: 2,
                        },
                        {
                            text: 'Reipas liikkuminen',
                            ID: 3,
                        },
                        {
                            text: 'Kevyt liikkuminen',
                            ID: 4,
                        },
                        {
                            text: 'Tauot paikallaanoloon',
                            ID: 5,
                        },
                    ],
                    type: 'checkbox',
                    ID: 1,
                    answer: null,
                }
            ]
        },
    ]
}

decorate(HealthConditionDevelopmentStore, {
    data: [observable, persist('list')],
});

const hydrate = create({ storage: AsyncStorage });
const healthConditionDevelopmentStore = new HealthConditionDevelopmentStore();
export default healthConditionDevelopmentStore;
hydrate('healthConditionDevelopmentStore', healthConditionDevelopmentStore);
