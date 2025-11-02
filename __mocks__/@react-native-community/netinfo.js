module.exports = {
  addEventListener: (handler) => {
    // call handler once with connected = true
    setTimeout(() => handler({ isConnected: true, isInternetReachable: true }), 0);
    return { remove: () => {} };
  },
  fetch: () => Promise.resolve({ isConnected: true, isInternetReachable: true }),
  // For default import compatibility
  default: {
    addEventListener: (handler) => ({ remove: () => {} }),
    fetch: () => Promise.resolve({ isConnected: true, isInternetReachable: true }),
  },
};
