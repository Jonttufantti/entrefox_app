import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { useTranslation } from 'react-i18next'
import KnowHowMappingScreen from './KnowHowMappingScreen'
import KnowledgeAreasScreen from './KnowledgeAreasScreen'
import Header from '../../components/Header'

const Stack = createStackNavigator()

// Skills stack navigator
const SkillsStack = () => {
	const { t: getSkillsT } = useTranslation('skills', {
		keyPrefix: 'intro',
	})
	const MAIN_DATA = getSkillsT('main_screen', { returnObjects: true })
	const EXTENDED_DATA = getSkillsT('extended_screen', {
		returnObjects: true,
	})
	return (
		<Stack.Navigator initialRouteName='KnowHowMappingScreen'>
			<Stack.Screen
				initialParams={{ data: MAIN_DATA, stack: 'skills' }}
				name='KnowHowMappingScreen'
				options={{
					title: 'Osaamiskartoitus',
					header: () => {
						return <Header title='Osaamiskartoitus' />
					},
				}}
				component={KnowHowMappingScreen}
			/>

			<Stack.Screen
				initialParams={{ data: EXTENDED_DATA, stack: 'skills' }}
				name='KnowledgeAreasScreen'
				options={{
					title: 'Osaamisalueet',
					header: () => {
						return <Header title='Osaamisalueet' />
					},
				}}
				component={KnowledgeAreasScreen}
			/>
		</Stack.Navigator>
	)
}

export default SkillsStack
