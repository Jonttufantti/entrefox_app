import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useForm } from '../contexts/FormContext'

// Renders pressable navigation link
const RenderItem = ({ item }) => {
	const navigation = useNavigation()
	const { setCurrentForm } = useForm()

	return (
		<TouchableOpacity
			style={[
				styles.button,
				item.surveyButton
					? { backgroundColor: '#48bb47' }
					: { backgroundColor: '#81d080' },
			]}
			onPress={() => {
				setCurrentForm(item.source)

				item.stack
					? navigation.navigate(item.stack, {
							screen: item.navigateTo,
							source: item.source,
					  })
					: navigation.navigate(item.navigateTo, { source: item.source })
			}}
		>
			<Text style={styles.buttonText}>{item.buttonText}</Text>
		</TouchableOpacity>
	)
}

// Render navigation links and footer on every starting page of every stack
export default function NavigationLinks({ title, links }) {
	return (
		<>
			<Text style={styles.textBig2}>{title}</Text>
			<View style={styles.content}>
				{links.map((item, index) => {
					return <RenderItem key={index} item={item} />
				})}
			</View>
		</>
	)
}

const styles = StyleSheet.create({
	content: {
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#d0edcf',
		marginHorizontal: 10,
		marginBottom: 50,
		paddingVertical: 20,
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 290,
		height: 45,
		marginVertical: 10,
		paddingHorizontal: 20,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
		textAlign: 'center',
	},
	textBig2: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginLeft: 20,
		marginBottom: 20,
	},
})
