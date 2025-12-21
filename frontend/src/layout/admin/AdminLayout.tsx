import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from '../../components/ui/Loader';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.includes(path);

  // Si pas encore chargé, afficher le loader
  if (!user) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white shadow-lg">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
              <span className="font-bold">A</span>
            </div>
            <div>
              <h2 className="font-bold">Cabukaka Admin</h2>
              <p className="text-sm text-gray-400">{user.fullName}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>

          <nav className="space-y-2">
            <Link
              to="/admin/dashboard"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/dashboard') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>📊</span>
              <span>Dashboard</span>
            </Link>

            <Link
              to="/admin/users"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/users') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>👥</span>
              <span>Utilisateurs</span>
            </Link>

            <Link
              to="/admin/sellers"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/sellers') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>🏪</span>
              <span>Vendeurs</span>
            </Link>

            <Link
              to="/admin/products"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/products') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>🛍️</span>
              <span>Produits</span>
            </Link>

            <Link
              to="/admin/orders"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/orders') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>📦</span>
              <span>Commandes</span>
            </Link>

            <Link
              to="/admin/settings"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive('/admin/settings') 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <span>⚙️</span>
              <span>Paramètres</span>
            </Link>

            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-800 w-full text-left"
            >
              <span>🏠</span>
              <span>Accueil Public</span>
            </button>

            <button
              onClick={logout}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-600 w-full text-left mt-4"
            >
              <span>🚪</span>
              <span>Déconnexion</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
}