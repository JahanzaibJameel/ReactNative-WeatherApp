import { useState } from 'react';
import { Alert } from 'react-native';
import { locationService } from '../services/locationService';

export const useLocation = () => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState(null);

  const getCurrentLocation = async () => {
    try {
      setLocationLoading(true);
      setLocationError(null);

      const hasPermission = await locationService.requestLocationPermission();
      
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      const position = await locationService.getCurrentPosition();
      const { latitude, longitude } = position.coords;
      
      setCurrentLocation({ latitude, longitude });
      return { latitude, longitude };
    } catch (error) {
      const errorMsg = `Unable to get location: ${error.message}`;
      setLocationError(errorMsg);
      Alert.alert('Location Error', errorMsg);
      throw error;
    } finally {
      setLocationLoading(false);
    }
  };

  return {
    currentLocation,
    locationLoading,
    locationError,
    getCurrentLocation,
  };
};