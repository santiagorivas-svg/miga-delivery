import React from 'react';
import { HomePage } from '../pages/HomePage';
import { TrackingPage } from '../pages/TrackingPage';
import { AdminPage } from '../pages/AdminPage';
import { MyOrdersPage } from '../pages/MyOrdersPage';
import { FavoritesPage } from '../pages/FavoritesPage';

interface AppRoutesProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
}

export const AppRoutes: React.FC<AppRoutesProps> = ({
  activeTab,
  setActiveTab,
  onOpenCart,
}) => {
  switch (activeTab) {
    case 'discover':
    case 'restaurants':
      return <HomePage setActiveTab={setActiveTab} onOpenCart={onOpenCart} />;
    case 'orders':
      return <MyOrdersPage setActiveTab={setActiveTab} />;
    case 'favorites':
      return <FavoritesPage setActiveTab={setActiveTab} onOpenCart={onOpenCart} />;
    case 'tracking':
      return <TrackingPage setActiveTab={setActiveTab} />;
    case 'admin':
      return <AdminPage setActiveTab={setActiveTab} />;
    default:
      return <HomePage setActiveTab={setActiveTab} onOpenCart={onOpenCart} />;
  }
};