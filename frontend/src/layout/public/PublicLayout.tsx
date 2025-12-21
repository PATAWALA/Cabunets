import { Outlet, Link, useLocation } from 'react-router-dom';

export default function PublicLayout() {
  const location = useLocation();

  // Détecter la route active
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link 
              to="/" 
              className="text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              SASATRO
            </Link>

            {/* Menu de navigation */}
            <div className="flex items-center space-x-6">
              <Link 
                to="/" 
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/') && !isActive('/admin') && !isActive('/vendeur') 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                }`}
              >
                Accueil
              </Link>
              
              <Link 
                to="/vendeurs" 
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/vendeurs') 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                }`}
              >
                Vendeurs
              </Link>
              
              <Link 
                to="/about" 
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/about') 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                }`}
              >
                À propos
              </Link>
              
              <Link 
                to="/contact" 
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/contact') 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Boutons de connexion/inscription */}
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/login') 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                }`}
              >
                Connexion
              </Link>
              
              <Link
                to="/register/vendeur"
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Devenir vendeur
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8 mt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-8 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p>&copy; {new Date().getFullYear()} SASATRO. Tous droits réservés.</p>
            </div>
            <div className="flex space-x-6">
              <Link to="/about" className="hover:text-blue-300 transition-colors">
                À propos
              </Link>
              
              <Link to="/contact" className="hover:text-blue-300 transition-colors">
                Contact
              </Link>
              
              <Link to="/terms" className="hover:text-blue-300 transition-colors">
                Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}