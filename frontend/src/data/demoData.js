// Demo data for development and testing
export const demoData = {
  user: {
    id: 1,
    name: 'Giang',
    email: 'giang@aura.com',
    avatar: '',
    preferences: {
      theme: 'light',
      language: 'vi',
      notifications: true
    }
  },

  healthRecords: {
    records: [
      {
        id: 1,
        weight: 70,
        height: 175,
        bloodPressure: { systolic: 120, diastolic: 80 },
        heartRate: 72,
        temperature: 36.5,
        timestamp: new Date('2024-01-15'),
        notes: 'Cảm thấy khỏe mạnh'
      },
      {
        id: 2,
        weight: 70.2,
        height: 175,
        bloodPressure: { systolic: 118, diastolic: 78 },
        heartRate: 75,
        temperature: 36.3,
        timestamp: new Date('2024-01-14'),
        notes: 'Tập thể dục nhẹ'
      }
    ],
    currentMetrics: {
      weight: 70,
      height: 175,
      bloodPressure: { systolic: 120, diastolic: 80 },
      heartRate: 72,
      temperature: 36.5,
      lastUpdated: new Date('2024-01-15')
    },
    analysis: {
      summary: 'Chỉ số sức khỏe của bạn đang ở mức tốt. BMI trong khoảng bình thường, huyết áp ổn định.',
      positivePoints: [
        'BMI trong khoảng bình thường (22.9)',
        'Huyết áp ổn định',
        'Nhịp tim bình thường',
        'Nhiệt độ cơ thể khỏe mạnh'
      ],
      warnings: [
        'Cần duy trì chế độ ăn uống lành mạnh',
        'Tăng cường tập thể dục đều đặn'
      ],
      recommendations: [
        'Uống đủ nước mỗi ngày (2-2.5 lít)',
        'Tập thể dục ít nhất 30 phút/ngày',
        'Ngủ đủ 7-8 tiếng/đêm',
        'Kiểm tra sức khỏe định kỳ'
      ]
    }
  },

  financeRecords: {
    transactions: [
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
      },
      {
        id: 4,
        amount: 200000,
        description: 'Mua sắm online',
        category: 'Mua sắm',
        type: 'expense',
        date: '2024-01-14',
        timestamp: new Date('2024-01-14T20:00:00')
      }
    ],
    categories: [
      { id: 1, name: 'Ăn uống', color: '#EF4444' },
      { id: 2, name: 'Giao thông', color: '#3B82F6' },
      { id: 3, name: 'Mua sắm', color: '#10B981' },
      { id: 4, name: 'Giải trí', color: '#F59E0B' },
      { id: 5, name: 'Y tế', color: '#8B5CF6' },
      { id: 6, name: 'Khác', color: '#6B7280' }
    ],
    monthlyBudget: 10000000,
    currentSpending: 5000000
  },

  notes: [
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
    },
    {
      id: 3,
      title: 'Meeting notes - Project AURA',
      content: 'Cuộc họp ngày 15/01:\n- Hoàn thành frontend design\n- Test API integration\n- Deploy staging environment\n- Review code với team',
      category: 'Công việc',
      tags: ['meeting', 'project', 'aura'],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    }
  ],

  translations: [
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
    },
    {
      id: 3,
      sourceText: 'Tôi muốn học tiếng Anh',
      translatedText: 'I want to learn English',
      sourceLanguage: 'vi',
      targetLanguage: 'en',
      timestamp: new Date('2024-01-14T16:00:00')
    }
  ],

  images: [
    {
      id: 1,
      prompt: 'A cute cat sitting on green grass',
      style: 'realistic',
      imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop',
      createdAt: new Date('2024-01-15T12:00:00')
    },
    {
      id: 2,
      prompt: 'Beautiful sunset over mountains',
      style: 'artistic',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      createdAt: new Date('2024-01-14T18:00:00')
    }
  ],

  chatMessages: [
    {
      id: 1,
      text: 'Xin chào! Tôi có thể giúp gì cho bạn hôm nay?',
      sender: 'ai',
      timestamp: new Date('2024-01-15T09:00:00')
    },
    {
      id: 2,
      text: 'Tôi muốn kiểm tra sức khỏe của mình',
      sender: 'user',
      timestamp: new Date('2024-01-15T09:01:00')
    },
    {
      id: 3,
      text: 'Tôi có thể giúp bạn phân tích các chỉ số sức khỏe. Bạn có thể nhập cân nặng, chiều cao, huyết áp và các chỉ số khác vào phần Health Advisor.',
      sender: 'ai',
      timestamp: new Date('2024-01-15T09:01:30')
    }
  ]
};

// Initialize demo data
export const initializeDemoData = () => {
  const store = useAppStore.getState();
  
  // Set user data
  store.setUserData(demoData.user);
  
  // Set health records
  demoData.healthRecords.records.forEach(record => {
    store.addHealthRecord(record);
  });
  store.updateHealthMetrics(demoData.healthRecords.currentMetrics);
  store.setHealthAnalysis(demoData.healthRecords.analysis);
  
  // Set finance records
  demoData.financeRecords.transactions.forEach(transaction => {
    store.addTransaction(transaction);
  });
  store.updateBudget(demoData.financeRecords.monthlyBudget);
  
  // Set notes
  demoData.notes.forEach(note => {
    store.addNote(note);
  });
  
  // Set translations
  demoData.translations.forEach(translation => {
    store.addTranslation(translation);
  });
  
  // Set images
  demoData.images.forEach(image => {
    store.addGeneratedImage(image);
  });
  
  // Set chat messages
  demoData.chatMessages.forEach(message => {
    store.addMessage(message);
  });
};
