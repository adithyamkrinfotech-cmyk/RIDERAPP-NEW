const apiClient = {
  get: async (url, config = {}) => {
    throw new Error('apiClient.get not implemented');
  },
  post: async (url, data = {}, config = {}) => {
    throw new Error('apiClient.post not implemented');
  },
  put: async (url, data = {}, config = {}) => {
    throw new Error('apiClient.put not implemented');
  },
  delete: async (url, config = {}) => {
    throw new Error('apiClient.delete not implemented');
  },
};

export default apiClient;
