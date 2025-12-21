import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminServices';
import { AuthUser } from '../../types/auth.types';
import Loader from '../../components/ui/Loader';

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    loadSellers();
  }, []);

  const loadSellers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await adminService.getAllUsers({ role: 'SELLER' });
      setSellers(data);
    } catch (err: unknown) {
      console.error('Erreur lors du chargement des vendeurs:', err);
      setError('Impossible de charger les vendeurs');
      setSellers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBlockUser = async (userId: string) => {
    try {
      const confirmed = window.confirm('Êtes-vous sûr de vouloir bloquer ce vendeur ?');
      if (!confirmed) return;
      
      await adminService.blockUser(userId, 'Raison du blocage');
      loadSellers(); // Recharger la liste
    } catch (error: unknown) {
      console.error('Erreur lors du blocage:', error);
    }
  };

  const handleUnblockUser = async (userId: string) => {
    try {
      await adminService.unblockUser(userId);
      loadSellers(); // Recharger la liste
    } catch (error: unknown) {
      console.error('Erreur lors du déblocage:', error);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      const confirmed = window.confirm('Êtes-vous sûr de vouloir supprimer ce vendeur ? Cette action est irréversible.');
      if (!confirmed) return;
      
      await adminService.deleteUser(userId);
      loadSellers(); // Recharger la liste
    } catch (error: unknown) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  // Filtrer les vendeurs bloqués pour l'affichage
  const activeSellers = sellers.filter(s => !s.isBlocked);
  const blockedSellers = sellers.filter(s => s.isBlocked);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestion des vendeurs</h1>
        <div className="text-gray-600">
          Total: {sellers.length} vendeur{sellers.length !== 1 ? 's' : ''}
          {blockedSellers.length > 0 && ` (dont ${blockedSellers.length} bloqué${blockedSellers.length !== 1 ? 's' : ''})`}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {sellers.length === 0 ? (
        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <p className="text-gray-600 mb-4">
            Aucun vendeur inscrit pour le moment
          </p>
          <button
            onClick={loadSellers}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Actualiser
          </button>
        </div>
      ) : (
        <>
          {/* Vendeurs actifs */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Vendeurs actifs ({activeSellers.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeSellers.map((seller) => (
                <div key={seller.id || seller._id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{seller.fullName}</h3>
                      {seller.shopName && (
                        <p className="text-gray-600">{seller.shopName}</p>
                      )}
                    </div>
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      Actif
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <p className="text-gray-700">
                      <span className="font-medium">Email:</span> {seller.email}
                    </p>
                    {seller.phone && (
                      <p className="text-gray-700">
                        <span className="font-medium">Téléphone:</span> {seller.phone}
                      </p>
                    )}
                    {seller.whatsapp && (
                      <p className="text-gray-700">
                        <span className="font-medium">WhatsApp:</span> {seller.whatsapp}
                      </p>
                    )}
                    {seller.createdAt && (
                      <p className="text-gray-500 text-sm">
                        Inscrit le: {new Date(seller.createdAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleBlockUser(seller.id || seller._id || '')}
                      className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 text-sm"
                    >
                      Bloquer
                    </button>
                    <button
                      onClick={() => handleDeleteUser(seller.id || seller._id || '')}
                      className="flex-1 bg-gray-600 text-white py-2 rounded hover:bg-gray-700 text-sm"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vendeurs bloqués */}
          {blockedSellers.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Vendeurs bloqués ({blockedSellers.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blockedSellers.map((seller) => (
                  <div key={seller.id || seller._id} className="bg-gray-50 rounded-xl shadow p-6 border border-gray-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 line-through">{seller.fullName}</h3>
                        {seller.shopName && (
                          <p className="text-gray-600">{seller.shopName}</p>
                        )}
                      </div>
                      <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                        Bloqué
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-700">
                        <span className="font-medium">Email:</span> {seller.email}
                      </p>
                      {seller.phone && (
                        <p className="text-gray-700">
                          <span className="font-medium">Téléphone:</span> {seller.phone}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleUnblockUser(seller.id || seller._id || '')}
                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 text-sm"
                      >
                        Débloquer
                      </button>
                      <button
                        onClick={() => handleDeleteUser(seller.id || seller._id || '')}
                        className="flex-1 bg-gray-600 text-white py-2 rounded hover:bg-gray-700 text-sm"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Statistiques */}
      <div className="mt-8 bg-blue-50 p-6 rounded-lg">
        <h3 className="font-bold text-gray-900 mb-4">📊 Statistiques</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{sellers.length}</div>
            <div className="text-gray-600">Total vendeurs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{activeSellers.length}</div>
            <div className="text-gray-600">Vendeurs actifs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{blockedSellers.length}</div>
            <div className="text-gray-600">Vendeurs bloqués</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">
              {sellers.length > 0 
                ? new Date(Math.max(...sellers
                    .filter(s => s.createdAt)
                    .map(s => new Date(s.createdAt!).getTime())
                  )).toLocaleDateString()
                : '-'
              }
            </div>
            <div className="text-gray-600">Dernier inscrit</div>
          </div>
        </div>
      </div>
    </div>
  );
}