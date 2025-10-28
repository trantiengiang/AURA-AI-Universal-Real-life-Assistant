import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  DollarSign, 
  StickyNote, 
  Languages, 
  Image, 
  MessageCircle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Activity,
  Zap
} from 'lucide-react';
import { useAppStore } from '../store/appStore.js';
import { useTranslation } from '../utils/translations.js';

const DashboardHome = () => {
  const { userData, healthRecords, financeRecords, notesData, translatorData, imageData, appSettings } = useAppStore();
  const { language } = appSettings;
  const t = useTranslation(language);
  const [greeting, setGreeting] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Chào buổi sáng');
    } else if (hour < 18) {
      setGreeting('Chào buổi chiều');
    } else {
      setGreeting('Chào buổi tối');
    }

    // Typing animation
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  }, []);

  // Calculate stats
  const totalExpenses = financeRecords.transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = financeRecords.transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const recentNotes = notesData.notes.slice(0, 3);
  const recentTranslations = translatorData.translationHistory.slice(0, 3);
  const recentImages = imageData.generatedImages.slice(0, 3);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('vi-VN', {
      month: 'short',
      day: 'numeric'
    });
  };

  const quickActions = [
    {
      title: 'Chat với AI',
      description: 'Hỏi đáp thông minh',
      icon: MessageCircle,
      color: 'bg-green-500',
      link: '/chat'
    },
    {
      title: 'Phân tích sức khỏe',
      description: 'Theo dõi chỉ số',
      icon: Heart,
      color: 'bg-red-500',
      link: '/health'
    },
    {
      title: 'Quản lý tài chính',
      description: 'Chi tiêu thông minh',
      icon: DollarSign,
      color: 'bg-emerald-500',
      link: '/finance'
    },
    {
      title: 'Ghi chú thông minh',
      description: 'Lưu trữ ý tưởng',
      icon: StickyNote,
      color: 'bg-yellow-500',
      link: '/notes'
    },
    {
      title: 'Dịch thuật',
      description: 'Đa ngôn ngữ',
      icon: Languages,
      color: 'bg-purple-500',
      link: '/translator'
    },
    {
      title: 'Tạo ảnh AI',
      description: 'Sáng tạo nghệ thuật',
      icon: Image,
      color: 'bg-pink-500',
      link: '/image'
    }
  ];

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl md:rounded-2xl p-6 md:p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {greeting}, {userData.name || 'Giang'}! 👋
            </h1>
            <p className="text-blue-100 text-base md:text-lg mb-4">
              Hôm nay bạn muốn tôi giúp gì?
            </p>
            {isTyping && (
              <div className="flex items-center space-x-1">
                <span className="text-blue-100 text-sm md:text-base">AI đang suy nghĩ</span>
                <div className="flex space-x-1">
                  <div className="typing-animation bg-white"></div>
                  <div className="typing-animation bg-white"></div>
                  <div className="typing-animation bg-white"></div>
                </div>
              </div>
            )}
          </div>
          <div className="hidden md:block ml-4">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs md:text-sm font-medium text-gray-600">Số dư hiện tại</p>
              <p className={`text-lg md:text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(balance)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            {balance >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={balance >= 0 ? 'text-green-600' : 'text-red-600'}>
              {balance >= 0 ? 'Tích cực' : 'Cần chú ý'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ghi chú hôm nay</p>
              <p className="text-2xl font-bold text-blue-600">
                {notesData.notes.filter(note => 
                  new Date(note.createdAt).toDateString() === new Date().toDateString()
                ).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <StickyNote className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-1" />
            <span>Tổng: {notesData.notes.length} ghi chú</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Dịch thuật</p>
              <p className="text-2xl font-bold text-purple-600">
                {translatorData.translationHistory.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Languages className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            <span>Gần nhất: {recentTranslations.length > 0 ? formatDate(recentTranslations[0].timestamp) : 'Chưa có'}</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ảnh AI</p>
              <p className="text-2xl font-bold text-pink-600">
                {imageData.generatedImages.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <Image className="w-6 h-6 text-pink-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-600">
            <Activity className="w-4 h-4 mr-1" />
            <span>Tạo gần nhất: {recentImages.length > 0 ? formatDate(recentImages[0].createdAt) : 'Chưa có'}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">Truy cập nhanh</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                to={action.link}
                className="group p-3 md:p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="text-center">
                  <div className={`w-10 h-10 md:w-12 md:h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h3 className="font-medium text-gray-900 text-xs md:text-sm mb-1">{action.title}</h3>
                  <p className="text-xs text-gray-500 leading-tight">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Ghi chú gần đây</h3>
            <Link to="/notes" className="text-blue-600 hover:text-blue-700 text-sm flex items-center">
              Xem tất cả <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentNotes.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <StickyNote className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>Chưa có ghi chú nào</p>
              </div>
            ) : (
              recentNotes.map((note) => (
                <div key={note.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <StickyNote className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{note.title}</p>
                    <p className="text-xs text-gray-500 truncate">{note.content}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(note.createdAt)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Translations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Dịch thuật gần đây</h3>
            <Link to="/translator" className="text-blue-600 hover:text-blue-700 text-sm flex items-center">
              Xem tất cả <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentTranslations.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <Languages className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>Chưa có dịch thuật nào</p>
              </div>
            ) : (
              recentTranslations.map((translation) => (
                <div key={translation.id} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-900 mb-1 truncate">{translation.sourceText}</p>
                  <p className="text-sm text-blue-600 mb-2 truncate">{translation.translatedText}</p>
                  <p className="text-xs text-gray-400">{formatDate(translation.timestamp)}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Health Overview */}
      {healthRecords.currentMetrics.weight > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tình trạng sức khỏe</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Heart className="w-6 h-6 text-red-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Nhịp tim</p>
              <p className="text-lg font-bold text-red-600">{healthRecords.currentMetrics.heartRate} bpm</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">BMI</p>
              <p className="text-lg font-bold text-blue-600">
                {healthRecords.currentMetrics.weight && healthRecords.currentMetrics.height 
                  ? (healthRecords.currentMetrics.weight / Math.pow(healthRecords.currentMetrics.height / 100, 2)).toFixed(1)
                  : '--'
                }
              </p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Zap className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Nhiệt độ</p>
              <p className="text-lg font-bold text-orange-600">{healthRecords.currentMetrics.temperature}°C</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Cập nhật</p>
              <p className="text-lg font-bold text-green-600">
                {healthRecords.currentMetrics.lastUpdated 
                  ? formatDate(healthRecords.currentMetrics.lastUpdated)
                  : 'Chưa có'
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Insights</h3>
            <p className="text-gray-700 mb-3">
              Dựa trên dữ liệu của bạn, tôi có một số gợi ý để cải thiện cuộc sống hàng ngày:
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Hãy thêm ghi chú về mục tiêu hàng ngày để theo dõi tiến độ</li>
              <li>• Kiểm tra chi tiêu thường xuyên để quản lý ngân sách tốt hơn</li>
              <li>• Sử dụng dịch thuật để học thêm ngôn ngữ mới</li>
              <li>• Tạo ảnh AI để khơi nguồn cảm hứng sáng tạo</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
