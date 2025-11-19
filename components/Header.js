import { General } from '../assets'
import React from 'react'
import { Text, Image, StyleSheet } from 'react-native'
import { StatusBar } from 'expo-status-bar'

export default Header = ({ title }) => {
	return (
		<>
			<StatusBar barStyle='light-content' />
			<Image
				source={General.YellowCardSmall}
				style={{
					width: 'auto',
				}}
			/>
			<Text style={styles.textBig}>{title}</Text>
		</>
	)
}
const styles = StyleSheet.create({
	textBig: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginLeft: 20,
		marginVertical: 20,
	},
})
