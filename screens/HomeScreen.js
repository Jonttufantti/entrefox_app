import React from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Footer from '../components/Footer';
import BottomTab from '../components/BottomTab';

import {
  DevelopImages,
  TimeImages,
  HealthImages,
  SkillsImages,
  General,
} from '../assets';

import { useWindowDimensions } from 'react-native';
import { Platform, Dimensions } from 'react-native';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { t: getDevelopT } = useTranslation('develop', {
    keyPrefix: 'develop',
  });
  const { t: getTimeT } = useTranslation('time', {
    keyPrefix: 'time',
  });
  const { t: getSkillsT } = useTranslation('skills', {
    keyPrefix: 'skills',
  });
  const { t: getHealthT } = useTranslation('health', {
    keyPrefix: 'health',
  });
  const { t: getGeneralT } = useTranslation('general');

  const navigation = useNavigation();

  const DATA = [
    {
      id: '1',
      title: getDevelopT('main_title'),
      image: DevelopImages.DevelopImage1,
      description: getDevelopT('description'),
      navigate: 'DevelopStack',
    },
    {
      id: '2',
      title: getTimeT('main_title'),
      image: TimeImages.TimeImage1,
      description: getTimeT('description'),
      navigate: 'TimeStack',
    },
    {
      id: '3',
      title: getSkillsT('main_title'),
      image: SkillsImages.SkillsImage1,
      description: getSkillsT('description'),
      navigate: 'SkillsStack',
    },
    {
      id: '4',
      title: getHealthT('main_title'),
      image: HealthImages.HealthImage1,
      description: getHealthT('description'),
      navigate: 'HealthStack',
    },
  ];

  const formCard = ({ item }) => {
    const { width, height } = Dimensions.get('window');
    const isTablet =
      Platform.OS === 'android'
        ? width >= 600 && height >= 900
        : Platform.OS === 'ios'
        ? width >= 768 && height >= 1024
        : false;

    return (
      <>
        <Text style={styles.textBig}>{item.title}</Text>

        <View style={isTablet ? styles.contentTablet : styles.content}>
          {isTablet ? (
            <>
              <View style={styles.imageContainer}>
                <Image
                  source={item.image}
                  resizeMode="contain"
                  style={styles.image}
                />
              </View>
              <View style={styles.descriptionTablet}>
                <Text style={styles.textSmall}>{item.description}</Text>
                <TouchableOpacity
                  style={styles.readMoreButton}
                  onPress={() => navigation.navigate(item.navigate)}
                >
                  <Text style={styles.readMoreButtonText}>
                    {getGeneralT('read_more')}
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Image
                source={item.image}
                resizeMode="contain"
                style={styles.image}
              />
              <View style={styles.description}>
                <Text style={styles.textSmall}>{item.description}</Text>
                <TouchableOpacity
                  style={styles.readMoreButton}
                  onPress={() => navigation.navigate(item.navigate)}
                >
                  <Text style={styles.readMoreButtonText}>
                    {getGeneralT('read_more')}
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={General.EntreFoxLogo}
          resizeMode={'contain'}
          style={styles.topLogo}
        />
      </View>

      <Image source={General.YellowCard} style={styles.yellow} />

      <FlatList
        data={DATA}
        renderItem={formCard}
        keyExtractor={item => item.id}
        contentContainerStyle={{
          flexGrow: 1,
        }}
        ListFooterComponent={<Footer />}
      />

      {/*Bottom navigation*/}
      <BottomTab disableBack />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  logoContainer: {
    zIndex: 1,
    height: 100,
    backgroundColor: '#f5ee24',
  },
  topLogo: {
    marginTop: 50,
    marginLeft: 20,
  },

  yellow: {
    zIndex: 0,
    marginTop: -130,
    marginBottom: 30,
    width: 'auto',
  },
  textBig: {
    fontSize: 16,
    color: '#a6a6a6',
    fontWeight: 'bold',
    marginLeft: 30,
  },
  content: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d0edcf',
    margin: 30,
    flexDirection: 'column',
    alignItems: 'center',
  },
  contentTablet: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d0edcf',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 30,
  },
  image: {
    alignSelf: 'center',
    resizeMode: 'contain',
    margin: 20,
  },
  description: {
    flex: 1,
    marginTop: 10,
    alignItems: 'center',
  },

  descriptionTablet: {
    flex: 1,
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 20,
  },
  textSmall: {
    fontSize: 14,
    color: '#a6a6a6',
    alignSelf: 'center',
    marginBottom: 30,
  },
  readMoreButton: {
    backgroundColor: '#81d080',
    borderRadius: 20,
    width: 100,
    height: 30,
    marginBottom: 30,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  readMoreButtonText: {
    color: 'white',
    fontSize: 12,
  },
  logos: {
    marginVertical: 50,
    alignSelf: 'center',
  },
  bottomLogo: {
    marginBottom: 50,
    alignSelf: 'center',
  },
});
