// FrontEnd\src\pages\navigation-principale\a-propos\equipe-et-benevoles\EquipePage.jsx

import "./EquipePage.scss";
import Button from "@/components/Button/Button";

export default function EquipePage() {
    return (
        <>
            <section className="page-container">
                <h2>Équipe & bénévoles</h2>

                <article>
                    <h3>Une association portée par l’engagement collectif</h3>
                    <p>
                        ALSACE ECO’SERVICES rassemble des personnes engagées autour d’une
                        même volonté : agir concrètement pour une société plus durable et
                        plus responsable.
                    </p>
                    <p>
                        Depuis sa création, l’association s’appuie sur l’investissement de
                        bénévoles, de familles, de professionnels et de partenaires
                        partageant les mêmes valeurs humaines et écologiques.
                    </p>
                </article>

                <article>
                    <h3>Une équipe engagée au quotidien</h3>
                    <p>
                        Chaque membre de l’association contribue, à sa manière, au
                        développement des projets et des actions menées sur le territoire.
                    </p>

                    <p>Qu’il s’agisse :</p>
                    <ul>
                        <li>d’accompagner les familles</li>
                        <li>d’animer des ateliers</li>
                        <li>de sensibiliser le public</li>
                        <li>d’organiser les services</li>
                        <li>de participer à la vie de l’association</li>
                    </ul>

                    <p>
                        Chacun joue un rôle essentiel dans cette aventure collective.
                    </p>
                </article>

                <article>
                    <h3>Des valeurs humaines fortes</h3>
                    <p>
                        L’association place l’humain au cœur de son engagement.
                    </p>
                    <p>
                        La solidarité, l’écoute, le partage et la transmission sont des
                        valeurs qui guident nos actions au quotidien.
                    </p>
                    <p>
                        Nous croyons que le changement passe aussi par l’entraide, les
                        échanges et les initiatives locales.
                    </p>
                </article>

                <article>
                    <h3>Rejoindre l’aventure</h3>

                    <p>
                        Vous souhaitez soutenir nos actions, participer à nos projets ou vous
                        engager à nos côtés ?
                    </p>

                    <p>
                        Que vous soyez parent, professionnel, étudiant ou simplement sensible
                        aux enjeux environnementaux, chaque contribution peut faire la différence.
                    </p>

                    <p>
                        Nous serons heureux de vous accueillir au sein de l’aventure ALSACE
                        ECO’SERVICES.
                    </p>

                    <div className="button-wrapper">
                        <Button to="/adhesion/devenir-benevole">
                            Devenir bénévole
                        </Button>
                    </div>
                </article>
            </section>
        </>
    );
}