module.exports = {
  preset: 'react-native',
  // Transform packages in node_modules that ship modern JS (ESM) so Jest can parse them
  transformIgnorePatterns: [
    "node_modules/(?!(react-native|@react-native|@react-navigation|@react-native-community|react-native-vector-icons|react-native-linear-gradient|react-native-geolocation-service|react-native-push-notification|react-native-chart-kit|react-native-maps|lottie-react-native)/)"
  ],
};
