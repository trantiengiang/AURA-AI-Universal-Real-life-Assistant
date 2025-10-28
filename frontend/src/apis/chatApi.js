import http from './http.js';

// Chat API endpoints
export const chatApi = {
  // Send message
  sendMessage: async (message, conversationId = null) => {
    try {
      const response = await http.post('/chat/message', {
        message,
        conversation_id: conversationId
      });
      return response.data;
    } catch (error) {
      console.error('Send message error:', error);
      throw error;
    }
  },

  // Get conversations
  getConversations: async (userId) => {
    try {
      const response = await http.get(`/chat/conversations/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Get conversations error:', error);
      throw error;
    }
  },

  // Get conversation messages
  getConversationMessages: async (conversationId) => {
    try {
      const response = await http.get(`/chat/conversations/${conversationId}/messages`);
      return response.data;
    } catch (error) {
      console.error('Get conversation messages error:', error);
      throw error;
    }
  },

  // Create new conversation
  createConversation: async (title = 'New Conversation') => {
    try {
      const response = await http.post('/chat/conversations', { title });
      return response.data;
    } catch (error) {
      console.error('Create conversation error:', error);
      throw error;
    }
  },

  // Delete conversation
  deleteConversation: async (conversationId) => {
    try {
      const response = await http.delete(`/chat/conversations/${conversationId}`);
      return response.data;
    } catch (error) {
      console.error('Delete conversation error:', error);
      throw error;
    }
  },

  // Update conversation title
  updateConversationTitle: async (conversationId, title) => {
    try {
      const response = await http.put(`/chat/conversations/${conversationId}`, { title });
      return response.data;
    } catch (error) {
      console.error('Update conversation title error:', error);
      throw error;
    }
  },

  // Get AI suggestions
  getAISuggestions: async (context) => {
    try {
      const response = await http.post('/chat/suggestions', { context });
      return response.data;
    } catch (error) {
      console.error('Get AI suggestions error:', error);
      throw error;
    }
  },

  // Stream message (for real-time chat)
  streamMessage: async (message, conversationId = null, onChunk) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({
          message,
          conversation_id: conversationId
        })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              onChunk(data);
            } catch (e) {
              console.error('Error parsing chunk:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Stream message error:', error);
      throw error;
    }
  }
};
