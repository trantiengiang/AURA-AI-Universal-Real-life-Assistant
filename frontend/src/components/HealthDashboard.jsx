import React, { useState } from 'react';
import { Heart, Activity, Thermometer, Droplets, Zap, TrendingUp, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { healthApi } from '../apis/healthApi.js';
import { useAppStore } from '../store/appStore.js';

const HealthDashboard = () => {
  const { healthRecords, updateHealthMetrics, setHealthAnalysis } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('metrics');

  const [metrics, setMetrics] = useState({
    weight: '',
    height: '',
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    heartRate: '',
    temperature: '',
    bloodSugar: '',
    cholesterol: ''
  });

  const handleInputChange = (field, value) => {
    setMetrics(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const analysisData = {
        ...metrics,
        timestamp: new Date().toISOString()
      };

      const response = await healthApi.analyzeHealth(analysisData);
      setHealthAnalysis(response);
      
      // Update metrics in store
      updateHealthMetrics({
        weight: parseFloat(metrics.weight) || 0,
        height: parseFloat(metrics.height) || 0,
        bloodPressure: {
          systolic: parseFloat(metrics.bloodPressureSystolic) || 0,
          diastolic: parseFloat(metrics.bloodPressureDiastolic) || 0
        },
        heartRate: parseFloat(metrics.heartRate) || 0,
        temperature: parseFloat(metrics.temperature) || 0,
        lastUpdated: new Date()
      });

      setActiveTab('analysis');
    } catch (error) {
      console.error('Health analysis error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for charts
  const healthTrends = [
    { date: '2024-01-01', weight: 70, heartRate: 72, bloodPressure: 120 },
    { date: '2024-01-02', weight: 70.2, heartRate: 75, bloodPressure: 118 },
    { date: '2024-01-03', weight: 69.8, heartRate: 73, bloodPressure: 122 },
    { date: '2024-01-04', weight: 70.1, heartRate: 74, bloodPressure: 119 },
    { date: '2024-01-05', weight: 69.9, heartRate: 72, bloodPressure: 121 },
  ];

  const nutritionData = [
    { name: 'Protein', value: 45, color: '#3B82F6' },
    { name: 'Carbs', value: 35, color: '#10B981' },
    { name: 'Fat', value: 20, color: '#F59E0B' },
  ];

  const getHealthStatus = (metric, value) => {
    switch (metric) {
      case 'bloodPressure':
        if (value.systolic < 120 && value.diastolic < 80) return { status: 'good', color: 'green' };
        if (value.systolic < 140 && value.diastolic < 90) return { status: 'warning', color: 'yellow' };
        return { status: 'danger', color: 'red' };
      case 'heartRate':
        if (value >= 60 && value <= 100) return { status: 'good', color: 'green' };
        return { status: 'warning', color: 'yellow' };
      case 'temperature':
        if (value >= 36.1 && value <= 37.2) return { status: 'good', color: 'green' };
        return { status: 'warning', color: 'yellow' };
      default:
        return { status: 'normal', color: 'gray' };
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Health Advisor</h1>
          <p className="text-gray-600">Theo dõi và phân tích sức khỏe của bạn</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'metrics'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Nhập chỉ số
          </button>
          <button
            onClick={() => setActiveTab('analysis')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'analysis'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Phân tích
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'trends'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Xu hướng
          </button>
        </div>
      </div>

      {/* Metrics Input */}
      {activeTab === 'metrics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Nhập chỉ số sức khỏe</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cân nặng (kg)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={metrics.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="70"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Chiều cao (cm)
                  </label>
                  <input
                    type="number"
                    value={metrics.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="170"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Huyết áp tâm thu
                  </label>
                  <input
                    type="number"
                    value={metrics.bloodPressureSystolic}
                    onChange={(e) => handleInputChange('bloodPressureSystolic', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="120"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Huyết áp tâm trương
                  </label>
                  <input
                    type="number"
                    value={metrics.bloodPressureDiastolic}
                    onChange={(e) => handleInputChange('bloodPressureDiastolic', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="80"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nhịp tim (bpm)
                  </label>
                  <input
                    type="number"
                    value={metrics.heartRate}
                    onChange={(e) => handleInputChange('heartRate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="72"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nhiệt độ (°C)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={metrics.temperature}
                    onChange={(e) => handleInputChange('temperature', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="36.5"
                  />
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Đang phân tích...' : 'Phân tích sức khỏe'}
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Chỉ số hiện tại</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">BMI</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {metrics.weight && metrics.height 
                      ? (parseFloat(metrics.weight) / Math.pow(parseFloat(metrics.height) / 100, 2)).toFixed(1)
                      : '--'
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-5 h-5 text-red-600" />
                    <span className="text-sm font-medium text-gray-700">Nhịp tim</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {metrics.heartRate || '--'} bpm
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-gray-700">Nhiệt độ</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {metrics.temperature || '--'}°C
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis */}
      {activeTab === 'analysis' && healthRecords.analysis && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân tích AI</h3>
          <div className="prose max-w-none">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">📊 Tổng quan sức khỏe</h4>
              <p className="text-blue-800">{healthRecords.analysis.summary}</p>
            </div>
            
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">✅ Điểm tích cực</h4>
              <ul className="text-green-800 list-disc list-inside">
                {healthRecords.analysis.positivePoints?.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-900 mb-2">⚠️ Cần chú ý</h4>
              <ul className="text-yellow-800 list-disc list-inside">
                {healthRecords.analysis.warnings?.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h4 className="font-medium text-purple-900 mb-2">💡 Khuyến nghị</h4>
              <ul className="text-purple-800 list-disc list-inside">
                {healthRecords.analysis.recommendations?.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Trends */}
      {activeTab === 'trends' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Xu hướng sức khỏe</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={healthTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="heartRate" stroke="#EF4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân bổ dinh dưỡng</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={nutritionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthDashboard;
