import { experiences, type Experience } from "@/lib/content/experience"
import { milestones, type Milestone, type MilestoneId } from "@/lib/content/milestones"
import { projects, type Project } from "@/lib/content/projects"
import { profile, type SocialLink } from "@/lib/content/profile"
import { getMessages } from "./messages"
import type { Locale } from "./config"

type ExperienceCopy = Pick<Experience, "role" | "location" | "period">
type MilestoneCopy = Pick<Milestone, "title" | "description" | "date">
type ProjectCopy = Pick<Project, "title" | "subheading" | "summary" | "description" | "imageAlt" | "details">

const frenchExperience: Record<string, ExperienceCopy> = {
  convoroute: { role: "Fondateur et développeur logiciel", location: "États-Unis · À distance", period: { start: "juin 2026" } },
  "bounaim-auto": { role: "Stagiaire en ingénierie logicielle et IA", location: "Béni Mellal, Maroc", period: { start: "juil. 2026", end: "août 2026" } },
}

const frenchMilestones: Record<MilestoneId, MilestoneCopy> = {
  convoroute: { title: "Création de Convoroute LLC", date: "juin 2026", description: "Début du développement de chatbots de service client utilisant l’IA et intégrables à des sites web." },
  "autostock-ai": { title: "Développement d'AutoStock AI pendant mon stage", date: "juil.–août 2026", description: "Prévision des stocks et de la demande pour des magasins de pièces automobiles chez Bounaim Auto, avec un prototype Odoo allégé et un assistant IA en français et en anglais." },
  "dare-agent-reliability": { title: "Réalisation de l’étude DARE-Bench", date: "2026", description: "Réalisation de 240 expériences et publication de l’analyse et des éléments permettant de reproduire les résultats." },
  medskel: { title: "Évaluation de medskel", date: "2026", description: "Comparaison d’une méthode publiée de squelettisation avec l’amincissement sur des formes synthétiques et des images rétiniennes." },
  recall: { title: "Ajout des sessions enregistrées et des notes dans Recall", date: "2026", description: "Implémentation du stockage des enregistrements, des transcriptions, des repères et des notes structurées." },
}

