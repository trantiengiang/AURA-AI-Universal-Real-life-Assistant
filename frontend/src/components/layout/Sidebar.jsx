import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  MessageCircle, 
  Heart, 
  DollarSign, 
  StickyNote, 
  Languages, 
  Image, 
  Home,
  Menu,
  X,
  User,
  Settings,
  LogOut
} from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { useTranslation } from '../../utils/translations.js';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { appSettings, toggleSidebar, userData, clearUserData } = useAppStore();
  const { sidebarCollapsed, language } = appSettings;
  const t = useTranslation(language);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    clearUserData();
    navigate('/login');
  };

  const menuItems = [
    { path: '/', icon: Home, label: t('nav.dashboard'), color: 'text-blue-600' },
    { path: '/chat', icon: MessageCircle, label: t('nav.chat'), color: 'text-green-600' },
    { path: '/health', icon: Heart, label: t('nav.health'), color: 'text-red-600' },
    { path: '/finance', icon: DollarSign, label: t('nav.finance'), color: 'text-emerald-600' },
    { path: '/notes', icon: StickyNote, label: t('nav.notes'), color: 'text-yellow-600' },
    { path: '/translator', icon: Languages, label: t('nav.translator'), color: 'text-purple-600' },
    { path: '/image', icon: Image, label: t('nav.image'), color: 'text-pink-600' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      sidebarCollapsed ? 'w-16' : 'w-64'
    } ${sidebarCollapsed ? 'hidden' : 'block'} md:block`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-lg text-gray-900">AURA</span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${item.color}`} />
              {!sidebarCollapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {userData.name || 'User'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {userData.email || 'user@example.com'}
              </p>
            </div>
          )}
        </div>
        
        {!sidebarCollapsed && (
          <div className="mt-3 flex space-x-2">
            <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              <Settings className="w-3 h-3" />
              <span>{t('nav.settings')}</span>
            </button>
            <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              onClick={handleLogout}>
              <LogOut className="w-3 h-3" />
              <span>{t('nav.logout')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
