import PushNotification from 'react-native-push-notification';

// Skip native setup while running tests to avoid native module side-effects
if (process.env.JEST_WORKER_ID) {
  const noop = () => {};
  module.exports = {
    scheduleWeatherAlert: noop,
    scheduleDailyWeather: noop,
    cancelAllNotifications: noop,
  };
} else {
  class NotificationService {
    constructor() {
      this.configure();
    }

    configure = () => {
      PushNotification.configure({
        onRegister: function (token) {
          console.log('TOKEN:', token);
        },
        onNotification: function (notification) {
          console.log('NOTIFICATION:', notification);
          notification.finish(PushNotification.FINISH_RESULT_DELIVERED);
        },
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },
        popInitialNotification: true,
        requestPermissions: true,
      });

      PushNotification.createChannel(
        {
          channelId: 'weather-alerts',
          channelName: 'Weather Alerts',
          channelDescription: 'Notifications for important weather updates',
          soundName: 'default',
          importance: 4,
          vibrate: true,
        },
        (created) => console.log(`createChannel returned '${created}'`)
      );
    };

    scheduleWeatherAlert = (weatherData) => {
      const { temp, weather } = weatherData.main;
      const condition = weather[0].main;

      let alertMessage = '';
      
      if (temp > 35) {
        alertMessage = '🔥 Extreme Heat Alert! Stay hydrated.';
      } else if (temp < 0) {
        alertMessage = '❄️ Freezing Temperatures! Dress warmly.';
      } else if (condition === 'Rain') {
        alertMessage = '🌧️ Rain Alert! Don\'t forget your umbrella.';
      } else if (condition === 'Snow') {
        alertMessage = '❄️ Snow Alert! Drive safely.';
      } else if (condition === 'Thunderstorm') {
        alertMessage = '⚡ Thunderstorm Alert! Stay indoors.';
      }

      if (alertMessage) {
        PushNotification.localNotification({
          channelId: 'weather-alerts',
          title: 'Weather Alert',
          message: alertMessage,
          playSound: true,
          soundName: 'default',
        });
      }
    };

    scheduleDailyWeather = (weatherData) => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(8, 0, 0, 0); // 8 AM daily

      PushNotification.localNotificationSchedule({
        channelId: 'weather-alerts',
        title: 'Daily Weather Update',
        message: `Today: ${Math.round(weatherData.main.temp)}°C, ${weatherData.weather[0].description}`,
        date: tomorrow,
        repeatType: 'day',
        playSound: true,
        soundName: 'default',
      });
    };

    cancelAllNotifications = () => {
      PushNotification.cancelAllLocalNotifications();
    };
  }

  module.exports = new NotificationService();
}