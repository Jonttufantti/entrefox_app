import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { useTranslation } from 'react-i18next'
import HealthConditionScreen from './HealthConditionScreen'
import ExtendedHealthConditionDevelopmentScreen from './ExtendedHealthConditionDevelopmentScreen'
import Header from '../../components/Header'

const Stack = createStackNavigator()

// Health stack navigator
const HealthStack = () => {
	const { t: getHealthT } = useTranslation('health', {
		keyPrefix: 'intro',
	})
	const MAIN_DATA = getHealthT('main_screen', { returnObjects: true })
	const EXTENDED_DATA = getHealthT('extended_screen', { returnObjects: true })

	return (
		<Stack.Navigator initialRouteName='HealthConditionScreen'>
			<Stack.Screen
				initialParams={{ data: MAIN_DATA, stack: 'health' }}
				name='HealthConditionScreen'
				options={{
					title: 'Terveyskunto',
					header: () => {
						return <Header title='Terveyskunto ja sen kehittäminen' />
					},
				}}
				component={HealthConditionScreen}
			/>

			<Stack.Screen
				initialParams={{ data: EXTENDED_DATA, stack: 'health' }}
				name='ExtendedHealthConditionDevelopmentScreen'
				options={{
					title: 'Second Screen',
					header: () => {
						return <Header title='Terveyskunnon neljä ulottuvuutta' />
					},
				}}
				component={ExtendedHealthConditionDevelopmentScreen}
			/>
		</Stack.Navigator>
	)
}

export default HealthStack
