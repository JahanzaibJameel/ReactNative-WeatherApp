import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { useTheme } from '../../contexts/ThemeContext';

const { width } = Dimensions.get('window');

const WeatherCharts = ({ forecastData }) => {
  const theme = useTheme();

  if (!forecastData || !forecastData.list) {
    return null;
  }

  const hourlyData = forecastData.list.slice(0, 8);
  const dailyData = forecastData.list.filter((item, index) => index % 8 === 0).slice(0, 5);

  const chartConfig = {
    backgroundGradientFrom: theme.colors.card,
    backgroundGradientTo: theme.colors.card,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(74, 144, 226, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(${theme.isDarkMode ? '255,255,255' : '0,0,0'}, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#4A90E2',
    },
  };

  const temperatureData = {
    labels: hourlyData.map((item, index) => 
      new Date(item.dt * 1000).getHours() + 'h'
    ),
    datasets: [
      {
        data: hourlyData.map(item => Math.round(item.main.temp)),
        color: (opacity = 1) => `rgba(74, 144, 226, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const precipitationData = {
    labels: dailyData.map((item, index) => {
      const date = new Date(item.dt * 1000);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }),
    datasets: [
      {
        data: dailyData.map(item => item.pop * 100), // Probability of precipitation
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        24-Hour Temperature
      </Text>
      <LineChart
        data={temperatureData}
        width={width - 40}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        withVerticalLines={false}
        withHorizontalLines={false}
        withShadow={false}
      />

      <Text style={[styles.title, styles.titleSpacing, { color: theme.colors.text }]}>
        5-Day Precipitation Chance
      </Text>
      <BarChart
        data={precipitationData}
        width={width - 40}
        height={220}
        chartConfig={{
          ...chartConfig,
          color: (opacity = 1) => `rgba(65, 105, 225, ${opacity})`,
        }}
        style={styles.chart}
        showValuesOnTopOfBars
        withCustomBarColorFromData
        flatColor
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  titleSpacing: {
    marginTop: 30,
  },
  chart: {
    borderRadius: 16,
    paddingRight: 0,
  },
});

export default WeatherCharts;