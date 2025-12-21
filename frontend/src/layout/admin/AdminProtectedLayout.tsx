import { Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Loader from '../../components/ui/Loader';

export default function AdminProtectedLayout() {
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    console.log('🛡️ AdminProtectedLayout - Effect triggered');
    console.log('🛡️ Loading:', loading);
    console.log('🛡️ isAuthenticated:', isAuthenticated);
    console.log('🛡️ User:', user);
    console.log('🛡️ Current path:', location.pathname);

    // Attendre que l'authentification soit chargée
    if (loading) {
      console.log('🛡️ Still loading auth...');
      return;
    }

    // Donner un peu de temps pour que le state se mette à jour
    const checkAuth = setTimeout(() => {
      console.log('🛡️ Starting auth check...');
      
      // Si non authentifié, rediriger vers login
      if (!isAuthenticated || !user) {
        console.log('🛡️ Not authenticated, redirecting to /login');
        navigate('/login', { replace: true });
        return;
      }
      
      // Convertir le rôle en majuscules
      const userRole = user.role.toUpperCase();
      console.log('🛡️ User role (uppercase):', userRole);
      
      // Si pas ADMIN, rediriger vers la page d'accueil
      if (userRole !== 'ADMIN') {
        console.log('🛡️ Not ADMIN, redirecting to /');
        navigate('/', { replace: true });
        return;
      }
      
      console.log('🛡️ User is ADMIN, access granted');
      setIsChecking(false);
    }, 100);

    return () => clearTimeout(checkAuth);
  }, [user, isAuthenticated, loading, navigate, location]);

  // Pendant le chargement initial
  if (loading || isChecking) {
    console.log('🛡️ AdminProtectedLayout - Loading or checking...');
    return <Loader />;
  }

  // Si pas authentifié ou pas admin (ne devrait pas arriver ici)
  if (!isAuthenticated || !user) {
    console.log('🛡️ AdminProtectedLayout - Not authenticated (should have redirected)');
    return null;
  }

  const userRole = user.role.toUpperCase();
  if (userRole !== 'ADMIN') {
    console.log('🛡️ AdminProtectedLayout - Not ADMIN (should have redirected)');
    return null;
  }

  console.log('🛡️ AdminProtectedLayout - Rendering children');
  return <Outlet />;
}