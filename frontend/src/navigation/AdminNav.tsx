import { Routes, Route, Navigate } from 'react-router-dom';
import AdminProtectedLayout from '../layout/admin/AdminProtectedLayout';
import AdminLayout from '../layout/admin/AdminLayout';
import AdminDashboard from '../pages/admin/DashboardPage';
import AdminUsersPage from '../pages/admin/UsersPage';
import AdminSellersPage from '../pages/admin/SellersPage';
import AdminProductsPage from '../pages/admin/ProductsPage';
import AdminOrdersPage from '../pages/admin/OrdersPage';
import AdminSettingsPage from '../pages/admin/SettingsPage';
import NotFoundPage from '../pages/public/NotFoundPage';

export default function AdminNav() {
  return (
    <Routes>
      {/* Protéger toutes les routes admin */}
      <Route element={<AdminProtectedLayout />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="sellers" element={<AdminSellersPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}