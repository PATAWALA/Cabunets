import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function VendeurLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(`/vendeur/${path}`);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-blue-900 to-indigo-800 text-white shadow-xl">
        <div className="p-6">
          {/* Header avec infos vendeur */}
          <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-blue-700">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="font-bold text-xl">
                {user?.shopName?.charAt(0) || user?.fullName?.charAt(0) || 'V'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-bold truncate">{user?.shopName || 'Ma Boutique'}</h2>
              <p className="text-sm text-blue-200 truncate">{user?.fullName}</p>
              <div className="flex items-center mt-1">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                <span className="text-xs text-blue-200">En ligne</span>
              </div>
            </div>
          </div>

          {/* Menu principal */}
          <nav className="space-y-1">
            <Link
              to="/vendeur/dashboard"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('dashboard') 
                  ? 'bg-blue-700 text-white shadow-lg' 
                  : 'hover:bg-blue-700/50'
              }`}
            >
              <span className="text-xl">📊</span>
              <span>Dashboard</span>
            </Link>

            <Link
              to="/vendeur/offers"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('offers') 
                  ? 'bg-blue-700 text-white shadow-lg' 
                  : 'hover:bg-blue-700/50'
              }`}
            >
              <span className="text-xl">🛍️</span>
              <span>Mes offres</span>
              <span className="ml-auto bg-blue-500 text-xs px-2 py-1 rounded-full">
                0 {/* À remplacer par le vrai nombre */}
              </span>
            </Link>

            <Link
              to="/vendeur/orders"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('orders') 
                  ? 'bg-blue-700 text-white shadow-lg' 
                  : 'hover:bg-blue-700/50'
              }`}
            >
              <span className="text-xl">📦</span>
              <span>Commandes</span>
              <span className="ml-auto bg-green-500 text-xs px-2 py-1 rounded-full">
                0 {/* À remplacer par le vrai nombre */}
              </span>
            </Link>

            <Link
              to="/vendeur/analytics"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('analytics') 
                  ? 'bg-blue-700 text-white shadow-lg' 
                  : 'hover:bg-blue-700/50'
              }`}
            >
              <span className="text-xl">📈</span>
              <span>Analytics</span>
            </Link>

            <div className="pt-4 border-t border-blue-700">
              <Link
                to="/vendeur/settings"
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  isActive('settings') 
                    ? 'bg-blue-700 text-white shadow-lg' 
                    : 'hover:bg-blue-700/50'
                }`}
              >
                <span className="text-xl">⚙️</span>
                <span>Paramètres</span>
              </Link>
            </div>
          </nav>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-blue-700 space-y-3">
            <button
              onClick={() => navigate(`/vendeurs/${user?.id || ''}`)}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700/50 w-full text-left"
            >
              <span className="text-xl">🏪</span>
              <span>Voir ma boutique publique</span>
            </button>

            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700/50 w-full text-left"
            >
              <span className="text-xl">🏠</span>
              <span>Accueil public</span>
            </button>

            <button
              onClick={logout}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-600 w-full text-left mt-4"
            >
              <span className="text-xl">🚪</span>
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header avec titre dynamique */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {location.pathname === '/vendeur/dashboard' && 'Tableau de bord'}
            {location.pathname === '/vendeur/offers' && 'Mes offres'}
            {location.pathname === '/vendeur/orders' && 'Commandes'}
            {location.pathname === '/vendeur/analytics' && 'Analytics'}
            {location.pathname === '/vendeur/settings' && 'Paramètres'}
          </h1>
          <p className="text-gray-600 mt-2">
            Gérez votre boutique et suivez vos performances
          </p>
        </div>

        {/* Contenu des pages */}
        <Outlet />
      </main>
    </div>
  );
}