export default function AboutPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">À propos de SASATRO</h1>
      
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Notre Mission</h2>
        <p className="text-gray-600 mb-4">
          SASATRO est une plateforme dédiée aux vendeurs indépendants qui souhaitent développer 
          leur activité en ligne. Nous offrons un espace où les créateurs, artisans et entrepreneurs 
          peuvent présenter leurs produits à une communauté engagée.
        </p>
        <p className="text-gray-600">
          Notre objectif est de démocratiser le commerce en ligne pour les petites entreprises 
          et de créer des connexions significatives entre les vendeurs et leurs clients.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-blue-600 text-3xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Accessibilité</h3>
          <p className="text-gray-600">
            Une plateforme simple et intuitive pour tous les niveaux d'expertise
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-green-600 text-3xl mb-4">🤝</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Communauté</h3>
          <p className="text-gray-600">
            Un réseau de vendeurs solidaires qui s'entraident et partagent leurs expériences
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-purple-600 text-3xl mb-4">🚀</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Croissance</h3>
          <p className="text-gray-600">
            Des outils puissants pour développer votre activité et atteindre de nouveaux clients
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Notre Histoire</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h3 className="font-bold text-gray-800">2023 - La Genèse</h3>
            <p className="text-gray-600">
              Création de SASATRO par une équipe passionnée par l'entrepreneuriat local
            </p>
          </div>
          
          <div className="border-l-4 border-green-600 pl-4 py-2">
            <h3 className="font-bold text-gray-800">2024 - L'Expansion</h3>
            <p className="text-gray-600">
              Lancement de la plateforme avec 50 vendeurs pionniers et une communauté grandissante
            </p>
          </div>
          
          <div className="border-l-4 border-purple-600 pl-4 py-2">
            <h3 className="font-bold text-gray-800">2025 - L'Innovation</h3>
            <p className="text-gray-600">
              Introduction de nouvelles fonctionnalités et expansion à l'international
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl p-8 mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Rejoignez-nous</h2>
        <p className="text-gray-600 mb-6">
          Que vous soyez un vendeur expérimenté ou que vous débutiez votre aventure entrepreneuriale, 
          SASATRO est l'endroit idéal pour développer votre activité.
        </p>
        <div className="flex space-x-4">
          <a
            href="/register/vendeur"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Devenir vendeur
          </a>
          <a
            href="/contact"
            className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors"
          >
            Nous contacter
          </a>
        </div>
      </div>
    </div>
  );
}