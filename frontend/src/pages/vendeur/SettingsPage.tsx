import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Ajouté
import useAuth from '../../hooks/useAuth';

export default function SettingsPage() {
  const { user, updateAccount } = useAuth();
  const navigate = useNavigate(); // Ajouté pour la navigation
  const [isLoading, setIsLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [profile, setProfile] = useState({
    shopName: '',
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    description: '',
    address: '',
    categories: [] as string[],
    instagram: '',
    website: ''
  });

  // Initialiser avec les données de l'utilisateur
  useEffect(() => {
    if (user) {
      setProfile({
        shopName: user.shopName || '',
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        whatsapp: user.whatsapp || '',
        description: user.description || '',
        address: '',
        categories: user.categories || [],
        instagram: '',
        website: ''
      });
    }
  }, [user]);

  const availableCategories = [
    'Mode', 'Artisanat', 'Alimentation', 'Décoration', 
    'Beauté', 'Technologie', 'Livres', 'Jeux', 'Sport'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Vérifier si updateAccount existe
    if (!updateAccount) {
      setSaveMessage('❌ Fonction de mise à jour non disponible');
      return;
    }
    
    setIsLoading(true);
    setSaveMessage('');

    try {
      // Mettre à jour via l'API - on passe seulement les champs que updateAccount attend
      const updateData = {
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
        // Vous pourriez vouloir étendre updateAccount pour gérer plus de champs
      };
      
      await updateAccount(updateData);
      setSaveMessage('✅ Profil mis à jour avec succès !');
      
      // Effacer le message après 3 secondes
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      console.error('Erreur mise à jour:', error);
      setSaveMessage('❌ Erreur lors de la mise à jour');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryToggle = (category: string) => {
    setProfile(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Paramètres de la boutique</h2>
          <p className="text-gray-600">Personnalisez votre profil vendeur</p>
        </div>

        {saveMessage && (
          <div className={`mb-6 p-4 rounded-lg ${
            saveMessage.includes('✅') 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {saveMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            {/* Informations de base */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Informations de base</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la boutique *
                  </label>
                  <input
                    type="text"
                    value={profile.shopName}
                    onChange={(e) => setProfile({...profile, shopName: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Votre nom complet *
                  </label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Description de la boutique</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Présentez votre boutique aux clients
                </label>
                <textarea
                  value={profile.description}
                  onChange={(e) => setProfile({...profile, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Décrivez ce qui rend votre boutique unique..."
                />
                <p className="text-sm text-gray-500 mt-2">
                  Cette description apparaîtra sur votre page publique.
                </p>
              </div>
            </div>

            {/* Catégories */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Catégories</h3>
              <p className="text-gray-600 mb-4">Sélectionnez les catégories qui correspondent à vos produits</p>
              <div className="flex flex-wrap gap-2">
                {availableCategories.map(category => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryToggle(category)}
                    className={`px-4 py-2 rounded-lg border transition ${
                      profile.categories.includes(category)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    {category}
                    {profile.categories.includes(category) && ' ✓'}
                  </button>
                ))}
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Liens sociaux</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="text"
                    value={profile.whatsapp}
                    onChange={(e) => setProfile({...profile, whatsapp: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instagram
                  </label>
                  <input
                    type="text"
                    value={profile.instagram}
                    onChange={(e) => setProfile({...profile, instagram: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="@votreboutique"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Site web
                  </label>
                  <input
                    type="url"
                    value={profile.website}
                    onChange={(e) => setProfile({...profile, website: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://www.votreboutique.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={profile.address}
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ville, pays"
                  />
                </div>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/vendeur/dashboard')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Enregistrement...' : 'Enregistrer les modifications'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Section informations */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
        <h3 className="text-lg font-bold text-yellow-900 mb-2">💡 Conseils pour votre profil</h3>
        <ul className="space-y-2 text-yellow-800">
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Une photo de profil et une description complète augmentent la confiance des clients</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Les catégories permettent aux clients de trouver plus facilement vos produits</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Les liens sociaux aident à développer votre communauté</span>
          </li>
        </ul>
      </div>
    </div>
  );
}