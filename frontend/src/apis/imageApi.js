import http from './http.js';

// Image API endpoints
export const imageApi = {
  // Generate image
  generateImage: async (prompt, style = 'realistic', options = {}) => {
    try {
      const response = await http.post('/image/generate', {
        prompt,
        style,
        ...options
      });
      return response.data;
    } catch (error) {
      console.error('Image generation error:', error);
      throw error;
    }
  },

  // Get image styles
  getImageStyles: async () => {
    try {
      const response = await http.get('/image/styles');
      return response.data;
    } catch (error) {
      console.error('Get image styles error:', error);
      throw error;
    }
  },

  // Enhance image prompt
  enhancePrompt: async (prompt) => {
    try {
      const response = await http.post('/image/enhance-prompt', { prompt });
      return response.data;
    } catch (error) {
      console.error('Enhance prompt error:', error);
      throw error;
    }
  },

  // Save generated image
  saveGeneratedImage: async (imageData) => {
    try {
      const response = await http.post('/image/save', imageData);
      return response.data;
    } catch (error) {
      console.error('Save image error:', error);
      throw error;
    }
  },

  // Get user's generated images
  getUserImages: async (userId) => {
    try {
      const response = await http.get(`/image/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Get user images error:', error);
      throw error;
    }
  },

  // Delete image
  deleteImage: async (imageId) => {
    try {
      const response = await http.delete(`/image/${imageId}`);
      return response.data;
    } catch (error) {
      console.error('Delete image error:', error);
      throw error;
    }
  },

  // Get image generation status
  getGenerationStatus: async (taskId) => {
    try {
      const response = await http.get(`/image/status/${taskId}`);
      return response.data;
    } catch (error) {
      console.error('Get generation status error:', error);
      throw error;
    }
  }
};
