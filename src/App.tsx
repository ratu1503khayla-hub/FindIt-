import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AndroidFrame } from './components/AndroidFrame';
import { ToastContainer } from './components/ToastContainer';

import { SplashScreen } from './pages/SplashScreen';
import { LoginScreen } from './pages/LoginScreen';
import { RegisterScreen } from './pages/RegisterScreen';
import { HomeScreen } from './pages/HomeScreen';
import { SearchScreen } from './pages/SearchScreen';
import { ItemDetailScreen } from './pages/ItemDetailScreen';
import { AddItemScreen } from './pages/AddItemScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { HistoryScreen } from './pages/HistoryScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { AdminPanelScreen } from './pages/AdminPanelScreen';
import { NotificationsScreen } from './pages/NotificationsScreen';

const MainRouter: React.FC = () => {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'login':
        return <LoginScreen />;
      case 'register':
        return <RegisterScreen />;
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
      case 'detail':
        return <ItemDetailScreen />;
      case 'add_lost':
        return <AddItemScreen initialType="hilang" />;
      case 'add_found':
        return <AddItemScreen initialType="ditemukan" />;
      case 'profile':
        return <ProfileScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'admin':
        return <AdminPanelScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AndroidFrame>
      <div className="w-full h-full flex flex-col relative">
        {renderScreen()}
        <ToastContainer />
      </div>
    </AndroidFrame>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
