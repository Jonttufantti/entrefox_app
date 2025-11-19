import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function SurveySection({object}) {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{object.title}</Text>
            {/* Display question's description if it has one */}
            <Text style={styles.description}>{object.description}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: 10, 
        borderWidth: 2, 
        borderColor: '#d0edcf', 
        marginHorizontal: 10,
        marginVertical: 10,
        paddingVertical: 20,
        paddingHorizontal: 10,
    },
    title: {
        fontSize: 14, 
        lineHeight: 20,
        color: '#868686',
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        lineHeight: 20, 
        color: '#868686',
        fontStyle: 'italic',
        marginBottom: 10,
    },
    choiceContainer: {
        flexDirection: 'row',
        marginVertical: 5,
    },
    text: {
        alignSelf: 'center',
        fontSize: 14, 
        lineHeight: 20,
        color: '#868686',
        marginRight: 35,
    },
});
