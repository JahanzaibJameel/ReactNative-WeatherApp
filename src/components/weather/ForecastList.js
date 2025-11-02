import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../contexts/ThemeContext';
import { formatTemperature, getWeatherIcon, formatTime } from '../../utils/helpers';

const ForecastList = ({ forecastData }) => {
  const theme = useTheme();

  const hourlyForecast = forecastData.list.slice(0, 8);

  const renderForecastItem = ({ item }) => (
    <View style={[styles.forecastItem, { backgroundColor: theme.colors.card }]}>
      <Text style={[styles.time, { color: theme.colors.text }]}>
        {formatTime(item.dt)}
      </Text>
      <Icon 
        name={getWeatherIcon(item.weather[0].icon)} 
        size={30} 
        color="#4A90E2" 
      />
      <Text style={[styles.temp, { color: theme.colors.text }]}>
        {formatTemperature(item.main.temp)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Hourly Forecast</Text>
      <FlatList
        data={hourlyForecast}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderForecastItem}
        keyExtractor={(item) => item.dt.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  listContent: {
    paddingRight: 20,
  },
  forecastItem: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    marginRight: 12,
    minWidth: 80,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  time: {
    fontSize: 12,
    marginBottom: 8,
  },
  temp: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
});

export default ForecastList;