// pages/admin/ProductsPage.tsx (exemple)
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from '../../components/ui/Loader';

export default function AdminProductsPage() {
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
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Gestion des produits</h1>
      <p className="text-gray-600">Page en construction...</p>
    </div>
  );
}