import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { sellerService } from '../../services/vendeurServices'
import { Seller } from '../../pages/../types/Vendeur.types'

export default function VendeursPage() {
  const [vendeurs, setVendeurs] = useState<Seller[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadVendeurs()
  }, [])

  const loadVendeurs = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await sellerService.getAll()
      setVendeurs(data || [])
    } catch (err: unknown) {
      // Vérifier si c'est une erreur 404 (pas de vendeurs) ou autre
      if (err instanceof Error && 
          (err.message.includes('404') || 
           (err as any).response?.status === 404)) {
        // Pas de vendeurs, c'est normal
        setVendeurs([])
        setError('')
      } else {
        setError('Erreur lors du chargement des vendeurs')
        console.error(err)
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des vendeurs...</p>
        </div>
      </div>
    )
  }

  // Afficher la page même s'il n'y a pas de vendeurs
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Nos Vendeurs</h1>
          <p className="text-xl text-blue-100">
            Découvrez notre communauté de vendeurs
          </p>
        </div>
      </div>

      {/* Liste des vendeurs */}
      <div className="container mx-auto px-4 py-8">
        {error ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Erreur de chargement</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={loadVendeurs}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Réessayer
            </button>
          </div>
        ) : vendeurs.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">🛍️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun vendeur pour le moment</h3>
            <p className="text-gray-600 mb-6">
              Les vendeurs apparaîtront ici une fois inscrits.
            </p>
            <Link
              to="/register/vendeur"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Devenir le premier vendeur
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {vendeurs.length} vendeur{vendeurs.length > 1 ? 's' : ''}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendeurs.map((vendeur) => (
                <div
                  key={vendeur._id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
                >
                  {/* Photo du vendeur */}
                  <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                    {vendeur.photo ? (
                      <img 
                        src={vendeur.photo} 
                        alt={vendeur.fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-gray-400 text-6xl">👤</div>
                    )}
                  </div>

                  {/* Informations */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {vendeur.fullName}
                    </h3>
                    
                    {vendeur.description && (
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {vendeur.description}
                      </p>
                    )}

                    {/* Catégories */}
                    {vendeur.categories && vendeur.categories.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {vendeur.categories.slice(0, 3).map((category, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                            >
                              {category}
                            </span>
                          ))}
                          {vendeur.categories.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                              +{vendeur.categories.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* WhatsApp */}
                    {vendeur.whatsapp && (
                      <div className="flex items-center text-green-600 mb-4">
                        <span className="mr-2">📱</span>
                        <span className="text-sm">{vendeur.whatsapp}</span>
                      </div>
                    )}

                    {/* Disponibilité */}
                    {vendeur.availability && (
                      <div className="flex items-center text-gray-600">
                        <span className="mr-2">⏰</span>
                        <span className="text-sm">{vendeur.availability}</span>
                      </div>
                    )}

                    {/* Bouton visiter */}
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <span className="text-blue-600 font-medium">
                        {vendeur.shopName || 'Boutique'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="bg-gradient-to-r from-green-50 to-emerald-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Vous souhaitez vendre avec nous ?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Rejoignez notre communauté de vendeurs et développez votre activité
          </p>
          <Link
            to="/register/vendeur"
            className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:from-green-700 hover:to-emerald-700 transition"
          >
            Devenir vendeur
          </Link>
        </div>
      </div>
    </div>
  )
}