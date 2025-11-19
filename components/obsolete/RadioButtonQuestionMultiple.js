import React, {useState} from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {RadioButton} from 'react-native-paper';

export default function RadioButtonQuestionMultiple({object}) {

    const [checked, setChecked] = useState(null);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{object.title}</Text>
            {object.description != '' ? <Text style={styles.description}>{object.description}</Text> : null}

            {object.choices.map((choice, index) => 
            <View style={styles.choiceContainer} key={index}>
                <RadioButton.Android 
                    value={choice.ID}
                    status={checked === choice.ID || choice.ID === object.answer ? 'checked' : 'unchecked'}
                    color={'#cddc39'}
                    onPress={() => {
                        setChecked(choice.ID);
                        object.answer = choice.ID;
                    }}
                />
                <Text style={styles.text}>{choice.text}</Text>
            </View>
            )}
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
