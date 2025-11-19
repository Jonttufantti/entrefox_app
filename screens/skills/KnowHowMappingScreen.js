import React from 'react'

import IntroScreenContent from '../../components/IntroScreenContent'

export default function KnowHowMappingScreen({ route }) {
	return (
		<IntroScreenContent data={route.params.data} stack={route.params.stack} />
	)
}
