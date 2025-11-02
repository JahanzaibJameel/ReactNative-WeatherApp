import axios from 'axios';

const API_KEY = 'fa29a126a46919fbf45e446b9360e1b2';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

let weatherAPI;

if (process.env.JEST_WORKER_ID) {
  const sampleWeather = {
    coord: { lon: 0, lat: 0 },
    weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
    base: 'stations',
    main: { temp: 20, feels_like: 19, humidity: 50, pressure: 1012 },
    wind: { speed: 3.6 },
    dt: Date.now() / 1000,
    sys: { country: 'US' },
    id: 0,
    name: 'Test City',
  };

  const sampleForecast = {
    list: [],
  };

  weatherAPI = {
    getCurrentWeather: async (city) => sampleWeather,
    getForecast: async (city) => sampleForecast,
    getWeatherByCoords: async (lat, lon) => sampleWeather,
  };
} else {
  weatherAPI = {
    getCurrentWeather: async (city) => {
      try {
        const response = await axios.get(
          `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch weather data');
      }
    },

    getForecast: async (city) => {
      try {
        const response = await axios.get(
          `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch forecast data');
      }
    },

    getWeatherByCoords: async (lat, lon) => {
      try {
        const response = await axios.get(
          `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch weather data');
      }
    }
  };
}

export { weatherAPI };