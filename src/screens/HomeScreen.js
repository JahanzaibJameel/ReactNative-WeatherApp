import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { weatherAPI } from '../services/weatherAPI';
import { useLocation } from '../hooks/useLocation';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { weatherStorage } from '../storage/weatherStorage';
import notificationService from '../services/notificationService';
import { formatTemperature, getWeatherIcon, formatDate, getBackgroundGradient } from '../utils/helpers';
import { useTheme } from '../contexts/ThemeContext';
import WeatherCard from '../components/weather/WeatherCard';
import ForecastList from '../components/weather/ForecastList';
import WeatherStats from '../components/weather/WeatherStats';
import WeatherMap from '../components/maps/WeatherMap';
import WeatherCharts from '../components/charts/WeatherCharts';

const HomeScreen = ({ navigation, route }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [currentCity, setCurrentCity] = useState('New York');
  const [isFavorite, setIsFavorite] = useState(false);
  
  const theme = useTheme();
  const { getCurrentLocation, currentLocation } = useLocation();
  const { isConnected } = useNetworkStatus();

  const selectedCity = route.params?.selectedCity;

  useEffect(() => {
    if (selectedCity) {
      setCurrentCity(selectedCity);
    }
    loadWeatherData(selectedCity || currentCity);
  }, [selectedCity, currentCity, loadWeatherData]);

  useEffect(() => {
    checkIfFavorite();
  }, [currentCity, checkIfFavorite]);

  const loadWeatherData = useCallback(async (city = currentCity, useCoords = false) => {
    try {
      setRefreshing(true);
      
      let weather, forecast;

      // Check cache first if offline
      if (!isConnected) {
        const cached = await weatherStorage.getCachedWeatherData(city);
        if (cached) {
          setWeatherData(cached.weather);
          setForecastData(cached.forecast);
          setRefreshing(false);
          Alert.alert('Offline Mode', 'Showing cached weather data');
          return;
        } else {
          throw new Error('No cached data available');
        }
      }

      if (useCoords && currentLocation) {
        const { latitude, longitude } = currentLocation;
        weather = await weatherAPI.getWeatherByCoords(latitude, longitude);
        forecast = await weatherAPI.getForecastByCoords(latitude, longitude);
        setCurrentCity(weather.name);
      } else {
        weather = await weatherAPI.getCurrentWeather(city);
        forecast = await weatherAPI.getForecast(city);
      }

      setWeatherData(weather);
      setForecastData(forecast);

      // Cache the data
      await weatherStorage.saveWeatherData(city, weather, forecast);

      // Schedule notifications
      notificationService.scheduleWeatherAlert(weather);
      
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setRefreshing(false);
    }
  }, [currentCity, currentLocation, isConnected]);

  const checkIfFavorite = useCallback(async () => {
    const favorites = await weatherStorage.getFavoriteCities();
    setIsFavorite(favorites.includes(currentCity));
  }, [currentCity]);

  const toggleFavorite = async () => {
    if (isFavorite) {
      await weatherStorage.removeFavoriteCity(currentCity);
    } else {
      await weatherStorage.saveFavoriteCity(currentCity);
    }
    setIsFavorite(!isFavorite);
  };

  const useCurrentLocation = async () => {
    try {
      await getCurrentLocation();
      loadWeatherData(null, true);
    } catch (error) {
      Alert.alert('Location Error', 'Unable to get current location');
    }
  };

  const onRefresh = async () => {
    await loadWeatherData();
  };

  if (!weatherData) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Loading...</Text>
      </View>
    );
  }

  const gradientColors = getBackgroundGradient(weatherData.weather[0].id);

  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={theme.toggleTheme} style={styles.iconButton}>
            <Icon name={theme.isDarkMode ? 'sunny' : 'moon'} size={24} color="#fff" />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
            <Text style={styles.cityName}>{currentCity}</Text>
          </TouchableOpacity>
          
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={toggleFavorite} style={styles.iconButton}>
              <Icon 
                name={isFavorite ? 'heart' : 'heart-outline'} 
                size={24} 
                color={isFavorite ? '#FF6B6B' : '#fff'} 
              />
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Search')}
              style={styles.iconButton}
            >
              <Icon name="search" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Current Weather */}
        <View style={styles.currentWeather}>
          <TouchableOpacity onPress={useCurrentLocation} style={styles.locationButton}>
            <Icon name="navigate" size={16} color="#fff" />
            <Text style={styles.locationText}>Use My Location</Text>
          </TouchableOpacity>
          
          <Text style={styles.date}>{formatDate(weatherData.dt)}</Text>
          <Text style={styles.temperature}>
            {formatTemperature(weatherData.main.temp)}
          </Text>
          <Text style={styles.description}>
            {weatherData.weather[0].description}
          </Text>
          <Icon 
            name={getWeatherIcon(weatherData.weather[0].icon)} 
            size={100} 
            color="#fff" 
          />
        </View>

        {/* Weather Stats */}
        <WeatherStats weatherData={weatherData} />

        {/* Weather Map */}
        {currentLocation && (
          <WeatherMap 
            weatherData={weatherData} 
            currentLocation={currentLocation} 
          />
        )}

        {/* Hourly Forecast */}
        {forecastData && (
          <ForecastList forecastData={forecastData} />
        )}

        {/* Weather Charts */}
        {forecastData && (
          <WeatherCharts forecastData={forecastData} />
        )}

        {/* Additional Info */}
        <View style={styles.additionalInfo}>
          <WeatherCard
            title="Feels Like"
            value={formatTemperature(weatherData.main.feels_like)}
            icon="thermometer"
          />
          <WeatherCard
            title="Humidity"
            value={`${weatherData.main.humidity}%`}
            icon="water"
          />
          <WeatherCard
            title="Wind Speed"
            value={`${weatherData.wind.speed} m/s`}
            icon="flag"
          />
          <WeatherCard
            title="Pressure"
            value={`${weatherData.main.pressure} hPa`}
            icon="speedometer"
          />
        </View>

        {/* Offline Indicator */}
        {!isConnected && (
          <View style={styles.offlineBanner}>
            <Icon name="cloud-offline" size={16} color="#fff" />
            <Text style={styles.offlineText}>Offline Mode</Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
  },
  cityName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  currentWeather: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },
  locationText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  date: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: '#fff',
  },
  description: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  additionalInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,0,0,0.3)',
    padding: 10,
    margin: 20,
    borderRadius: 8,
  },
  offlineText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 14,
  },
});

export default HomeScreen;