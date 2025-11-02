import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

export const locationService = {
  requestLocationPermission: async () => {
    if (Platform.OS === 'ios') {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Weather App Location Permission',
          message: 'Weather App needs access to your location to show local weather.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  },

  getCurrentPosition: () => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve(position);
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  },

  watchPosition: (callback) => {
    return Geolocation.watchPosition(
      (position) => {
        callback(position);
      },
      (error) => {
        console.warn('Location watch error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 100, // meters
        interval: 60000, // 1 minute
        fastestInterval: 30000, // 30 seconds
      }
    );
  },

  stopWatching: (watchId) => {
    Geolocation.clearWatch(watchId);
  }
};