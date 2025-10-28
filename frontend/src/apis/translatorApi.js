import http from './http.js';

// Translator API endpoints
export const translatorApi = {
  // Translate text
  translateText: async (text, sourceLang, targetLang) => {
    try {
      const response = await http.post('/translator/translate', {
        text,
        source_language: sourceLang,
        target_language: targetLang
      });
      return response.data;
    } catch (error) {
      console.error('Translation error:', error);
      throw error;
    }
  },

  // Get supported languages
  getSupportedLanguages: async () => {
    try {
      const response = await http.get('/translator/languages');
      return response.data;
    } catch (error) {
      console.error('Get languages error:', error);
      throw error;
    }
  },

  // Translate with voice
  translateWithVoice: async (audioFile, sourceLang, targetLang) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioFile);
      formData.append('source_language', sourceLang);
      formData.append('target_language', targetLang);
      
      const response = await http.post('/translator/voice-translate', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Voice translation error:', error);
      throw error;
    }
  },

  // Text to speech
  textToSpeech: async (text, language) => {
    try {
      const response = await http.post('/translator/text-to-speech', {
        text,
        language
      });
      return response.data;
    } catch (error) {
      console.error('Text to speech error:', error);
      throw error;
    }
  },

  // Get pronunciation guide
  getPronunciationGuide: async (text, language) => {
    try {
      const response = await http.post('/translator/pronunciation', {
        text,
        language
      });
      return response.data;
    } catch (error) {
      console.error('Pronunciation guide error:', error);
      throw error;
    }
  },

  // Save translation history
  saveTranslationHistory: async (translation) => {
    try {
      const response = await http.post('/translator/history', translation);
      return response.data;
    } catch (error) {
      console.error('Save translation history error:', error);
      throw error;
    }
  },

  // Get translation history
  getTranslationHistory: async (userId) => {
    try {
      const response = await http.get(`/translator/history/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Get translation history error:', error);
      throw error;
    }
  }
};
