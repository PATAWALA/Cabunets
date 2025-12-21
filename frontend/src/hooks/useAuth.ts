import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  
  const normalizedUser = context.user ? {
    ...context.user,
    role: context.user.role.toUpperCase() as 'ADMIN' | 'SELLER' | 'BUYER'
  } : null;
  
  return {
    ...context,
    user: normalizedUser
  };
}