import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: {
      background: isDarkMode ? '#0F0F0F' : '#FFFFFF',
      text: isDarkMode ? '#FFFFFF' : '#333333',
      secondaryText: isDarkMode ? '#CCCCCC' : '#666666',
      card: isDarkMode ? '#1A1A1A' : '#F8F9FA',
      border: isDarkMode ? '#333333' : '#E0E0E0',
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};