const frenchProjects: Record<string, ProjectCopy> = {
  "dare-agent-reliability": {
    title: "Étude de fiabilité DARE-Bench",
    subheading: "Tests répétés d’un agent de science des données",
    summary: "Étudier si un agent IA réussit une même tâche de façon constante.",
    description: "Un score moyen peut masquer des résultats variables. J’ai étudié si accorder davantage de tours à un agent de science des données améliore à la fois son taux de réussite et la constance de ses résultats. Un tour correspond à un cycle où l’agent écrit du code, l’exécute et examine le résultat.",
    imageAlt: "Résultats de l’étude de fiabilité DARE-Bench",
    details: {
      headings: { motivation: "Question de recherche", built: "Protocole de l’étude", technicalDetails: "Dispositif d’évaluation", outcome: "Résultats et limites" },
      motivation: "Un agent qui réussit une tâche peut-il la réussir à nouveau ? J’ai comparé des tentatives répétées plutôt qu’un seul résultat par tâche.",
      built: [
        "Un ensemble fixe de 24 tâches de science des données, chacune répétée cinq fois avec des limites de trois et cinq tours, soit 240 exécutions.",
        "Une évaluation avec l’outil officiel de DARE-Bench, puis une analyse des tâches toujours réussies, toujours échouées ou aux résultats variables.",
        "Des scripts pour vérifier les fichiers de résultats et reproduire les tableaux et les figures.",
      ],
      technicalDetails: [
        "L’étude utilise l’agent de DARE-Bench sans modification, avec une version fixe de GPT-4.1 mini et un environnement isolé Docker.",
        "Le modèle et les tâches restent identiques pour les deux limites de tours.",
      ],
      role: "J’ai conçu et mené cette étude indépendante, analysé les résultats et documenté l’expérience.",
      outcome: "Le taux de réussite est passé de 34,2 % avec trois tours à 50 % avec cinq. Les tâches aux résultats variables—certaines répétitions réussies, d’autres échouées—sont également passées de 7 à 10 sur 24. Davantage de tours a amélioré la réussite moyenne sans rendre toutes les tâches constantes ; certaines tâches auparavant toujours échouées ont commencé à réussir occasionnellement. Cela ne démontre pas que davantage de tours rend toujours les agents moins fiables. Ces résultats concernent un seul modèle et un ensemble fixe de tâches.",
    },
  },
  "autostock-ai": {
    title: "AutoStock AI",
    subheading: "Prévision du stock et de la demande pour les magasins de pièces auto",
    summary: "Savoir ce qu’un petit magasin de pièces auto a, ce qui se vend et ce qu’il faut commander.",
    description: "J’ai développé AutoStock AI pour les petits magasins de pièces auto : il lit les fichiers Excel du magasin, prévoit la demande et suggère quoi commander. Le projet est né de mon stage d’été chez Bounaim Auto. La première version était un module Odoo ; trop lourd, je l’ai reconstruit plus léger, de zéro.",
    imageAlt: "Page d’accueil d’AutoStock AI avec les alertes de stock et l’assistant du magasin",
    details: {
      headings: { motivation: "Le problème", built: "Ce que j’ai réalisé", technicalDetails: "Comment ça marche", outcome: "Résultats et limites" },
      motivation: "La plupart des petits magasins de pièces auto gèrent leur stock sur Excel. Ils sont en rupture sur les pièces qui se vendent et gardent de l’argent bloqué dans des pièces qui ne bougent jamais.",
      built: [
        "Import du stock depuis les fichiers Excel ou CSV du magasin, avec chaque ligne refusée expliquée.",
        "Prévisions de la demande à 7, 30 et 60 jours, avec une fourchette honnête.",
        "Suggestions de commande groupées par fournisseur, arrondies aux tailles de colis, chacune avec une raison en une ligne — une personne valide chaque ligne.",
        "Un assistant IA qui répond aux questions en français ou en anglais à partir des chiffres réels du magasin.",
        "Des alertes quotidiennes pour les problèmes de stock et les ventes inhabituelles, 3 par jour au maximum.",
      ],
      technicalDetails: [
        "FastAPI et PostgreSQL côté serveur, React et TypeScript côté site, le tout empaqueté en application Windows qui fonctionne hors ligne.",
        "Chaque pièce est classée selon la façon dont elle se vend ; plusieurs méthodes de prévision s’affrontent sur 12 fenêtres passées, et une méthode n’est utilisée que si elle bat la moyenne sur 4 semaines d’au moins 5 %.",
        "La première version était un module Odoo. Après 9 jours, nous avons arrêté — l’essentiel du travail partait dans la plateforme — et reconstruit l’application sans ERP.",
      ],
      role: "J’ai conçu et développé l’application, le back-end, le site et le design ; Badr Lasri a mené les mathématiques de prévision et l’évaluation statistique.",
      outcome: "Sur un magasin simulé (2 014 pièces, 3 agences, 2 ans, 838 738 lignes de ventes), les prévisions avaient 37 % d’erreur en moins à 60 jours qu’une moyenne sur 4 semaines, et les ventes perdues tombaient à 5,5 %, contre 8,1 % pour la règle de réapprovisionnement classique. Plus de 800 tests automatisés passent. Ces chiffres viennent d’un magasin simulé ; un essai dans un vrai magasin est la prochaine étape.",
    },
  },
  "medskel-ai": {
    title: "MedSkel AI",
    subheading: "Segmentation des vaisseaux de la rétine avec un U-Net",
    summary: "Détecter, tracer et mesurer les vaisseaux sanguins des yeux.",
    description: "J’ai développé une application de deep learning qui détecte, trace et mesure les vaisseaux sanguins de la rétine. C’est un prototype de recherche, pas un dispositif médical. J’ai entraîné un U-Net de zéro sur 510 images FIVES avec un GPU portable de 4 Go.",
    imageAlt: "Courbes d’entraînement du modèle de segmentation des vaisseaux MedSkel AI",
    details: {
      headings: { motivation: "Question de recherche", built: "Ce que j’ai réalisé", technicalDetails: "Dispositif d’entraînement", outcome: "Résultats et limites" },
      motivation: "Deux personnes qui tracent un même vaisseau peuvent ne pas être d’accord. Je voulais voir si un U-Net entraîné de zéro pouvait tracer les vaisseaux et les mesurer avec une constance proche de celle des experts humains.",
      built: [
        "Un U-Net implémenté et entraîné de zéro sur 510 images rétiniennes FIVES.",
        "Une étape de mesure utilisant les lignes centrales MedSkel pour compter les branches des vaisseaux et mesurer leurs longueurs.",
        "Une évaluation sur les 200 images du test officiel FIVES et sur 28 images CHASE_DB1 jamais vues par le modèle.",
      ],
      technicalDetails: [
        "L’entraînement a tourné sur un GPU portable de 4 Go.",
        "La fonction de coût combine l’entropie croisée binaire et la perte Dice douce ; le Dice de validation a été suivi sur des découpes fixes.",
        "Les images du test et de CHASE_DB1 n’ont jamais servi à l’entraînement.",
      ],
      role: "J’ai conçu et entraîné le modèle, mené l’évaluation et documenté les résultats.",
      outcome: "Le Dice a atteint 0,889 sur les 200 images du test officiel FIVES et 0,766 sur les images CHASE_DB1 jamais vues, proche de l’accord de 0,777 entre deux experts humains. La mesure avec les lignes centrales MedSkel a divisé par deux la variation du nombre de branches par rapport à l’amincissement classique (26 % contre 53 %). Ces résultats concernent des images rétiniennes de deux bases de données ; l’application est un prototype de recherche, pas un dispositif médical.",
    },
  },
  scan2blend: {
    title: "Scan2Blend",
    subheading: "Scans 3D de téléphone modifiables dans Blender",
    summary: "Un CNN trouve les parties d’un vrai scan de téléphone pour les modifier une par une dans Blender.",
    description: "Un scan de téléphone est une seule peau solide : on tire l’anse et toute la tasse suit. Scan2Blend prend un scan .glb et le transforme en fichier Blender modifiable. Un réseau de neurones convolutif 3D, entraîné uniquement sur des objets générés par ordinateur, propose les parties ; chaque partie bordée par un vrai pli devient un objet Blender séparé, avec sa texture photo et des curseurs pour la remodeler. Développé avec mon camarade Yassine Hamda Benchekroun.",
    imageAlt: "Scan2Blend découpant une tasse scannée en parties colorées",
    details: {
      headings: { motivation: "Question de recherche", built: "Ce que nous avons réalisé", technicalDetails: "Comment ça marche", outcome: "Résultats et limites" },
      motivation: "Un CNN entraîné uniquement sur des objets générés par ordinateur peut-il trouver les parties d’un vrai scan de téléphone assez bien pour le rendre modifiable dans Blender ? Nous n’avions aucune collection de scans avec les parties déjà marquées, alors nous avons créé nos propres objets d’entraînement.",
      built: [
        "Une base de 2 000 objets générés par ordinateur et 5 200 scans simulés, abîmés exprès avec les mêmes problèmes qu’un scan de téléphone.",
        "Trois CNN entraînés et comparés : un modèle 3D voxel (utilisé dans l’app), un modèle 2D de zéro et un ResNet-18 2D.",
        "Une application Windows avec installateur (v1.2.0), entièrement hors ligne : on dépose un scan, on voit les parties, on les ouvre dans Blender.",
      ],
      technicalDetails: [
        "Le réseau propose les parties ; un contrôle des plis décide lesquelles deviennent des objets Blender séparés, donc un objet sans pli net reste d’une seule pièce.",
        "Tout tourne sur l’ordinateur de l’utilisateur, sans carte graphique ; l’app ne va en ligne que pour vérifier sur GitHub s’il y a une nouvelle version.",
      ],
      role: "Projet en équipe avec Yassine Hamda Benchekroun. Nous avons créé la base de données, entraîné les réseaux et publié l’app et son installateur.",
      outcome: "Sur 200 objets de test jamais vus, la reconnaissance des formes atteint 88,7 % contre 45,1 % pour un choix majoritaire, et le recouvrement de l’objet complet 90 % contre 22 % pour la seule surface scannée. Le point faible, ce sont les trous, à 37 %, contre environ 82 % pour les boîtes et les cylindres. Sur de vrais scans, les propositions restent approximatives : les objets simples marchent le mieux, et les pieds fins, petites roues et oreilles sont encore trop difficiles.",
    },
  },
  recall: {
    title: "Recall",
    subheading: "Enregistrement, transcription et notes",
    summary: "Un prototype mobile pour enregistrer les conversations et créer des notes.",
    description: "Je développe Recall pour retrouver plus facilement le contenu des conversations enregistrées. L’application associe enregistrement local, transcription, repères et notes générées à partir du texte.",
    imageAlt: "Visuel du projet Recall avec une forme d’onde audio abstraite, pas une capture de l’application",
    details: {
      headings: { motivation: "Ce que j’explore", built: "Fonctions déjà implémentées", technicalDetails: "Stockage des sessions", outcome: "État actuel" },
      motivation: "Un enregistrement doit rester utile même lorsqu’un service d’IA est indisponible. Je sépare l’enregistrement local de la transcription et de la génération de notes.",
      built: [
        "L’enregistrement et la transcription en direct, avec des sessions enregistrées, la lecture audio et des repères.",
        "Des résumés, points clés, actions à suivre et chapitres thématiques générés à partir de la transcription.",
        "Des traitements relançables qui préservent l’audio et les transcriptions lorsqu’une requête échoue.",
      ],
      technicalDetails: [
        "Les transcriptions originales et corrigées par l’IA restent séparées. Le texte sélectionné sert au traitement, sans être considéré comme une vérité garantie.",
        "Les sessions et les notes générées sont stockées dans SQLite. Les clés d’API permanentes restent côté serveur.",
        "Les notes sont signalées comme obsolètes lorsque leur transcription source change.",
      ],
      role: "Je développe l’application mobile, le serveur, le stockage et les traitements.",
      outcome: "Il s’agit d’un prototype en développement, pas d’une application publiée. Les enregistrements et les notes déjà générées sont accessibles hors ligne ; la transcription et la génération de notes nécessitent une connexion. La transcription de conversations mêlant plusieurs langues nécessite encore des tests, ainsi que des vérifications supplémentaires sur appareil.",
    },
  },
  medskel: {
    title: "medskel",
    subheading: "Mesure des vaisseaux sanguins à partir d’images",
    summary: "Tester une méthode publiée de mesure des lignes centrales des vaisseaux.",
    description: "Deux personnes peuvent tracer différemment un même vaisseau sanguin. J’ai étudié l’effet de ces différences sur les mesures obtenues après réduction des vaisseaux tracés à leurs lignes centrales.",
    imageAlt: "Expériences de squelettisation et mesures vasculaires avec medskel",
    details: {
      headings: { motivation: "Question de recherche", built: "Implémentation et expériences", technicalDetails: "Méthode de mesure", outcome: "Résultats et limites" },
      motivation: "Simplifier le contour d’un vaisseau rend-il les mesures moins sensibles aux différences entre les tracés de deux personnes ?",
      built: [
        "Une implémentation Python de la méthode de squelettisation publiée par Saidou, Zineddine et Rhazzaf en 2024.",
        "Des outils de mesure et des vérifications sur des formes de géométrie connue.",
        "Des expériences comparant la méthode à l’amincissement de pixels, dont 28 images rétiniennes tracées par deux observateurs.",
      ],
      technicalDetails: [
        "Le traitement simplifie le contour, construit un squelette à partir d’un diagramme de Voronoï et mesure les branches obtenues.",
        "Une construction indépendante par front d’onde vérifie des formes convexes simples ; elle ne prend pas en charge toutes les formes concaves.",
      ],
      role: "J’ai implémenté la méthode publiée, conçu les expériences et évalué les résultats.",
      outcome: "Pour la configuration évaluée, l’écart relatif médian entre observateurs sur la longueur totale des vaisseaux était de 3,2 %, contre 9,3 % pour l’amincissement. En revanche, les positions des lignes centrales concordaient moins bien et le traitement était plus lent. Un meilleur accord entre observateurs ne démontre ni une meilleure exactitude ni une validité clinique.",
    },
  },
  "uemf-presence": {
    title: "UEMF Presence",
    subheading: "Suivi des présences à l’université",
    summary: "Un projet universitaire avec pointage GPS et QR renouvelé régulièrement.",
    description: "Réalisé avec trois camarades de classe pour un module de recherche opérationnelle à l’EIDIA, ce système associe emplois du temps récurrents, pointage GPS et QR renouvelé régulièrement, historique des présences et vérification par les enseignants.",
    imageAlt: "Tableau de bord UEMF Presence avec des données de démonstration",
    details: {
      headings: { built: "Gestion des présences", technicalDetails: "Pointage et vérification", outcome: "Portée de la démo" },
      built: [
        "Des tableaux de bord distincts pour les étudiants, les enseignants et les administrateurs.",
        "Des emplois du temps récurrents, le pointage, l’historique des présences et des rapports CSV.",
      ],
      technicalDetails: [
        "Les jetons QR utilisent HMAC-SHA256 et changent toutes les 10 secondes.",
        "Les pointages suspects sont signalés pour vérification, sans être considérés comme des preuves de fraude.",
      ],
      outcome: "Le déploiement public est une démonstration utilisant des données fictives, pas un service exploité par l’université.",
    },
  },
}

