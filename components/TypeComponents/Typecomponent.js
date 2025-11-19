import React from 'react'
import RadioButton from './RadioButton'
import Range from './Range'
import DateField from './DateField'
import Text from './Text'
import MultiText from './MultiText'
import CheckBox from './CheckBox'
import TableRadioBox from './TableRadioBox'
import PieSlider from './PieSlider'

export const typeComponent = question => {
	// console.log(question.type)
	// Each question returns it's corresponding component
	// Type is assigned in questions.json for each question
	switch (question.type) {
		case 'radio':
			return <RadioButton question={question} />
		case 'range':
			return <Range question={question} />
		case 'date':
			return <DateField question={question} />
		case 'text':
			return <Text question={question} />
		case 'multiple-text':
			return <MultiText question={question} />
		case 'tableradiobox':
			return <TableRadioBox question={question} />
		case 'checkbox':
			return <CheckBox question={question} />
		case 'pieslider':
			return <PieSlider question={question} />
		default:
		// throw new Error('Type not found...')
	}
}