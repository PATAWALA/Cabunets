import { Link } from 'react-router-dom'

// Données de démo pour les vendeurs
const featuredSellers = [
  {
    id: 1,
    name: "Artisanat Local",
    category: "Artisanat",
    description: "Produits artisanaux fabriqués à la main",
    rating: 4.8,
    products: 42,
    image: "https://images.unsplash.com/photo-1581235720840-d1c5174a6d6a?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Mode Éco-responsable",
    category: "Mode",
    description: "Vêtements durables et éthiques",
    rating: 4.9,
    products: 28,
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w-400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Cuisine Gourmande",
    category: "Alimentation",
    description: "Produits alimentaires artisanaux",
    rating: 4.7,
    products: 35,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"
  }
]

const categories = [
  { name: "Mode", count: 156, icon: "👗", color: "bg-pink-500" },
  { name: "Artisanat", count: 89, icon: "🎨", color: "bg-blue-500" },
  { name: "Alimentation", count: 73, icon: "🍎", color: "bg-green-500" },
  { name: "Décoration", count: 64, icon: "🏠", color: "bg-purple-500" },
  { name: "Beauté", count: 42, icon: "💄", color: "bg-red-500" },
  { name: "Technologie", count: 38, icon: "💻", color: "bg-indigo-500" }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            La plateforme des <span className="text-yellow-300">vendeurs</span> indépendants
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
            Découvrez des produits uniques, soutenez des créateurs passionnés et lancez votre propre boutique en ligne.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              to="/register/vendeur"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition transform hover:-translate-y-1 shadow-lg"
            >
              Devenir vendeur →
            </Link>
            <Link
              to="/vendeurs"
              className="bg-transparent border-2 border-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-blue-600 transition"
            >
              Découvrir les vendeurs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">250+</div>
              <div className="text-gray-600">Vendeurs actifs</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">5,000+</div>
              <div className="text-gray-600">Produits uniques</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction client</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-orange-600 mb-2">24h</div>
              <div className="text-gray-600">Validation des comptes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sellers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Vendeurs à la une</h2>
            <p className="text-gray-600 text-lg">Découvrez nos vendeurs les plus populaires</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredSellers.map((seller) => (
              <div 
                key={seller.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={seller.image} 
                    alt={seller.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{seller.name}</h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {seller.category}
                      </span>
                    </div>
                    <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      <span className="font-bold">{seller.rating}</span>
                      <span className="ml-1">★</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{seller.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{seller.products} produits</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/vendeurs"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-lg"
            >
              Voir tous les vendeurs
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Parcourir par catégorie</h2>
            <p className="text-gray-600 text-lg">Trouvez ce qui vous intéresse</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <div
                key={category.name}
                className="bg-white rounded-xl shadow-md p-6 text-center"
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} vendeurs</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
            <p className="text-gray-600 text-lg">Devenez vendeur en 3 étapes simples</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-bold mb-4">Créez votre compte</h3>
              <p className="text-gray-600">
                Inscrivez-vous en quelques minutes et remplissez votre profil vendeur
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-bold mb-4">Validez votre profil</h3>
              <p className="text-gray-600">
                Notre équipe valide votre compte sous 24h pour garantir la qualité
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-bold mb-4">Commencez à vendre</h3>
              <p className="text-gray-600">
                Ajoutez vos produits et commencez à recevoir des commandes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à lancer votre boutique ?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            Rejoignez notre communauté de vendeurs passionnés et développez votre activité en ligne
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              to="/register/vendeur"
              className="bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition transform hover:-translate-y-1 shadow-lg"
            >
              Commencer gratuitement
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-green-700 transition"
            >
              Nous contacter
            </Link>
          </div>
          
          <div className="mt-10 text-sm opacity-80">
            <p>Aucun frais d'inscription • Commission compétitive • Support dédié</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ce que disent nos vendeurs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-600 italic mb-6">
                "Grâce à SASATRO, j'ai pu développer mon activité d'artisanat local. 
                La plateforme est intuitive et l'équipe très réactive."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">
                  ML
                </div>
                <div>
                  <div className="font-bold">Marie Laurent</div>
                  <div className="text-gray-500 text-sm">Artisane céramiste</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-600 italic mb-6">
                "Excellent outil pour les entrepreneurs. 
                La visibilité apportée par la plateforme a transformé mon chiffre d'affaires."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold mr-4">
                  TP
                </div>
                <div>
                  <div className="font-bold">Thomas Petit</div>
                  <div className="text-gray-500 text-sm">Créateur de mode éthique</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-600 italic mb-6">
                "Simple, efficace et professionnel. 
                La meilleure décision pour développer ma marque de produits bio."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-4">
                  SD
                </div>
                <div>
                  <div className="font-bold">Sophie Dubois</div>
                  <div className="text-gray-500 text-sm">Productrice bio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}