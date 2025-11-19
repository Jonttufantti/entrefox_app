import React from 'react'
import { General } from '../assets'
import { Image, StyleSheet } from 'react-native'

export default function Footer() {
	return (
		<>
			<Image
				source={General.Logos}
				resizeMode={'contain'}
				style={styles.logos}
			/>

			<Image
				source={General.EntreFoxLogo}
				resizeMode={'contain'}
				style={styles.bottomLogo}
			/>
		</>
	)
}

const styles = StyleSheet.create({
	bottomLogo: {
		marginBottom: 50,
		alignSelf: 'center',
	},
	logos: {
		marginBottom: 50,
		alignSelf: 'center',
	},
})
