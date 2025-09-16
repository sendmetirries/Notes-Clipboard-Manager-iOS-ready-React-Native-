const CloudSyncService = {
  syncToProvider(provider, data) {
    return new Promise(resolve => {
      setTimeout(() => {
        console.log(`Synced to ${provider}:`, data);
        resolve(true);
      }, 500);
    });
  },
  fetchFromProvider(provider) {
    return new Promise(resolve => setTimeout(() => resolve([]), 500));
  }
};

export default CloudSyncService;