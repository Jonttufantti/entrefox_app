import React, { useEffect } from 'react'
import {
	StyleSheet,
	View,
	ScrollView,
	Text,
	Image,
	Dimensions,
	Linking,
	TouchableOpacity,
} from 'react-native'
import { AllImages } from '../assets'
import NavigationLinks from './NavigationLinks'
import Footer from './Footer'
import BottomTab from './BottomTab'
import { useForm } from '../contexts/FormContext'

const BoldText = ({ value }) => {
	return (
		<Text style={{ fontWeight: 'bold', marginHorizontal: 10 }}>
			{value.text}
		</Text>
	)
}

// Gets intro.json as data and makes all the components (image, text, paragraph) based on it
export default function IntroScreenContent({ data, stack }) {
	const { currentForm, setCurrentForm } = useForm()

	useEffect(() => {
		setCurrentForm(stack)
	}, [stack])

	const deviceWidth = Dimensions.get('window').width
	return (
		<View style={styles.container}>
			<ScrollView>
				<View style={styles.content}>
					{Object.entries(data).map(([key, value]) => {
						let substr = key.slice(0, 3)

						// Use substring to determine which action to take
						switch (substr) {
							case 'ima':
								// Image
								return (
									<Image
										key={key}
										source={AllImages[stack][value]}
										resizeMode={'contain'}
										style={[
											styles.image,
											// this image goes out of screen without this
											key !== 'image_1' && {
												width: deviceWidth / 1.2,
												// marginTop: 20,
												// marginBottom: 20,
											},
											{
												height: deviceWidth / 1.2,
											},
										]}
									/>
								)
							// Bold text or Title
							case 'id_':
								if (value.type === 'bold') {
									return <BoldText key={'bold' + key} value={value} />
								}
								return (
									<Text key={key} style={styles.title}>
										{value}
									</Text>
								)
							// Paragraph
							case 'par':
								return (
									<Text key={'par_' + key} style={styles.paragraph}>
										{Object.entries(value).map(([key, value]) => {
											// Todo combine this with green_border option
											if (typeof value === 'object') {
												if (value.link !== undefined)
													return (
														<Text
															key={'gre_link' + key}
															style={{ color: 'blue' }}
															onPress={() => Linking.openURL(value.link)}
														>
															{value.text}{' '}
														</Text>
													)
												else if (value.type === 'bold') {
													return (
														<Text key={key} style={[styles.title]}>
															{value.text}
															{`\n\n`}
														</Text>
													)
												}
											}
											//  else if (key.slice(0, 3) === 'ima') {
											// 	return (
											// 		<Image
											// 			key={key}
											// 			source={AllImages[stack][value]}
											// 			resizeMode={'contain'}
											// 			style={[
											// 				styles.image,

											// 				{
											// 					width: deviceWidth / 1.2,
											// 				},
											// 			]}
											// 		/>
											// 	)
											// }

											return <Text key={'par_text' + key}>{value} </Text>
										})}
									</Text>
								)
							case 'gre':
								return (
									// Todo move into separate components
									<Text key={'par_' + key}>
										{Object.entries(value).map(([key, value], index) => {
											if (typeof value === 'object') {
												if (value.link !== undefined)
													return (
														<Text
															key={'gre_link' + key + index}
															style={{ color: 'blue' }}
															onPress={() => Linking.openURL(value.link)}
														>
															{value.text} {`\n\n`}
														</Text>
													)
												// Android and iphone links
												else if (
													value.link_android !== undefined ||
													value.link_iphone !== undefined
												)
													return (
														<Text key={'gre_link' + key}>
															{' '}
															{value.text}{' '}
															<Text
																style={{ color: 'blue' }}
																onPress={() =>
																	Linking.openURL(value.link_android)
																}
															>
																(Android ja{' '}
															</Text>
															<Text
																style={{ color: 'blue' }}
																onPress={() =>
																	Linking.openURL(value.link_iphone)
																}
															>
																iPhone)
															</Text>
														</Text>
													)
												else if (value.type === 'bold') {
													return (
														<Text key={key} style={[styles.title]}>
															{value.text}
															{`\n\n`}
														</Text>
													)
												}
												{
													// Links in sentence of green paragraph
													Object.entries(value).map(([key, value2], index) => {
														if (typeof value2 === 'object') {
															if (value2.link !== undefined)
																return (
																	<Text
																		key={'gre_link_inner' + key + index}
																		style={{ color: 'blue' }}
																		onPress={() => Linking.openURL(value2.link)}
																	>
																		{value2.text} {`\n\n`}
																	</Text>
																)
														}

														return (
															<Text key={'gre_text_inner' + key}>
																{value2}{' '}
															</Text>
														)
													})
												}
												// return or else object is rendered as text (crash)
												return
											}
											// if not an object, render text
											return <Text key={'gre_text' + key}>{value} </Text>
										})}
									</Text>
								)
						}
					})}
				</View>
				<NavigationLinks title={data.links.title} links={data.links.data} />
				<Footer />
			</ScrollView>

			{/*Bottom navigation*/}
			<BottomTab />
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f5f5f5',
	},
	textBig: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginLeft: 20,
		marginVertical: 20,
	},
	content: {
		borderRadius: 10,
		borderWidth: 2,
		borderColor: '#d0edcf',
		marginHorizontal: 10,
		marginBottom: 50,
		paddingVertical: 20,
	},
	image: {
		alignSelf: 'center',
		flex: 1,
    	aspectRatio: 1,
    	resizeMode: 'contain',
	},
	title: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		fontWeight: 'bold',
		marginHorizontal: 10,
		marginVertical: 20,
	},
	paragraph: {
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginHorizontal: 10,
		marginBottom: 10,
	},
	green_border: {
		borderRadius: 10,
		borderWidth: 1,
		padding: 10,
		borderColor: '#81d080',
		fontSize: 14,
		color: '#868686',
		lineHeight: 20,
		marginHorizontal: 10,
		marginBottom: 30,
	},
	button: {
		backgroundColor: '#81d080',
		borderRadius: 20,
		width: 290,
		height: 30,
		marginVertical: 10,
		justifyContent: 'center',
		alignSelf: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 12,
	},
	textBig2: {
		fontSize: 16,
		color: '#a6a6a6',
		fontWeight: 'bold',
		marginLeft: 20,
		marginBottom: 20,
	},
	logos: {
		marginBottom: 50,
		alignSelf: 'center',
	},
	bottomLogo: {
		marginBottom: 50,
		alignSelf: 'center',
	},
})
