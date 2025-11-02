import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

const WeatherStats = ({ weatherData }) => {
  const theme = useTheme();

  const stats = [
    { label: 'Humidity', value: `${weatherData.main.humidity}%` },
    { label: 'Wind', value: `${weatherData.wind.speed} m/s` },
    { label: 'Feels Like', value: `${Math.round(weatherData.main.feels_like)}°` },
    { label: 'Visibility', value: `${(weatherData.visibility / 1000).toFixed(1)} km` },
  ];

  return (
    <View style={styles.container}>
      {stats.map((stat, index) => (
        <View key={stat.label} style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {stat.value}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.secondaryText }]}>
            {stat.label}
          </Text>
          {index < stats.length - 1 && <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  divider: {
    position: 'absolute',
    right: 0,
    top: '25%',
    bottom: '25%',
    width: 1,
  },
});

export default WeatherStats;