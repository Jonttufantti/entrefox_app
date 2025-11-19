import React, {useState} from 'react';
import {StyleSheet, View, Text, Alert} from 'react-native';
import Slider from '@react-native-community/slider';

// This component is specifically for questions 1 & 5 in the Time Management survey
export default function SliderQuestion({object}) {

    // Default values for the sliders
    const [value1, setValue1] = useState(object.sliders[0].answer != null ? object.sliders[0].answer : 1);
    const [value2, setValue2] = useState(object.sliders[1].answer != null ? object.sliders[1].answer : 2);
    const [value3, setValue3] = useState(object.sliders[2].answer != null ? object.sliders[2].answer : 3);
    
    // Sum of the values
    const [sum, setSum] = useState(0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{object.title}</Text>
            {/* Display question's description if it has one */}
            {object.description != '' ? <Text style={styles.description}>{object.description}</Text> : null}

            <View style={styles.value}>
                <Text style={styles.text}>{object.sliders[0].text}</Text>
                <Text style={styles.text}>{value1}</Text>
            </View>
            <Slider
                minimumValue={0}
                maximumValue={24}
                minimumTrackTintColor={'#cddc39'}
                maximumTrackTintColor={'#ecf2b4'}
                thumbTintColor={'#81d080'}
                step={1}
                value={object.sliders[0].answer != null ? object.sliders[0].answer : 1}
                onValueChange={(value) => {
                    object.sliders[0].answer = value; // Save the selected value into the slider's answer
                    setValue1(value); // Update the new value
                    setSum(value + value2 + value3); // Calculate the new sum of the three values
                    if (sum > 25) {
                        // Alert the user if the sum is greater than 24 (because max hours in the day = 24)
                        Alert.alert('Huomio!', 'Tarkistathan, että yhteistuntimäärä on korkeintaan 24.',)
                    }
                }}
            />

            <View style={styles.value}>
                <Text style={styles.text}>{object.sliders[1].text}</Text>
                <Text style={styles.text}>{value2}</Text>
            </View>
            <Slider
                minimumValue={0}
                maximumValue={24}
                minimumTrackTintColor={'#cddc39'}
                maximumTrackTintColor={'#ecf2b4'}
                thumbTintColor={'#81d080'}
                step={1}
                value={object.sliders[1].answer != null ? object.sliders[1].answer : 2}
                onValueChange={(value) => {
                    object.sliders[1].answer = value; 
                    setValue2(value); 
                    setSum(value + value1 + value3);
                    if (sum > 25) {
                        Alert.alert('Huomio!', 'Tarkistathan, että yhteistuntimäärä on korkeintaan 25.',)
                    }
                }}
            />

            <View style={styles.value}>
                <Text style={styles.text}>{object.sliders[2].text}</Text>
                <Text style={styles.text}>{value3}</Text>
            </View>
            <Slider
                minimumValue={0}
                maximumValue={24}
                minimumTrackTintColor={'#cddc39'}
                maximumTrackTintColor={'#ecf2b4'}
                thumbTintColor={'#81d080'}
                step={1}
                value={object.sliders[2].answer != null ? object.sliders[2].answer : 3}
                onValueChange={(value) => {
                    object.sliders[2].answer = value; 
                    setValue3(value); 
                    setSum(value + value1 + value2);
                    if (sum > 25) {
                        Alert.alert('Huomio!', 'Tarkistathan, että yhteistuntimäärä on korkeintaan 25.',)
                    }
                }}
            />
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
    value: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
    },
    text: {
        fontSize: 14, 
        color: '#868686',
    },
});