export function getLocalizedProfile(locale: Locale) {
  const messages = getMessages(locale)
  return { roles: messages.hero.roles, bio: messages.home.bio }
}

export function getLocalizedSocialLinks(locale: Locale): SocialLink[] {
  const links = getMessages(locale).connect.links
  return [
    { name: links.resume, href: profile.resumeUrl, isExternal: false, icon: "resume" },
    { name: links.contact, href: locale === "fr" ? "/fr/contact" : "/contact", isExternal: false, icon: "send" },
    { name: links.github, href: profile.githubUrl, isExternal: true, icon: "github" },
    { name: links.linkedin, href: profile.linkedinUrl, isExternal: true, icon: "linkedin" },
    { name: links.frenchResume, href: profile.frenchResumeUrl, isExternal: false, icon: "resume" },
    { name: links.email, href: "mailto:" + profile.email, isExternal: true, icon: "mail" },
  ]
}

export function getLocalizedExperiences(locale: Locale) {
  if (locale === "en") return experiences
  return experiences.map((experience) => ({ ...experience, ...frenchExperience[experience.id] }))
}

export function getLocalizedMilestones(locale: Locale) {
  if (locale === "en") return milestones
  return milestones.map((milestone) => ({ ...milestone, ...frenchMilestones[milestone.id] }))
}

export function getLocalizedProject(project: Project, locale: Locale): Project {
  if (locale === "en") return project
  const translation = frenchProjects[project.slug]
  if (!translation) return project
  return { ...project, ...translation, details: { ...translation.details } }
}

export function getLocalizedProjects(locale: Locale) {
  return projects.map((project) => getLocalizedProject(project, locale))
}

export function getLocalizedSkillsVenn(locale: Locale) {
  return { image: profile.avatar, skills: getMessages(locale).home.venn }
}
