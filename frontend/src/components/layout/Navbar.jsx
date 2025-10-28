import React from 'react';
import { Bell, Search, User, Settings, Menu } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { useTranslation } from '../../utils/translations.js';
import LanguageSwitcher from '../shared/LanguageSwitcher.jsx';

const Navbar = () => {
  const { userData, appSettings, toggleSidebar } = useAppStore();
  const { language } = appSettings;
  const t = useTranslation(language);

  return (
    <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4">
      <div className="flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mr-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={t('common.search')}
              className="w-full pl-10 pr-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Notifications */}
          <button className="relative p-1.5 md:p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-4 h-4 md:w-5 md:h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* Settings */}
          <button className="p-1.5 md:p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs md:text-sm font-medium text-gray-900">
                {userData.name || 'Giang'}
              </p>
              <p className="text-xs text-gray-500">
                {userData.email || 'demo@aura.com'}
              </p>
            </div>
            <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
              <User className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
