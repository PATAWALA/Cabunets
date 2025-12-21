import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

interface ApiError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export default function LoginPage() {
  const [identifier, setIdentifier] = useState(''); // Peut être email ou téléphone
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginType, setLoginType] = useState<'email' | 'phone'>('email');
  
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!identifier || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    
    try {
      const loginData = {
        emailOrPhone: identifier,
        password
      };
      
      console.log('🔐 Tentative de connexion avec:', loginData);
      
      // Appel à login - la redirection est gérée dans AuthProvider
      await login(loginData);
      
      // La redirection automatique se fera via redirectBasedOnRole dans AuthProvider
      console.log('✅ Connexion réussie, redirection en cours...');
      
    } catch (err: unknown) {
      const apiError = err as ApiError;
      console.error('Login error:', apiError);
      
      if (apiError.response?.status === 400) {
        setError('Email/téléphone ou mot de passe incorrect');
      } else if (apiError.response?.status === 401) {
        setError('Compte non autorisé ou en attente de validation');
      } else if (apiError.response?.status === 403) {
        setError('Compte bloqué. Contactez le support.');
      } else {
        setError(apiError.message || 'Erreur de connexion. Vérifiez votre connexion internet.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Connexion à votre compte
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou{' '}
            <Link to="/register/vendeur" className="font-medium text-blue-600 hover:text-blue-500">
              devenez vendeur
            </Link>
          </p>
        </div>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="identifier" className="sr-only">
                {loginType === 'email' ? 'Email' : 'Téléphone'}
              </label>
              <input
                id="identifier"
                name="identifier"
                type={loginType === 'email' ? 'email' : 'tel'}
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder={loginType === 'email' ? 'Email' : 'Numéro de téléphone'}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Se souvenir de moi
              </label>
            </div>

            <div className="text-sm">
              <button
                type="button"
                onClick={() => setLoginType(loginType === 'email' ? 'phone' : 'email')}
                className="text-blue-600 hover:text-blue-500"
              >
                Se connecter avec {loginType === 'email' ? 'téléphone' : 'email'}
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </div>
        </form>
        
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Pas encore de compte ?{' '}
            <Link to="/register/vendeur" className="font-medium text-blue-600 hover:text-blue-500">
              Devenez vendeur
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}