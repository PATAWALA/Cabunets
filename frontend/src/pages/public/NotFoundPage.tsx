// pages/public/NotFoundPage.tsx
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function NotFoundPage() {
  const { isAuthenticated, user } = useAuth();

  const getBackLink = () => {
    if (!isAuthenticated) return "/";
    
    if (user?.role === 'ADMIN' || user?.role === 'admin') {
      return "/admin/dashboard";
    } else if (user?.role === 'SELLER' || user?.role === 'vendeur') {
      return "/vendeur/dashboard";
    }
    
    return "/";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-lg w-full text-center">
        {/* Animation/Illustration */}
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-5xl text-white">404</span>
          </div>
        </div>
        
        {/* Titre et message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Page non trouvée
        </h1>
        
        <p className="text-gray-600 mb-8 text-lg">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        
        {/* Statistiques amusantes */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">99.9%</div>
              <div className="text-sm text-gray-500">Pages qui existent</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">0.1%</div>
              <div className="text-sm text-gray-500">Pages perdues</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">100%</div>
              <div className="text-sm text-gray-500">Chance de retrouver votre chemin</div>
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="space-y-4">
          <Link
            to={getBackLink()}
            className="inline-block w-full max-w-xs bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-lg"
          >
            {isAuthenticated ? 
              (user?.role === 'ADMIN' || user?.role === 'admin' ? 
                "Retour au dashboard admin" : 
                "Retour au dashboard vendeur") : 
              "Retour à l'accueil"
            }
          </Link>
          
          {!isAuthenticated && (
            <>
              <Link
                to="/vendeurs"
                className="inline-block w-full max-w-xs bg-white text-blue-600 border border-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition"
              >
                Découvrir les vendeurs
              </Link>
              
              <Link
                to="/login"
                className="inline-block w-full max-w-xs bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition"
              >
                Se connecter
              </Link>
            </>
          )}
        </div>
        
        {/* Message de support */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Si vous pensez qu'il s'agit d'une erreur, contactez le support.
          </p>
          <Link
            to="/contact"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Contactez-nous →
          </Link>
        </div>
      </div>
    </div>
  );
}