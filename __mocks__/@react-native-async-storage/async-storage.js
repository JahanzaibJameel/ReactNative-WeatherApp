let store = {};
module.exports = {
  setItem: jest.fn((key, value) => {
    store[key] = value;
    return Promise.resolve(value);
  }),
  getItem: jest.fn((key) => Promise.resolve(store[key] || null)),
  removeItem: jest.fn((key) => {
    delete store[key];
    return Promise.resolve();
  }),
  clear: jest.fn(() => {
    store = {};
    return Promise.resolve();
  }),
  getAllKeys: jest.fn(() => Promise.resolve(Object.keys(store))),
  // default export
  default: {
    setItem: (key, value) => {
      store[key] = value;
      return Promise.resolve(value);
    },
    getItem: (key) => Promise.resolve(store[key] || null),
  },
};
