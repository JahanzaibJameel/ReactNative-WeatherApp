module.exports = {
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  requestPermissions: jest.fn(() => Promise.resolve()),
  presentLocalNotification: jest.fn(),
  scheduleLocalNotification: jest.fn(),
  // default export
  default: {},
};
