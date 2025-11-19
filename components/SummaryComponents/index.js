import React from 'react'
import { View, Text } from 'react-native'
import ChartBars from './ChartBars'
import SummaryText from './SummaryText'
import CheckboxText from './CheckboxText'
import Gauge from './Gauge'
import StickyNote from './StickyNote'
import GoalsPaper from './GoalsPaper'
import PieChart from './PieChart'
import WorkTable from './WorkTable'
import RadarChart from './RadarChart'

// This component handles the rendering of every form's the summary page.
// It is rendered using JSON that can be found in the fi and en folders
export const SummaryComponentSwitch = ({
	section_id,
	components,
	skillsPoints,
}) => {
	return components.map(component => {
		switch (component.type) {
			// Text is used in every form
			case 'text':
				return (
					<SummaryText
						key={section_id + '' + component.id}
						content={component.content}
					/>
				)
			case 'checkbox-text':
				return (
					<CheckboxText
						key={section_id + '' + component.id}
						content={component.content}
					/>
				)
			case 'chart-bar':
				return (
					<ChartBars
						key={section_id + '' + component.id}
						choices={component.choices}
						colors={component.colors}
						content={component.content}
					/>
				)
			// All of these use a gauge
			case 'number-gauge':
			case 'text-gauge':
			case 'skills-gauge':
				return (
					<Gauge
						key={section_id + '' + component.id}
						type={component.type}
						title={component.title}
						content={component.content}
						skillsPoints={skillsPoints}
					/>
				)
			case 'sticky-note':
				return (
					<StickyNote
						key={section_id + '' + component.id}
						content={component.content}
					/>
				)
			// All of these use goals paper
			case 'skills-paper':
			case 'health-paper':
			case 'goals-paper':
				return (
					<GoalsPaper
						key={section_id + '' + component.id}
						type={component.type}
						content={component.content}
					/>
				)
			case 'pie-chart':
				return (
					<PieChart
						key={section_id + '' + component.id}
						title={component.title}
						choices={component.choices}
						content={component.content}
					/>
				)
			case 'work-table':
				return (
					<WorkTable
						key={section_id + '' + component.id}
						content={component.content}
					/>
				)
			case 'radar-chart':
				return (
					<RadarChart
						key={section_id + '' + component.id}
						content={component.content}
						skillsPoints={skillsPoints}
					/>
				)

			default:
				return null
		}
	})
}
