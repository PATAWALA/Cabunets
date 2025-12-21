export default function TermsPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Conditions Générales d'Utilisation</h1>
      
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <p className="text-gray-600 mb-6 text-sm">
          Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Acceptation des Conditions</h2>
            <p className="text-gray-600 mb-4">
              En accédant et en utilisant la plateforme SASATRO, vous acceptez d'être lié par les présentes 
              Conditions Générales d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser 
              notre plateforme.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Description du Service</h2>
            <p className="text-gray-600 mb-4">
              SASATRO est une plateforme en ligne qui permet aux vendeurs indépendants de présenter et vendre 
              leurs produits à une communauté d'acheteurs. Nous offrons les services suivants :
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Hébergement de boutiques en ligne</li>
              <li>Gestion de produits et d'inventaire</li>
              <li>Processus de commande et paiement</li>
              <li>Outils de communication entre vendeurs et acheteurs</li>
              <li>Support technique et administratif</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Compte Utilisateur</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">3.1 Création de Compte</h3>
              <p className="text-gray-600">
                Pour utiliser les services de SASATRO en tant que vendeur, vous devez créer un compte en 
                fournissant des informations exactes et complètes. Vous êtes responsable de la confidentialité 
                de vos identifiants de connexion.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-800">3.2 Validation du Compte Vendeur</h3>
              <p className="text-gray-600">
                Les comptes vendeurs sont soumis à une validation par notre équipe. Cette validation est 
                effectuée sous 24 à 48 heures. Nous nous réservons le droit de refuser un compte sans avoir 
                à justifier notre décision.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Obligations des Vendeurs</h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                En tant que vendeur sur SASATRO, vous vous engagez à :
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Fournir des informations exactes et à jour sur vos produits</li>
                <li>Respecter les délais de livraison annoncés</li>
                <li>Gérer les retours et réclamations de manière professionnelle</li>
                <li>Respecter les lois et réglementations applicables</li>
                <li>Ne pas vendre de produits interdits ou contrefaits</li>
                <li>Maintenir la qualité de vos produits et services</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Tarifs et Paiements</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">5.1 Commission</h3>
              <p className="text-gray-600">
                SASATRO prélève une commission de 10% sur le montant de chaque vente réalisée sur la plateforme. 
                Cette commission couvre les frais de service, de traitement des paiements et de support.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-800">5.2 Paiement aux Vendeurs</h3>
              <p className="text-gray-600">
                Les vendeurs sont payés sous 14 jours après la réception et validation de la commande par 
                l'acheteur. Les paiements sont effectués par virement bancaire ou via les plateformes de 
                paiement sélectionnées.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Propriété Intellectuelle</h2>
            <p className="text-gray-600 mb-4">
              Les vendeurs conservent tous les droits de propriété intellectuelle sur leurs produits et 
              contenus. En publiant du contenu sur SASATRO, vous nous accordez une licence non-exclusive 
              pour l'affichage et la promotion de vos produits sur notre plateforme.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Limitation de Responsabilité</h2>
            <p className="text-gray-600 mb-4">
              SASATRO agit en tant qu'intermédiaire entre vendeurs et acheteurs. Nous ne sommes pas responsables 
              de la qualité, de la sécurité ou de la conformité légale des produits vendus. Les litiges entre 
              vendeurs et acheteurs doivent être résolus directement entre les parties concernées.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Modifications des Conditions</h2>
            <p className="text-gray-600 mb-4">
              Nous nous réservons le droit de modifier ces Conditions Générales à tout moment. Les modifications 
              prendront effet dès leur publication sur la plateforme. Il est de votre responsabilité de consulter 
              régulièrement les Conditions Générales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">9. Loi Applicable et Juridiction</h2>
            <p className="text-gray-600">
              Les présentes Conditions Générales sont régies par le droit français. Tout litige relatif à 
              l'interprétation ou à l'exécution des présentes sera de la compétence exclusive des tribunaux 
              de Paris.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact</h2>
          <p className="text-gray-600">
            Pour toute question concernant ces Conditions Générales, veuillez nous contacter à :
          </p>
          <p className="text-gray-600 mt-2">
            Email : legal@sasatro.com<br />
            Adresse : 123 Avenue du Commerce, 75001 Paris, France
          </p>
        </div>
      </div>
    </div>
  );
}