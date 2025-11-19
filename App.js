import React, { useState, useEffect } from 'react'
import { StyleSheet, View, Platform, StatusBar } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import * as Font from 'expo-font'
import { AntDesign } from '@expo/vector-icons'
import FormContextProvider from './contexts/FormContext'

import AppNavigator from './navigation/AppNavigator'
// Translations
import './data/translations/i18n'

export default function App(props) {
	const [isLoadingComplete, setLoadingComplete] = useState(false)

	// Load any resources or data that we need prior to rendering the app
	useEffect(() => {
		async function loadResourcesAndDataAsync() {
			try {
				SplashScreen.preventAutoHideAsync()

				await Font.loadAsync({
					...AntDesign.font,
				})
			} catch (e) {
				console.warn(e)
			} finally {
				setLoadingComplete(true)
				SplashScreen.hideAsync()
			}
		}

		loadResourcesAndDataAsync()
	}, [])

	if (!isLoadingComplete && !props.skipLoadingScreen) {
		return null
	} else {
		return (
			<FormContextProvider>
				<View style={styles.container}>
					{Platform.OS === 'ios' && <StatusBar barStyle='light-content' />}
					<AppNavigator />
				</View>
			</FormContextProvider>
		)
	}
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
	},
})
