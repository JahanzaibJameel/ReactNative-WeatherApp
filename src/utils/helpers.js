export const formatTemperature = (temp) => {
  return `${Math.round(temp)}°`;
};

export const getWeatherIcon = (iconCode) => {
  const iconMap = {
    '01d': 'sunny',
    '01n': 'moon',
    '02d': 'partly-sunny',
    '02n': 'cloudy-night',
    '03d': 'cloud',
    '03n': 'cloud',
    '04d': 'cloudy',
    '04n': 'cloudy',
    '09d': 'rainy',
    '09n': 'rainy',
    '10d': 'rainy',
    '10n': 'rainy',
    '11d': 'thunderstorm',
    '11n': 'thunderstorm',
    '13d': 'snow',
    '13n': 'snow',
    '50d': 'water',
    '50n': 'water',
  };
  return iconMap[iconCode] || 'partly-sunny';
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
};

export const getBackgroundGradient = (weatherCode, isDay = true) => {
  const gradients = {
    clear: isDay ? ['#4DA0B0', '#D39D38'] : ['#1A2980', '#26D0CE'],
    clouds: ['#757F9A', '#D7DDE8'],
    rain: ['#3a7bd5', '#00d2ff'],
    snow: ['#8E9EAB', '#EEF2F3'],
    thunderstorm: ['#0F2027', '#203A43', '#2C5364'],
    default: ['#667eea', '#764ba2'],
  };

  if (weatherCode === 800) return gradients.clear;
  if (weatherCode >= 200 && weatherCode < 300) return gradients.thunderstorm;
  if (weatherCode >= 300 && weatherCode < 600) return gradients.rain;
  if (weatherCode >= 600 && weatherCode < 700) return gradients.snow;
  if (weatherCode >= 801 && weatherCode < 900) return gradients.clouds;
  
  return gradients.default;
};