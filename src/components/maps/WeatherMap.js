import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useTheme } from '../../contexts/ThemeContext';

const WeatherMap = ({ weatherData, currentLocation, onRegionChange }) => {
  const theme = useTheme();

  if (!currentLocation || !weatherData) {
    return null;
  }

  const region = {
    latitude: currentLocation.latitude,
    longitude: currentLocation.longitude,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  };

  const getTemperatureColor = (temp) => {
    if (temp < 0) return '#4A90E2'; // Cold - Blue
    if (temp < 10) return '#87CEEB'; // Cool - Light Blue
    if (temp < 20) return '#32CD32'; // Mild - Green
    if (temp < 30) return '#FFA500'; // Warm - Orange
    return '#FF4500'; // Hot - Red
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={region}
        onRegionChangeComplete={onRegionChange}
        customMapStyle={theme.isDarkMode ? darkMapStyle : lightMapStyle}
      >
        <Marker
          coordinate={currentLocation}
          title="Your Location"
          description={`${Math.round(weatherData.main.temp)}°C, ${weatherData.weather[0].description}`}
        >
          <View style={[styles.marker, { backgroundColor: getTemperatureColor(weatherData.main.temp) }]}>
            <Text style={styles.markerText}>
              {Math.round(weatherData.main.temp)}°
            </Text>
          </View>
        </Marker>
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 250,
    margin: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  marker: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

const darkMapStyle = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#242f3e' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#746855' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#242f3e' }],
  },
];

const lightMapStyle = [];

export default WeatherMap;