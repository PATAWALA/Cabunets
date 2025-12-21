import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function AuthDebugger() {
  const location = useLocation();
  const { user, isAuthenticated, loading, token } = useAuth();

  useEffect(() => {
    console.log('🔍 AUTH DEBUGGER ========================');
    console.log('🔍 Location:', location.pathname);
    console.log('🔍 Auth loading:', loading);
    console.log('🔍 isAuthenticated:', isAuthenticated);
    console.log('🔍 User:', user);
    console.log('🔍 User role:', user?.role);
    console.log('🔍 Token exists:', !!token);
    console.log('🔍 LocalStorage token:', !!localStorage.getItem('token'));
    console.log('🔍 LocalStorage user:', !!localStorage.getItem('user'));
    console.log('🔍 =====================================');
  }, [location, loading, isAuthenticated, user, token]);

  return null; // Ce composant ne rend rien
}