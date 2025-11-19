import React from 'react';
import {View} from 'react-native';

import KnowHowMappingStore from '../stores/KnowHowMappingStore';
import SurveySection from './SurveySection';

export default function KnowHowMappingSurveySection({section}) {

    const createSectionList = (q) => {
        let list

        // Go through every question in the store and return the right component
        list = KnowHowMappingStore.data[q].section.map((item, index) => {
                return (
                    <View key={index}>
                        <SurveySection object={item} />                        
                    </View>
                );
        });

        return (
            <View>
                {[list]}
            </View>
        );
    };

    return (
        <View>
            {createSectionList(section)}
        </View>
    );
}
