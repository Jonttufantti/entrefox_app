import { useForm } from './contexts/FormContext'


// Array is [page_id, question_id] of question
export const getAnswerByID = question => {
	if (question === undefined || question[0] === 0) return { id: 0, value: null }
	const { currentForm, formData } = useForm()
	// console.log(question)
	// Find the page the answer is located at, then find the answer's value based on questionID
	return formData[currentForm]
		?.find(answer => answer.page === question[0])
		?.answers.find(answer => answer.id === question[1])
}

// If validatedButton returns true, 'Seuraava' or 'Olen valmis' button is disabled
export const validatedButton = () => {
	const { currentForm, currentPage, formData } = useForm()

	// gets all answers from form
	const pageAnswers = formData[currentForm].find(
		page => page.page === currentPage
	)?.answers

	// todo: refactor
	// checks all question answers
	let disable = pageAnswers?.map(answer => {
		switch (answer.type) {
			case 'radio': {
				return answer.value === null
			}
			case 'text': {
				return answer.value === ''
			}
			case 'date': {
				return false
			}
			case 'multiple-text': {
				// Only need to answer the first objective (on the website at least)
				return answer.value[0]?.innerFields.every(element => element.value) === false
			}
			case 'checkbox': {
				return answer.value.some(element => element.isChecked) === false
			}
		}
	})

	// todo: refactor
	// skips some survey questions in health and
	// then checks if they are all answered so that user can go to the next page

	//if (currentForm === 'health') {
	//	const answer = getAnswerByID([3, 11])?.value.filter(item => item.isChecked)
	//
	//	if (disable.filter(item => item === false).length === answer.length * 2)
	//		return false
	//}

	// todo: refactor 
	// check which checkboxes answered in page 3 of health 
	// let's you proceed to results if corresponded questions answered in page 4

	if (currentForm === 'health') {
		const answer = getAnswerByID([3, 11])?.value.filter(item => item.isChecked)
		if (currentPage === 4) {
			let checkList = (item) => {
				if (!disable[item.id * 2 - 1]) return true
				return false
			}
			return !answer.every(checkList)
		}
	}

	// Checks if user answered all questions
	//console.log(disable)
	if (disable?.find(q => q === true)) return true
	return null
}

// export const questionsToRender = (currentPage, formData) => {
// 	// Manually set questions depending on what the user answers
// 	switch (currentPage) {
// 		case 1:
// 			return [1]
// 		case 2:
// 			return [2]
// 		case 3: {
// 			// Get the second question's condition
// 			const answerToFirstFork = getAnswerByID(2, 2, formData)?.value?.condition

// 			// Return questions that need to be rendered based on answer
// 			if (answerToFirstFork === 'YES' || answerToFirstFork === 'MAYBE') {
// 				return [3, 4, 5]
// 			} else if (answerToFirstFork === 'NO') {
// 				return [6]
// 			}
// 			return null
// 		}
// 		case 4: {
// 			// Get the second quetion's condition
// 			const answerToFirstFork = getAnswerByID(2, 2, formData)?.value?.condition

// 			// Return questions that need to be rendered based on answer
// 			if (answerToFirstFork === 'YES' || answerToFirstFork === 'MAYBE') {
// 				return [6, 7]
// 			} else if (answerToFirstFork === 'NO') {
// 				return [7]
// 			}
// 			return null
// 		}
// 		case 5: {
// 			// Get the seventh question's condition
// 			const answerToSecondFork = getAnswerByID(4, 7, formData)?.value?.condition

// 			// Return questions that need to be rendered based on answer
// 			if (answerToSecondFork === 'YES' || answerToSecondFork === 'MAYBE') {
// 				return [8, 9, 10, 11]
// 			} else if (answerToSecondFork === 'NO') {
// 				return [10, 11]
// 			}
// 			return null
// 		}
// 		default:
// 			break
// 	}
// }


// Convert date to dd.MM.YYYY format
export const dateToYMD = date => {
	return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`
}

