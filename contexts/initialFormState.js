// Initiate the state with empty values for every question in the questions.json file
const initialFormState = forms => {
	let state = {}
	Object.entries(forms).forEach(([key, value]) => {
		state[key] = makeFormData(key, value)
	})

	return state
}

const makeFormData = (form, questions) => {
	return questions.map(page => {
		return {
			page: page.id,
			answers: page.questions.map(question => {
				switch (question.type) {
					// from time
					case 'multiple-text':
						return {
							id: question.id,
							type: question.type,
							value: [],
						}
					case 'radio':
						return {
							id: question.id,
							type: question.type,
							value: null,
						}
					case 'date':
						return {
							id: question.id,
							type: question.type,
							value: new Date(),
						}
					case 'checkbox':
						return {
							id: question.id,
							type: question.type,
							value: question.choices.map(choice => ({
								text: choice.text,
								isChecked: false,
								id: choice.id,
							})),
						}
					case 'tableradiobox':
						return {
							id: question.id,
							type: question.type,
							value: [],
						}
					case 'pieslider':
						return {
							id: question.id,
							type: question.type,
							value: question.sliders.map(slider => {
								return {
									id: slider.id,
									text: slider.text,
									range: 4,
								}
							}),
						}

					// health
					case 'text':
						return {
							id: question.id,
							type: question.type,
							value: '',
						}

					// skills
					case 'range':
						return {
							id: question.id,
							type: question.type,
							value: 5,
						}

					default:
						return {
							id: question.id,
							type: question.type,
							value: '',
						}
				}
			}),
		}
	})
}

export default initialFormState
