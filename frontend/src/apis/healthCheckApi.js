import http from './http.js';

// Health check API
export const healthApi = {
  // Check API health
  checkHealth: async () => {
    try {
      const response = await http.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check error:', error);
      throw error;
    }
  },

  // Check specific service health
  checkServiceHealth: async (service) => {
    try {
      const response = await http.get(`/health/${service}`);
      return response.data;
    } catch (error) {
      console.error(`Health check for ${service} error:`, error);
      throw error;
    }
  },

  // Get system status
  getSystemStatus: async () => {
    try {
      const response = await http.get('/health/status');
      return response.data;
    } catch (error) {
      console.error('Get system status error:', error);
      throw error;
    }
  }
};
