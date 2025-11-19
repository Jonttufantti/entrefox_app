import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { useTranslation } from 'react-i18next'
import DevelopmentDiscussionScreen from './DevelopmentDiscussionScreen'
import Header from '../../components/Header'

const Stack = createStackNavigator()

// Develop stack navigator
const DevelopStack = () => {
	const { t: getDevelopT } = useTranslation('develop', {
		keyPrefix: 'intro',
	})
	const MAIN_DATA = getDevelopT('main_screen', { returnObjects: true })

	return (
		<Stack.Navigator initialRouteName='DevelopmentDiscussionScreen'>
			{/*Kehityskeskustelu*/}
			<Stack.Screen
				initialParams={{ data: MAIN_DATA, stack: 'develop' }}
				name='DevelopmentDiscussionScreen'
				/* TODO: make header title dynamic */
				options={{
					title: 'Kehityskeskustelu',
					header: () => {
						return <Header title='Kehityskeskustelu' />
					},
				}}
				component={DevelopmentDiscussionScreen}
			/>
		</Stack.Navigator>
	)
}

export default DevelopStack
