// FrontEnd/src/pages/navigation-principale/accueil/AccueilPage.jsx

import Hero from "@/components/Hero/Hero";
import "./AccueilPage.scss";

export default function AccueilPage() {
  return (
    <>
      <Hero />

      <section className="page-container">
        <h2>Notre histoire</h2>

        <article>
          <h3>Une association née d'un constat simple</h3>

          <p>
            ALSACE ECO'SERVICES est une association strasbourgeoise à but non
            lucratif créée par de jeunes parents et des professionnels de la
            petite enfance soucieux de préserver l'environnement.
          </p>

          <p>
            À l'origine du projet, un constat préoccupant : les quantités
            importantes de déchets générées par les couches jetables et leurs
            conséquences sur la planète, la qualité de l'air et les générations
            futures.
          </p>

          <p>
            Face à cette réalité, plusieurs familles se sont tournées dès la fin
            des années 1990 vers une alternative encore peu connue en France :
            les couches lavables.
          </p>
        </article>

        <article>
          <h3>Une alternative écologique… mais peu accessible</h3>

          <p>
            Malgré leurs nombreux avantages, les couches lavables restaient
            difficiles à adopter pour de nombreuses familles.
          </p>

          <p>
            Le manque de temps, l'organisation du lavage ou encore le manque
            d'informations constituaient souvent des freins importants.
          </p>

          <p>
            L'idée est alors née de proposer un service permettant de simplifier
            leur utilisation au quotidien, en s'inspirant d'initiatives déjà
            développées dans plusieurs pays européens et aux États-Unis.
          </p>
        </article>

        <article>
          <h3>La naissance d'un service innovant</h3>

          <p>
            En 2007, ALSACE ECO'SERVICES met en place à Strasbourg l'un des
            premiers services français de collecte et de lavage de couches
            lavables.
          </p>

          <p>
            L'objectif est simple : rendre les alternatives écologiques plus
            accessibles aux familles tout en réduisant l'impact environnemental
            des déchets liés à la petite enfance.
          </p>

          <p>
            Grâce à un système de collecte régulière et de lavage
            professionnel, les familles peuvent bénéficier d'une solution clé en
            main, leur permettant d'adopter les couches lavables sans les
            contraintes logistiques habituelles.
          </p>
        </article>

        <article>
          <h3>Une aventure collective</h3>

          <p>
            Au fil des années, l'association a rassemblé autour de son projet :
          </p>

          <ul>
            <li>Des familles</li>
            <li>Des professionnels de santé</li>
            <li>Des acteurs de la petite enfance</li>
            <li>Des partenaires institutionnels</li>
            <li>Des citoyens engagés</li>
          </ul>

          <p>
            Ensemble, ils ont contribué à faire connaître les couches lavables,
            à sensibiliser le public et à promouvoir des alternatives plus
            respectueuses de l'environnement.
          </p>
        </article>

        <article>
          <h3>Aujourd'hui</h3>

          <p>
            ALSACE ECO'SERVICES poursuit son développement en renforçant ses
            actions et ses services au bénéfice des familles.
          </p>

          <p>
            L'association reste fidèle à sa mission : accompagner les parents
            vers des solutions durables et contribuer à construire un avenir
            plus respectueux de l'environnement pour les générations futures.
          </p>
        </article>
      </section>
    </>
  );
}