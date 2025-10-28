import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import AppRoutes from './routes.jsx';
import { useAppStore } from './store/appStore.js';

// Main Layout Component
const MainLayout = ({ children }) => {
  const { appSettings } = useAppStore();
  const { sidebarCollapsed } = appSettings;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}>
          <div className="flex flex-col min-h-screen">
            {/* Navbar */}
            <Navbar />
            
            {/* Page Content */}
            <main className="flex-1">
              {children}
            </main>
            
            {/* Footer */}
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

// App Component
const App = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
