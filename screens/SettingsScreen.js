import React from 'react';
import { StyleSheet, View, ScrollView, Text, TouchableOpacity } from 'react-native';
import BottomTab from '../components/BottomTab';
import { useTranslation } from 'react-i18next';

export default function SettingsScreen({ route }) {
  const { t, i18n } = useTranslation('settings');

  const handleLanguageChange = (newLanguage) => {
    i18n.changeLanguage(newLanguage);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>{t('settings_title')}</Text>
          <Text style={styles.paragraph}>{t('theme_label')}</Text>
          <Text style={styles.paragraph}>{t('language_label')}</Text>
          <TouchableOpacity style={styles.buttonContainer} onPress={() => handleLanguageChange('fi')}>
            <Text style={styles.buttonText}>Suomi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonContainer} onPress={() => handleLanguageChange('en')}>
            <Text style={styles.buttonText}>English</Text>
          </TouchableOpacity>
        </View>
        {/* Bottom navigation */}
      </ScrollView>
      <BottomTab disableSettings />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d0edcf',
    marginHorizontal: 10,
    marginBottom: 50,
    paddingVertical: 20,
  },
  title: {
    fontSize: 14,
    color: '#868686',
    lineHeight: 20,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginVertical: 20,
  },
  paragraph: {
    fontSize: 14,
    color: '#868686',
    lineHeight: 20,
    marginHorizontal: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },

  buttonContainer: {
    backgroundColor: '#81d080',
    borderRadius: 20,
    width: 200,
    height: 30,
    marginVertical: 10,
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
