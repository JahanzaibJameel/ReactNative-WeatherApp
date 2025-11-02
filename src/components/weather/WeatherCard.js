import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../contexts/ThemeContext';

const WeatherCard = ({ title, value, icon, style }) => {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card }, style]}>
      <Icon name={icon} size={24} color="#4A90E2" />
      <Text style={[styles.value, { color: theme.colors.text }]}>{value}</Text>
      <Text style={[styles.title, { color: theme.colors.secondaryText }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  title: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default WeatherCard;