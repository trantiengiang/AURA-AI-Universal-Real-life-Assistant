import http from './http.js';

// Finance API endpoints
export const financeApi = {
  // Add transaction
  addTransaction: async (transaction) => {
    try {
      const response = await http.post('/finance/transactions', transaction);
      return response.data;
    } catch (error) {
      console.error('Add transaction error:', error);
      throw error;
    }
  },

  // Get transactions
  getTransactions: async (userId, filters = {}) => {
    try {
      const response = await http.get(`/finance/transactions/${userId}`, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Get transactions error:', error);
      throw error;
    }
  },

  // Get spending analysis
  getSpendingAnalysis: async (userId, period = '30d') => {
    try {
      const response = await http.get(`/finance/analysis/${userId}?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Spending analysis error:', error);
      throw error;
    }
  },

  // Get budget recommendations
  getBudgetRecommendations: async (userId) => {
    try {
      const response = await http.get(`/finance/budget-recommendations/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Budget recommendations error:', error);
      throw error;
    }
  },

  // Set monthly budget
  setMonthlyBudget: async (userId, budget) => {
    try {
      const response = await http.post(`/finance/budget/${userId}`, { budget });
      return response.data;
    } catch (error) {
      console.error('Set budget error:', error);
      throw error;
    }
  },

  // Get financial insights
  getFinancialInsights: async (userId) => {
    try {
      const response = await http.get(`/finance/insights/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Financial insights error:', error);
      throw error;
    }
  },

  // Get spending trends
  getSpendingTrends: async (userId, period = '12m') => {
    try {
      const response = await http.get(`/finance/trends/${userId}?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Spending trends error:', error);
      throw error;
    }
  }
};
