// pages/public/WaitingForValidationPage.tsx - CORRIGÉ
import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

export default function WaitingForValidationPage() {
  const { user, logout } = useAuth()

  // Si l'utilisateur est déjà approuvé, rediriger vers le dashboard
  if (user?.isApproved) {
    window.location.href = '/vendeur/dashboard';
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Icône */}
        <div className="w-20 h-20 mx-auto bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6">
          <span className="text-white text-3xl">⏳</span>
        </div>
        
        {/* Titre */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Demande en attente de validation
        </h1>
        
        {/* Message */}
        <div className="space-y-4 mb-8">
          <p className="text-gray-600">
            Merci pour votre inscription <strong className="text-blue-600">{user?.fullName}</strong> !
          </p>
          
          <p className="text-gray-600">
            Votre demande de création de compte vendeur <strong>{user?.shopName}</strong> a été reçue avec succès.
            Notre équipe examine actuellement votre profil.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <div className="flex items-start">
              <span className="text-blue-500 mr-2">⏱️</span>
              <div className="text-left">
                <p className="text-blue-800 font-medium">Validation en cours</p>
                <p className="text-blue-600 text-sm mt-1">
                  Vous recevrez une notification WhatsApp une fois votre compte validé.
                  Le délai de traitement est généralement de 24 à 48 heures.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <span className="text-green-500 mr-2">📱</span>
              <div className="text-left">
                <p className="text-green-800 font-medium">Notification WhatsApp</p>
                <p className="text-green-600 text-sm mt-1">
                  Une fois validé, vous recevrez un message WhatsApp avec un lien direct pour accéder à votre dashboard vendeur.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Informations du compte */}
        <div className="bg-gray-50 rounded-lg p-4 mb-8 text-left">
          <h3 className="font-medium text-gray-900 mb-3">📋 Vos informations</h3>
          <div className="space-y-2 text-sm text-gray-600">
            {user?.shopName && (
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-500">Boutique:</span>
                <span className="font-medium text-gray-900">{user.shopName}</span>
              </div>
            )}
            {user?.email && (
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-500">Email:</span>
                <span className="font-medium text-gray-900">{user.email}</span>
              </div>
            )}
            {user?.phone && (
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-500">Téléphone:</span>
                <span className="font-medium text-gray-900">{user.phone}</span>
              </div>
            )}
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Statut:</span>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                ⏳ En attente de validation
              </span>
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="space-y-4">
          <button
            onClick={logout}
            className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition flex items-center justify-center"
          >
            <span className="mr-2">🚪</span>
            Se déconnecter
          </button>
          
          <div className="pt-4 border-t border-gray-200">
            <Link
              to="/"
              className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
            >
              <span className="mr-2">🏠</span>
              Retour à l'accueil public
            </Link>
          </div>

          <div className="text-xs text-gray-500 mt-4">
            <p>Besoin d'aide? Contactez le support: support@sasatro.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}