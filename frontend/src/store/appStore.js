import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// User data interface
const userData = {
  id: null,
  name: '',
  email: '',
  avatar: '',
  preferences: {
    theme: 'light',
    language: 'vi',
    notifications: true
  }
};

// Health records interface
const healthRecords = {
  records: [],
  currentMetrics: {
    weight: 0,
    height: 0,
    bloodPressure: { systolic: 0, diastolic: 0 },
    heartRate: 0,
    temperature: 0,
    lastUpdated: null
  },
  analysis: null
};

// Finance records interface
const financeRecords = {
  transactions: [],
  categories: [
    { id: 1, name: 'Ăn uống', color: '#EF4444' },
    { id: 2, name: 'Giao thông', color: '#3B82F6' },
    { id: 3, name: 'Mua sắm', color: '#10B981' },
    { id: 4, name: 'Giải trí', color: '#F59E0B' },
    { id: 5, name: 'Y tế', color: '#8B5CF6' },
    { id: 6, name: 'Khác', color: '#6B7280' }
  ],
  monthlyBudget: 0,
  currentSpending: 0
};

// Notes interface
const notesData = {
  notes: [],
  categories: ['Công việc', 'Cá nhân', 'Học tập', 'Sức khỏe', 'Tài chính'],
  searchQuery: '',
  selectedCategory: 'all'
};

// App settings interface
const appSettings = {
  theme: 'light',
  language: 'vi',
  sidebarCollapsed: false,
  notifications: true,
  autoSave: true
};

// Chat interface
const chatData = {
  conversations: [],
  currentConversation: null,
  messages: [],
  isTyping: false,
  isLoading: false
};

// Translator interface
const translatorData = {
  sourceLanguage: 'vi',
  targetLanguage: 'en',
  translationHistory: [],
  voiceEnabled: false
};

// Image creator interface
const imageData = {
  generatedImages: [],
  currentPrompt: '',
  selectedStyle: 'realistic',
  styles: [
    { id: 'realistic', name: 'Realistic', description: 'Ảnh thực tế' },
    { id: 'anime', name: 'Anime', description: 'Phong cách anime' },
    { id: 'flat', name: 'Flat Design', description: 'Thiết kế phẳng' },
    { id: 'artistic', name: 'Artistic', description: 'Nghệ thuật' }
  ]
};

// Demo data initialization
const initializeDemoData = () => {
  const demoNotes = [
    {
      id: 1,
      title: 'Mục tiêu năm 2024',
      content: '1. Học thêm một ngôn ngữ mới\n2. Tập thể dục đều đặn\n3. Đọc ít nhất 12 cuốn sách\n4. Tiết kiệm được 100 triệu',
      category: 'Cá nhân',
      tags: ['mục tiêu', '2024'],
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 2,
      title: 'Công thức nấu ăn',
      content: 'Phở bò:\n- Bánh phở: 200g\n- Thịt bò: 150g\n- Hành tây: 1 củ\n- Gừng: 1 nhánh\n- Nước dùng: 1 lít',
      category: 'Cá nhân',
      tags: ['nấu ăn', 'phở'],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10')
    }
  ];

  const demoTranslations = [
    {
      id: 1,
      sourceText: 'Xin chào',
      translatedText: 'Hello',
      sourceLanguage: 'vi',
      targetLanguage: 'en',
      timestamp: new Date('2024-01-15T14:30:00')
    },
    {
      id: 2,
      sourceText: 'Cảm ơn bạn',
      translatedText: 'Thank you',
      sourceLanguage: 'vi',
      targetLanguage: 'en',
      timestamp: new Date('2024-01-15T15:00:00')
    }
  ];

  const demoImages = [
    {
      id: 1,
      prompt: 'A cute cat sitting on green grass',
      style: 'realistic',
      imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop',
      createdAt: new Date('2024-01-15T12:00:00')
    }
  ];

  const demoTransactions = [
    {
      id: 1,
      amount: 50000,
      description: 'Cà phê sáng',
      category: 'Ăn uống',
      type: 'expense',
      date: '2024-01-15',
      timestamp: new Date('2024-01-15T08:30:00')
    },
    {
      id: 2,
      amount: 150000,
      description: 'Xăng xe',
      category: 'Giao thông',
      type: 'expense',
      date: '2024-01-15',
      timestamp: new Date('2024-01-15T10:00:00')
    },
    {
      id: 3,
      amount: 15000000,
      description: 'Lương tháng 1',
      category: 'Thu nhập',
      type: 'income',
      date: '2024-01-01',
      timestamp: new Date('2024-01-01T09:00:00')
    }
  ];

  const demoHealthMetrics = {
    weight: 70,
    height: 175,
    bloodPressure: { systolic: 120, diastolic: 80 },
    heartRate: 72,
    temperature: 36.5,
    lastUpdated: new Date('2024-01-15')
  };

  return {
    notesData: { ...notesData, notes: demoNotes },
    translatorData: { ...translatorData, translationHistory: demoTranslations },
    imageData: { ...imageData, generatedImages: demoImages },
    financeRecords: { ...financeRecords, transactions: demoTransactions, monthlyBudget: 10000000 },
    healthRecords: { ...healthRecords, currentMetrics: demoHealthMetrics }
  };
};

