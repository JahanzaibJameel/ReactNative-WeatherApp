import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../contexts/ThemeContext';
import { weatherStorage } from '../storage/weatherStorage';

const FavoritesScreen = ({ navigation }) => {
  const [favoriteCities, setFavoriteCities] = useState([]);
  const [cachedWeather, setCachedWeather] = useState({});
  const theme = useTheme();

  useEffect(() => {
    loadFavoriteCities();
  }, []);

  const loadFavoriteCities = async () => {
    const cities = await weatherStorage.getFavoriteCities();
    setFavoriteCities(cities);
    
    // Load cached weather for each favorite city
    const weatherData = {};
    for (const city of cities) {
      const cached = await weatherStorage.getCachedWeatherData(city);
      if (cached) {
        weatherData[city] = cached.weather;
      }
    }
    setCachedWeather(weatherData);
  };

  const removeFavorite = async (city) => {
    Alert.alert(
      'Remove Favorite',
      `Remove ${city} from favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await weatherStorage.removeFavoriteCity(city);
            loadFavoriteCities();
          },
        },
      ]
    );
  };

  const navigateToCity = (city) => {
    navigation.navigate('Home', { selectedCity: city });
  };

  const renderFavoriteItem = ({ item: city }) => (
    <TouchableOpacity
      style={[styles.cityItem, { backgroundColor: theme.colors.card }]}
      onPress={() => navigateToCity(city)}
      onLongPress={() => removeFavorite(city)}
    >
      <View style={styles.cityInfo}>
        <Text style={[styles.cityName, { color: theme.colors.text }]}>
          {city}
        </Text>
        {cachedWeather[city] && (
          <Text style={[styles.weatherInfo, { color: theme.colors.secondaryText }]}>
            {Math.round(cachedWeather[city].main.temp)}°C • {cachedWeather[city].weather[0].description}
          </Text>
        )}
      </View>
      <View style={styles.actions}>
        <Icon name="chevron-forward" size={20} color={theme.colors.secondaryText} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.colors.text }]}>Favorite Cities</Text>
        <View style={styles.placeholder} />
      </View>

      {favoriteCities.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name="heart-outline" size={64} color={theme.colors.secondaryText} />
          <Text style={[styles.emptyText, { color: theme.colors.secondaryText }]}>
            No favorite cities yet
          </Text>
          <Text style={[styles.emptySubtext, { color: theme.colors.secondaryText }]}>
            Add cities to your favorites for quick access
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteCities}
          renderItem={renderFavoriteItem}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  cityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  weatherInfo: {
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default FavoritesScreen;