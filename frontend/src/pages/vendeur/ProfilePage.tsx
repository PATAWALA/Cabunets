import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { sellerService } from '../../services/vendeurServices'
import { Seller } from '../../types/Vendeur.types'

// Type pour les offres
interface Offre {
  id: string
  title: string
  description: string
  price: number
  image?: string
  category: string
  createdAt: string
  status: 'available' | 'sold' | 'pending'
}

// Données de démo pour les offres (à remplacer par appel API)
const offresDemo: Offre[] = [
  {
    id: '1',
    title: 'Sac en cuir artisanal',
    description: 'Sac en cuir véritable fabriqué à la main, design unique',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop',
    category: 'Accessoires',
    createdAt: '2024-01-15',
    status: 'available'
  },
  {
    id: '2',
    title: 'Table en bois massif',
    description: 'Table de salon en chêne massif, finition artisanale',
    price: 450.00,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    category: 'Meubles',
    createdAt: '2024-01-10',
    status: 'available'
  },
  {
    id: '3',
    title: 'Boucles d\'oreilles argent',
    description: 'Boucles d\'oreilles en argent 925, design contemporain',
    price: 65.50,
    image: 'https://images.unsplash.com/photo-1594576722512-582d5577dc56?w=400&h=300&fit=crop',
    category: 'Bijoux',
    createdAt: '2024-01-05',
    status: 'sold'
  },
  {
    id: '4',
    title: 'Veste en laine',
    description: 'Veste hiver en laine mérinos, fabrication française',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
    category: 'Vêtements',
    createdAt: '2023-12-20',
    status: 'available'
  }
]

