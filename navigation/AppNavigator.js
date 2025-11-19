import React, { useEffect } from 'react'

import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import HomeScreen from '../screens/HomeScreen'
import SettingsScreen from '../screens/SettingsScreen'
import SurveyScreen from '../screens/SurveyScreen'
import SummaryScreen from '../screens/SummaryScreen'

import DevelopStack from '../screens/develop'
import TimeStack from '../screens/time'
import SkillsStack from '../screens/skills'
import HealthStack from '../screens/health'

import { useTranslation } from 'react-i18next'
import { useForm } from '../contexts/FormContext'

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

export default function AppNavigator() {
	const { currentForm, setCurrentPage } = useForm()

	// Reset page to 1 when changing forms
	useEffect(() => {
		setCurrentPage(1)
	}, [currentForm])

	let { t: getTranslation } = useTranslation(currentForm, {
		keyPrefix: currentForm,
	})

	// Update survey/form name when doing a survey/form
	let ar = []
	const forms = ['skills', 'health', 'time', 'develop']

	for (let i = 0; i < 4; i++) {
		let { t: getT } = useTranslation(forms[i], {
			keyPrefix: forms[i],
		})
		ar.push({ id: i, title: getT('main_title') })
	}

	// Currentform is sometimes undefined when clicking read more (this fixes it)
	let header_text = currentForm && ar[forms.indexOf(currentForm)].title

	return (
		<NavigationContainer>
			<Stack.Navigator
				headerMode='screen'
				screenOptions={() => ({
					headerTitleAlign: 'center',
					headerTitle: '',
					headerLeft: null,
				})}
			>
				{/*Home*/}
				<Stack.Screen
					name='HomeScreen'
					options={{
						title: 'Home',
						headerShown: false,
					}}
					component={HomeScreen}
				/>
				{/* Settings */}
				<Stack.Screen
					name='SettingsScreen'
					options={{
						title: 'Settings',
						header: () => {
							return <Header title={''} />
						},
					}}
					component={SettingsScreen}
				/>

				{/*Survey*/}
				<Stack.Screen
					name='SurveyScreen'
					options={{
						title: 'Survey',
						header: () => {
							return <Header title={header_text} />
						},
					}}
					component={SurveyScreen}
				/>

				{/*Summary*/}
				<Stack.Screen
					name='SummaryScreen'
					options={{
						title: 'Summary',
						header: () => {
							return (
								<Header
									title={
										getTranslation('summary_title.entrepreneur') +
										' ' +
										getTranslation('summary_title.summary')
									}
								/>
							)
						},
					}}
					component={SummaryScreen}
				/>

				{/*Stacks*/}
				<Tab.Screen
					name='DevelopStack'
					component={DevelopStack}
					options={{
						headerShown: false,
					}}
				/>
				<Tab.Screen
					name='TimeStack'
					component={TimeStack}
					options={{
						headerShown: false,
					}}
				/>
				<Tab.Screen
					name='SkillsStack'
					component={SkillsStack}
					options={{
						headerShown: false,
					}}
				/>
				<Tab.Screen
					name='HealthStack'
					component={HealthStack}
					options={{
						headerShown: false,
					}}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	)
}
