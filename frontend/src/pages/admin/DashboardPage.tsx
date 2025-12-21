// pages/admin/DashboardPage.tsx - VERSION SANS API AUTOMATIQUE
import {  useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from '../../components/ui/Loader';

export default function AdminDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated || !user) {
        navigate('/login');
        return;
      }
      
      if (user.role !== 'ADMIN') {
        navigate('/');
        return;
      }
    }
  }, [user, loading, isAuthenticated, navigate]);

  if (loading) {
    return <Loader />;
  }

  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return null;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Tableau de bord Admin - Bienvenue {user.fullName}!
      </h1>
      
      {/* Stats Cards SIMPLES sans API */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">0</div>
          <div className="text-gray-600">Utilisateurs totaux</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">0</div>
          <div className="text-gray-600">Vendeurs</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="text-3xl font-bold text-yellow-600 mb-2">0</div>
          <div className="text-gray-600">Vendeurs en attente</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="text-3xl font-bold text-red-600 mb-2">0</div>
          <div className="text-gray-600">Utilisateurs bloqués</div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Actions rapides</h2>
        <div className="flex space-x-4">
          <Link
            to="/admin/sellers"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Gérer les vendeurs
          </Link>
          <Link
            to="/admin/users"
            className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
          >
            Gérer les utilisateurs
          </Link>
        </div>
      </div>
    </div>
  );
}