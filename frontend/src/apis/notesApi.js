import http from './http.js';

// Notes API endpoints
export const notesApi = {
  // Create note
  createNote: async (note) => {
    try {
      const response = await http.post('/notes', note);
      return response.data;
    } catch (error) {
      console.error('Create note error:', error);
      throw error;
    }
  },

  // Get notes
  getNotes: async (userId, filters = {}) => {
    try {
      const response = await http.get(`/notes/${userId}`, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Get notes error:', error);
      throw error;
    }
  },

  // Update note
  updateNote: async (noteId, updates) => {
    try {
      const response = await http.put(`/notes/${noteId}`, updates);
      return response.data;
    } catch (error) {
      console.error('Update note error:', error);
      throw error;
    }
  },

  // Delete note
  deleteNote: async (noteId) => {
    try {
      const response = await http.delete(`/notes/${noteId}`);
      return response.data;
    } catch (error) {
      console.error('Delete note error:', error);
      throw error;
    }
  },

  // Search notes
  searchNotes: async (userId, query) => {
    try {
      const response = await http.get(`/notes/search/${userId}?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      console.error('Search notes error:', error);
      throw error;
    }
  },

  // Summarize note
  summarizeNote: async (noteId) => {
    try {
      const response = await http.post(`/notes/${noteId}/summarize`);
      return response.data;
    } catch (error) {
      console.error('Summarize note error:', error);
      throw error;
    }
  },

  // Convert voice to text
  convertVoiceToText: async (audioFile) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioFile);
      const response = await http.post('/notes/voice-to-text', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Voice to text error:', error);
      throw error;
    }
  }
};
