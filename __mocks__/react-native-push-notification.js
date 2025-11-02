module.exports = {
  configure: jest.fn(),
  createChannel: jest.fn((channel, callback) => callback && callback(true)),
  localNotification: jest.fn(),
  localNotificationSchedule: jest.fn(),
  cancelAllLocalNotifications: jest.fn(),
  subscribe: jest.fn(),
  default: {
    configure: jest.fn(),
    createChannel: jest.fn((channel, callback) => callback && callback(true)),
    localNotification: jest.fn(),
  },
};
