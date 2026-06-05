// FrontEnd/src/pages/navigation-principale/services/location-de-couches-lavables/LocationCouchesPage.jsx

import "./LocationCouchesPage.scss";
import Table from "@/components/Table/Table";
import Button from "@/components/Button/Button";

export default function LocationCouchesPage() {
  return (
    <section className="page-container location-couches">

      <h2>Location de couches lavables</h2>

      <article>
        <h3>Une solution pratique, écologique et sans engagement</h3>
        <p>
          ALSACE ECO’SERVICES vous accompagne dans la découverte et l’utilisation des couches lavables grâce à un service de location et de nettoyage pensé pour simplifier le quotidien des familles.
        </p>
        <p>
          Notre objectif : vous permettre de profiter des avantages des couches lavables sans les contraintes liées à l’entretien.
        </p>
      </article>

      <article>
        <h3>Tester les couches lavables en toute simplicité</h3>
        <p>
          Vous souhaitez découvrir les couches lavables avant de vous engager ?
        </p>
        <p>
          En partenariat avec la Communauté Urbaine de Strasbourg, nous proposons une période d’essai gratuite de 3 semaines, sans engagement.
        </p>
        <p>
          Lors du premier rendez-vous, nous vous remettons un lot de couches adapté à votre bébé, nous vous expliquons leur fonctionnement et répondons à toutes vos questions.
        </p>
      </article>

      <article>
        <h3>Comment fonctionne le service ?</h3>

        <p>
          Nous mettons à votre disposition un service complet et simple à utiliser.
        </p>

        <ul>
          <li>un lot de couches lavables adaptées à votre enfant</li>
          <li>un seau de stockage hermétique aux odeurs</li>
          <li>un service de collecte et de livraison</li>
          <li>un accompagnement personnalisé</li>
        </ul>

        <p>Chaque semaine :</p>

        <ul>
          <li>collecte des couches utilisées</li>
          <li>nettoyage selon un protocole professionnel</li>
          <li>livraison d’un lot propre et prêt à l’emploi</li>
        </ul>

        <p>Le nettoyage est réalisé avec des lessives écologiques certifiées, à l’eau adoucie, selon des normes d’hygiène professionnelles.</p>
      </article>

      <article>
        <h3>Utilisation au quotidien</h3>

        <ul>
          <li>déposer le voile de protection dans les toilettes</li>
          <li>placer la couche utilisée dans le seau</li>
          <li>fermer le sac fourni</li>
          <li>déposer le sac le jour du passage</li>
        </ul>

        <p>Nous nous occupons du reste.</p>
      </article>

      <article>
        <h3>Accompagnement personnalisé</h3>
        <p>
          Un suivi est assuré tout au long du service : conseils, aide, réponses aux questions et accompagnement adapté à chaque famille.
        </p>
      </article>

      <article>
        <h3>Ce qui reste à votre charge</h3>

        <ul>
          <li>une à deux culottes de protection imperméables</li>
          <li>des voiles de protection</li>
        </ul>
      </article>

      <article>
        <h3>Tarifs du service</h3>

        <Table
          columns={["Nombre de couches par semaine", "Tarif hebdomadaire"]}
          data={[
            ["20 couches", "14,50 €"],
            ["30 couches", "16,50 €"],
            ["40 couches", "18,50 €"],
            ["50 couches", "20,50 €"],
          ]}
        />

        <p>
          Le forfait comprend la location, la collecte, le nettoyage et l’accompagnement personnalisé.
        </p>
      </article>

      <article>
        <h3>Zone desservie</h3>
        <p>
          Le service est principalement proposé autour de Strasbourg et de l’Eurométropole.
        </p>
        <p>
          Des solutions alternatives peuvent être mises en place si la zone n’est pas couverte.
        </p>
      </article>

      <article>
        <h3>Une démarche écologique</h3>
        <p>
          Choisir les couches lavables permet de réduire les déchets, limiter la consommation de ressources et adopter une démarche plus durable.
        </p>

        <div className="button-wrapper">
          <Button to="/adhesion/contact">
            Nous contacter
          </Button>
        </div>
      </article>

    </section>
  );
}