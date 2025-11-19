import React from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { AntDesign } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'

export default BottomTab = ({ disableBack, disableSettings }) => {
	const navigation = useNavigation()

	return (
		<View style={styles.navigationContainer}>
			<TouchableOpacity onPress={() => navigation.navigate('HomeScreen')}>
				<AntDesign name={'home'} size={30} color={'black'} />
			</TouchableOpacity>

			{!disableBack && (
				<TouchableOpacity onPress={() => navigation.goBack()}>
					<AntDesign name={'back'} size={30} color={'black'} />
				</TouchableOpacity>
			)}

			{!disableSettings && (
				<TouchableOpacity onPress={() => navigation.navigate('SettingsScreen')}>
					<AntDesign name={'setting'} size={30} color={'black'} />
				</TouchableOpacity>
			)}
		</View>
	)
}
const styles = StyleSheet.create({
	navigationContainer: {
		backgroundColor: 'white',
		height: 50,
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
	},
})
