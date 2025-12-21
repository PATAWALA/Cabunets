// pages/vendeur/OffersPage.tsx
import { useState } from 'react';

export default function OffersPage() {
  const [offers] = useState([
    { id: 1, title: 'Sac en cuir artisanal', price: 89.99, status: 'active', stock: 5 },
    { id: 2, title: 'Table en bois massif', price: 450.00, status: 'active', stock: 2 },
    { id: 3, title: 'Boucles d\'oreilles', price: 65.50, status: 'sold', stock: 0 },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Mes Offres</h1>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + Ajouter une offre
        </button>
      </div>

      {/* Stats des offres */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-blue-700 mb-2">
            {offers.length}
          </div>
          <div className="text-gray-600">Offres totales</div>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-green-700 mb-2">
            {offers.filter(o => o.status === 'active').length}
          </div>
          <div className="text-gray-600">Offres actives</div>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-purple-700 mb-2">
            {offers.filter(o => o.status === 'sold').length}
          </div>
          <div className="text-gray-600">Vendues</div>
        </div>
      </div>

      {/* Liste des offres */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Produit</th>
              <th className="px-6 py-3 text-left">Prix</th>
              <th className="px-6 py-3 text-left">Stock</th>
              <th className="px-6 py-3 text-left">Statut</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map(offer => (
              <tr key={offer.id} className="border-t">
                <td className="px-6 py-4">{offer.title}</td>
                <td className="px-6 py-4 font-medium">{offer.price.toFixed(2)} €</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    offer.stock > 3 ? 'bg-green-100 text-green-800' : 
                    offer.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {offer.stock} en stock
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    offer.status === 'active' ? 'bg-green-100 text-green-800' : 
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {offer.status === 'active' ? 'Active' : 'Vendu'}
                  </span>
                </td>
                <td className="px-6 py-4 space-x-2">
                  <button className="text-blue-600 hover:text-blue-800">Modifier</button>
                  <button className="text-red-600 hover:text-red-800">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {offers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🛍️</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune offre</h3>
          <p className="text-gray-600 mb-6">Commencez par ajouter vos premières offres</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Créer ma première offre
          </button>
        </div>
      )}
    </div>
  );
}