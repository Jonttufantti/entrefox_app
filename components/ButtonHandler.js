import React from 'react'
import { validatedButton } from '../utils'

import { useTranslation } from 'react-i18next'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'

const ButtonHandler = ({ text, handlePagination }) => {
	const { t: getGeneralT } = useTranslation('general')

	const disabled = text === getGeneralT('previous') ? false : validatedButton()
	return (
		<>
			<TouchableOpacity
				style={[styles.button, disabled && { backgroundColor: '#d9ead3' }]}
				onPress={handlePagination}
				disabled={disabled}
			>
				<Text style={styles.buttonText}>{text}</Text>
			</TouchableOpacity>
		</>
	)
}

export default ButtonHandler

const styles = StyleSheet.create({
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 100,
		height: 30,
		marginVertical: 20,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
	},
})
