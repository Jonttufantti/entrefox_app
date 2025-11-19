// import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as Localization from 'expo-localization';

// const store_language_key = 'language';

// export const languageDetectorPlugin = {
//   type: 'languageDetector',
//   async: true,
//   init: () => {},
//   detect: async (callback) => {
//     try {
//       await AsyncStorage.getItem(store_language_key).then((language) => {
//         if (language) {
//           return callback(language);
//         } else {
//           return callback(Localization.locale);
//         }
//       });
//     } catch (error) {
//       console.log('Error reading language', error);
//     }
//   },
//   cacheUserLanguage: async (language) => {
//     try {
//       await AsyncStorage.setItem(store_language_key, language);
//     } catch (error) {}
//   },
// };
