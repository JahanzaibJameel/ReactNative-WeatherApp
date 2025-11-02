import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  CURRENT_WEATHER: '@current_weather',
  FORECAST: '@forecast_data',
  FAVORITE_CITIES: '@favorite_cities',
  LAST_UPDATED: '@last_updated',
  WEATHER_MAP: '@weather_map_data',
};

export const weatherStorage = {
  // Save weather data with timestamp
  saveWeatherData: async (city, weatherData, forecastData) => {
    try {
      const dataToSave = {
        weather: weatherData,
        forecast: forecastData,
        timestamp: Date.now(),
        city: city,
      };

      await AsyncStorage.setItem(
        `${STORAGE_KEYS.CURRENT_WEATHER}_${city}`,
        JSON.stringify(dataToSave)
      );
      
      // Also update last updated time
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_UPDATED, Date.now().toString());
    } catch (error) {
      console.error('Error saving weather data:', error);
    }
  },

  // Get cached weather data
  getCachedWeatherData: async (city) => {
    try {
      const cachedData = await AsyncStorage.getItem(`${STORAGE_KEYS.CURRENT_WEATHER}_${city}`);
      
      if (cachedData) {
        const parsedData = JSON.parse(cachedData);
        const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
        
        // Check if data is less than 1 hour old
        if (Date.now() - parsedData.timestamp < oneHour) {
          return parsedData;
        }
      }
      return null;
    } catch (error) {
      console.error('Error getting cached data:', error);
      return null;
    }
  },

  // Favorite cities management
  saveFavoriteCity: async (city) => {
    try {
      const favorites = await weatherStorage.getFavoriteCities();
      if (!favorites.includes(city)) {
        favorites.push(city);
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_CITIES, JSON.stringify(favorites));
      }
    } catch (error) {
      console.error('Error saving favorite city:', error);
    }
  },

  removeFavoriteCity: async (city) => {
    try {
      const favorites = await weatherStorage.getFavoriteCities();
      const updatedFavorites = favorites.filter(fav => fav !== city);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_CITIES, JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error removing favorite city:', error);
    }
  },

  getFavoriteCities: async () => {
    try {
      const favorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_CITIES);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorite cities:', error);
      return [];
    }
  },

  clearAllData: async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};