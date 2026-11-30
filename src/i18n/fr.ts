/** French UI strings. This is the reference file: en.ts and ru.ts must match its shape. */
const fr = {
  meta: {
    homeTitle: 'Viktoria — Studio de piano',
    homeDescription:
      'Cours de piano pour enfants et adultes, du premier contact avec le clavier au perfectionnement. Réservez votre cours d’essai.',
    teachersTitle: 'Les professeurs — Viktoria, studio de piano',
    teachersDescription:
      'Rencontrez les professeurs du studio de piano Viktoria : des pianistes passionnés, attentifs au rythme de chaque élève.',
  },
  nav: {
    label: 'Navigation principale',
    courses: 'Cours',
    teachers: 'Professeurs',
    contact: 'Contact',
    bookTrial: 'Réserver un essai',
    skipToContent: 'Aller au contenu',
  },
  languageSwitcher: {
    label: 'Choisir la langue',
  },
  hero: {
    eyebrow: 'Studio de piano',
    title: 'Le piano, à votre rythme',
    lead: 'Des cours individuels pour enfants et adultes, dans un cadre calme et lumineux. Débutant ou pianiste confirmé, vous avancez avec un professeur qui vous écoute.',
    cta: 'Réserver un cours d’essai',
    secondary: 'Découvrir les cours',
    imageAlt: 'Partition ouverte sur le pupitre d’un piano',
  },
  intro: {
    eyebrow: 'Le studio',
    title: 'Un lieu pour apprendre, jouer et progresser',
    body: 'Chez Viktoria, chaque élève est accompagné personnellement. Nous prenons le temps de comprendre vos envies — le répertoire qui vous fait rêver, vos objectifs, votre disponibilité — pour construire un parcours qui vous ressemble.',
    points: [
      {
        title: 'Cours individuels',
        text: 'Un professeur, un élève : toute l’attention est pour vous.',
      },
      {
        title: 'Tous les répertoires',
        text: 'Classique, jazz, musiques de film ou chansons que vous aimez.',
      },
      {
        title: 'En trois langues',
        text: 'Les cours sont donnés en français, en anglais ou en russe.',
      },
    ],
    imageAlt: 'Clavier de piano vu de près',
  },
  courses: {
    eyebrow: 'Les cours',
    title: 'Un cours pour chaque pianiste',
    lead: 'Quel que soit votre âge ou votre niveau, il y a une place pour vous au clavier.',
    items: {
      kids: {
        title: 'Enfants',
        text: 'Une découverte ludique du piano : écoute, rythme et premières mélodies, avec le plaisir de jouer comme fil conducteur.',
        imageAlt: 'Touches de piano dans une lumière douce',
      },
      adults: {
        title: 'Adultes',
        text: 'Commencer ou reprendre le piano à l’âge adulte, avec un programme adapté à votre emploi du temps et à vos goûts.',
        imageAlt: 'Mains d’un pianiste sur le clavier d’un piano droit',
      },
      beginners: {
        title: 'Débutants',
        text: 'Les bases solides dès le départ : posture, lecture des notes et premiers morceaux, pas à pas et sans pression.',
        imageAlt: 'Partition de piano ouverte',
      },
      advanced: {
        title: 'Avancés',
        text: 'Technique, interprétation et travail du répertoire, pour préparer une audition, un concours ou simplement aller plus loin.',
        imageAlt: 'Mains d’un pianiste sur un piano à queue',
      },
    },
    cta: 'Essayer ce cours',
  },
  teachersTeaser: {
    title: 'Des professeurs à l’écoute',
    text: 'Pianistes et pédagogues, nos professeurs partagent la même conviction : on progresse mieux quand on prend plaisir à jouer.',
    cta: 'Rencontrer les professeurs',
  },
  teachers: {
    eyebrow: 'L’équipe',
    title: 'Les professeurs',
    lead: 'Des musiciens passionnés par la transmission, qui adaptent leur enseignement à chaque élève.',
    languagesLabel: 'Langues',
    items: {
      viktoria: {
        role: 'Fondatrice · Professeure de piano',
        bio: 'Pianiste de formation classique, Viktoria a fondé le studio pour offrir un enseignement exigeant et bienveillant, où chaque élève trouve sa propre voix au piano.',
        languages: 'Français, anglais, russe',
      },
      second: {
        role: 'Professeur de piano · Enfants et débutants',
        bio: 'Texte de présentation à compléter : parcours, approche pédagogique et répertoire de prédilection du professeur.',
        languages: 'Français, anglais',
      },
      third: {
        role: 'Professeure de piano · Niveaux avancés',
        bio: 'Texte de présentation à compléter : parcours, approche pédagogique et répertoire de prédilection de la professeure.',
        languages: 'Français, russe',
      },
    },
    ctaTitle: 'Envie de nous rencontrer ?',
    ctaText: 'Le cours d’essai est le meilleur moyen de faire connaissance.',
    cta: 'Réserver un cours d’essai',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Réservez votre cours d’essai',
    lead: 'Remplissez le formulaire : votre message s’ouvre dans WhatsApp, prêt à être envoyé. Nous vous répondons rapidement pour convenir d’un horaire.',
    name: 'Votre nom',
    course: 'Cours souhaité',
    courseAny: 'Je ne sais pas encore',
    availability: 'Vos disponibilités',
    availabilityPlaceholder: 'Ex. : mercredi après-midi, samedi matin',
    message: 'Votre message',
    messagePlaceholder: 'Parlez-nous de vous : âge de l’élève, niveau, envies…',
    submit: 'Envoyer via WhatsApp',
    note: 'Vous serez redirigé vers WhatsApp pour envoyer le message.',
    direct: 'Ou écrivez-nous directement sur WhatsApp :',
    // Template of the WhatsApp message. Empty lines are dropped automatically.
    template: {
      greeting: 'Bonjour, je souhaite réserver un cours d’essai de piano.',
      name: 'Nom',
      course: 'Cours',
      availability: 'Disponibilités',
    },
  },
  footer: {
    tagline: 'Studio de piano — cours pour enfants et adultes.',
    rights: 'Tous droits réservés.',
  },
};

export default fr;
export type Translations = typeof fr;
