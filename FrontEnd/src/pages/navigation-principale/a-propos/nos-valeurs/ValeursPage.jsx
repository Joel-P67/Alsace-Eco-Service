// FrontEnd/src/pages/navigation-principale/a-propos/nos-valeurs/ValeursPage.jsx

import "./ValeursPage.scss";

export default function ValeursPage() {
  return (
    <section className="page-container valeurs">
      <h2>Nos valeurs</h2>

      <article>
        <h3>Une écologie concrète et accessible</h3>
        <p>
          Chez ALSACE ECO’SERVICES, nous défendons une écologie du quotidien,
          fondée sur des actions simples, concrètes et accessibles.
        </p>
        <p>
          Nous croyons que chaque geste compte et qu’il est possible de réduire
          son impact environnemental progressivement, sans rechercher la
          perfection.
        </p>
      </article>

      <article>
        <h3>Préserver les ressources naturelles</h3>
        <p>
          La réduction des déchets et la préservation des ressources naturelles
          sont au cœur de notre démarche.
        </p>

        <p>Nous privilégions des solutions durables, réutilisables et conçues pour limiter :</p>

        <ul>
          <li>la surconsommation</li>
          <li>les déchets inutiles</li>
          <li>l’épuisement des ressources</li>
        </ul>
      </article>

      <article>
        <h3>Favoriser une consommation responsable</h3>
        <p>
          Nous encourageons des modes de consommation plus durables :
        </p>

        <ul>
          <li>privilégier la qualité</li>
          <li>favoriser le réemploi</li>
          <li>prolonger la durée de vie des produits</li>
          <li>encourager la location lorsque cela est possible</li>
        </ul>

        <p>
          Cette approche permet de limiter l’impact environnemental tout en
          valorisant l’usage plutôt que la surconsommation.
        </p>
      </article>

      <article>
        <h3>Soutenir une économie locale et solidaire</h3>
        <p>
          L’écologie est également une démarche sociale et humaine.
        </p>

        <p>ALSACE ECO’SERVICES soutient :</p>

        <ul>
          <li>l’emploi local</li>
          <li>l’insertion professionnelle</li>
          <li>les partenariats de proximité</li>
          <li>les initiatives solidaires engagées pour un avenir plus durable</li>
        </ul>
      </article>
    </section>
  );
}