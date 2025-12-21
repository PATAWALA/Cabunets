// pages/vendeur/DashboardPage.tsx
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const stats = [
    { title: 'Ventes totales', value: '0', change: '+0%', color: 'blue' },
    { title: 'Commandes', value: '0', change: '+0%', color: 'green' },
    { title: 'Produits', value: '0', change: '+0', color: 'purple' },
    { title: 'Clients', value: '0', change: '+0', color: 'orange' },
  ];

  const quickActions = [
    { title: 'Ajouter une offre', icon: '➕', path: '/vendeur/offers?new=true' },
    { title: 'Voir les commandes', icon: '📦', path: '/vendeur/orders' },
    { title: 'Analytics', icon: '📈', path: '/vendeur/analytics' },
    { title: 'Messages', icon: '💬', path: '/vendeur/messages' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <span className={`text-${stat.color}-500 font-medium`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Actions rapides</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.path}
              className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <span className="text-2xl mb-2">{action.icon}</span>
              <span className="text-sm text-center">{action.title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activité récente */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Activité récente</h2>
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span>🛍️</span>
              </div>
              <div>
                <p className="font-medium">Aucune activité récente</p>
                <p className="text-sm text-gray-500">Commencez par ajouter vos premières offres</p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Performance</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Visibilité de la boutique</span>
                <span className="text-sm font-medium">0%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Taux de conversion</span>
                <span className="text-sm font-medium">0%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tips for New Sellers */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">💡 Conseils pour débuter</h2>
        <ul className="space-y-3">
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Complétez votre profil pour gagner la confiance des clients
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Ajoutez des photos de qualité pour vos produits
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Répondez rapidement aux messages des clients
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Partagez votre boutique sur les réseaux sociaux
          </li>
        </ul>
      </div>
    </div>
  );
}