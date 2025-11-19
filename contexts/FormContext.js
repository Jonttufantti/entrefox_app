import React, { useState, useContext, createContext, useEffect } from 'react'
import initialFormState from './initialFormState'
import { useTranslation } from 'react-i18next'
import test from '../test'
const FormContext = createContext(null)

export const useForm = () => {
	const context = useContext(FormContext)

	if (!context) {
		throw new Error('useForm() is used outside of FormContext')
	}

	return context
}

// Update FormContext provider
const FormContextProvider = ({ children }) => {
	// Get all the questions.jsons
	const { t: getTimeT } = useTranslation('time', { keyPrefix: 'questions' })
	const { t: getHealthT } = useTranslation('health', { keyPrefix: 'questions' })
	const { t: getDevelopT } = useTranslation('develop', {
		keyPrefix: 'questions',
	})
	const { t: getSkillsT } = useTranslation('skills', { keyPrefix: 'questions' })

	// Put all questions translations to one object
	const questions = {
		time: getTimeT('questions', { returnObjects: true }),
		health: getHealthT('questions', { returnObjects: true }),
		develop: getDevelopT('questions', { returnObjects: true }),
		skills: getSkillsT('questions', { returnObjects: true }),
	}

	// Add null answers to questions translation object with initialformstate and put the finished thing to formdata
	const [formData, setFormData] = useState(initialFormState(questions)) // Form is controlled and data is saved in state
	const [currentPage, setCurrentPage] = useState(1) // Keeping track on visible page
	const [currentForm, setCurrentForm] = useState('develop') // Keeping track on visible page

	// This was supposed to be in a statistics page. Useless now, maybe delete?
	const [formSubmitted, setFormSubmitted] = useState({
		time: false,
		health: false,
		skills: false,
		develop: false,
	}) // Value changes on form submit or 'Palaa takaisin' button

	// Places data to forms, is used for testing.
	// useEffect(() => {
	// 	setFormData(test)
	//}, [])

	const handleSubmitChange = form => {
		let newState = { ...formSubmitted }
		newState[form] = !newState[form]
		setFormSubmitted(newState)
	}

	// Sometimes the string is an object so this checks if we can parse it
	// TOdo: fix date getting past this?
	const checkString = string => {
		try {
			let test = JSON.parse(string)
			if (test && typeof test === 'object') return true
		} catch (e) {}
		return false
	}

	// Update formData state
	const handleInputChange = (id, value) => {
		const newData = {
			id: parseInt(id),
			value: checkString(value) === true ? JSON.parse(value) : value,
		}

		const formDataCopy = { ...formData }

		// Create a new state variable
		const newState = formData[currentForm].map(pageToEdit => {
			// Change the value in the page it is located at
			if (pageToEdit.page === currentPage) {
				return {
					...pageToEdit, // id of the page
					answers: pageToEdit.answers.map(answer =>
						answer.id === newData.id ? { ...answer, ...newData } : answer
					),
				}
			}
			// Return page data (no values need to be changed here)
			return {
				...pageToEdit,
			}
		})
		// Select correct form and replace it with newstate
		formDataCopy[currentForm] = newState
		// Replace the old state with new one
		setFormData(formDataCopy)
	}

	// Return all necessary variables and functions for children components to use
	const value = {
		currentForm,
		setCurrentForm,
		formSubmitted,
		formData,
		currentPage,
		handleSubmitChange,
		handleInputChange,
		setCurrentPage,
		setFormSubmitted,
		setFormData,
	}

	return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}

export default FormContextProvider
