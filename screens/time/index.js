import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { useTranslation } from 'react-i18next'
import TimeManagementScreen from './TimeManagementScreen'
import ExtendedTimeManagementScreen from './ExtendedTimeManagementScreen'
import WeekdayTimeManagementScreen from './WeekdayTimeManagementScreen'
import Header from '../../components/Header'

const Stack = createStackNavigator()

// Time stack navigator
const TimeStack = () => {
	const { t: getTimeT } = useTranslation('time', {
		keyPrefix: 'intro',
	})
	const MAIN_DATA = getTimeT('main_screen', { returnObjects: true })
	const EXTENDED_DATA = getTimeT('extended_screen', { returnObjects: true })
	const EXTENDED_2_DATA = getTimeT('extended_screen_2', { returnObjects: true })

	return (
		<Stack.Navigator initialRouteName='TimeManagementScreen'>
			{/*Ajanhallinta*/}
			<Stack.Screen
				initialParams={{ data: MAIN_DATA, stack: 'time' }}
				name='TimeManagementScreen'
				options={{
					title: 'Ajanhallinta',
					header: () => {
						return <Header title='Ajanhallinta' />
					},
				}}
				component={TimeManagementScreen}
			/>

			<Stack.Screen
				initialParams={{ data: EXTENDED_DATA, stack: 'time' }}
				name='ExtendedTimeManagementScreen'
				options={{
					title: 'Pitkän aikavälin ajanhallinta',
					header: () => {
						return <Header title='Pitkän aikavälin ajanhallinta' />
					},
				}}
				component={ExtendedTimeManagementScreen}
			/>
			<Stack.Screen
				initialParams={{ data: EXTENDED_2_DATA, stack: 'time' }}
				name='WeekdayTimeManagementScreen'
				options={{
					title: 'Arjen ajanhallinta',
					header: () => {
						return <Header title='Arjen ajanhallinta' />
					},
				}}
				component={WeekdayTimeManagementScreen}
			/>
		</Stack.Navigator>
	)
}

export default TimeStack
