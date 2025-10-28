import http from './http.js';

// Health API endpoints
export const healthApi = {
  // Analyze health metrics
  analyzeHealth: async (data) => {
    try {
      const response = await http.post('/health/analyze', data);
      return response.data;
    } catch (error) {
      console.error('Health analysis error:', error);
      throw error;
    }
  },

  // Get health recommendations
  getRecommendations: async (metrics) => {
    try {
      const response = await http.post('/health/recommendations', metrics);
      return response.data;
    } catch (error) {
      console.error('Health recommendations error:', error);
      throw error;
    }
  },

  // Save health record
  saveHealthRecord: async (record) => {
    try {
      const response = await http.post('/health/records', record);
      return response.data;
    } catch (error) {
      console.error('Save health record error:', error);
      throw error;
    }
  },

  // Get health history
  getHealthHistory: async (userId) => {
    try {
      const response = await http.get(`/health/history/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Get health history error:', error);
      throw error;
    }
  },

  // Get health trends
  getHealthTrends: async (userId, period = '30d') => {
    try {
      const response = await http.get(`/health/trends/${userId}?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Get health trends error:', error);
      throw error;
    }
  }
};
