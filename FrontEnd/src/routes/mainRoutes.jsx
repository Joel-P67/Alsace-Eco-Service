// FrontEnd/src/routes/mainRoutes.jsx

import AccueilPage from "@/pages/navigation-principale/accueil/AccueilPage";

// À PROPOS
import HistoirePage from "@/pages/navigation-principale/a-propos/histoire/HistoirePage";
import MissionsPage from "@/pages/navigation-principale/a-propos/nos-missions/MissionsPage";
import ValeursPage from "@/pages/navigation-principale/a-propos/nos-valeurs/ValeursPage";
import EquipePage from "@/pages/navigation-principale/a-propos/equipe-et-benevoles/EquipePage";

// SERVICES
import LocationCouchesPage from "@/pages/navigation-principale/services/location-de-couches-lavables/LocationCouchesPage";
import AteliersAccompagnementPage from "@/pages/navigation-principale/services/ateliers-et-accompagnement/AteliersAccompagnementPage";
import PetitesAnnoncesPage from "@/pages/navigation-principale/services/petites-annonces/PetitesAnnoncesPage";
import AidesPage from "@/pages/navigation-principale/services/aides-et-subventions/AidesPage";

// FONCTIONNEMENT
import GuidePage from "@/pages/navigation-principale/fonctionnement-des-couches-lavables/guide-pedagogique/GuidePage";
import AvantagesPage from "@/pages/navigation-principale/fonctionnement-des-couches-lavables/avantages-ecologiques-et-economiques/AvantagesPage";
import FaqPage from "@/pages/navigation-principale/fonctionnement-des-couches-lavables/faq/FaqPage";

// ACTUALITÉS
import ArticlesPage from "@/pages/navigation-principale/actualites-et-ressources/articles/ArticlesPage";
import EvenementsPage from "@/pages/navigation-principale/actualites-et-ressources/evenements/EvenementsPage";
import ConseilsPage from "@/pages/navigation-principale/actualites-et-ressources/conseils-ecologiques/ConseilsPage";

// ADHÉSION / CONTACT
import DevenirBenevolePage from "@/pages/navigation-principale/adhesion-et-contact/devenir-benevole/DevenirBenevolePage";
import NousContacterPage from "@/pages/navigation-principale/adhesion-et-contact/nous-contacter/NousContacterPage";

// DON
import FaireUnDonPage from "@/pages/navigation-principale/dons-et-soutien/faire-un-don/FaireUnDonPage";
import ExplicationImpactPage from "@/pages/navigation-principale/dons-et-soutien/explication-de-l-impact/ExplicationImpactPage";

// COMPTE
import ConnexionPage from "@/pages/navigation-principale/mon-compte/connexion/ConnexionPage";
import InscriptionPage from "@/pages/navigation-principale/mon-compte/inscription/InscriptionPage";

// PAGES LÉGALES (footer)
import MentionsLegalesPage from "@/pages/pied-de-page/pages-legales/mentions-legales/MentionsLegalesPage";
import PolitiqueConfidentialitePage from "@/pages/pied-de-page/pages-legales/politique-de-confidentialite/PolitiqueDeConfidentialitePage";
import PolitiqueCookiesPage from "@/pages/pied-de-page/pages-legales/politique-de-cookies/PolitiqueDeCookiesPage";
import CguPage from "@/pages/pied-de-page/pages-legales/conditions-generales-d-utilisation/CguPage";
import CgvPage from "@/pages/pied-de-page/pages-legales/conditions-generales-de-vente/CgvPage";

export const mainRoutes = [
  { path: "/", element: <AccueilPage /> },

  { path: "/a-propos/histoire", element: <HistoirePage /> },
  { path: "/a-propos/missions", element: <MissionsPage /> },
  { path: "/a-propos/valeurs", element: <ValeursPage /> },
  { path: "/a-propos/equipe", element: <EquipePage /> },

  { path: "/services/location-couches", element: <LocationCouchesPage /> },
  { path: "/services/ateliers", element: <AteliersAccompagnementPage /> },
  { path: "/services/petites-annonces", element: <PetitesAnnoncesPage /> },
  { path: "/services/aides", element: <AidesPage /> },

  { path: "/couches-lavables/guide", element: <GuidePage /> },
  { path: "/couches-lavables/avantages", element: <AvantagesPage /> },
  { path: "/couches-lavables/faq", element: <FaqPage /> },

  { path: "/actualites/articles", element: <ArticlesPage /> },
  { path: "/actualites/evenements", element: <EvenementsPage /> },
  { path: "/actualites/conseils", element: <ConseilsPage /> },

  { path: "/adhesion/devenir-benevole", element: <DevenirBenevolePage /> },
  { path: "/adhesion/contact", element: <NousContacterPage /> },

  { path: "/dons/faire-un-don", element: <FaireUnDonPage /> },
  { path: "/dons/impact", element: <ExplicationImpactPage /> },

  { path: "/mon-compte/connexion", element: <ConnexionPage /> },
  { path: "/mon-compte/inscription", element: <InscriptionPage /> },

  { path: "/mentions-legales", element: <MentionsLegalesPage /> },
  { path: "/politique-de-confidentialite", element: <PolitiqueConfidentialitePage /> },
  { path: "/politique-de-cookies", element: <PolitiqueCookiesPage /> },
  { path: "/cgu", element: <CguPage /> },
  { path: "/cgv", element: <CgvPage /> },
];