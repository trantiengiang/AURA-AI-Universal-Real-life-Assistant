import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/appStore.js';

// Layout Components
import Sidebar from './components/layout/Sidebar.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';

// Pages
import HomePage from './pages/HomePage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import HealthPage from './pages/HealthPage.jsx';
import FinancePage from './pages/FinancePage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import TranslatePage from './pages/TranslatePage.jsx';
import ImagePage from './pages/ImagePage.jsx';

// Auth Components
import Login from './components/auth/Login.jsx';
import Register from './components/auth/Register.jsx';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('auth_token');
  return token ? children : <Navigate to="/login" replace />;
};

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
        } md:ml-0`}>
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

// App Routes Component
const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout>
            <HomePage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/chat" element={
        <ProtectedRoute>
          <MainLayout>
            <ChatPage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/health" element={
        <ProtectedRoute>
          <MainLayout>
            <HealthPage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/finance" element={
        <ProtectedRoute>
          <MainLayout>
            <FinancePage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/notes" element={
        <ProtectedRoute>
          <MainLayout>
            <NotesPage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/translator" element={
        <ProtectedRoute>
          <MainLayout>
            <TranslatePage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/image" element={
        <ProtectedRoute>
          <MainLayout>
            <ImagePage />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
