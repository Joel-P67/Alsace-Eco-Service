// FrontEnd/src/pages/navigation-principale/a-propos/nos-missions/MissionsPage.jsx

import "./MissionsPage.scss";

export default function MissionsPage() {
  return (
    <>

      <section className="page-container">
        <h2>Nos missions</h2>

        <article>
          <h3>Accompagner les familles vers des alternatives durables</h3>
          <p>
            ALSACE ECO’SERVICES accompagne les familles dans la découverte et
            l’utilisation d’alternatives écologiques adaptées au quotidien.
          </p>
          <p>
            Notre objectif est de rendre les pratiques durables plus simples,
            accessibles et concrètes pour tous.
          </p>
        </article>

        <article>
          <h3>Informer et sensibiliser</h3>
          <p>L’association mène des actions de sensibilisation autour :</p>
          <ul>
            <li>de la réduction des déchets</li>
            <li>des couches lavables</li>
            <li>des écogestes du quotidien</li>
            <li>de la consommation responsable</li>
            <li>des alternatives écologiques pour les enfants et les adultes</li>
          </ul>

          <p>
            À travers des ateliers, des échanges et des conseils, nous
            souhaitons permettre à chacun de mieux comprendre l’impact de ses
            habitudes de consommation.
          </p>
        </article>

        <article>
          <h3>Faciliter l’utilisation des couches lavables</h3>
          <p>
            Parce que les contraintes logistiques peuvent freiner certaines
            familles, l’association développe des solutions destinées à
            simplifier l’usage des couches lavables.
          </p>
          <p>
            Notre démarche vise à rendre cette alternative plus pratique, plus
            accessible et plus adaptée à la vie quotidienne.
          </p>
        </article>

        <article>
          <h3>Agir pour une écologie locale et solidaire</h3>
          <p>
            Notre engagement ne se limite pas à l’environnement. ALSACE
            ECO’SERVICES soutient également :
          </p>

          <ul>
            <li>l’économie locale</li>
            <li>les circuits de proximité</li>
            <li>l’insertion professionnelle</li>
            <li>les initiatives solidaires</li>
          </ul>

          <p>
            Nous croyons qu’une transition écologique durable doit aussi être
            humaine et accessible à tous.
          </p>
        </article>
      </section>
    </>
  );
}