export const useAppStore = create(
  persist(
    (set, get) => ({
      // User data
      userData,
      setUserData: (data) => set((state) => {
        const demoData = initializeDemoData();
        return { 
          userData: { ...state.userData, ...data },
          ...demoData
        };
      }),
      clearUserData: () => set({ userData }),

      // Health records
      healthRecords,
      addHealthRecord: (record) => set((state) => ({
        healthRecords: {
          ...state.healthRecords,
          records: [...state.healthRecords.records, record]
        }
      })),
      updateHealthMetrics: (metrics) => set((state) => ({
        healthRecords: {
          ...state.healthRecords,
          currentMetrics: { ...state.healthRecords.currentMetrics, ...metrics }
        }
      })),
      setHealthAnalysis: (analysis) => set((state) => ({
        healthRecords: {
          ...state.healthRecords,
          analysis
        }
      })),

      // Finance records
      financeRecords,
      addTransaction: (transaction) => set((state) => ({
        financeRecords: {
          ...state.financeRecords,
          transactions: [...state.financeRecords.transactions, transaction]
        }
      })),
      updateBudget: (budget) => set((state) => ({
        financeRecords: {
          ...state.financeRecords,
          monthlyBudget: budget
        }
      })),
      addCategory: (category) => set((state) => ({
        financeRecords: {
          ...state.financeRecords,
          categories: [...state.financeRecords.categories, category]
        }
      })),

      // Notes
      notesData,
      addNote: (note) => set((state) => ({
        notesData: {
          ...state.notesData,
          notes: [...state.notesData.notes, note]
        }
      })),
      updateNote: (id, updates) => set((state) => ({
        notesData: {
          ...state.notesData,
          notes: state.notesData.notes.map(note => 
            note.id === id ? { ...note, ...updates } : note
          )
        }
      })),
      deleteNote: (id) => set((state) => ({
        notesData: {
          ...state.notesData,
          notes: state.notesData.notes.filter(note => note.id !== id)
        }
      })),
      setSearchQuery: (query) => set((state) => ({
        notesData: {
          ...state.notesData,
          searchQuery: query
        }
      })),

      // App settings
      appSettings,
      updateSettings: (settings) => set((state) => ({
        appSettings: { ...state.appSettings, ...settings }
      })),
      setLanguage: (language) => set((state) => ({
        appSettings: { ...state.appSettings, language }
      })),
      toggleSidebar: () => set((state) => ({
        appSettings: {
          ...state.appSettings,
          sidebarCollapsed: !state.appSettings.sidebarCollapsed
        }
      })),
      toggleTheme: () => set((state) => ({
        appSettings: {
          ...state.appSettings,
          theme: state.appSettings.theme === 'light' ? 'dark' : 'light'
        }
      })),

      // Chat
      chatData,
      addMessage: (message) => set((state) => ({
        chatData: {
          ...state.chatData,
          messages: [...state.chatData.messages, message]
        }
      })),
      setTyping: (isTyping) => set((state) => ({
        chatData: {
          ...state.chatData,
          isTyping
        }
      })),
      setLoading: (isLoading) => set((state) => ({
        chatData: {
          ...state.chatData,
          isLoading
        }
      })),
      clearMessages: () => set((state) => ({
        chatData: {
          ...state.chatData,
          messages: []
        }
      })),

      // Translator
      translatorData,
      setLanguages: (source, target) => set((state) => ({
        translatorData: {
          ...state.translatorData,
          sourceLanguage: source,
          targetLanguage: target
        }
      })),
      addTranslation: (translation) => set((state) => ({
        translatorData: {
          ...state.translatorData,
          translationHistory: [...state.translatorData.translationHistory, translation]
        }
      })),
      toggleVoice: () => set((state) => ({
        translatorData: {
          ...state.translatorData,
          voiceEnabled: !state.translatorData.voiceEnabled
        }
      })),

      // Image creator
      imageData,
      addGeneratedImage: (image) => set((state) => ({
        imageData: {
          ...state.imageData,
          generatedImages: [...state.imageData.generatedImages, image]
        }
      })),
      setCurrentPrompt: (prompt) => set((state) => ({
        imageData: {
          ...state.imageData,
          currentPrompt: prompt
        }
      })),
      setSelectedStyle: (style) => set((state) => ({
        imageData: {
          ...state.imageData,
          selectedStyle: style
        }
      })),

      // Utility functions
      resetAll: () => set({
        userData,
        healthRecords,
        financeRecords,
        notesData,
        appSettings,
        chatData,
        translatorData,
        imageData
      })
    }),
    {
      name: 'aura-storage',
      partialize: (state) => ({
        userData: state.userData,
        appSettings: state.appSettings,
        healthRecords: state.healthRecords,
        financeRecords: state.financeRecords,
        notesData: state.notesData,
        translatorData: state.translatorData,
        imageData: state.imageData
      })
    }
  )
);