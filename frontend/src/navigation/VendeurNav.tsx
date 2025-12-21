import { Routes, Route, Navigate } from 'react-router-dom';
import VendeurLayout from '../layout/vendeur/VendeurLayout';
import DashboardPage from '../pages/vendeur/DashboardPage';
import OffersPage from '../pages/vendeur/OffersPage';
import OrdersPage from '../pages/vendeur/OrdersPage';
import AnalyticsPage from '../pages/vendeur/AnalyticsPage';
import SettingsPage from '../pages/vendeur/SettingsPage';
import NotFoundPage from '../pages/public/NotFoundPage';

export default function VendeurNav() {
  return (
    <Routes>
      <Route element={<VendeurLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="offers" element={<OffersPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}