import React from 'react'
// import KnowHowMappingStore from '../stores/KnowHowMappingStore';
import { StyleSheet, View, Text } from 'react-native'
import { VictoryChart, VictoryPolarAxis, VictoryArea } from 'victory-native'
import { useTranslation } from 'react-i18next'

export default function RadarChart({ content, skillsPoints }) {
	const { t: getTranslation } = useTranslation('skills', {
		keyPrefix: 'skills',
	})

	// GET DATA FOR RADAR CHART AND LEGEND
	let data = []
	for (let i = 0; i < 6; i++) {
		data.push({
			x: getTranslation(content[i].answer.substr(2) + '.id_1'),
			y:
				(skillsPoints.points[content[i].answer.substr(2)] /
					skillsPoints.maxPoints[content[i].answer.substr(2)]) *
				100,
			text: content[i].text,
			area: content[i].answer.substr(2),
		})
	}

	const total = Object.values(skillsPoints.points).reduce((a, b) => a + b, 0)
	const max = Object.values(skillsPoints.maxPoints).reduce((a, b) => a + b, 0)

	return (
		<View>
			<View style={styles.container}>
				<VictoryChart
					polar
					// theme={VictoryTheme.material}
					startAngle={90}
					endAngle={450}
				>
					<VictoryArea
						style={{
							data: {
								fill: '#c2d600',
								fillOpacity: 0.5,
								stroke: 'black',
								strokeWidth: 1,
							},
						}}
						data={data}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[0].x}
						labelPlacement='perpendicular'
						style={{
							tickLabels: { fill: 'black' },
							grid: { stroke: 'grey', strokeDasharray: '5, 15' },
						}}
						tickValues={[50, 100]}
						axisValue={data[0].x}
						maxDomain={35}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[1].x}
						labelPlacement='perpendicular'
						style={{ tickLabels: { fill: 'none' } }}
						axisValue={data[1].x}
						maxDomain={35}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[2].x}
						labelPlacement='perpendicular'
						style={{ tickLabels: { fill: 'none' } }}
						axisValue={data[2].x}
						maxDomain={35}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[3].x}
						labelPlacement='perpendicular'
						style={{ tickLabels: { fill: 'none' } }}
						axisValue={data[3].x}
						maxDomain={35}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[4].x}
						labelPlacement='perpendicular'
						style={{ tickLabels: { fill: 'none' } }}
						axisValue={data[4].x}
						maxDomain={35}
					/>
					<VictoryPolarAxis
						dependentAxis
						key={data[0]}
						label={data[5].x}
						labelPlacement='perpendicular'
						style={{ tickLabels: { fill: 'none' } }}
						axisValue={data[5].x}
						maxDomain={35}
					/>
				</VictoryChart>
			</View>
			{/* TOTAL POINTS */}
			<View style={{ paddingHorizontal: 30 }}>
				{data.map(area => {
					return (
						<Text key={area.text}>
							{area.text} {skillsPoints.points[area.area]}/
							{skillsPoints.maxPoints[area.area]}
						</Text>
					)
				})}
				<Text>
					{content[6].text} {total}/{max}
				</Text>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#f5fcff',
	},
})