export default function VendeurProfilePage() {
  const { id } = useParams<{ id: string }>()
  const [vendeur, setVendeur] = useState<Seller | null>(null)
  const [offres] = useState<Offre[]>(offresDemo)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'profile' | 'offres'>('profile')
  const [offreFilter, setOffreFilter] = useState<'all' | 'available' | 'sold'>('all')

  useEffect(() => {
    if (id) {
      loadVendeur(id)
    }
  }, [id])

  const loadVendeur = async (vendeurId: string) => {
    try {
      setLoading(true)
      const data = await sellerService.getById(vendeurId)
      setVendeur(data)
    } catch (err) {
      setError('Vendeur non trouvé')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filteredOffres = offres.filter(offre => {
    if (offreFilter === 'all') return true
    return offre.status === offreFilter
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du profil...</p>
        </div>
      </div>
    )
  }

  if (error || !vendeur) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vendeur non trouvé</h1>
          <p className="text-gray-600 mb-6">Ce vendeur n'existe pas ou a été supprimé</p>
          <Link
            to="/vendeurs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            ← Retour aux vendeurs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/vendeurs" 
              className="inline-flex items-center text-blue-200 hover:text-white"
            >
              ← Retour aux vendeurs
            </Link>
          </div>
          
          <div className="mt-6 flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Photo */}
            <div className="w-24 h-24 rounded-full overflow-hidden bg-white border-4 border-white">
              {vendeur.photo ? (
                <img 
                  src={vendeur.photo} 
                  alt={vendeur.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl bg-gray-200">
                  👤
                </div>
              )}
            </div>

            {/* Informations */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{vendeur.fullName}</h1>
              
              {vendeur.description && (
                <p className="text-blue-100 max-w-2xl">
                  {vendeur.description}
                </p>
              )}

              {/* Stats */}
              <div className="flex gap-6 mt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{offres.length}</div>
                  <div className="text-blue-200 text-sm">Offres</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {offres.filter(o => o.status === 'sold').length}
                  </div>
                  <div className="text-blue-200 text-sm">Vendues</div>
                </div>
                {vendeur.whatsapp && (
                  <div className="text-center">
                    <div className="text-2xl font-bold">📱</div>
                    <div className="text-blue-200 text-sm">Contact</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 py-4 text-center font-medium ${
                activeTab === 'profile'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Profil
            </button>
            <button
              onClick={() => setActiveTab('offres')}
              className={`flex-1 py-4 text-center font-medium ${
                activeTab === 'offres'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🛍️ Offres ({offres.length})
            </button>
          </div>

          {/* Contenu des tabs */}
          <div className="p-6">
            {activeTab === 'profile' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Informations principales */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Description détaillée */}
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">À propos</h2>
                    {vendeur.description ? (
                      <p className="text-gray-700">{vendeur.description}</p>
                    ) : (
                      <p className="text-gray-500 italic">Aucune description disponible</p>
                    )}
                  </div>

                  {/* Disponibilité */}
                  {vendeur.availability && (
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">Disponibilité</h2>
                      <p className="text-gray-700">{vendeur.availability}</p>
                    </div>
                  )}
                </div>

                {/* Informations de contact */}
                <div className="space-y-6">
                  {/* WhatsApp */}
                  {vendeur.whatsapp && (
                    <div className="bg-blue-50 rounded-lg p-6">
                      <h3 className="font-bold text-gray-900 mb-3">Contacter le vendeur</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <span className="text-green-600 text-xl mr-3">📱</span>
                          <div>
                            <div className="font-medium text-gray-900">{vendeur.whatsapp}</div>
                            <div className="text-sm text-gray-600">WhatsApp</div>
                          </div>
                        </div>
                        <a
                          href={`https://wa.me/${vendeur.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full bg-green-600 text-white py-3 px-4 rounded-lg text-center font-medium hover:bg-green-700"
                        >
                          Contacter sur WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Catégories */}
                  {vendeur.categories && vendeur.categories.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="font-bold text-gray-900 mb-3">Catégories</h3>
                      <div className="flex flex-wrap gap-2">
                        {vendeur.categories.map((category, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm border"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Section Offres */
              <div>
                {/* Filtres des offres */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setOffreFilter('all')}
                      className={`px-4 py-2 rounded-lg ${
                        offreFilter === 'all'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Toutes ({offres.length})
                    </button>
                    <button
                      onClick={() => setOffreFilter('available')}
                      className={`px-4 py-2 rounded-lg ${
                        offreFilter === 'available'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Disponibles ({offres.filter(o => o.status === 'available').length})
                    </button>
                    <button
                      onClick={() => setOffreFilter('sold')}
                      className={`px-4 py-2 rounded-lg ${
                        offreFilter === 'sold'
                          ? 'bg-gray-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Vendues ({offres.filter(o => o.status === 'sold').length})
                    </button>
                  </div>
                </div>

                {/* Liste des offres */}
                {filteredOffres.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">🛒</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Aucune offre {offreFilter !== 'all' ? offreFilter : ''}
                    </h3>
                    <p className="text-gray-600">
                      {offreFilter === 'all' 
                        ? 'Ce vendeur n\'a pas encore publié d\'offres'
                        : `Aucune offre ${offreFilter === 'available' ? 'disponible' : 'vendue'}`
                      }
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOffres.map((offre) => (
                      <div 
                        key={offre.id}
                        className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition"
                      >
                        {/* Image */}
                        <div className="h-48 bg-gray-200 overflow-hidden">
                          {offre.image ? (
                            <img 
                              src={offre.image} 
                              alt={offre.title}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-5xl">
                              🛍️
                            </div>
                          )}
                          {/* Badge statut */}
                          <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-medium ${
                            offre.status === 'available' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {offre.status === 'available' ? 'Disponible' : 'Vendu'}
                          </div>
                        </div>

                        {/* Détails */}
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-900 text-lg line-clamp-1">
                              {offre.title}
                            </h3>
                            <span className="text-blue-600 font-bold">
                              {offre.price.toFixed(2)} €
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {offre.description}
                          </p>

                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">{offre.category}</span>
                            <span className="text-gray-400">
                              {new Date(offre.createdAt).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        </div>

                        {/* Bouton action */}
                        <div className="px-4 pb-4">
                          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            {offre.status === 'available' ? 'Contacter pour acheter' : 'Vendu'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Section Devenir Vendeur */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Vous aussi, vendez vos produits !
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Rejoignez notre communauté et commencez à vendre dès aujourd'hui
          </p>
          <Link
            to="/register/vendeur"
            className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:from-green-700 hover:to-emerald-700 transition"
          >
            Devenir vendeur maintenant
          </Link>
        </div>
      </div>
    </div>
  )
}