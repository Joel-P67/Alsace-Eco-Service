// FrontEnd\src\components\Navigation\menuData.js

export const getMenuData = (user) => [
  {
    label: "Accueil",
    to: "/",
  },

  {
    label: "À propos",
    items: [
      { label: "Notre histoire", to: "/a-propos/histoire" },
      { label: "Nos missions", to: "/a-propos/missions" },
      { label: "Nos valeurs", to: "/a-propos/valeurs" },
      { label: "Équipe & bénévoles", to: "/a-propos/equipe" },
    ],
  },

  {
    label: "Services",
    items: [
      {
        label: "Location de couches lavables",
        to: "/services/location-couches",
      },
      {
        label: "Ateliers & accompagnement",
        to: "/services/ateliers",
      },
      {
        label: "Petites annonces",
        to: "/services/petites-annonces",
      },
      {
        label: "Aides & subventions",
        to: "/services/aides",
      },
    ],
  },

  {
    label: "Fonctionnement et avantages",
    items: [
      {
        label: "Guide pédagogique",
        to: "/couches-lavables/guide",
      },
      {
        label: "Avantages écologiques & économiques",
        to: "/couches-lavables/avantages",
      },
      {
        label: "FAQ",
        to: "/couches-lavables/faq",
      },
    ],
  },

  {
    label: "Actualités & ressources",
    items: [
      {
        label: "Articles",
        to: "/actualites/articles",
      },
      {
        label: "Événements",
        to: "/actualites/evenements",
      },
      {
        label: "Conseils écologiques",
        to: "/actualites/conseils",
      },
    ],
  },

  {
    label: "Adhésion & contact",
    items: [
      {
        label: "Devenir Bénévole",
        to: "/adhesion/devenir-benevole",
      },
      {
        label: "Nous contacter",
        to: "/adhesion/contact",
      },
    ],
  },

  {
    label: "Dons & soutien",
    items: [
      {
        label: "Faire un don",
        to: "/dons/faire-un-don",
      },
      {
        label: "Explication de l’impact",
        to: "/dons/impact",
      },
    ],
  },

  {
    label: "Mon compte",
    items: user
      ? [
          {
            label: "Profil utilisateur",
            to: "/mon-compte/profil",
          },
          {
            label: "Mes réservations / locations",
            to: "/mon-compte/reservations",
          },
          {
            label: "Mes paiements",
            to: "/mon-compte/paiements",
          },
          {
            label: "Mes inscriptions aux ateliers",
            to: "/mon-compte/ateliers",
          },
          {
            label: "Déconnexion",
            to: "/logout",
          },
        ]
      : [
          {
            label: "Connexion",
            to: "/login",
          },
          {
            label: "Inscription",
            to: "/register",
          },
        ],
  },
];