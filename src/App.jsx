import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================

const NATURES_SHEETS = [
  {
    id: 'morpheme',
    name: 'Le Morphème',
    shortName: 'Morphème',
    category: 'variable',
    summary: 'Plus petite unité de signification que l\'on peut isoler dans un mot (dé- dans défaire).',
    pitfalls: 'Ne confonds pas morphème lexical libre (autonome : chanter) et morphème lexical lié (soudé : spir- dans respirer). Les marques de genre, nombre, personne et temps sont flexionnelles, les affixes sont dérivationnels.',
    items: [
      {
        title: 'Morphème lexical libre',
        desc: 'Autonome, peut s\'employer seul',
        words: 'chanter, terre, fer',
        example: 'déchanter = dé- + chanter'
      },
      {
        title: 'Morphème lexical lié',
        desc: 'Soudé à un autre morphème, jamais seul',
        words: 'spir-, carn-, gé-',
        example: 'respirer, carnivore, géologie'
      },
      {
        title: 'Morphème grammatical flexionnel',
        desc: 'Marque genre, nombre, personne, temps',
        words: '-s du pluriel, -ons, -ait',
        example: 'les chiens, nous chantons'
      },
      {
        title: 'Morphème grammatical dérivationnel',
        desc: 'Affixe : préfixe ou suffixe',
        words: 'dé-, in-, -able, -tion',
        example: 'défaire, invisible, livraison'
      },
      {
        title: 'Mot simple / mot complexe',
        desc: 'Un seul morphème lexical / plusieurs morphèmes',
        words: 'terre, fer / déchanter, automobile',
        example: 'Un mot complexe s\'analyse en morphèmes'
      }
    ]
  },
  {
    id: 'composition_savante',
    name: 'La Composition savante',
    shortName: 'Compo. savante',
    category: 'variable',
    summary: 'Former un mot nouveau en associant deux morphèmes lexicaux grecs ou latins.',
    pitfalls: 'Les morphèmes savants ne s\'emploient pas seuls en français (auto-, gé-, carn-, -vore, -logie) : c\'est le signe d\'une composition savante, pas d\'une dérivation.',
    items: [
      {
        title: 'Morphèmes grecs',
        desc: 'auto- (soi-même), gé- (terre), -logie (étude)',
        words: 'automobile, géologie, généalogie',
        example: 'La géologie étudie la Terre.'
      },
      {
        title: 'Morphèmes latins',
        desc: 'carn- (chair), -vore (qui mange), quadr- (quatre)',
        words: 'carnivore, quadrupède',
        example: 'Le lion est un carnivore.'
      },
      {
        title: 'Mono- / poly-',
        desc: 'Un seul / plusieurs',
        words: 'monothéisme, polyvalent',
        example: 'Le monothéisme croit en un seul dieu.'
      },
      {
        title: 'Bio- + -graphie',
        desc: 'Vie + écriture',
        words: 'biographie',
        example: 'Une biographie raconte une vie.'
      }
    ]
  },
  {
    id: 'composition_courante',
    name: 'La Composition courante',
    shortName: 'Compo. courante',
    category: 'variable',
    summary: 'Former un mot nouveau, au sens propre, en associant deux morphèmes lexicaux français.',
    pitfalls: 'Le mot composé a un sens propre, différent de la simple addition : un rouge-gorge n\'est pas une gorge rouge, c\'est un oiseau.',
    items: [
      {
        title: 'Nom + nom',
        desc: 'Deux noms associés',
        words: 'poisson-chat, timbre-poste',
        example: 'Un poisson-chat nage.'
      },
      {
        title: 'Verbe + nom',
        desc: 'Verbe + nom complément',
        words: 'portefeuille, porte-clés, passepartout',
        example: 'Elle range ses clés sur le porte-clés.'
      },
      {
        title: 'Adjectif + nom',
        desc: 'Adjectif + nom',
        words: 'rouge-gorge, nouveau-né, grand-père',
        example: 'Le rouge-gorge chante.'
      },
      {
        title: 'Préposition + nom / verbe',
        desc: 'préposition + nom ou verbe',
        words: 'pourboire, après-midi, sans-culotte',
        example: 'Il laisse un pourboire.'
      },
      {
        title: 'Structures complètes',
        desc: 'nom+prép+nom, adj+adj, adv+adj...',
        words: 'pomme de terre, aigre-doux, tout-puissant',
        example: 'Une pomme de terre cuite.'
      }
    ]
  },
  {
    id: 'locution',
    name: 'Les Locutions',
    shortName: 'Locution',
    category: 'variable',
    summary: 'Groupes de mots figés dont le sens global ne se déduit pas mot à mot.',
    pitfalls: 'Une locution est figée : on ne peut pas changer ses mots (« marcher sur des œufs » ne devient pas « marcher sur des coquilles »).',
    items: [
      {
        title: 'Locution verbale',
        desc: 'Groupe verbal figé',
        words: 'avoir l\'air, marcher sur des œufs',
        example: 'Il marche sur des œufs avec elle.'
      },
      {
        title: 'Locution adverbiale',
        desc: 'Vaut un adverbe',
        words: 'peut-être, à peu près',
        example: 'Il viendra peut-être.'
      },
      {
        title: 'Locution prépositionnelle',
        desc: 'Vaut une préposition',
        words: 'à côté de, à cause de',
        example: 'Assieds-toi à côté de moi.'
      },
      {
        title: 'Locution conjonctive',
        desc: 'Vaut une conjonction',
        words: 'parce que, bien que',
        example: 'Bien qu\'il pleuve, il sort.'
      }
    ]
  },
  {
    id: 'derivation',
    name: 'La Dérivation',
    shortName: 'Dérivation',
    category: 'invariable',
    summary: 'Former un mot en ajoutant des affixes (préfixes et/ou suffixes) à un radical.',
    pitfalls: 'Préfixe = modifie le SENS, nature inchangée (nom → prénom). Suffixe = modifie la NATURE, sens de base conservé (nom → nominatif).',
    items: [
      {
        title: 'Préfixe',
        desc: 'À gauche du radical, change le sens',
        words: 'dé-, in-, pré-, re-',
        example: 'nom → prénom (toujours un nom)'
      },
      {
        title: 'Suffixe',
        desc: 'À droite du radical, change la nature',
        words: '-able, -tion, -eur, -ment',
        example: 'nom → nominatif (adjectif)'
      },
      {
        title: 'Préfixe + suffixe',
        desc: 'Les deux à la fois',
        words: 'in-...-able, dé-...-tion',
        example: 'invisible, décoration'
      },
      {
        title: 'Modifications au contact',
        desc: 'in- devient im-/il-/ir-, consonne doublée',
        words: 'illisible, impossible, irréel, apposer',
        example: 'in + lisible → illisible'
      }
    ]
  },
  {
    id: 'radical_famille',
    name: 'Radical et famille de mots',
    shortName: 'Radical / famille',
    category: 'invariable',
    summary: 'La famille de mots regroupe tous les mots formés sur un même radical, véhiculant la même idée.',
    pitfalls: 'Le radical peut changer de forme : ce sont des allomorphes (chant/cant, mer/mar). La famille reste la même malgré le changement de forme.',
    items: [
      {
        title: 'Famille port-',
        desc: 'Porter, transport',
        words: 'portable, emporter, transport, porteur',
        example: 'Un ordinateur portable.'
      },
      {
        title: 'Famille form-',
        desc: 'Forme',
        words: 'formation, déformer, uniforme, formel',
        example: 'Une formation continue.'
      },
      {
        title: 'Famille chant/cant-',
        desc: 'Allomorphes chant et cant',
        words: 'chanteur, chantonner, cantatrice',
        example: 'La cantatrice chante.'
      },
      {
        title: 'Familles terr-, nom-, long-',
        desc: 'Terre, nom, longueur',
        words: 'terrain, atterrir, prénom, pronom, prolonger',
        example: 'L\'avion va atterrir.'
      },
      {
        title: 'Famille mer/mar-',
        desc: 'Allomorphes mer et mar',
        words: 'marin, maritime, outremer',
        example: 'Un marin expérimenté.'
      }
    ]
  },
  {
    id: 'autres_procedes',
    name: 'Les Autres procédés',
    shortName: 'Autres procédés',
    category: 'invariable',
    summary: 'Conversion, troncation, siglaison, mot-valise : d\'autres façons de créer des mots.',
    pitfalls: 'Le mot-valise fusionne deux mots (courriel = courrier + électronique) ; le sigle garde les initiales (SNCF) ; la troncation coupe la fin (métro).',
    items: [
      {
        title: 'Conversion',
        desc: 'Change de classe sans changer de forme',
        words: 'le manger, un jeune',
        example: 'Le manger est prêt.'
      },
      {
        title: 'Troncation',
        desc: 'Mot raccourci',
        words: 'ordi, manif, métro, psy, appart',
        example: 'Je prends le métro.'
      },
      {
        title: 'Siglaison',
        desc: 'Initiales des mots',
        words: 'SPA, PDG, BD, SNCF, ONU',
        example: 'Il lit une BD.'
      },
      {
        title: 'Mot-valise',
        desc: 'Fusion de deux mots',
        words: 'courriel, Brexit, bistronomie, burkini, attachiant',
        example: 'Envoie-moi un courriel.'
      }
    ]
  },
  {
    id: 'doublet_emprunt',
    name: 'Doublets et emprunts',
    shortName: 'Doublet / emprunt',
    category: 'invariable',
    summary: 'Emprunt : mot pris à une autre langue. Doublet : deux mots français issus du même ancêtre.',
    pitfalls: 'Ministère et métier viennent tous deux du latin ministerium : même ancêtre, deux évolutions, donc un doublet, pas une simple famille de mots.',
    items: [
      {
        title: 'Emprunts',
        desc: 'Mots venus d\'autres langues',
        words: 'job, slalom, pizza, sandwich',
        example: 'Il a trouvé un job.'
      },
      {
        title: 'Doublet',
        desc: 'Même ancêtre, deux formes',
        words: 'ministère / métier (ministerium)',
        example: 'Le métier d\'enseignant.'
      },
      {
        title: 'Accent circonflexe étymologique',
        desc: 'Trace d\'un ancien s disparu',
        words: 'ancêtre, forêt, hôpital',
        example: 'La forêt est dense.'
      },
      {
        title: 'Étymologie',
        desc: 'Origine et histoire des mots',
        words: 'morphé + logos',
        example: 'La morphologie étudie la forme des mots.'
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    word: 'in- (im-, il-, ir-)',
    caseA: 'Négatif : inégal, impossible, illégal, irréel',
    caseB: 'Dans, à l\'intérieur : importer, intérieur, irruption'
  },
  {
    word: 'préfixe / suffixe',
    caseA: 'Préfixe : modifie le SENS, nature inchangée (nom → prénom)',
    caseB: 'Suffixe : modifie la NATURE, sens de base conservé (nom → nominatif)'
  },
  {
    word: 'dérivation / composition',
    caseA: 'Dérivation : radical + affixes (gentillesse, mécontent)',
    caseB: 'Composition : deux morphèmes lexicaux (rouge-gorge, carnivore)'
  },
  {
    word: 'mot composé / locution',
    caseA: 'Mot composé : un mot nouveau (timbre-poste, portefeuille)',
    caseB: 'Locution : groupe figé (marcher sur des œufs, à côté de)'
  },
  {
    word: '-ment',
    caseA: 'Nom d\'action : rangement, attroupement',
    caseB: 'Adverbe : lentement, aveuglément'
  },
  {
    word: 'composition savante / courante',
    caseA: 'Savante : morphèmes grecs/latins (automobile, géologie)',
    caseB: 'Courante : morphèmes français (poisson-chat, rouge-gorge)'
  },
  {
    word: 'radical libre / lié',
    caseA: 'Libre, autonome : chanter dans déchanter',
    caseB: 'Lié, soudé : spir- dans respirer, carn- dans carnivore'
  },
  {
    word: 'famille de mots',
    caseA: 'Même radical ET même idée : portable, transport',
    caseB: 'Même forme, idée différente : porter / le port (maritime)'
  },
  {
    word: 'pluriel des composés',
    caseA: 'Nom et adjectif prennent la marque si le sens le permet : choux-fleurs, grands-mères',
    caseB: 'Verbe et préposition invariables : couvre-lits, timbres-poste, gratte-ciel'
  },
  {
    word: 'doublet / famille',
    caseA: 'Doublet : même ancêtre, deux formes (ministère / métier)',
    caseB: 'Famille : même radical actuel (ministère, ministre, administrateur)'
  }
];

const STEPS_DATA = [
  {
    id: 1,
    title: 'Fondations : les morphèmes',
    subtitle: 'Morphologie lexicale, morphèmes libres et liés, flexion et dérivation',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 1',
        title: 'Les morphèmes, les morceaux des mots',
        body: 'L\'essentiel : un mot complexe se découpe en morphèmes, ses plus petits morceaux de sens.\n\n• MORPHOLOGIE LEXICALE : la discipline qui étudie la structure et la formation des mots.\n• Le mot vient du grec morphé (« forme ») + logos (« traité »).\n• Le mot allemand Morphologie a été créé en 1790 par Goethe.\n\n• MORPHÈME : la plus petite unité de signification que l\'on peut isoler.\nExemple : dé- dans défaire.\n\nDeux sortes de morphèmes lexicaux (ils portent une idée) :\n• LIBRE : autonome, il peut s\'employer seul. Exemple : chanter, dans déchanter.\n• LIÉ : soudé à un autre morphème, jamais seul. Exemple : spir-, dans respirer.\n\nDeux sortes de morphèmes grammaticaux :\n• FLEXIONNEL : il marque seulement le genre, le nombre, la personne ou le temps.\nIl ne crée pas de mot nouveau. Exemples : -s du pluriel ; -ons dans chantons.\n• DÉRIVATIONNEL : il sert à fabriquer un mot nouveau.\nCe sont les AFFIXES : le PRÉFIXE, placé devant (dé- dans défaire), et le SUFFIXE, placé derrière (-eur dans chanteur).\n\n• Mot SIMPLE : un seul morphème lexical (terre, fer).\n• Mot COMPLEXE : plusieurs morphèmes (déchanter, automobile).\n\nÀ retenir : libre = autonome, lié = soudé ; flexionnel = il marque, dérivationnel = il fabrique un mot nouveau.',
        tip: 'Astuce : si tu peux couper le mot en morceaux qui ont chacun un sens, c\'est un mot complexe.'
      },
      {
        type: 'qcm',
        natureId: 'morpheme',
        prompt: 'La morphologie lexicale étudie...',
        options: ['La conjugaison des verbes', 'La structure et la formation des mots', 'L\'ordre des mots dans la phrase'],
        answer: 1,
        hint: 'Pense à morphé = forme.',
        explanationRight: 'Exact ! Morphologie = forme + traité : l\'étude de la forme et de la formation des mots.',
        explanationWrong: 'La conjugaison relève de la grammaire. La morphologie lexicale étudie comment les mots sont formés.',
        testTip: 'morphé (forme) + logos (traité).'
      },
      {
        type: 'qcm',
        natureId: 'morpheme',
        prompt: 'Dans « respirer », spir- est un morphème...',
        options: ['Lexical libre', 'Lexical lié', 'Grammatical flexionnel'],
        answer: 1,
        hint: 'Spir- peut-il s\'employer tout seul ?',
        explanationRight: 'Exact ! Spir- n\'existe jamais seul, il est soudé à d\'autres morphèmes : lexical lié.',
        explanationWrong: 'Un morphème libre s\'emploie seul (chanter). Spir- ne vit jamais seul : il est lié.',
        testTip: 'Jamais seul = lié.'
      },
      {
        type: 'clickword',
        natureId: 'morpheme',
        prompt: 'Clique sur le mot COMPLEXE :',
        tokens: ['terre', 'déchanter', 'fer', 'table'],
        correctIndex: 1,
        hint: 'Cherche le mot formé de plusieurs morphèmes.',
        explanationRight: 'Bien vu ! Dé- + chanter : deux morphèmes, donc un mot complexe.',
        explanationWrong: 'Terre, fer et table sont des mots simples (un seul morphème lexical). Déchanter = dé- + chanter.',
        testTip: 'Coupable en morceaux de sens = complexe.'
      },
      {
        type: 'qcm',
        natureId: 'morpheme',
        prompt: 'Le -s du pluriel dans « les chiens » est un morphème...',
        options: ['Lexical', 'Grammatical flexionnel', 'Grammatical dérivationnel'],
        answer: 1,
        hint: 'Il marque le nombre, pas un mot nouveau.',
        explanationRight: 'Exact ! Genre, nombre, personne, temps = flexion.',
        explanationWrong: 'Les affixes créent des mots nouveaux (dérivationnel) ; le -s marque seulement le pluriel (flexionnel).',
        testTip: 'Nombre = flexion.'
      },
      {
        type: 'duel',
        natureId: 'morpheme',
        word: 'dé-',
        sentenceA: 'Défaire un nœud.',
        sentenceB: 'Nous partirons demain matin.',
        prompt: 'Dans quelle phrase dé- est-il un préfixe qui marque le contraire ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Défaire = dé- + faire, le contraire de faire. Demain ne se coupe pas en dé- + main.',
        explanationRight: 'Exact ! Défaire se coupe en dé- + faire : dé- marque le contraire. Demain est un mot simple, sans préfixe.',
        explanationWrong: 'Dans « demain », il n\'y a pas de préfixe dé- : c\'est un mot simple. Le préfixe de contraire est dans défaire, phrase A.',
        testTip: 'dé- = contraire, séparation.'
      },
      {
        type: 'qcm',
        natureId: 'morpheme',
        prompt: '« Automobile » est un mot...',
        options: ['Simple', 'Complexe', 'Invariable'],
        answer: 1,
        hint: 'Auto- + mobile : combien de morphèmes ?',
        explanationRight: 'Exact ! Deux morphèmes lexicaux : mot complexe, formé par composition savante.',
        explanationWrong: 'Auto- et mobile sont deux morphèmes : le mot est complexe.',
        testTip: 'Deux morphèmes = complexe.'
      },
      {
        type: 'ardoise',
        natureId: 'morpheme',
        title: 'Exercice sur ardoise — Page blanche morphèmes',
        prompt: 'Sur ton ardoise, de mémoire, en 4 points : 1. définis la morphologie lexicale ; 2. définis le morphème ; 3. dis ce qu\'est un morphème lexical libre, avec un exemple ; 4. dis ce qu\'est un morphème lexical lié, avec un exemple.',
        checklist: [
          '1. Morphologie lexicale : étude de la structure et de la formation des mots',
          '2. Morphème : plus petite unité de signification (dé- dans défaire)',
          '3. Libre : autonome, ex. chanter dans déchanter',
          '4. Lié : soudé, jamais seul, ex. spir- dans respirer'
        ],
        tip: 'Page blanche : écris les 4 points d\'abord, vérifie ensuite.'
      }
    ]
  },
  {
    id: 2,
    title: 'Composition savante et courante',
    subtitle: 'Deux morphèmes lexicaux, un mot nouveau au sens propre',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 2',
        title: 'Composer : deux morphèmes lexicaux, un mot nouveau',
        body: 'L\'essentiel : composer, c\'est associer deux morphèmes lexicaux pour créer un mot nouveau.\n\n• COMPOSITION : associer deux morphèmes lexicaux.\n• Chaque morceau porte une idée.\n• Le résultat est un mot nouveau, avec un sens propre, c\'est-à-dire un sens nouveau, à lui.\nExemple : un rouge-gorge est un oiseau, pas une gorge rouge.\n\nDeux sortes, selon l\'origine des morceaux :\n• SAVANTE : morphèmes grecs ou latins.\nExemples : automobile, généalogie, carnivore, géologie, monothéisme, quadrupède.\n• COURANTE : morphèmes lexicaux français.\nExemples : poisson-chat, rouge-gorge, portefeuille, gendarme, pourboire, nouveau-né, passepartout, presqu\'île, vivre-ensemble, après-midi.\n\nÀ retenir : grec ou latin = composition savante ; français = composition courante. Dans les deux cas : deux morphèmes lexicaux, un sens propre.',
        tip: 'Le sens du composé est propre : un rouge-gorge est un oiseau, pas une gorge rouge.'
      },
      {
        type: 'qcm',
        natureId: 'composition_savante',
        prompt: '« Carnivore » est formé par...',
        options: ['Dérivation', 'Composition savante', 'Composition courante'],
        answer: 1,
        hint: 'Carn- (chair) et -vore (qui mange) viennent du latin.',
        explanationRight: 'Exact ! Morphèmes latins carn- + -vore : composition savante.',
        explanationWrong: 'Les morphèmes ne sont pas des mots français autonomes : ce sont des morphèmes savants latins.',
        testTip: 'Grec/latin = savante.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: '« Portefeuille » est formé par...',
        options: ['Composition savante', 'Composition courante', 'Dérivation'],
        answer: 1,
        hint: 'Porte et feuille sont des mots français.',
        explanationRight: 'Exact ! Deux morphèmes lexicaux français : composition courante.',
        explanationWrong: 'Porte et feuille existent en français : composition courante, pas savante.',
        testTip: 'Mots français = courante.'
      },
      {
        type: 'clickword',
        natureId: 'composition_courante',
        prompt: 'Clique sur le mot composé COURANT :',
        tokens: ['géologie', 'rouge-gorge', 'monothéisme', 'quadrupède'],
        correctIndex: 1,
        hint: 'Cherche les deux mots français.',
        explanationRight: 'Bien vu ! Rouge + gorge : composition courante.',
        explanationWrong: 'Géologie, monothéisme et quadrupède sont savants. Rouge-gorge associe deux mots français.',
        testTip: 'Deux mots français = courante.'
      },
      {
        type: 'qcm',
        natureId: 'composition_savante',
        prompt: '« Géologie » se décompose en...',
        options: ['gé- (terre) + -logie (étude)', 'géo + logis', 'géol- + -ogie'],
        answer: 0,
        hint: 'Pense à généalogie, biologie.',
        explanationRight: 'Exact ! Gé- (terre) + -logie (étude) : l\'étude de la Terre.',
        explanationWrong: 'Le suffixe savant -logie signifie « étude » et gé- signifie « terre ».',
        testTip: '-logie = étude.'
      },
      {
        type: 'duel',
        natureId: 'composition_courante',
        word: 'gorge',
        sentenceA: 'Le rouge-gorge chante dans le jardin.',
        sentenceB: 'Elle a mal à la gorge.',
        prompt: 'Dans quelle phrase « gorge » fait-il partie d\'un mot composé ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Cherche le trait d\'union et le sens propre (un oiseau).',
        explanationRight: 'Exact ! Rouge-gorge est un mot composé qui désigne un oiseau, sens propre.',
        explanationWrong: 'Dans la phrase B, gorge est un nom simple. Le composé est rouge-gorge, phrase A.',
        testTip: 'Sens propre + trait d\'union = composé.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: 'Lequel de ces mots est un composé courant ?',
        options: ['Automobile', 'Généalogie', 'Pourboire', 'Carnivore'],
        answer: 2,
        hint: 'Pour + boire : deux mots français.',
        explanationRight: 'Exact ! Pourboire = pour + boire, composition courante soudée.',
        explanationWrong: 'Automobile, généalogie et carnivore sont savants. Pourboire associe pour et boire.',
        testTip: 'pour + boire = courante.'
      },
      {
        type: 'ardoise',
        natureId: 'composition_courante',
        title: 'Exercice sur ardoise — Savante ou courante ?',
        prompt: 'Sur ton ardoise, trace deux colonnes : 1. « Composition savante » ; 2. « Composition courante ». Classe ces 8 mots : automobile, géologie, poisson-chat, monothéisme, nouveau-né, carnivore, passepartout, portefeuille.',
        checklist: [
          '1. Savante (grec/latin) : automobile, géologie, monothéisme, carnivore',
          '2. Courante (français) : poisson-chat, nouveau-né, passepartout, portefeuille'
        ],
        tip: 'Grec/latin d\'un côté, mots français de l\'autre.'
      }
    ]
  },
  {
    id: 3,
    title: 'Structures, écritures et locutions',
    subtitle: 'Nom+nom, verbe+nom... soudés, trait d\'union, préposition, juxtaposés',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 3',
        title: 'Structures, écritures, locutions et pluriel',
        body: 'L\'essentiel : un mot composé a une structure, quatre écritures possibles, et un pluriel qui ne marque que le nom et l\'adjectif.\n\nSTRUCTURES (la nature de chaque morceau) :\n• nom + nom : poisson-chat\n• nom + préposition + nom : pomme de terre\n• nom + adjectif : coffre-fort\n• adjectif + nom : rouge-gorge\n• verbe + nom : portefeuille\n• préposition + nom : pourboire\n• préposition + verbe : sous-entendre\n• adjectif + adjectif : aigre-doux\n• adverbe + adjectif : tout-puissant\n\nÉCRITURES (quatre façons de l\'écrire) :\n• soudés : portemanteau, contretemps\n• trait d\'union : timbre-poste, chef-d\'œuvre\n• avec préposition : chemin de fer, machine à laver\n• juxtaposés : chaise longue, compte rendu\n• JUXTAPOSÉS = deux mots simplement posés côte à côte, sans trait d\'union ni préposition (chaise longue).\n\nLOCUTION :\n• Un groupe de mots figé, soudé, qui fonctionne comme un seul mot.\n• Son sens ne se devine pas mot à mot.\n• Verbale = elle joue le rôle d\'un verbe : marcher sur des œufs.\n• Adverbiale = le rôle d\'un adverbe : peut-être.\n• Prépositionnelle = le rôle d\'une préposition : à côté de.\n• Conjonctive = le rôle d\'une conjonction : parce que, bien que.\n\nPLURIEL :\n• Seuls le nom et l\'adjectif prennent la marque, si le sens le permet : choux-fleurs, grands-mères.\n• Regarde où va le s : couvre-lits, timbres-poste, gratte-ciel.\n\nÀ retenir : structure = nature des morceaux ; locution = groupe figé ; au pluriel, seuls nom et adjectif peuvent prendre la marque.',
        tip: 'Pour le pluriel, demande-toi ce qui peut varier : un nom ou un adjectif, jamais un verbe ni une préposition.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: '« Portefeuille » a pour structure...',
        options: ['Nom + nom', 'Verbe + nom', 'Adjectif + nom'],
        answer: 1,
        hint: 'Porte vient du verbe porter.',
        explanationRight: 'Exact ! Verbe (porte) + nom (feuille), comme porte-clés.',
        explanationWrong: 'Porte est une forme du verbe porter : verbe + nom.',
        testTip: 'porte-clés, portefeuille = verbe + nom.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: '« Timbre-poste » est écrit...',
        options: ['Soudé', 'Avec un trait d\'union', 'Avec une préposition', 'Juxtaposé'],
        answer: 1,
        hint: 'Regarde le signe entre les deux mots.',
        explanationRight: 'Exact ! Trait d\'union, comme chef-d\'œuvre.',
        explanationWrong: 'Il y a un trait d\'union visible entre timbre et poste.',
        testTip: 'Trait d\'union = écriture composée.'
      },
      {
        type: 'clickword',
        natureId: 'locution',
        prompt: 'Clique sur le groupe figé qui joue le rôle d\'un verbe (la locution verbale) :',
        tokens: ['marcher vite', 'marcher sur des œufs', 'marcher dans la rue', 'marcher le matin'],
        correctIndex: 1,
        hint: 'Cherche le groupe figé dont le sens ne se déduit pas mot à mot.',
        explanationRight: 'Exact ! « Marcher sur des œufs » est une locution verbale figée : se conduire prudemment. Les autres groupes sont libres.',
        explanationWrong: 'Marcher vite, dans la rue, le matin sont des groupes libres. La locution figée est « marcher sur des œufs ».',
        testTip: 'Locution = bloc figé.'
      },
      {
        type: 'qcm',
        natureId: 'locution',
        prompt: '« À côté de » joue le rôle d\'une préposition : c\'est une locution...',
        options: ['Verbale', 'Adverbiale', 'Prépositionnelle', 'Conjonctive'],
        answer: 2,
        hint: 'Elle introduit un complément, comme une préposition.',
        explanationRight: 'Exact ! Elle vaut une préposition : locution prépositionnelle.',
        explanationWrong: 'Elle joue le rôle d\'une préposition devant un nom : prépositionnelle.',
        testTip: 'À côté de + nom = prépositionnelle.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: 'Pluriel de « grand-mère » ?',
        options: ['grand-mères', 'grands-mères', 'grandes-mères'],
        answer: 1,
        hint: 'Grand est un adjectif, mère un nom : les deux peuvent varier, mais grand reste au masculin dans l\'usage figé.',
        explanationRight: 'Exact ! Des grands-mères : adjectif et nom prennent la marque.',
        explanationWrong: 'On écrit grands-mères : grand prend un s, mère prend un s.',
        testTip: 'Adjectif + nom au pluriel.'
      },
      {
        type: 'duel',
        natureId: 'locution',
        word: 'main',
        sentenceA: 'Il demande la main de sa fiancée.',
        sentenceB: 'Il lève la main en classe.',
        prompt: 'Dans quelle phrase y a-t-il une locution figée ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Demander la main de quelqu\'un = demander en mariage.',
        explanationRight: 'Exact ! « Demander la main de quelqu\'un » est une locution verbale figée.',
        explanationWrong: 'Lever la main est un emploi libre. La locution figée est dans la phrase A.',
        testTip: 'Sens figuré figé = locution.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: 'Pluriel de « timbre-poste » ?',
        options: ['timbres-postes', 'timbres-poste', 'timbre-postes'],
        answer: 1,
        hint: 'Poste ne varie pas : ce sont des timbres pour la poste.',
        explanationRight: 'Exact ! Des timbres-poste : seul timbre, le nom principal, prend la marque.',
        explanationWrong: 'Poste reste invariable car le sens ne permet pas le pluriel : timbres-poste.',
        testTip: 'Seul le nom principal varie ici.'
      },
      {
        type: 'ardoise',
        natureId: 'composition_courante',
        title: 'Exercice sur ardoise — Structures et pluriels',
        prompt: 'Sur ton ardoise, en deux temps. 1. Écris ces 4 structures avec un exemple de chacune : nom + nom, verbe + nom, adjectif + nom, nom + préposition + nom. 2. Mets au pluriel : un chou-fleur, un couvre-lit, un gratte-ciel, un avant-bras.',
        checklist: [
          '1. Nom + nom : poisson-chat ; verbe + nom : portefeuille ; adjectif + nom : rouge-gorge ; nom + prép. + nom : pomme de terre',
          '2. Pluriels : des choux-fleurs, des couvre-lits, des gratte-ciel, des avant-bras'
        ],
        tip: 'Au pluriel, seuls le nom et l\'adjectif peuvent prendre la marque, jamais un verbe ni une préposition.'
      }
    ]
  },
  {
    id: 4,
    title: 'Dérivation, radical et famille',
    subtitle: 'Radical + affixes, familles port-, form-, chant/cant-...',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 4',
        title: 'Dérivation, radical et famille de mots',
        body: 'L\'essentiel : dériver, c\'est ajouter un préfixe et/ou un suffixe à un radical ; les mots de même radical et de même idée forment une famille.\n\n• DÉRIVATION : fabriquer un mot nouveau en ajoutant un préfixe (devant) et/ou un suffixe (derrière) à un radical.\n• RADICAL : le noyau du mot, qui porte l\'idée de base. Exemple : port- dans portable.\n• Radical, base et racine désignent ce même noyau de sens.\n\nFAMILLE DE MOTS :\n• Tous les mots formés sur un même radical, véhiculant la même idée.\n• port- : portable, emporter, transport\n• form- : formation, déformer, uniforme\n• chant/cant- : chanteur, cantatrice\n• terr- : terrain, atterrir\n• nom- : prénom, pronom\n\nALLOMORPHES :\n• Le même radical sous deux formes différentes : chant/cant, mer/mar.\n• La forme change, mais la famille reste la même.\n\nÀ retenir : même radical ET même idée, les deux conditions pour une famille ; chant/cant et mer/mar sont des allomorphes.',
        tip: 'Même radical ET même idée : les deux conditions pour une famille.'
      },
      {
        type: 'qcm',
        natureId: 'radical_famille',
        prompt: 'Lequel appartient à la famille de « port- » ?',
        options: ['Le port maritime', 'Transporter', 'Portail'],
        answer: 1,
        hint: 'Cherche l\'idée de porter.',
        explanationRight: 'Exact ! Transporter = trans- + port- + -er, idée de porter à travers.',
        explanationWrong: 'Le port maritime et le portail n\'ont pas l\'idée de porter. Transporter, si.',
        testTip: 'Même idée de porter.'
      },
      {
        type: 'clickword',
        natureId: 'derivation',
        prompt: 'Clique sur le mot DÉRIVÉ :',
        tokens: ['rouge-gorge', 'gentillesse', 'poisson-chat', 'timbre-poste'],
        correctIndex: 1,
        hint: 'Cherche radical + suffixe.',
        explanationRight: 'Exact ! Gentil + -esse : dérivation.',
        explanationWrong: 'Les autres sont des composés. Gentillesse = gentil + suffixe -esse.',
        testTip: 'Radical + affixe = dérivé.'
      },
      {
        type: 'qcm',
        natureId: 'radical_famille',
        prompt: '« Cantatrice » appartient à la famille de...',
        options: ['chant/cant-', 'terr-', 'form-'],
        answer: 0,
        hint: 'Cant- est l\'allomorphe savant de chant.',
        explanationRight: 'Exact ! Cantatrice et chanteur partagent l\'idée de chanter : allomorphes cant/chant.',
        explanationWrong: 'Cant- est la forme savante de chant : même famille.',
        testTip: 'chant = cant.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: '« Mécontent » est formé par...',
        options: ['Composition', 'Dérivation par préfixe', 'Locution'],
        answer: 1,
        hint: 'Mé- + content.',
        explanationRight: 'Exact ! Préfixe mé- (négatif) + content : dérivation.',
        explanationWrong: 'Un seul morphème lexical (content) + un préfixe : dérivation.',
        testTip: 'Préfixe + radical = dérivé.'
      },
      {
        type: 'duel',
        natureId: 'radical_famille',
        word: 'marin / mère',
        sentenceA: 'Le marin regarde la mer.',
        sentenceB: 'Sa mère prépare le repas.',
        prompt: 'Dans quelle phrase le mot « marin » ou « mère » appartient-il à la famille de la mer (mer/mar-) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Marin et mer partagent l\'idée de la mer (allomorphes mar-/mer-). Mère désigne un parent : autre famille, malgré la ressemblance de forme.',
        explanationRight: 'Exact ! Marin appartient à la famille mer/mar-. Mère, malgré sa forme proche de mer, appartient à une autre famille : celle du parent.',
        explanationWrong: 'Mère ne renvoie pas à la mer : c\'est un homophone, autre famille. Marin, phrase A, est de la famille mer/mar-.',
        testTip: 'mer / mar : même famille.'
      },
      {
        type: 'qcm',
        natureId: 'radical_famille',
        prompt: 'Lequel n\'est PAS de la famille de « form- » ?',
        options: ['Déformer', 'Uniforme', 'Fermer'],
        answer: 2,
        hint: 'Cherche l\'idée de forme.',
        explanationRight: 'Exact ! Fermer n\'a pas l\'idée de forme, contrairement à déformer et uniforme.',
        explanationWrong: 'Déformer et uniforme contiennent form-. Fermer, non.',
        testTip: 'Idée de forme = famille form-.'
      },
      {
        type: 'ardoise',
        natureId: 'radical_famille',
        title: 'Exercice sur ardoise — Défi familles',
        prompt: 'Sur ton ardoise, en 3 minutes, écris au moins 4 mots de chaque famille : 1. la famille de port- ; 2. la famille de form- ; 3. la famille de chant/cant- (les deux formes comptent).',
        checklist: [
          '1. port- : par exemple portable, emporter, transport, porteur, rapport, apporter',
          '2. form- : par exemple formation, déformer, uniforme, formel, réforme, transformer',
          '3. chant/cant- : par exemple chanteur, chantonner, cantatrice, incantation'
        ],
        tip: 'Allomorphes acceptés : chant et cant comptent double !'
      }
    ]
  },
  {
    id: 5,
    title: 'Préfixe ou suffixe ?',
    subtitle: 'Le préfixe change le sens, le suffixe change la nature',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 5',
        title: 'Préfixe = sens, suffixe = nature',
        body: 'L\'essentiel : le préfixe change le sens du mot, le suffixe change sa nature.\n\n• Le PRÉFIXE (précédent, devant) modifie le SENS du mot : négation, intensité, réciprocité...\n• La nature reste identique : nom → prénom, toujours un nom.\n\n• Le SUFFIXE (suivant, derrière) modifie la NATURE du mot, c\'est-à-dire sa classe grammaticale : nom, adjectif, verbe ou adverbe.\n• Le sens de base reste le même : nom → nominatif, devenu adjectif.\n\nMODIFICATIONS AU CONTACT (la forme peut changer quand les morceaux se touchent) :\n• in- devient im-/il-/ir- : impossible, illisible, irréel.\n• Consonne doublée : apposer.\n• m devant m/b/p : combattre, comprendre.\n\nÀ retenir : préfixe = sens modifié, nature inchangée ; suffixe = nature modifiée, sens de base conservé.',
        tip: 'Préfixe = sens. Suffixe = nature. C\'est LA distinction à savoir par cœur.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: 'Dans « prénom », le préfixe pré- a modifié...',
        options: ['La nature du mot', 'Le sens du mot', 'Les deux'],
        answer: 1,
        hint: 'Nom et prénom sont tous deux des noms.',
        explanationRight: 'Exact ! Pré- ajoute l\'idée d\'avant, la nature (nom) ne change pas.',
        explanationWrong: 'Nom → prénom : toujours un nom masculin. Seul le sens change.',
        testTip: 'Préfixe = sens.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: 'Dans « nominatif », le suffixe -atif a modifié...',
        options: ['Le sens de base', 'La nature du mot', 'Rien'],
        answer: 1,
        hint: 'Nom (nom) devient adjectif (nominatif).',
        explanationRight: 'Exact ! Le suffixe transforme le nom en adjectif : la nature change.',
        explanationWrong: 'Le sens de base (le nom) reste, mais la classe change : suffixe = nature.',
        testTip: 'Suffixe = nature.'
      },
      {
        type: 'clickword',
        natureId: 'derivation',
        prompt: 'Clique sur le mot formé avec préfixe ET suffixe :',
        tokens: ['chanteur', 'invisible', 'défaire', 'gentillesse'],
        correctIndex: 1,
        hint: 'Cherche un affixe des deux côtés du radical.',
        explanationRight: 'Exact ! In- + vis- + -ible : préfixe et suffixe.',
        explanationWrong: 'Chanteur et gentillesse n\'ont qu\'un suffixe, défaire qu\'un préfixe. Invisible a les deux.',
        testTip: 'Affixes des deux côtés.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: '« Illisible » signifie...',
        options: ['Très lisible', 'Qu\'on ne peut pas lire', 'Qui lit lentement'],
        answer: 1,
        hint: 'Il- = négation, -ible = que l\'on peut.',
        explanationRight: 'Exact ! Il- (négation) + lis- + -ible (que l\'on peut) : qu\'on ne peut pas lire.',
        explanationWrong: 'Décompose : il- nie, -ible dit la possibilité. Donc impossible à lire.',
        testTip: 'il- + -ible = ne peut pas.'
      },
      {
        type: 'duel',
        natureId: 'derivation',
        word: 'in-',
        sentenceA: 'Un résultat inégal.',
        sentenceB: 'Importer des produits.',
        prompt: 'Dans quelle phrase in-/im- exprime-t-il la négation ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Inégal = pas égal ; importer = porter dans.',
        explanationRight: 'Exact ! Inégal = pas égal : in- négatif. Dans importer, im- veut dire « dans ».',
        explanationWrong: 'Importer contient im- = dans. La négation est dans inégal, phrase A.',
        testTip: 'in- négatif ≠ im- dans.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: 'Pourquoi « impossible » et non « inpossible » ?',
        options: ['Par hasard', 'in- devient im- devant p', 'Le radical change de sens'],
        answer: 1,
        hint: 'Devant m, b, p, on met un m.',
        explanationRight: 'Exact ! Devant p, in- devient im- : impossible, comme comprendre, combattre.',
        explanationWrong: 'La règle : m devant m, b, p. Donc im-possible.',
        testTip: 'm devant m, b, p.'
      },
      {
        type: 'ardoise',
        natureId: 'derivation',
        title: 'Exercice sur ardoise — Décompositions éclair',
        prompt: 'Sur ton ardoise, décompose ces 5 mots : invisible, déchanter, chanteur, souterrain, prolongation. Pour chacun, écris : le préfixe (s\'il y en a un), le radical, le suffixe, et le sens apporté par le préfixe ou le suffixe.',
        checklist: [
          '1. invisible = in- (négation) + vis- (voir) + -ible (que l\'on peut)',
          '2. déchanter = dé- (contraire) + chant- + -er',
          '3. chanteur = chant- + -eur (qui fait l\'action), pas de préfixe',
          '4. souterrain = sou- (sous) + terr- (terre) + -ain',
          '5. prolongation = pro- (en avant) + long- + -ation (action)'
        ],
        tip: 'Préfixe pour le sens, suffixe pour la classe. Un mot peut ne pas avoir de préfixe.'
      }
    ]
  },
  {
    id: 6,
    title: 'Les autres procédés',
    subtitle: 'Conversion, troncation, siglaison, mot-valise, emprunt, doublet',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 6',
        title: 'Créer des mots autrement : les autres procédés',
        body: 'L\'essentiel : à côté de la dérivation et de la composition, il existe d\'autres façons de créer des mots.\n\n• CONVERSION : le mot change de classe grammaticale (de nature) sans changer de forme.\nExemple : le manger, un verbe devenu nom.\n• TRONCATION : le mot est raccourci.\nExemples : ordi, manif, métro, psy, appart.\n• SIGLAISON : on garde les initiales.\nExemples : SPA, PDG, BD, SNCF, ONU.\n• MOT-VALISE : fusion de deux mots.\nExemples : courriel, Brexit, bistronomie, burkini, attachiant.\n• EMPRUNT : mot venu d\'une autre langue.\nExemples : job, slalom, pizza, sandwich.\n• DOUBLET : même ancêtre, deux formes.\nExemple : ministère / métier, du latin ministerium.\n• Accent circonflexe étymologique : trace d\'un ancien s disparu.\nExemples : ancêtre, forêt.\n\nÀ retenir : conversion = classe changée, forme inchangée ; troncation = mot coupé ; sigle = initiales ; mot-valise = deux mots fusionnés ; emprunt = autre langue ; doublet = même ancêtre, deux formes.',
        tip: 'Mot-valise = deux mots fusionnés ; sigle = initiales ; troncation = fin coupée.'
      },
      {
        type: 'qcm',
        natureId: 'autres_procedes',
        prompt: '« Courriel » est...',
        options: ['Un emprunt', 'Un mot-valise', 'Un sigle'],
        answer: 1,
        hint: 'Courrier + électronique.',
        explanationRight: 'Exact ! Courrier + électronique fusionnés : mot-valise.',
        explanationWrong: 'Deux mots français fusionnés en un : mot-valise.',
        testTip: 'Fusion = mot-valise.'
      },
      {
        type: 'qcm',
        natureId: 'autres_procedes',
        prompt: '« Métro » est formé par...',
        options: ['Troncation', 'Dérivation', 'Composition savante'],
        answer: 0,
        hint: 'Métropolitain raccourci.',
        explanationRight: 'Exact ! Métro est la troncation de métropolitain.',
        explanationWrong: 'On a coupé la fin du mot : troncation, comme ordi, manif, psy.',
        testTip: 'Fin coupée = troncation.'
      },
      {
        type: 'clickword',
        natureId: 'autres_procedes',
        prompt: 'Clique sur le SIGLE :',
        tokens: ['pizza', 'SNCF', 'courriel', 'métro'],
        correctIndex: 1,
        hint: 'Cherche les initiales.',
        explanationRight: 'Exact ! SNCF garde les initiales : siglaison.',
        explanationWrong: 'Pizza est un emprunt, courriel un mot-valise, métro une troncation. SNCF est un sigle.',
        testTip: 'Initiales = sigle.'
      },
      {
        type: 'qcm',
        natureId: 'doublet_emprunt',
        prompt: '« Ministère » et « métier » forment...',
        options: ['Une famille de mots', 'Un doublet', 'Deux locutions'],
        answer: 1,
        hint: 'Même ancêtre latin ministerium.',
        explanationRight: 'Exact ! Même ancêtre, deux évolutions : un doublet.',
        explanationWrong: 'Ils partagent un ancêtre latin mais pas le même radical actuel : doublet.',
        testTip: 'Même ancêtre = doublet.'
      },
      {
        type: 'duel',
        natureId: 'doublet_emprunt',
        word: 'forêt',
        sentenceA: 'La forêt est dense.',
        sentenceB: 'Il perce le bois avec un foret.',
        prompt: 'Dans quelle phrase l\'accent circonflexe marque-t-il un ancien s disparu ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Forêt venait de forest ; le foret est un outil pour percer.',
        explanationRight: 'Exact ! Forêt (anciennement forest) garde la trace du s dans l\'accent circonflexe.',
        explanationWrong: 'Le foret, outil pour percer, n\'a pas d\'accent circonflexe. L\'accent étymologique est dans forêt, phrase A.',
        testTip: 'Forêt = forest.'
      },
      {
        type: 'qcm',
        natureId: 'doublet_emprunt',
        prompt: 'Lequel est un emprunt ?',
        options: ['Job', 'Courriel', 'Ordi'],
        answer: 0,
        hint: 'Venu de l\'anglais.',
        explanationRight: 'Exact ! Job vient de l\'anglais, comme slalom, pizza, sandwich.',
        explanationWrong: 'Courriel est un mot-valise, ordi une troncation. Job est un emprunt.',
        testTip: 'Autre langue = emprunt.'
      },
      {
        type: 'ardoise',
        natureId: 'autres_procedes',
        title: 'Exercice sur ardoise — Classe les procédés',
        prompt: 'Sur ton ardoise, classe ces 8 mots selon leur procédé : la SPA, un ordi, un sandwich, une manif, un courriel, un PDG, la bistronomie, le Brexit. Quatre procédés sont représentés : troncation, siglaison, mot-valise, emprunt.',
        checklist: [
          '1. Troncation : ordi, manif',
          '2. Siglaison : SPA, PDG',
          '3. Mot-valise : courriel, bistronomie, Brexit',
          '4. Emprunt : sandwich'
        ],
        tip: 'Mot coupé, initiales, deux mots fusionnés, ou mot d\'une autre langue ?'
      }
    ]
  },
  {
    id: 7,
    title: 'Pièges — Dérivation ou composition ?',
    subtitle: 'Dérivation ou composition : les confusions classiques',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 7',
        title: 'Ne plus confondre dérivation et composition',
        body: 'L\'essentiel : pour trancher, demande-toi de quoi le mot est fait.\n\n• DÉRIVATION : un radical + des affixes (préfixe et/ou suffixe).\nExemples : impossible, gentillesse, mécontent, chantonner, rappeler, courageux, épuisement, désordre, survenir.\n\n• COMPOSITION : deux morphèmes lexicaux.\nExemples : presqu\'île, carnivore, vivre-ensemble, après-midi, géologie, gendarme, pourboire, nouveau-né, passepartout, quadrupède, monothéisme.\n\nLE TEST, en deux questions :\n1. Peux-tu isoler deux morphèmes lexicaux, savants ou français ? Alors c\'est une composition.\n2. Est-ce un radical + un préfixe ou un suffixe ? Alors c\'est une dérivation.\n\nÀ retenir : deux morphèmes lexicaux = composition ; radical + affixes = dérivation.',
        tip: 'Le test : deux morphèmes lexicaux, ou radical + affixes ?'
      },
      {
        type: 'qcm',
        natureId: 'composition_savante',
        prompt: '« Quadrupède » est formé par...',
        options: ['Dérivation', 'Composition savante', 'Locution'],
        answer: 1,
        hint: 'Quadr- (quatre) + -pède (pied), latin.',
        explanationRight: 'Exact ! Deux morphèmes savants latins : composition savante.',
        explanationWrong: 'Quadr- et -pède sont deux morphèmes lexicaux savants : composition.',
        testTip: 'Quadr- + -pède = savante.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: '« Chantonner » est formé par...',
        options: ['Composition', 'Dérivation par suffixe', 'Troncation'],
        answer: 1,
        hint: 'Chant- + -onner : -onner dit « en petit, doucement » (suffixe diminutif).',
        explanationRight: 'Exact ! Chant- + suffixe -onner : dérivation.',
        explanationWrong: 'Un seul morphème lexical (chant) + un suffixe : dérivation.',
        testTip: 'Suffixe diminutif = dérivation.'
      },
      {
        type: 'clickword',
        natureId: 'composition_courante',
        prompt: 'Clique sur le mot composé :',
        tokens: ['courageux', 'passepartout', 'épuisement', 'rappeler'],
        correctIndex: 1,
        hint: 'Passe + partout : deux mots.',
        explanationRight: 'Exact ! Passepartout = passe + partout, composition courante soudée.',
        explanationWrong: 'Courageux, épuisement et rappeler sont des dérivés. Passepartout associe deux mots.',
        testTip: 'Deux mots = composé.'
      },
      {
        type: 'qcm',
        natureId: 'derivation',
        prompt: '« Apesanteur » est formé avec...',
        options: ['Un préfixe seulement', 'Un suffixe seulement', 'Un préfixe et un suffixe'],
        answer: 2,
        hint: 'A- (privation) + pesant + -eur.',
        explanationRight: 'Exact ! A- (sans) + pes- + -eur : préfixe et suffixe.',
        explanationWrong: 'Il y a un affixe des deux côtés : a- devant, -eur derrière.',
        testTip: 'Affixes des deux côtés.'
      },
      {
        type: 'duel',
        natureId: 'derivation',
        word: 'gentillesse',
        sentenceA: 'La gentillesse de cette élève.',
        sentenceB: 'Un rouge-gorge dans le jardin.',
        prompt: 'Dans quelle phrase le mot principal (gentillesse / rouge-gorge) est-il un dérivé ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Gentil + -esse contre rouge + gorge.',
        explanationRight: 'Exact ! Gentillesse = gentil + -esse (dérivation), rouge-gorge est un composé.',
        explanationWrong: 'Rouge-gorge associe deux mots : composition. Le dérivé est gentillesse, phrase A.',
        testTip: '-esse = dérivation.'
      },
      {
        type: 'qcm',
        natureId: 'composition_courante',
        prompt: '« Gendarme » vient de...',
        options: ['gens d\'armes : composition courante soudée', 'gen- + -darme : dérivation', 'Un emprunt'],
        answer: 0,
        hint: 'Gens + d\'armes, soudés avec le temps.',
        explanationRight: 'Exact ! Gendarme = gens d\'armes, composition courante devenue soudée.',
        explanationWrong: 'C\'est l\'ancienne expression « gens d\'armes » soudée : composition courante.',
        testTip: 'Gens d\'armes → gendarme.'
      },
      {
        type: 'ardoise',
        natureId: 'derivation',
        title: 'Exercice sur ardoise — Dérivation ou composition ?',
        prompt: 'Sur ton ardoise, trace deux colonnes : 1. « Dérivation » (radical + affixes) ; 2. « Composition » (deux morphèmes lexicaux). Classe ces 10 mots : impossible, mécontent, presqu\'île, courageux, géologie, nouveau-né, désordre, monothéisme, survenir, vivre-ensemble.',
        checklist: [
          '1. Dérivation : impossible, mécontent, courageux, désordre, survenir',
          '2. Composition : presqu\'île, géologie, nouveau-né, monothéisme, vivre-ensemble'
        ],
        tip: 'Deux morphèmes lexicaux, ou radical + affixes ?'
      }
    ]
  },
  {
    id: 8,
    title: 'Pièges et bilan de vérification',
    subtitle: 'Tout mélangé, comme le jour de l\'évaluation',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 8',
        title: 'Bilan : ce qu\'il faut savoir définir et faire',
        body: 'L\'essentiel : tout est mélangé, comme le jour de l\'évaluation : des définitions à savoir et des gestes à savoir faire.\n\nSAVOIR DÉFINIR :\n• morphologie lexicale, morphème\n• composition savante et courante, locution\n• dérivation, radical, famille de mots\n• préfixe, suffixe\n• conversion, troncation, siglaison, mot-valise\n• emprunt, doublet\n\nSAVOIR FAIRE :\n• décomposer un mot\n• donner sa famille\n• classer un procédé\n• deviner un sens grâce au préfixe\n• deviner une classe grâce au suffixe\n\nÀ SAVOIR DÉCOMPOSER :\n• ministrable, administrateur, ressemblance, livreur, livraison\n• les familles ministr- et livr-\n• les composés grand-père, généalogie, c\'est-à-dire\n• les emprunts job, slalom, pizza\n• le doublet ministère / métier\n\nÀ retenir : si tu sais définir chaque notion et décomposer ces mots de mémoire, sans regarder les mémos, tu es prêt.',
        tip: 'Si tu sais tout faire de mémoire, sans regarder les mémos, tu es prêt.'
      },
      {
        type: 'qcm',
        natureId: 'decomposition',
        prompt: '« Administrateur » se décompose en...',
        options: ['ad- + ministr- + -ateur', 'admin- + -istrateur', 'admi- + -nistrateur'],
        answer: 0,
        hint: 'Ad- (vers) + ministr- + -ateur (qui fait).',
        explanationRight: 'Exact ! Ad- + ministr- + -ateur : préfixe, radical, suffixe de métier.',
        explanationWrong: 'Le radical est ministr-, comme ministère et ministre.',
        testTip: 'ministr- est le radical.'
      },
      {
        type: 'qcm',
        natureId: 'decomposition',
        prompt: '« Ressemblance » se décompose en...',
        options: ['res- + sembl- + -ance', 'ressem- + -blance', 're- + ssemblance'],
        answer: 0,
        hint: 'Re- + sembl- (sembler) + -ance (nom).',
        explanationRight: 'Exact ! Res- (re-) + sembl- + -ance : suffixe de nom.',
        explanationWrong: 'Le radical est sembl-, comme sembler, semblable.',
        testTip: 'sembl- + -ance.'
      },
      {
        type: 'clickword',
        natureId: 'composition_courante',
        prompt: 'Clique sur le mot composé :',
        tokens: ['livreur', 'grand-père', 'livraison', 'ministrable'],
        correctIndex: 1,
        hint: 'Grand + père : deux mots.',
        explanationRight: 'Exact ! Grand-père est un composé courant : grand + père.',
        explanationWrong: 'Livreur, livraison et ministrable sont des dérivés. Grand-père est composé.',
        testTip: 'Deux mots = composé.'
      },
      {
        type: 'qcm',
        natureId: 'doublet_emprunt',
        prompt: '« Job », « slalom » et « pizza » sont...',
        options: ['Des doublets', 'Des emprunts', 'Des mots-valises'],
        answer: 1,
        hint: 'Venu d\'autres langues.',
        explanationRight: 'Exact ! Ce sont trois emprunts, venus d\'autres langues.',
        explanationWrong: 'Ils viennent de l\'anglais, du norvégien et de l\'italien : emprunts.',
        testTip: 'Autres langues = emprunts.'
      },
      {
        type: 'duel',
        natureId: 'derivation',
        word: 'livraison',
        sentenceA: 'La livraison arrive demain.',
        sentenceB: 'Le livreur sonne à la porte.',
        prompt: 'Dans quelle phrase le suffixe désigne-t-il la personne qui fait l\'action ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: '-eur = métier, -aison = action/résultat.',
        explanationRight: 'Exact ! Livreur = livr- + -eur, la personne. Livraison = l\'action ou son résultat.',
        explanationWrong: '-aison désigne l\'action (livraison), -eur la personne (livreur, phrase B).',
        testTip: '-eur = personne.'
      },
      {
        type: 'qcm',
        natureId: 'composition_savante',
        prompt: '« Généalogie » est...',
        options: ['Un dérivé', 'Un composé savant', 'Une locution'],
        answer: 1,
        hint: 'Géné- + -logie, grec.',
        explanationRight: 'Exact ! Morphèmes grecs : composition savante.',
        explanationWrong: 'Géné- et -logie sont deux morphèmes savants : composition.',
        testTip: '-logie = savante.'
      },
      {
        type: 'ardoise',
        natureId: 'general',
        title: 'Exercice sur ardoise — Bilan complet',
        prompt: 'Page blanche, de mémoire, en 5 points : 1. décompose ministrable, administrateur, ressemblance, livreur, livraison ; 2. donne 2 mots de la famille de ministr- et 2 mots de la famille de livr- ; 3. écris 3 mots composés, dont au moins une composition savante ; 4. écris 3 emprunts ; 5. écris le doublet formé sur le latin ministerium.',
        checklist: [
          '1. ministr-able, ad-ministr-ateur, res-sembl-ance, livr-eur, livr-aison',
          '2. Familles : ministr- (ministère, ministre) et livr- (livrer, livraison)',
          '3. Composés : par exemple grand-père, c\'est-à-dire, et en savante généalogie',
          '4. Emprunts : par exemple job, slalom, pizza',
          '5. Doublet : ministère / métier'
        ],
        tip: 'Tout est dans les étapes précédentes : refais les 5 points de mémoire, sans regarder les mémos.'
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    natureId: 'morpheme',
    sentence: 'Défaire un nœud.',
    target: 'dé-',
    prompt: 'Dans « défaire », dé- est...',
    options: ['Morphème lexical libre', 'Préfixe dérivationnel', 'Morphème flexionnel', 'Suffixe'],
    answer: 1,
    hint: 'Plus petite unité de sens, avant le radical.',
    expRight: 'Dé- est un préfixe dérivationnel : il crée le contraire de faire.',
    expWrong: 'Dé- n\'est ni libre ni flexionnel : c\'est un affixe dérivationnel.',
    testTip: 'dé- = contraire.'
  },
  {
    natureId: 'morpheme',
    sentence: 'Nous chantons ensemble.',
    target: '-ons',
    prompt: 'Dans « chantons », -ons est...',
    options: ['Suffixe dérivationnel', 'Morphème flexionnel', 'Morphème lexical lié', 'Préfixe'],
    answer: 1,
    hint: 'Il marque la personne.',
    expRight: '-ons marque la personne (nous) : flexion.',
    expWrong: 'Personne et temps relèvent de la flexion, pas de la dérivation.',
    testTip: 'Personne = flexion.'
  },
  {
    natureId: 'composition_savante',
    sentence: 'La géologie étudie la Terre.',
    target: 'géologie',
    prompt: '« Géologie » est formé par...',
    options: ['Dérivation', 'Composition savante', 'Composition courante', 'Locution'],
    answer: 1,
    hint: 'Gé- + -logie, grec.',
    expRight: 'Morphèmes grecs : composition savante.',
    expWrong: 'Gé- et -logie ne sont pas des mots français : savante.',
    testTip: '-logie = étude.'
  },
  {
    natureId: 'composition_courante',
    sentence: 'Le rouge-gorge chante.',
    target: 'rouge-gorge',
    prompt: '« Rouge-gorge » est formé par...',
    options: ['Dérivation', 'Composition savante', 'Composition courante', 'Emprunt'],
    answer: 2,
    hint: 'Rouge + gorge, mots français.',
    expRight: 'Deux morphèmes français : composition courante.',
    expWrong: 'Rouge et gorge existent en français : courante.',
    testTip: 'Deux mots français = courante.'
  },
  {
    natureId: 'locution',
    sentence: 'Il marche sur des œufs avec elle.',
    target: 'marche sur des œufs',
    prompt: '« Marcher sur des œufs » est...',
    options: ['Mot composé', 'Locution verbale', 'Dérivation', 'Conversion'],
    answer: 1,
    hint: 'Groupe figé, sens figuré.',
    expRight: 'Locution verbale figée : se conduire prudemment.',
    expWrong: 'Ce n\'est pas un mot mais un groupe figé : locution.',
    testTip: 'Figé = locution.'
  },
  {
    natureId: 'derivation',
    sentence: 'Son prénom est Valentin.',
    target: 'pré-',
    prompt: 'Dans « prénom », pré- est...',
    options: ['Suffixe', 'Préfixe de sens', 'Radical', 'Morphème flexionnel'],
    answer: 1,
    hint: 'Avant le nom.',
    expRight: 'Pré- modifie le sens (avant), prénom reste un nom.',
    expWrong: 'Pré- est un préfixe : sens changé, nature inchangée.',
    testTip: 'Préfixe = sens.'
  },
  {
    natureId: 'derivation',
    sentence: 'Un adjectif nominatif.',
    target: 'nominatif',
    prompt: 'Dans « un adjectif nominatif », « nominatif » est...',
    options: ['Nom', 'Adjectif formé par suffixe', 'Verbe', 'Locution'],
    answer: 1,
    hint: 'Nom + -atif.',
    expRight: 'Le suffixe -atif transforme le nom en adjectif.',
    expWrong: 'La nature a changé grâce au suffixe.',
    testTip: 'Suffixe = nature.'
  },
  {
    natureId: 'radical_famille',
    sentence: 'Un ordinateur portable.',
    target: 'portable',
    prompt: '« Portable » appartient à la famille...',
    options: ['Famille terr-', 'Famille port-', 'Famille form-', 'Famille nom-'],
    answer: 1,
    hint: 'Idée de porter.',
    expRight: 'Portable appartient à port-, comme transport.',
    expWrong: 'L\'idée est porter : famille port-.',
    testTip: 'port- = porter.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Envoie-moi un courriel.',
    target: 'courriel',
    prompt: '« Courriel » est formé par...',
    options: ['Emprunt', 'Mot-valise', 'Sigle', 'Troncation'],
    answer: 1,
    hint: 'Courrier + électronique.',
    expRight: 'Fusion de deux mots : mot-valise.',
    expWrong: 'Deux mots fusionnés : mot-valise.',
    testTip: 'Fusion = valise.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Je prends le métro.',
    target: 'métro',
    prompt: '« Métro » est formé par...',
    options: ['Troncation', 'Dérivation', 'Composition', 'Conversion'],
    answer: 0,
    hint: 'Métropolitain raccourci.',
    expRight: 'Troncation de métropolitain.',
    expWrong: 'Fin coupée : troncation.',
    testTip: 'Coupé = troncation.'
  },
  {
    natureId: 'doublet_emprunt',
    sentence: 'Le métier d\'enseignant.',
    target: 'métier',
    prompt: 'Par rapport à « ministère », « métier » est...',
    options: ['Emprunt', 'Doublet de ministère', 'Mot-valise', 'Sigle'],
    answer: 1,
    hint: 'Même ancêtre que ministère.',
    expRight: 'Métier et ministère forment un doublet (ministerium).',
    expWrong: 'Même ancêtre latin : doublet.',
    testTip: 'ministerium.'
  },
  {
    natureId: 'composition_courante',
    sentence: 'Des timbres-poste.',
    target: 'timbres-poste',
    prompt: '« Des timbres-poste » : ce pluriel est...',
    options: ['Pluriel fautif', 'Pluriel correct', 'Singulier', 'Locution'],
    answer: 1,
    hint: 'Poste invariable.',
    expRight: 'Seul timbre prend la marque : timbres-poste.',
    expWrong: 'Poste ne varie pas ici.',
    testTip: 'Timbres-poste.'
  },
  {
    natureId: 'composition_courante',
    sentence: 'Des grands-mères.',
    target: 'grands-mères',
    prompt: '« Des grands-mères » : ce pluriel est...',
    options: ['Pluriel fautif', 'Pluriel correct', 'Dérivation', 'Emprunt'],
    answer: 1,
    hint: 'Adjectif + nom.',
    expRight: 'Adjectif et nom prennent la marque.',
    expWrong: 'Grands-mères est la forme correcte.',
    testTip: 'Adj + nom au pluriel.'
  },
  {
    natureId: 'morpheme',
    sentence: 'Respirer profondément.',
    target: 'spir-',
    prompt: 'Dans « respirer », spir- est un morphème...',
    options: ['Morphème libre', 'Morphème lié', 'Suffixe', 'Préfixe'],
    answer: 1,
    hint: 'Jamais seul.',
    expRight: 'Spir- est soudé : morphème lexical lié.',
    expWrong: 'Il ne s\'emploie jamais seul : lié.',
    testTip: 'Jamais seul = lié.'
  },
  {
    natureId: 'locution',
    sentence: 'Assieds-toi à côté de moi.',
    target: 'à côté de',
    prompt: '« À côté de » est...',
    options: ['Locution verbale', 'Locution prépositionnelle', 'Mot composé', 'Dérivation'],
    answer: 1,
    hint: 'Vaut une préposition.',
    expRight: 'Locution prépositionnelle.',
    expWrong: 'Elle introduit un complément : prépositionnelle.',
    testTip: 'À côté de + nom.'
  },
  {
    natureId: 'derivation',
    sentence: 'Un texte illisible.',
    target: 'illisible',
    prompt: '« Illisible » signifie...',
    options: ['Très lisible', 'Qu\'on ne peut pas lire', 'Qui lit vite', 'Relu'],
    answer: 1,
    hint: 'Il- + -ible.',
    expRight: 'Il- nie, -ible dit la possibilité : impossible à lire.',
    expWrong: 'Décompose il- + lis- + -ible.',
    testTip: 'il- + -ible.'
  },
  {
    natureId: 'radical_famille',
    sentence: 'La cantatrice chante.',
    target: 'cantatrice',
    prompt: '« Cantatrice » appartient à la famille...',
    options: ['Famille terr-', 'Famille chant/cant-', 'Famille mer/mar-', 'Famille jour-'],
    answer: 1,
    hint: 'Cant- = chant.',
    expRight: 'Allomorphe cant- de chant.',
    expWrong: 'Cantatrice renvoie au chant.',
    testTip: 'cant = chant.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Il lit une BD.',
    target: 'BD',
    prompt: '« BD » est formé par...',
    options: ['Troncation', 'Siglaison', 'Mot-valise', 'Emprunt'],
    answer: 1,
    hint: 'Initiales.',
    expRight: 'BD garde les initiales de bande dessinée : siglaison.',
    expWrong: 'Initiales = sigle.',
    testTip: 'BD = sigle.'
  },
  {
    natureId: 'doublet_emprunt',
    sentence: 'Il a trouvé un job.',
    target: 'job',
    prompt: '« Job » est...',
    options: ['Mot-valise', 'Emprunt', 'Doublet', 'Conversion'],
    answer: 1,
    hint: 'Venu de l\'anglais.',
    expRight: 'Job est un emprunt à l\'anglais.',
    expWrong: 'Autre langue : emprunt.',
    testTip: 'Job = emprunt.'
  },
  {
    natureId: 'composition_savante',
    sentence: 'Un animal carnivore.',
    target: 'carnivore',
    prompt: '« Carnivore » est formé par...',
    options: ['Dérivation', 'Composition savante', 'Composition courante', 'Locution'],
    answer: 1,
    hint: 'Carn- + -vore, latin.',
    expRight: 'Composition savante latine.',
    expWrong: 'Morphèmes latins : savante.',
    testTip: 'carn- + -vore.'
  },
  {
    natureId: 'derivation',
    sentence: 'Elle est mécontente.',
    target: 'mé-',
    prompt: 'Dans « mécontente », mé- est...',
    options: ['Préfixe négatif', 'Suffixe', 'Radical', 'Flexion'],
    answer: 0,
    hint: 'Pas contente.',
    expRight: 'Mé- est un préfixe négatif.',
    expWrong: 'Mé- nie le sens de content.',
    testTip: 'mé- = négatif.'
  },
  {
    natureId: 'morpheme',
    sentence: 'Automobile neuve.',
    target: 'automobile',
    prompt: '« Automobile » est un mot...',
    options: ['Mot simple', 'Mot complexe', 'Locution', 'Sigle'],
    answer: 1,
    hint: 'Auto- + mobile.',
    expRight: 'Deux morphèmes : mot complexe.',
    expWrong: 'Auto- et mobile : complexe.',
    testTip: 'Deux morphèmes.'
  },
  {
    natureId: 'locution',
    sentence: 'Bien qu\'il pleuve, il sort.',
    target: 'Bien que',
    prompt: '« Bien que » est...',
    options: ['Locution conjonctive', 'Locution verbale', 'Mot composé', 'Dérivation'],
    answer: 0,
    hint: 'Vaut une conjonction.',
    expRight: 'Locution conjonctive.',
    expWrong: 'Elle relie deux propositions : conjonctive.',
    testTip: 'Bien que = conjonction.'
  },
  {
    natureId: 'radical_famille',
    sentence: 'L\'avion va atterrir.',
    target: 'atterrir',
    prompt: '« Atterrir » appartient à la famille...',
    options: ['Famille port-', 'Famille terr-', 'Famille long-', 'Famille jour-'],
    answer: 1,
    hint: 'Toucher terre.',
    expRight: 'At- + terr- + -ir : famille terr-.',
    expWrong: 'L\'idée est la terre.',
    testTip: 'terr- = terre.'
  }
];

const EXAM_BANK_L2_S2 = [
  {
    natureId: 'composition_courante',
    sentence: 'Un passepartout utile.',
    target: 'passepartout',
    prompt: '« Passepartout » est formé par...',
    options: ['Dérivation', 'Composition courante soudée', 'Composition savante', 'Emprunt'],
    answer: 1,
    hint: 'Passe + partout.',
    expRight: 'Composition courante soudée.',
    expWrong: 'Deux mots français soudés.',
    testTip: 'passe + partout.'
  },
  {
    natureId: 'derivation',
    sentence: 'Un épuisement total.',
    target: 'épuisement',
    prompt: '« Épuisement » est formé par...',
    options: ['Composition', 'Dérivation par suffixe', 'Locution', 'Sigle'],
    answer: 1,
    hint: 'Épuis- + -ment.',
    expRight: 'Suffixe -ment, nom d\'action : dérivation.',
    expWrong: 'Radical + suffixe.',
    testTip: '-ment = nom.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Le Brexit fait débat.',
    target: 'Brexit',
    prompt: '« Brexit » est formé par...',
    options: ['Dérivation', 'Mot-valise', 'Sigle', 'Troncation'],
    answer: 1,
    hint: 'Britain + exit.',
    expRight: 'Fusion de deux mots : mot-valise.',
    expWrong: 'Deux mots fusionnés.',
    testTip: 'Brexit = valise.'
  },
  {
    natureId: 'doublet_emprunt',
    sentence: 'La forêt est dense.',
    target: 'forêt',
    prompt: 'Dans « forêt », l\'accent circonflexe est...',
    options: ['Accent de prononciation', 'Accent étymologique', 'Dérivation', 'Conversion'],
    answer: 1,
    hint: 'Ancien forest.',
    expRight: 'Accent circonflexe étymologique, trace du s.',
    expWrong: 'Forêt venait de forest.',
    testTip: 'forest → forêt.'
  },
  {
    natureId: 'composition_savante',
    sentence: 'Le monothéisme.',
    target: 'monothéisme',
    prompt: '« Monothéisme » est formé par...',
    options: ['Dérivation', 'Composition savante', 'Composition courante', 'Locution'],
    answer: 1,
    hint: 'Mono- + thé- + -isme, grec.',
    expRight: 'Morphèmes grecs : composition savante.',
    expWrong: 'Mono- et thé- sont grecs.',
    testTip: 'mono- = un seul.'
  },
  {
    natureId: 'locution',
    sentence: 'Il a l\'air fatigué.',
    target: 'a l\'air',
    prompt: '« Avoir l\'air » est...',
    options: ['Mot composé', 'Locution verbale', 'Dérivation', 'Emprunt'],
    answer: 1,
    hint: 'Groupe figé.',
    expRight: 'Locution verbale avoir l\'air.',
    expWrong: 'Groupe figé : locution.',
    testTip: 'Avoir l\'air.'
  },
  {
    natureId: 'morpheme',
    sentence: 'Les chiens jouent.',
    target: '-s',
    prompt: 'Dans « chiens », le -s final est un morphème...',
    options: ['Dérivationnel', 'Flexionnel', 'Lexical lié', 'Préfixe'],
    answer: 1,
    hint: 'Marque du pluriel.',
    expRight: 'Le -s marque le nombre : flexion.',
    expWrong: 'Nombre = flexion.',
    testTip: '-s = pluriel.'
  },
  {
    natureId: 'radical_famille',
    sentence: 'Un uniforme scolaire.',
    target: 'uniforme',
    prompt: '« Uniforme » appartient à la famille...',
    options: ['Famille nom-', 'Famille form-', 'Famille terr-', 'Famille jour-'],
    answer: 1,
    hint: 'Uni- + form-.',
    expRight: 'Uniforme contient form-, idée de forme.',
    expWrong: 'Forme unique : famille form-.',
    testTip: 'form- = forme.'
  },
  {
    natureId: 'derivation',
    sentence: 'Une apesanteur totale.',
    target: 'apesanteur',
    prompt: '« Apesanteur » est formé avec...',
    options: ['Préfixe seul', 'Suffixe seul', 'Préfixe et suffixe', 'Composition'],
    answer: 2,
    hint: 'A- (sans) + pesant + -eur.',
    expRight: 'A- devant et -eur derrière : préfixe et suffixe à la fois.',
    expWrong: 'Il y a un affixe des deux côtés : a- (sans) et -eur.',
    testTip: 'a-...-eur.'
  },
  {
    natureId: 'composition_courante',
    sentence: 'Des couvre-lits.',
    target: 'couvre-lits',
    prompt: '« Des couvre-lits » : ce pluriel est...',
    options: ['Pluriel fautif', 'Pluriel correct', 'Singulier', 'Dérivation'],
    answer: 1,
    hint: 'Verbe invariable.',
    expRight: 'Couvre (verbe) invariable, lits au pluriel.',
    expWrong: 'Le verbe ne prend pas de s.',
    testTip: 'Couvre-lits.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Une manif étudiante.',
    target: 'manif',
    prompt: '« Manif » est formé par...',
    options: ['Troncation', 'Mot-valise', 'Sigle', 'Emprunt'],
    answer: 0,
    hint: 'Manifestation raccourcie.',
    expRight: 'Troncation de manifestation.',
    expWrong: 'Fin coupée.',
    testTip: 'manif = troncation.'
  },
  {
    natureId: 'doublet_emprunt',
    sentence: 'Un sandwich au fromage.',
    target: 'sandwich',
    prompt: '« Sandwich » est...',
    options: ['Doublet', 'Emprunt', 'Mot-valise', 'Conversion'],
    answer: 1,
    hint: 'Venu de l\'anglais.',
    expRight: 'Sandwich est un emprunt.',
    expWrong: 'Autre langue : emprunt.',
    testTip: 'Sandwich = emprunt.'
  },
  {
    natureId: 'composition_savante',
    sentence: 'Un quadrupède.',
    target: 'quadrupède',
    prompt: '« Quadrupède » est formé par...',
    options: ['Dérivation', 'Composition savante', 'Composition courante', 'Locution'],
    answer: 1,
    hint: 'Quadr- + -pède.',
    expRight: 'Composition savante latine.',
    expWrong: 'Quatre pieds, morphèmes latins.',
    testTip: 'quadr- = quatre.'
  },
  {
    natureId: 'derivation',
    sentence: 'Elle chantonne doucement.',
    target: 'chantonner',
    prompt: '« Chantonner » est formé par...',
    options: ['Composition', 'Dérivation', 'Troncation', 'Sigle'],
    answer: 1,
    hint: 'Chant- + -onner.',
    expRight: 'Suffixe diminutif (-onner, « en petit, doucement ») : dérivation.',
    expWrong: 'Radical + suffixe.',
    testTip: '-onner diminutif.'
  },
  {
    natureId: 'locution',
    sentence: 'Peut-être demain.',
    target: 'peut-être',
    prompt: '« Peut-être » est...',
    options: ['Locution adverbiale', 'Locution verbale', 'Mot composé', 'Dérivation'],
    answer: 0,
    hint: 'Vaut un adverbe.',
    expRight: 'Locution adverbiale.',
    expWrong: 'Elle modifie comme un adverbe.',
    testTip: 'Peut-être = adverbe.'
  },
  {
    natureId: 'morpheme',
    sentence: 'Terre et fer.',
    target: 'terre',
    prompt: '« Terre » est un mot...',
    options: ['Mot complexe', 'Mot simple', 'Locution', 'Sigle'],
    answer: 1,
    hint: 'Un seul morphème lexical.',
    expRight: 'Terre est un mot simple.',
    expWrong: 'Un seul morphème lexical.',
    testTip: 'Simple = un morphème.'
  },
  {
    natureId: 'radical_famille',
    sentence: 'Son prénom est Léa.',
    target: 'prénom',
    prompt: '« Prénom » appartient à la famille...',
    options: ['Famille jour-', 'Famille nom-', 'Famille long-', 'Famille terr-'],
    answer: 1,
    hint: 'Pré- + nom.',
    expRight: 'Prénom appartient à nom-.',
    expWrong: 'Avant le nom : famille nom-.',
    testTip: 'nom- = nom.'
  },
  {
    natureId: 'composition_courante',
    sentence: 'Un nouveau-né dort.',
    target: 'nouveau-né',
    prompt: '« Nouveau-né » est formé par...',
    options: ['Dérivation', 'Composition courante', 'Composition savante', 'Emprunt'],
    answer: 1,
    hint: 'Adjectif + nom.',
    expRight: 'Composition courante adjectif + nom.',
    expWrong: 'Deux mots français.',
    testTip: 'Adj + nom.'
  },
  {
    natureId: 'autres_procedes',
    sentence: 'Le PDG arrive.',
    target: 'PDG',
    prompt: '« PDG » est formé par...',
    options: ['Mot-valise', 'Siglaison', 'Troncation', 'Conversion'],
    answer: 1,
    hint: 'Initiales.',
    expRight: 'PDG garde les initiales : siglaison.',
    expWrong: 'Initiales = sigle.',
    testTip: 'PDG = sigle.'
  },
  {
    natureId: 'derivation',
    sentence: 'Un désordre complet.',
    target: 'désordre',
    prompt: '« Désordre » est formé par...',
    options: ['Composition', 'Dérivation par préfixe', 'Locution', 'Emprunt'],
    answer: 1,
    hint: 'Dés- + ordre.',
    expRight: 'Préfixe dés- : dérivation.',
    expWrong: 'Un morphème lexical + préfixe.',
    testTip: 'dés- + ordre.'
  }
];

const PHRASES_SHEETS = [
  {
    id: 'prefixes_negation',
    name: 'Les Préfixes de négation',
    shortName: 'Préfixes négation',
    category: 'type',
    summary: 'Dire le contraire, l\'absence ou le mauvais : a-, in-, dé-, mal-, non-...',
    pitfalls: 'Attention aux formes de in- : im- devant m/b/p (impossible), il- devant l (illisible), ir- devant r (irréel). Et in- peut aussi vouloir dire « dans » (importer).',
    items: [
      {
        title: 'a-, an-',
        desc: 'Négation, privation',
        words: 'anormal, analphabète',
        example: 'Un résultat anormal.'
      },
      {
        title: 'in-, im-, il-, ir-',
        desc: 'Négatif',
        words: 'inégal, impossible, illégal, irréel',
        example: 'C\'est impossible.'
      },
      {
        title: 'dé-, dés-, dis-',
        desc: 'Séparation, contraire',
        words: 'défaire, désaccord, disparaître',
        example: 'Ne défais pas ton travail.'
      },
      {
        title: 'mal-, mé- / non-',
        desc: 'Négatif, mauvais / négation',
        words: 'malaise, mécontent, non-lieu',
        example: 'Il est mécontent.'
      },
      {
        title: 'anti-, contre-',
        desc: 'Contre, opposition',
        words: 'antivol, contre-poison, contredire',
        example: 'Un antivol solide.'
      }
    ]
  },
  {
    id: 'prefixes_temps_lieu',
    name: 'Préfixes de temps et de lieu',
    shortName: 'Temps et lieu',
    category: 'type',
    summary: 'Avant/après/à nouveau ; dans/hors/sous/sur/à travers/autour.',
    pitfalls: 'Pré- (avant) ne se confond pas avec près ; post- (après) s\'oppose à anté-/pré- (avant).',
    items: [
      {
        title: 'pré-, anté- / post-',
        desc: 'Avant / après',
        words: 'prénom, antérieur, posthume, postérieur',
        example: 'La préretraite approche.'
      },
      {
        title: 're-, ré-',
        desc: 'Répétition, à nouveau',
        words: 'refaire, réagir, retrouver',
        example: 'Il faut refaire l\'exercice.'
      },
      {
        title: 'en-, em-, im- / ex-, extra-',
        desc: 'Dans / hors, ancien',
        words: 'emporter, importer, extérieur, exporter',
        example: 'Importer des produits.'
      },
      {
        title: 'sou-, sub- / super-, sur-',
        desc: 'Sous / au-dessus',
        words: 'souligner, subalterne, surdoué, superficie',
        example: 'Souligne le titre.'
      },
      {
        title: 'trans-, péri-, inter-',
        desc: 'À travers, autour, entre',
        words: 'transporter, périmètre, interligne',
        example: 'Transporter les cartons.'
      }
    ]
  },
  {
    id: 'prefixes_quantite',
    name: 'Préfixes de quantité et autres',
    shortName: 'Quantité',
    category: 'type',
    summary: 'Nombre, taille, intensité, réunion, distance : bi-, mono-, poly-, hyper-...',
    pitfalls: 'Hyper- (excès) s\'oppose à hypo- (insuffisance) : hypertension contre hypotension.',
    items: [
      {
        title: 'bi-, bis- / uni-, mono-',
        desc: 'Deux / un seul',
        words: 'bicyclette, bipède, uniforme, monotone',
        example: 'Un quadrupède marche à quatre pattes.'
      },
      {
        title: 'poly- / mini-',
        desc: 'Plusieurs / petit',
        words: 'polyvalent, minimum, minijupe',
        example: 'Un outil polyvalent.'
      },
      {
        title: 'hyper- / hypo-',
        desc: 'Excès / insuffisance',
        words: 'hypertension, hyperactivité, hypotension',
        example: 'L\'hypertension se soigne.'
      },
      {
        title: 'co-, con-, syn-, sym-',
        desc: 'Ensemble, réunion',
        words: 'coopération, collaborer, synonyme',
        example: 'Travailler en coopération.'
      },
      {
        title: 'auto-, télé-, néo-, méta-',
        desc: 'Soi-même, distance, nouveau, au-delà',
        words: 'autocollant, téléphone, néonatal, métamorphose',
        example: 'Un nouveau-né dort.'
      }
    ]
  },
  {
    id: 'suffixes_noms',
    name: 'Les Suffixes formant des noms',
    shortName: 'Suffixes noms',
    category: 'type',
    summary: 'Action, métier, qualité, ou « en petit » (diminutif) : le suffixe annonce un nom.',
    pitfalls: '-ment forme des noms d\'action (rangement) mais aussi des adverbes (lentement) : regarde la classe du mot entier.',
    items: [
      {
        title: 'Action ou résultat',
        desc: '-ade, -age, -aison, -ation, -ance, -ment, -ure',
        words: 'baignade, voyage, liaison, observation, rangement, blessure',
        example: 'L\'observation est précise.'
      },
      {
        title: 'Métier, qui fait l\'action',
        desc: '-aire, -ateur, -eur, -ien, -ier',
        words: 'bibliothécaire, acteur, fermière, magicien',
        example: 'La fermière se lève tôt.'
      },
      {
        title: 'Qualité',
        desc: '-ie, -esse, -eur, -ise, -té',
        words: 'perfidie, hardiesse, douceur, franchise, loyauté',
        example: 'La gentillesse compte.'
      },
      {
        title: 'Diminutif / péjoratif',
        desc: '-eau, -et, -iche, -ille, -in, -on, -ot / -aille, -ard, -asse',
        words: 'lionceau, chaton, portillon, marmaille, chauffard',
        example: 'Un petit chaton.'
      },
      {
        title: 'Lieu, contenu, doctrine',
        desc: '-erie, -oir / -ée / -isme',
        words: 'épicerie, comptoir, bouchée, journalisme',
        example: 'Une bouchée de pain.'
      }
    ]
  },
  {
    id: 'suffixes_adjectifs',
    name: 'Les Suffixes formant des adjectifs',
    shortName: 'Suffixes adjectifs',
    category: 'forme',
    summary: 'Que l\'on peut, origine, plein de, qui a le don : le suffixe annonce un adjectif.',
    pitfalls: '-able/-ible dit « que l\'on peut » : lisible = que l\'on peut lire. C\'est le suffixe des contraires en in- (illisible).',
    items: [
      {
        title: 'Possibilité',
        desc: '-able, -ible, -uble',
        words: 'aimable, lisible, soluble, fatigable',
        example: 'Un texte lisible.'
      },
      {
        title: 'Origine, relatif à',
        desc: '-ain, -aire, -al, -el, -é, -ique',
        words: 'légendaire, convivial, chimique, enfantin',
        example: 'Un récit légendaire.'
      },
      {
        title: 'Possession, abondance',
        desc: '-é, -eux/-euse, -u',
        words: 'ailé, pierreux, bossu, merveilleux',
        example: 'Un chemin pierreux.'
      },
      {
        title: 'Aptitude / superlatif',
        desc: '-if/-ive, -ile / -issime',
        words: 'expressif, fragile, richissime',
        example: 'Un visage expressif.'
      },
      {
        title: 'Diminutif / péjoratif',
        desc: '-et, -ichon, -ot / -ard, -aud, -âtre',
        words: 'propret, rondelet, pâlot, lourdaud',
        example: 'Un enfant rondelet.'
      }
    ]
  },
  {
    id: 'suffixes_verbes',
    name: 'Les Suffixes formant des verbes',
    shortName: 'Suffixes verbes',
    category: 'forme',
    summary: 'Rendre, devenir, agir en, diminuer : le suffixe annonce un verbe.',
    pitfalls: 'Les suffixes -ailler, -eter, -oter, -asser donnent souvent une nuance diminutive ou péjorative (rêvasser, bavasser).',
    items: [
      {
        title: 'Rendre, devenir',
        desc: '-fier, -ir',
        words: 'blanchir, grossir, vérifier, clarifier',
        example: 'Il faut vérifier la réponse.'
      },
      {
        title: 'Agir en, rendre semblable',
        desc: '-iser',
        words: 'tyranniser, scandaliser',
        example: 'Ne scandalise personne.'
      },
      {
        title: 'Action',
        desc: '-oyer',
        words: 'guerroyer, rudoyer, tutoyer',
        example: 'Ils se tutoient.'
      },
      {
        title: 'Diminutif, péjoratif',
        desc: '-ailler, -eler, -eter, -iller, -oter',
        words: 'discutailler, craqueler, voleter, pleurnicher',
        example: 'Elle pleurniche.'
      },
      {
        title: 'Péjoratif',
        desc: '-asser',
        words: 'bavasser, rêvasser, traînasser',
        example: 'Arrête de rêvasser.'
      }
    ]
  },
  {
    id: 'familles_mots',
    name: 'Les Familles de mots',
    shortName: 'Familles',
    category: 'forme',
    summary: 'Même radical, même idée : port-, form-, chant/cant-, terr-, nom-...',
    pitfalls: 'Deux mots de la même famille partagent le radical ET l\'idée : « porter » et « port » (le port maritime) n\'ont pas la même idée, ce n\'est pas la même famille.',
    items: [
      {
        title: 'port-',
        desc: 'Porter',
        words: 'portable, emporter, transport, porteur, rapport',
        example: 'Un transport scolaire.'
      },
      {
        title: 'form-',
        desc: 'Forme',
        words: 'formation, déformer, uniforme, formel, réforme',
        example: 'Un uniforme scolaire.'
      },
      {
        title: 'chant / cant-',
        desc: 'Chanter (allomorphes)',
        words: 'chanteur, chantonner, cantatrice, incantation',
        example: 'Elle chantonne doucement.'
      },
      {
        title: 'terr- / nom-',
        desc: 'Terre / nom',
        words: 'terrain, atterrir, souterrain, prénom, pronom, nominatif',
        example: 'Un passage souterrain.'
      },
      {
        title: 'ministr- / livr-',
        desc: 'Ministère, livrer',
        words: 'ministère, ministre, administrateur, livreur, livraison',
        example: 'La livraison arrive.'
      }
    ]
  },
  {
    id: 'decomposition',
    name: 'Analyser et décomposer un mot',
    shortName: 'Décomposition',
    category: 'forme',
    summary: 'Préfixe + radical + suffixe : retrouver le sens et la classe d\'un mot inconnu.',
    pitfalls: 'Décompose dans l\'ordre : préfixe (sens), radical (idée), suffixe (classe). Exemple : in-vis-ible = négation + voir + que l\'on peut.',
    items: [
      {
        title: 'Méthode en 3 temps',
        desc: 'Préfixe, radical, suffixe',
        words: 'invisible, prolongation, administrateur',
        example: 'in + vis + ible.'
      },
      {
        title: 'Sens par le préfixe',
        desc: 'Négation, temps, lieu...',
        words: 'préretraite, souterrain, mécontent',
        example: 'pré- = avant la retraite.'
      },
      {
        title: 'Classe par le suffixe',
        desc: 'Nom, adjectif, verbe, adverbe',
        words: '-tion nom, -able adjectif, -iser verbe',
        example: 'observation = nom.'
      },
      {
        title: 'Bilan : analyser un mot',
        desc: 'ministrable, administrateur, ressemblance, livreur, livraison',
        words: 'ministr-able, ad-ministr-ateur, res-sembl-ance',
        example: 'livr-eur, livr-aison.'
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    word: 'in- devant l, m, p, r',
    caseA: 'il-, im-, ir- : illisible, impossible, irréel',
    caseB: 'Devant voyelle ou autre consonne : inégal, invisible, incroyable'
  },
  {
    word: 'hyper- / hypo-',
    caseA: 'Hyper- : excès (hypertension, hyperactivité)',
    caseB: 'Hypo- : insuffisance (hypotension)'
  },
  {
    word: 'anté- / anti-',
    caseA: 'Anté- : avant (antérieur, antécédent)',
    caseB: 'Anti- : contre (antivol, antipollution)'
  },
  {
    word: '-eur',
    caseA: 'Nom de métier : chanteur, acteur, livreur',
    caseB: 'Nom de qualité : douceur, largeur, fraîcheur'
  },
  {
    word: '-able / -ible',
    caseA: 'Que l\'on peut : lisible, aimable, fatigable',
    caseB: 'Avec in- : le contraire, qu\'on ne peut pas (illisible, invisible)'
  },
  {
    word: 'pré- / post-',
    caseA: 'Pré- : avant (prénom, préretraite)',
    caseB: 'Post- : après (posthume, postérieur)'
  },
  {
    word: 'allomorphes',
    caseA: 'chant / cant : chanteur, cantatrice',
    caseB: 'mer / mar : marin, maritime, outremer'
  },
  {
    word: '-iser / -fier',
    caseA: '-iser : agir en, rendre semblable (scandaliser)',
    caseB: '-fier : rendre, faire (vérifier, clarifier)'
  }
];

const PHRASES_STEPS_DATA = [
  {
    id: 1,
    title: 'Préfixes de négation et de temps',
    subtitle: 'in-, dé-, mé- disent le contraire ; pré-, post-, re- disent le temps',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Préfixes 1',
        title: 'Préfixes de négation et de temps',
        body: 'L\'essentiel : certains préfixes disent le contraire, d\'autres disent le temps.\n\nNÉGATION (le contraire) :\n• a-/an- : anormal\n• in-/im-/il-/ir- : inégal, impossible, illégal, irréel\n• dé-/dés-/dis- : défaire, désaccord\n• mal-/mé- : malaise, mécontent\n• non- : non-lieu\n• anti-/contre- : antivol, contredire\n\nTEMPS :\n• pré-/anté- = avant : prénom, antérieur\n• post- = après : posthume\n• re-/ré- = à nouveau : refaire, réagir\n\nFORME DE in- :\n• im- devant m/b/p, il- devant l, ir- devant r.\n• Consonne doublée.\n\nÀ retenir : négation = le contraire (in-, dé-, mé-...) ; temps = avant (pré-), après (post-), à nouveau (re-) ; et in- change de forme : im-, il-, ir-.',
        tip: 'Attention à la forme de in- : im- devant m/b/p, il- devant l, ir- devant r.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_negation',
        prompt: 'Contraire de « lisible » avec in- ?',
        options: ['Inlisible', 'Illisible', 'Imlisible'],
        answer: 1,
        hint: 'Devant l, in- devient il- et le l double.',
        explanationRight: 'Exact ! Illisible : il- + lisible.',
        explanationWrong: 'Devant l, in- devient il- : illisible.',
        testTip: 'il- devant l.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_negation',
        prompt: 'Contraire de « patient » avec in- ?',
        options: ['Inpatient', 'Impatient', 'Ilpatient'],
        answer: 1,
        hint: 'Devant p, on met un m.',
        explanationRight: 'Exact ! Impatient : im- devant p.',
        explanationWrong: 'M devant m, b, p : impatient.',
        testTip: 'im- devant p.'
      },
      {
        type: 'clickword',
        natureId: 'prefixes_temps_lieu',
        prompt: 'Clique sur le mot avec préfixe de TEMPS :',
        tokens: ['mécontent', 'préretraite', 'invisible', 'antivol'],
        correctIndex: 1,
        hint: 'Pré- = avant.',
        explanationRight: 'Exact ! Préretraite = avant la retraite : préfixe de temps.',
        explanationWrong: 'Mécontent, invisible et antivol sont des négations/oppositions. Pré- dit le temps.',
        testTip: 'pré- = avant.'
      },
      {
        type: 'axes',
        natureId: 'prefixes_negation',
        sentence: 'Un résultat illégal et irréel.',
        prompt: 'Pour chaque mot, que veut dire le préfixe ?',
        axes: [
          {
            label: 'Illégal : préfixe',
            options: ['il- (négation)', 'il- (dans)'],
            answer: 0
          },
          {
            label: 'Irréel : préfixe',
            options: ['ir- (négation)', 'ir- (dans)'],
            answer: 0
          }
        ],
        hint: 'Illégal = pas légal, irréel = pas réel.',
        explanationRight: 'Parfait ! Il- et ir- sont les formes de in- négatif devant l et r.',
        explanationWrong: 'Les deux expriment la négation : illégal = pas légal, irréel = pas réel.',
        testTip: 'il-/ir- = négation.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_negation',
        prompt: 'Quel est le contraire de « accord », formé avec un préfixe ?',
        options: ['Inaccord', 'Désaccord', 'Méaccord'],
        answer: 1,
        hint: 'Dés- marque la séparation, le contraire.',
        explanationRight: 'Exact ! Dés- + accord = désaccord, le contraire de l\'accord.',
        explanationWrong: 'On dit désaccord, avec dés-.',
        testTip: 'dés- + accord.'
      },
      {
        type: 'duel',
        natureId: 'prefixes_negation',
        word: 'mé-',
        sentenceA: 'Il est mécontent de sa note.',
        sentenceB: 'Le médecin examine le patient.',
        prompt: 'Dans quelle phrase mé- est-il un préfixe négatif ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Mécontent = mé- + content, pas content. Médecin ne se coupe pas en mé- + decin.',
        explanationRight: 'Exact ! Mécontent = mé- (négatif) + content. Médecin est un mot simple, sans préfixe mé-.',
        explanationWrong: 'Dans « médecin », il n\'y a pas de préfixe mé- séparable. Le préfixe négatif est dans mécontent, phrase A.',
        testTip: 'mé- = négatif.'
      },
      {
        type: 'ardoise',
        natureId: 'prefixes_negation',
        title: 'Exercice sur ardoise — Le contraire avec in-',
        prompt: 'Sur ton ardoise, forme le contraire de ces 11 adjectifs en ajoutant le préfixe in- (attention, il change parfois de forme) : croyable, lisible, possible, moral, faisable, transportable, dicible, visible, légal, imitable, patient.',
        checklist: [
          '1. incroyable, illisible, impossible, immoral',
          '2. infaisable, intransportable, indicible, invisible',
          '3. illégal, inimitable, impatient'
        ],
        tip: 'Attention aux formes im-, il-, ir- et à la consonne doublée.'
      }
    ]
  },
  {
    id: 2,
    title: 'Préfixes de lieu et de quantité',
    subtitle: 'Dans, hors, sous, sur, à travers ; deux, un, plusieurs, excès',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Préfixes 2',
        title: 'Préfixes de lieu, de quantité et autres',
        body: 'L\'essentiel : un préfixe peut dire où (le lieu), combien (la quantité), ou autre chose encore.\n\nLIEU :\n• en-/em-/im- = dans : emporter, importer\n• ex-/extra- = hors, ancien : extérieur, exporter\n• sou-/sub- = sous : souligner, subalterne\n• super-/sur- = au-dessus : surdoué\n• trans- = à travers : transporter\n• péri- = autour : périmètre\n• inter-/entre- = entre : interligne\n• circon- = autour : circonférence\n\nQUANTITÉ :\n• bi-/bis- = deux : bicyclette, bipède\n• uni-/mono- = un : uniforme, monotone\n• poly- = plusieurs : polyvalent\n• mini- = petit\n• hyper- = excès\n• hypo- = insuffisance\n• hémi-/semi- = demi\n\nAUTRES :\n• co-/con-/syn- = ensemble\n• auto- = soi-même\n• télé- = distance\n• néo- = nouveau\n• méta- = au-delà\n• vice- = à la place\n\nÀ retenir : lieu = où (dans, hors, sous, sur, à travers, autour, entre) ; quantité = combien (deux, un, plusieurs, demi, excès, insuffisance).',
        tip: 'Hyper- contre hypo- : l\'excès contre l\'insuffisance.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_temps_lieu',
        prompt: '« Souterrain » signifie...',
        options: ['Sur la terre', 'Sous la terre', 'Sans terre'],
        answer: 1,
        hint: 'Sou- = sous, terr- = terre.',
        explanationRight: 'Exact ! Sou- + terr- + -ain : sous la terre.',
        explanationWrong: 'Sou- vient de sous : souterrain est sous la terre.',
        testTip: 'sou- = sous.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_quantite',
        prompt: '« Bipède » marche sur...',
        options: ['Un pied', 'Deux pieds', 'Quatre pieds'],
        answer: 1,
        hint: 'Bi- = deux, -pède = pied.',
        explanationRight: 'Exact ! Bi- (deux) + -pède (pied). Quadrupède = quatre.',
        explanationWrong: 'Bi- vaut deux, comme bicyclette.',
        testTip: 'bi- = deux.'
      },
      {
        type: 'clickword',
        natureId: 'prefixes_temps_lieu',
        prompt: 'Clique sur le mot dont le préfixe signifie « à travers » :',
        tokens: ['transporter', 'souligner', 'surdoué', 'importer'],
        correctIndex: 0,
        hint: 'Trans- = à travers.',
        explanationRight: 'Exact ! Transporter = porter à travers.',
        explanationWrong: 'Souligner = sous, surdoué = au-dessus, importer = dans. Trans- = à travers.',
        testTip: 'trans- = à travers.'
      },
      {
        type: 'axes',
        natureId: 'prefixes_quantite',
        sentence: 'Une hypertension et une hypotension.',
        prompt: 'Pour chaque mot, que veut dire le préfixe ?',
        axes: [
          {
            label: 'Hyper-',
            options: ['Excès', 'Insuffisance'],
            answer: 0
          },
          {
            label: 'Hypo-',
            options: ['Excès', 'Insuffisance'],
            answer: 1
          }
        ],
        hint: 'Hyper = trop, hypo = pas assez.',
        explanationRight: 'Parfait ! Hyper- dit l\'excès, hypo- l\'insuffisance.',
        explanationWrong: 'Hyper- = excès (hypertension), hypo- = insuffisance (hypotension).',
        testTip: 'hyper trop, hypo pas assez.'
      },
      {
        type: 'qcm',
        natureId: 'prefixes_temps_lieu',
        prompt: '« Périmètre » : péri- signifie...',
        options: ['À travers', 'Autour', 'Au-dessus'],
        answer: 1,
        hint: 'Le périmètre fait le tour.',
        explanationRight: 'Exact ! Péri- = autour, comme périphérie.',
        explanationWrong: 'Péri- dit « autour de » : le périmètre entoure la figure.',
        testTip: 'péri- = autour.'
      },
      {
        type: 'duel',
        natureId: 'prefixes_temps_lieu',
        word: 'sur-',
        sentenceA: 'Un élève surdoué.',
        sentenceB: 'Il marche sur le trottoir.',
        prompt: 'Dans quelle phrase sur- est-il un préfixe ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Surdoué = doué au-dessus ; sur le trottoir = préposition.',
        explanationRight: 'Exact ! Dans surdoué, sur- est un préfixe (au-dessus). Dans la phrase B, sur est une préposition.',
        explanationWrong: 'Sur le trottoir : sur est une préposition libre. Le préfixe est dans surdoué.',
        testTip: 'Préfixe soudé ≠ préposition libre.'
      },
      {
        type: 'ardoise',
        natureId: 'prefixes_temps_lieu',
        title: 'Exercice sur ardoise — Préfixes de lieu',
        prompt: 'Sur ton ardoise, de mémoire, écris le ou les préfixes qui disent : 1. dans ; 2. hors ; 3. sous ; 4. sur (au-dessus) ; 5. à travers ; 6. autour ; 7. entre. Un exemple par préfixe.',
        checklist: [
          '1. dans : en-/em-/im- (importer)',
          '2. hors : ex-/extra- (extérieur)',
          '3. sous : sou-/sub- (souterrain)',
          '4. sur : super-/sur- (surdoué)',
          '5. à travers : trans- (transporter)',
          '6. autour : péri-/circon- (périmètre)',
          '7. entre : inter-/entre- (interligne)'
        ],
        tip: 'Sept lieux, sept réponses : un préfixe et un exemple à chaque fois.'
      }
    ]
  },
  {
    id: 3,
    title: 'Suffixes formant des noms',
    subtitle: 'Des noms pour une action, un métier, une qualité, ou en petit',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Suffixes 1',
        title: 'Former des noms avec un suffixe',
        body: 'L\'essentiel : le suffixe te dit ce que le nom désigne : une action, un métier, une qualité...\n\nD\'ABORD, LES MOTS :\n• NOM D\'ACTION : désigne l\'action ou son résultat (observation).\n• NOM DE MÉTIER : désigne la personne qui fait le travail (fermière).\n• NOM DE QUALITÉ : désigne la qualité d\'être quelque chose (gentillesse = la qualité d\'être gentil).\n• DIMINUTIF : dit « en petit » (chaton = petit chat).\n• PÉJORATIF : dit « en mauvais, en méprisable ».\n\nLES SUFFIXES :\n• ACTION / RÉSULTAT : -ade, -age, -aison, -ation/-ition, -ance/-ence, -ment, -ure.\nExemples : baignade, voyage, liaison, observation, élégance, rangement, blessure.\n• MÉTIER : -aire, -ateur, -eur, -ien, -ier.\nExemples : bibliothécaire, acteur, fermière, magicien.\n• QUALITÉ : -ie, -esse, -eur, -ise, -té.\nExemples : perfidie, hardiesse, douceur, franchise, loyauté.\n• DIMINUTIF : -eau, -et, -iche, -ille, -in, -on, -ot.\nExemples : lionceau, chaton, portillon.\n• PÉJORATIF : -aille, -ard, -asse, -âtre.\n• LIEU : -erie, -oir.\n• CONTENU : -ée.\n• DOCTRINE : -isme.\n• NATIONALITÉ : -ais, -ois, -ien.\n• VÉGÉTAUX : -ier (pommier).\n\nÀ retenir : action (-tion, -age, -ment...), métier (-eur, -ier...), qualité (-esse, -té...) : c\'est le suffixe qui annonce ce que le nom désigne.',
        tip: 'Le suffixe te dit la classe : -tion, -esse, -ité annoncent un nom.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_noms',
        prompt: 'Quel nom désigne la qualité d\'être gentil ?',
        options: ['Gentillesse', 'Gentiment', 'Gentil'],
        answer: 0,
        hint: 'Gentil + -esse : le suffixe -esse forme un nom qui désigne une qualité.',
        explanationRight: 'Exact ! Gentil + -esse = gentillesse, nom de qualité.',
        explanationWrong: 'Gentiment est un adverbe et gentil un adjectif. Le nom de qualité en -esse est gentillesse.',
        testTip: '-esse = qualité.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_noms',
        prompt: 'Quel nom désigne l\'action d\'observer ?',
        options: ['Observable', 'Observation', 'Observant'],
        answer: 1,
        hint: '-ation forme des noms d\'action.',
        explanationRight: 'Exact ! Observer → observation, nom d\'action en -ation.',
        explanationWrong: 'Observable est un adjectif. Le nom d\'action est observation.',
        testTip: '-ation = nom d\'action.'
      },
      {
        type: 'clickword',
        natureId: 'suffixes_noms',
        prompt: 'Clique sur le nom qui désigne un métier (la personne qui fait le travail) :',
        tokens: ['douceur', 'fermière', 'blessure', 'bouchée'],
        correctIndex: 1,
        hint: 'Qui fait le travail de la ferme ?',
        explanationRight: 'Exact ! Fermière : suffixe -ière de métier.',
        explanationWrong: 'Douceur est une qualité, blessure un résultat, bouchée un contenu. Fermière est un métier.',
        testTip: '-ière = métier.'
      },
      {
        type: 'axes',
        natureId: 'suffixes_noms',
        sentence: 'Une observation et une gentillesse.',
        prompt: 'Que désigne chaque nom ?',
        axes: [
          {
            label: '« Observation » désigne...',
            options: ['Une action', 'Une qualité'],
            answer: 0
          },
          {
            label: '« Gentillesse » désigne...',
            options: ['Une action', 'Une qualité'],
            answer: 1
          }
        ],
        hint: 'Observer est une action, gentil une qualité.',
        explanationRight: 'Parfait ! -ation pour l\'action, -esse pour la qualité.',
        explanationWrong: 'Observation vient d\'une action (observer), gentillesse d\'une qualité (gentil).',
        testTip: '-ation action, -esse qualité.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_noms',
        prompt: 'Dans « chaton », le suffixe -on sert à dire...',
        options: ['Un métier', 'En petit (diminutif)', 'Une qualité'],
        answer: 1,
        hint: 'Petit chat.',
        explanationRight: 'Exact ! -on est un suffixe diminutif, comme lionceau, portillon.',
        explanationWrong: 'Chaton = petit chat : suffixe diminutif -on.',
        testTip: '-on = diminutif.'
      },
      {
        type: 'duel',
        natureId: 'suffixes_noms',
        word: '-eur',
        sentenceA: 'Le chanteur monte sur scène.',
        sentenceB: 'La douceur de sa voix.',
        prompt: 'Dans quelle phrase -eur désigne-t-il la personne qui fait l\'action ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Chanteur chante ; douceur est une qualité.',
        explanationRight: 'Exact ! Chanteur = qui chante (métier). Douceur = qualité.',
        explanationWrong: 'Douceur est un nom de qualité. La personne est le chanteur, phrase A.',
        testTip: '-eur métier ou qualité selon le mot.'
      },
      {
        type: 'ardoise',
        natureId: 'suffixes_noms',
        title: 'Exercice sur ardoise — Former des noms',
        prompt: 'Sur ton ardoise, forme un nom à partir de chacun de ces 10 mots, et écris le suffixe utilisé à chaque fois : agir, cuire, gentil, gercer, élégant, mordre, observer, griller, cavaler, arrogant.',
        checklist: [
          '1. action (-tion), cuisson (-son), gentillesse (-esse), gerçure (-ure)',
          '2. élégance (-ance), morsure (-ure), observation (-ation)',
          '3. grillage (-age), cavalcade (-ade), arrogance (-ance)'
        ],
        tip: 'Dix noms, dix suffixes à nommer : action ou qualité ?'
      }
    ]
  },
  {
    id: 4,
    title: 'Suffixes : adjectifs et verbes',
    subtitle: 'Possibilité, possession, aptitude ; rendre, devenir, diminuer',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Suffixes 2',
        title: 'Former des adjectifs et des verbes',
        body: 'L\'essentiel : le suffixe te dit ce que l\'adjectif ou le verbe exprime : possibilité, abondance, aptitude...\n\nD\'ABORD, LES MOTS :\n• POSSIBILITÉ = que l\'on peut (lisible = que l\'on peut lire).\n• ABONDANCE = plein de (pierreux = plein de pierres).\n• APTITUDE = qui a le don, la capacité (expressif).\n• SUPERLATIF = au plus haut point (richissime = très riche).\n• PÉJORATIF = en mauvais, sans sérieux (rêvasser = rêver mollement).\n\nADJECTIFS :\n• Possibilité : -able, -ible, -uble (aimable, lisible, soluble).\n• Origine / relatif à : -ain, -aire, -al, -el, -é, -ique (légendaire, convivial, chimique).\n• Possession / abondance : -é, -eux, -u (ailé, pierreux, bossu).\n• Aptitude : -if, -ive, -ile (expressif, fragile).\n• Superlatif : -issime (richissime).\n• Diminutif : -et, -ichon, -ot.\n\nVERBES :\n• Rendre / devenir : -fier, -ir (blanchir, vérifier).\n• Agir en... : -iser (scandaliser).\n• Action : -oyer (tutoyer).\n• Diminutif / péjoratif : -ailler, -eler, -eter, -iller, -oter, -asser (discutailler, voleter, rêvasser).\n\nÀ retenir : -able = que l\'on peut ; -eux = plein de ; -if = qui a l\'aptitude ; -issime = au plus haut point.',
        tip: '-able = que l\'on peut ; -eux = plein de ; -if = qui a l\'aptitude.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_adjectifs',
        prompt: 'Quel adjectif, formé sur « merveille », dit qu\'on est plein d\'émerveillement ?',
        options: ['Merveilleuse', 'Merveiller', 'Merveillement'],
        answer: 0,
        hint: '-eux/-euse dit l\'abondance, la qualité.',
        explanationRight: 'Exact ! Merveille + -euse = merveilleuse.',
        explanationWrong: 'Le suffixe d\'adjectif est -eux/-euse : merveilleux, merveilleuse.',
        testTip: '-eux = adjectif.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_adjectifs',
        prompt: 'Comment dit-on, avec le suffixe -able, « que l\'on peut fatiguer » ?',
        options: ['Fatigué', 'Fatigable', 'Fatigueur'],
        answer: 1,
        hint: '-able = que l\'on peut.',
        explanationRight: 'Exact ! Fatigable = que l\'on peut fatiguer, suffixe -able.',
        explanationWrong: 'Fatigué dit l\'état, pas la possibilité. Le suffixe -able donne fatigable : que l\'on peut fatiguer.',
        testTip: '-able = que l\'on peut.'
      },
      {
        type: 'clickword',
        natureId: 'suffixes_verbes',
        prompt: 'Clique sur le verbe formé avec le suffixe -iser :',
        tokens: ['blanchir', 'scandaliser', 'tutoyer', 'rêvasser'],
        correctIndex: 1,
        hint: 'Agir en, rendre semblable.',
        explanationRight: 'Exact ! Scandaliser : suffixe -iser.',
        explanationWrong: 'Blanchir est en -ir, tutoyer en -oyer, rêvasser en -asser. Scandaliser est en -iser.',
        testTip: '-iser = agir en.'
      },
      {
        type: 'axes',
        natureId: 'suffixes_adjectifs',
        sentence: 'Un texte lisible et un chemin pierreux.',
        prompt: 'Que veut dire chaque adjectif ?',
        axes: [
          {
            label: '« Lisible » veut dire...',
            options: ['Que l\'on peut lire', 'Plein de pierres'],
            answer: 0
          },
          {
            label: '« Pierreux » veut dire...',
            options: ['Que l\'on peut lire', 'Plein de pierres'],
            answer: 1
          }
        ],
        hint: 'Lisible = que l\'on peut lire ; pierreux = plein de pierres.',
        explanationRight: 'Parfait ! -ible dit la possibilité, -eux l\'abondance.',
        explanationWrong: 'Lisible = que l\'on peut lire (possibilité), pierreux = plein de pierres (abondance).',
        testTip: '-ible peut, -eux plein de.'
      },
      {
        type: 'qcm',
        natureId: 'suffixes_verbes',
        prompt: 'Dans « rêvasser », le suffixe -asser donne au verbe un sens...',
        options: ['De métier', 'Péjoratif (en mauvais, sans sérieux)', 'De possibilité'],
        answer: 1,
        hint: 'Rêver mollement, sans sérieux.',
        explanationRight: 'Exact ! -asser est péjoratif, comme bavasser, traînasser.',
        explanationWrong: '-asser donne une nuance péjorative : rêvasser.',
        testTip: '-asser = péjoratif.'
      },
      {
        type: 'duel',
        natureId: 'suffixes_adjectifs',
        word: '-able',
        sentenceA: 'Un élève aimable.',
        sentenceB: 'Une table en bois.',
        prompt: 'Dans quelle phrase -able est-il un suffixe d\'adjectif ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Aimable = que l\'on peut aimer.',
        explanationRight: 'Exact ! Aimable = aim- + -able. Dans « table », il n\'y a pas de suffixe -able.',
        explanationWrong: 'Table est un mot simple. Le suffixe -able est dans aimable, phrase A.',
        testTip: '-able soudé à un radical.'
      },
      {
        type: 'ardoise',
        natureId: 'suffixes_adjectifs',
        title: 'Exercice sur ardoise — Former des adjectifs',
        prompt: 'Sur ton ardoise, forme un adjectif à partir de chacun de ces 10 mots, et écris le suffixe utilisé à chaque fois : harmonie, nerf, merveille, plaire, fatigue, joie, soupçon, excès, envie, pore.',
        checklist: [
          '1. harmonieux (-eux), nerveux (-eux), merveilleux (-eux), plaisant (-ant), fatigable (-able)',
          '2. joyeux (-eux), soupçonneux (-eux), excessif (-if), envieux (-eux), poreux (-eux)'
        ],
        tip: 'Surtout des -eux (plein de), un -able (que l\'on peut), un -if, un -ant.'
      }
    ]
  },
  {
    id: 5,
    title: 'Familles de mots',
    subtitle: 'port-, form-, chant/cant-, terr-, jour-, long-, mer/mar-, nom-',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Familles',
        title: 'Les grandes familles de mots',
        body: 'L\'essentiel : chaque famille regroupe les mots d\'un même radical et d\'une même idée ; deux familles changent de forme.\n\n• port- : portable, emporter, transport, porteur, rapport.\n• form- : formation, déformer, uniforme, formel, réforme.\n• tourn- : tourner, détour, tournée.\n• terr- : terrain, atterrir, souterrain.\n• jour- : journal, journée, séjour.\n• long- : prolonger, allonger, longueur.\n• nom- : prénom, pronom, nominatif, nommer.\n\nLES DEUX FAMILLES QUI CHANGENT DE FORME (allomorphes) :\n• chant/cant- : chanteur, chantonner, cantatrice, incantation.\n• mer/mar- : marin, maritime, outremer.\n\nÀ retenir : chant/cant et mer/mar, c\'est le même radical sous deux formes, donc la même famille.',
        tip: 'Chant/cant et mer/mar : le même radical sous deux formes, donc la même famille.'
      },
      {
        type: 'qcm',
        natureId: 'familles_mots',
        prompt: 'Lequel est de la famille de « terr- » ?',
        options: ['Terrible', 'Atterrir', 'Terminer'],
        answer: 1,
        hint: 'Atterrir = toucher terre.',
        explanationRight: 'Exact ! At- + terr- + -ir : toucher la terre.',
        explanationWrong: 'Terrible et terminer n\'ont pas l\'idée de terre. Atterrir, si.',
        testTip: 'Idée de terre.'
      },
      {
        type: 'qcm',
        natureId: 'familles_mots',
        prompt: '« Journalisme » appartient à la famille de...',
        options: ['jour-', 'long-', 'nom-'],
        answer: 0,
        hint: 'Journal vient de jour.',
        explanationRight: 'Exact ! Jour- : journal, journée, séjour, journalisme.',
        explanationWrong: 'Le journal paraît chaque jour : famille jour-.',
        testTip: 'journal = jour.'
      },
      {
        type: 'clickword',
        natureId: 'familles_mots',
        prompt: 'Clique sur le mot de la famille de « long- » :',
        tokens: ['prolonger', 'plonger', 'logement', 'ongle'],
        correctIndex: 0,
        hint: 'Pro- + long- + -er.',
        explanationRight: 'Exact ! Prolonger = rendre plus long.',
        explanationWrong: 'Plonger, logement et ongle sont d\'autres familles. Prolonger contient long-.',
        testTip: 'pro- + long- + -er.'
      },
      {
        type: 'axes',
        natureId: 'familles_mots',
        sentence: 'Un marin et une cantatrice.',
        prompt: 'À quelle famille appartient chaque mot ?',
        axes: [
          {
            label: 'Marin : famille',
            options: ['mer/mar-', 'chant/cant-'],
            answer: 0
          },
          {
            label: 'Cantatrice : famille',
            options: ['mer/mar-', 'chant/cant-'],
            answer: 1
          }
        ],
        hint: 'Marin = mer, cantatrice = chanter.',
        explanationRight: 'Parfait ! Deux allomorphes reconnus : mar- pour mer, cant- pour chant.',
        explanationWrong: 'Marin renvoie à la mer (mar-), cantatrice au chant (cant-).',
        testTip: 'mar = mer, cant = chant.'
      },
      {
        type: 'qcm',
        natureId: 'familles_mots',
        prompt: 'Lequel n\'est PAS de la famille de « nom- » ?',
        options: ['Prénom', 'Pronom', 'Nombre'],
        answer: 2,
        hint: 'Nombre vient de numerus, pas de nomen.',
        explanationRight: 'Exact ! Nombre n\'est pas de la famille de nom-, contrairement à prénom et pronom.',
        explanationWrong: 'Prénom et pronom contiennent nom-. Nombre est un piège : autre origine.',
        testTip: 'Nombre ≠ nom.'
      },
      {
        type: 'duel',
        natureId: 'familles_mots',
        word: 'tour-',
        sentenceA: 'Un détour par la forêt.',
        sentenceB: 'La tour du château.',
        prompt: 'Dans quelle phrase le mot appartient-il à la famille de tourn- ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Détour = action de tourner, s\'écarter.',
        explanationRight: 'Exact ! Détour appartient à tourn- (tourner). La tour du château est un autre mot.',
        explanationWrong: 'La tour (bâtiment) n\'est pas de la famille de tourner. Le détour, si.',
        testTip: 'Détour = tourner.'
      },
      {
        type: 'ardoise',
        natureId: 'familles_mots',
        title: 'Exercice sur ardoise — Familles en chaîne',
        prompt: 'Sur ton ardoise, sans regarder le mémo, écris 5 mots de chacune de ces 3 familles : 1. terr- ; 2. nom- ; 3. jour-.',
        checklist: [
          '1. terr- : par exemple terrain, atterrir, souterrain, terrestre, territoire',
          '2. nom- : par exemple prénom, pronom, nominatif, nommer, surnom',
          '3. jour- : par exemple journal, journée, séjour, journalisme, toujours'
        ],
        tip: 'Quinze mots, trois familles : même radical, même idée.'
      }
    ]
  },
  {
    id: 6,
    title: 'Analyse complète et décomposition',
    subtitle: 'Préfixe + radical + suffixe : le sens et la classe du mot',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Analyse',
        title: 'La méthode complète : analyser en trois axes',
        body: 'L\'essentiel : pour analyser un mot dérivé, pose toujours les trois mêmes questions, dans le même ordre.\n\n1. PRÉFIXE : quel sens est ajouté ? (négation, temps, lieu, quantité...)\n2. RADICAL : quelle idée de base ? Quelle famille ?\n3. SUFFIXE : quelle classe grammaticale donne-t-il au mot ? (nom, adjectif, verbe, adverbe)\n\nEXEMPLES DÉCOMPOSÉS :\n• in-vis-ible : négation + voir + adjectif de possibilité.\n• pro-long-ation : en avant + long + nom d\'action.\n• ad-ministr-ateur : vers + ministr- + nom de métier.\n• res-sembl-ance\n• livr-eur\n• livr-aison\n\nÀ TOI DE T\'ENTRAÎNER SUR :\ndéfaillances, géographie, largeur, solidité, cerf-volant, ivre-mort, inexprimable.\nAttention : certains sont des composés (deux morphèmes lexicaux), pas des dérivés.\n\nÀ retenir : sens du préfixe, idée du radical, classe du suffixe, toujours dans cet ordre.',
        tip: 'Trois questions, dans l\'ordre : sens du préfixe, idée du radical, classe du suffixe.'
      },
      {
        type: 'axes',
        natureId: 'decomposition',
        sentence: 'Un passage souterrain.',
        prompt: 'Décompose « souterrain » en trois morceaux :',
        axes: [
          {
            label: 'Préfixe sou-',
            options: ['Sous', 'Sur', 'Sans'],
            answer: 0
          },
          {
            label: 'Radical terr-',
            options: ['Terre', 'Terreur', 'Terme'],
            answer: 0
          },
          {
            label: 'Suffixe -ain : le mot est un...',
            options: ['Nom', 'Adjectif', 'Verbe'],
            answer: 1
          }
        ],
        hint: 'Sou- + terr- + -ain.',
        explanationRight: 'Parfait ! Sous + terre + adjectif : qui est sous la terre.',
        explanationWrong: 'Sou- = sous, terr- = terre, -ain forme un adjectif.',
        testTip: '3 axes, 3 réponses.'
      },
      {
        type: 'axes',
        natureId: 'decomposition',
        sentence: 'Une prolongation inattendue.',
        prompt: 'Décompose « prolongation » en trois morceaux :',
        axes: [
          {
            label: 'Préfixe pro-',
            options: ['En avant', 'Contre', 'À nouveau'],
            answer: 0
          },
          {
            label: 'Radical long-',
            options: ['Longueur', 'Loin', 'Ligne'],
            answer: 0
          },
          {
            label: 'Suffixe -ation : le mot est un...',
            options: ['Adjectif', 'Nom qui désigne une action', 'Verbe'],
            answer: 1
          }
        ],
        hint: 'Pro- + long- + -ation.',
        explanationRight: 'Parfait ! En avant + long + nom d\'action : action de prolonger.',
        explanationWrong: 'Pro- = en avant, long- = longueur, -ation = nom d\'action.',
        testTip: '-ation = nom.'
      },
      {
        type: 'qcm',
        natureId: 'decomposition',
        prompt: '« Inexprimable » se décompose en...',
        options: ['in- + exprim- + -able', 'inex- + primable', 'inexprim- + -able'],
        answer: 0,
        hint: 'Négation + exprimer + que l\'on peut.',
        explanationRight: 'Exact ! In- (négation) + exprim- + -able : qu\'on ne peut pas exprimer.',
        explanationWrong: 'Le radical est exprim-, comme exprimer, expression.',
        testTip: 'in- + exprim- + -able.'
      },
      {
        type: 'clickword',
        natureId: 'decomposition',
        prompt: 'Clique sur le mot dont le suffixe désigne une PERSONNE :',
        tokens: ['livraison', 'livreur', 'largeur', 'solidité'],
        correctIndex: 1,
        hint: '-eur de métier.',
        explanationRight: 'Exact ! Livreur = la personne qui livre.',
        explanationWrong: 'Livraison est une action, largeur et solidité des qualités. Livreur est la personne.',
        testTip: '-eur = personne.'
      },
      {
        type: 'duel',
        natureId: 'decomposition',
        word: 'largeur / solidité',
        sentenceA: 'La largeur du papier.',
        sentenceB: 'La solidité du papier.',
        prompt: 'Dans quelle phrase le suffixe -ité forme-t-il un nom qui désigne une qualité ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Largeur = -eur, solidité = -ité.',
        explanationRight: 'Exact ! Solidité = solide + -ité, nom qui désigne la qualité d\'être solide.',
        explanationWrong: 'Largeur finit en -eur. Le suffixe -ité est dans solidité, phrase B.',
        testTip: '-ité = qualité.'
      },
      {
        type: 'qcm',
        natureId: 'decomposition',
        prompt: '« Cerf-volant » et « ivre-mort » sont...',
        options: ['Des dérivés', 'Des mots composés', 'Des locutions'],
        answer: 1,
        hint: 'Deux mots associés à chaque fois.',
        explanationRight: 'Exact ! Nom+adjectif (cerf-volant) et adjectif+adjectif (ivre-mort) : compositions courantes.',
        explanationWrong: 'Chacun associe deux morphèmes lexicaux français : composition courante.',
        testTip: 'Deux mots = composé.'
      },
      {
        type: 'ardoise',
        natureId: 'decomposition',
        title: 'Exercice sur ardoise — Analyse complète',
        prompt: 'Sur ton ardoise, en deux temps. 1. Analyse ces 4 mots dérivés en 3 axes (préfixe, radical, suffixe, avec la classe du mot) : défaillances, largeur, solidité, inexprimable ; si un mot n\'a pas de préfixe, écris-le. 2. Pour géographie, cerf-volant et ivre-mort, qui sont des composés, écris la nature de chaque morceau (nom, adjectif, morphème savant...).',
        checklist: [
          '1. défaillances = dé- + faill- + -ance (nom d\'action ou de résultat)',
          '2. largeur = larg- + -eur (nom de qualité), pas de préfixe',
          '3. solidité = solid- + -ité (nom de qualité), pas de préfixe',
          '4. inexprimable = in- (négation) + exprim- + -able (adjectif de possibilité)',
          '5. géographie = gé- (terre) + -graphie (écriture) : composition savante',
          '6. cerf-volant : nom + adjectif ; ivre-mort : adjectif + adjectif'
        ],
        tip: 'Préfixe, radical, suffixe, toujours dans cet ordre ; et deux morphèmes lexicaux pour les composés.'
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    natureId: 'prefixes_negation',
    sentence: 'Un texte illisible.',
    prompt: 'Le préfixe de « illisible » exprime...',
    options: ['La négation', 'Le lieu', 'Le temps', 'La quantité'],
    answer: 0,
    hint: 'Il- devant l.',
    expRight: 'Il- est la forme de in- négatif devant l.',
    expWrong: 'Illisible = pas lisible.',
    testTip: 'il- = négation.'
  },
  {
    natureId: 'prefixes_temps_lieu',
    sentence: 'La préretraite approche.',
    prompt: 'Pré- signifie...',
    options: ['Après', 'Avant', 'À nouveau', 'Contre'],
    answer: 1,
    hint: 'Avant la retraite.',
    expRight: 'Pré- dit l\'avant, le temps.',
    expWrong: 'Préretraite précède la retraite.',
    testTip: 'pré- = avant.'
  },
  {
    natureId: 'prefixes_quantite',
    sentence: 'Une bicyclette neuve.',
    prompt: 'Bi- signifie...',
    options: ['Un', 'Deux', 'Plusieurs', 'Petit'],
    answer: 1,
    hint: 'Deux roues.',
    expRight: 'Bi- vaut deux.',
    expWrong: 'Bicyclette a deux roues.',
    testTip: 'bi- = deux.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'Une observation précise.',
    prompt: 'Dans « observation », le suffixe -ation forme un nom qui désigne...',
    options: ['Un adjectif', 'Une action', 'Un verbe', 'Un adverbe'],
    answer: 1,
    hint: 'Observer → observation.',
    expRight: '-ation forme des noms d\'action.',
    expWrong: 'Action d\'observer.',
    testTip: '-ation = nom.'
  },
  {
    natureId: 'suffixes_adjectifs',
    sentence: 'Un chemin pierreux.',
    prompt: 'Dans « pierreux », le suffixe -eux veut dire...',
    options: ['Que l\'on peut', 'Plein de', 'La négation', 'Le métier'],
    answer: 1,
    hint: 'Plein de pierres.',
    expRight: '-eux dit « plein de » (possession, abondance).',
    expWrong: 'Pierreux = plein de pierres.',
    testTip: '-eux = plein de.'
  },
  {
    natureId: 'suffixes_verbes',
    sentence: 'Il faut vérifier.',
    prompt: '-fier sert à former...',
    options: ['Un nom', 'Un adjectif', 'Un verbe', 'Un adverbe'],
    answer: 2,
    hint: 'Vérifier est un verbe.',
    expRight: '-fier forme des verbes (rendre, faire).',
    expWrong: 'Vérifier se conjugue.',
    testTip: '-fier = verbe.'
  },
  {
    natureId: 'familles_mots',
    sentence: 'Un transport scolaire.',
    prompt: 'Transport appartient à la famille de...',
    options: ['terr-', 'port-', 'form-', 'jour-'],
    answer: 1,
    hint: 'Porter à travers.',
    expRight: 'Trans- + port- : famille port-.',
    expWrong: 'Idée de porter.',
    testTip: 'port- = porter.'
  },
  {
    type: 'axes',
    natureId: 'decomposition',
    sentence: 'Un passage souterrain.',
    prompt: 'Décompose « souterrain » :',
    axes: [
      {
        label: 'Préfixe sou-',
        options: ['Sous', 'Sur'],
        answer: 0
      },
      {
        label: 'Radical terr-',
        options: ['Terre', 'Terme'],
        answer: 0
      },
      {
        label: 'Suffixe -ain',
        options: ['Nom', 'Adjectif'],
        answer: 1
      }
    ],
    hint: 'Sou- + terr- + -ain.',
    expRight: 'Sous + terre + adjectif.',
    expWrong: 'Sou- = sous, terr- = terre, -ain = adjectif.',
    testTip: '3 axes.'
  },
  {
    natureId: 'prefixes_negation',
    sentence: 'Il est mécontent.',
    prompt: 'Mé- exprime...',
    options: ['Le temps', 'Le négatif', 'Le lieu', 'La quantité'],
    answer: 1,
    hint: 'Pas content.',
    expRight: 'Mé- est un préfixe négatif.',
    expWrong: 'Mécontent = pas content.',
    testTip: 'mé- = négatif.'
  },
  {
    natureId: 'prefixes_temps_lieu',
    sentence: 'Souligne le titre.',
    prompt: 'Sou- signifie...',
    options: ['Sur', 'Sous', 'Sans', 'À travers'],
    answer: 1,
    hint: 'Ligne sous le mot.',
    expRight: 'Sou- vient de sous.',
    expWrong: 'Souligner trace sous.',
    testTip: 'sou- = sous.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'La gentillesse compte.',
    prompt: 'Dans « gentillesse », le suffixe -esse forme un nom qui désigne...',
    options: ['Une qualité', 'Un métier', 'Un adjectif', 'Un verbe'],
    answer: 0,
    hint: 'Gentil → gentillesse.',
    expRight: '-esse forme des noms de qualité.',
    expWrong: 'Qualité d\'être gentil.',
    testTip: '-esse = qualité.'
  },
  {
    natureId: 'suffixes_adjectifs',
    sentence: 'Un texte lisible.',
    prompt: '-ible signifie...',
    options: ['Plein de', 'Que l\'on peut', 'Qui fait', 'Sans'],
    answer: 1,
    hint: 'Que l\'on peut lire.',
    expRight: '-ible dit la possibilité.',
    expWrong: 'Lisible = qu\'on peut lire.',
    testTip: '-ible = peut.'
  },
  {
    natureId: 'familles_mots',
    sentence: 'La cantatrice chante.',
    prompt: 'Cantatrice appartient à...',
    options: ['mer/mar-', 'chant/cant-', 'terr-', 'long-'],
    answer: 1,
    hint: 'Cant- = chant.',
    expRight: 'Allomorphe cant- de chant.',
    expWrong: 'Cantatrice chante.',
    testTip: 'cant = chant.'
  },
  {
    type: 'axes',
    natureId: 'decomposition',
    sentence: 'Une prolongation.',
    prompt: 'Décompose « prolongation » :',
    axes: [
      {
        label: 'Préfixe pro-',
        options: ['En avant', 'Contre'],
        answer: 0
      },
      {
        label: 'Suffixe -ation : le mot désigne...',
        options: ['Une action', 'Un adjectif'],
        answer: 0
      }
    ],
    hint: 'Pro- + long- + -ation.',
    expRight: 'En avant + long + nom d\'action.',
    expWrong: 'Pro- = en avant, -ation = nom.',
    testTip: '-ation = nom.'
  },
  {
    natureId: 'prefixes_quantite',
    sentence: 'Une hypertension.',
    prompt: 'Hyper- exprime...',
    options: ['L\'insuffisance', 'L\'excès', 'La négation', 'Le lieu'],
    answer: 1,
    hint: 'Tension trop haute.',
    expRight: 'Hyper- dit l\'excès.',
    expWrong: 'Hypertension = tension excessive.',
    testTip: 'hyper = excès.'
  },
  {
    natureId: 'suffixes_verbes',
    sentence: 'Arrête de rêvasser.',
    prompt: 'Dans « rêvasser », le suffixe -asser donne un sens...',
    options: ['De métier', 'Péjoratif (en mauvais, sans sérieux)', 'De possibilité', 'De qualité'],
    answer: 1,
    hint: 'Rêver mollement.',
    expRight: '-asser est péjoratif : en mauvais, sans sérieux.',
    expWrong: 'Rêvasser a une nuance péjorative.',
    testTip: '-asser péjoratif.'
  },
  {
    natureId: 'prefixes_temps_lieu',
    sentence: 'Transporter les cartons.',
    prompt: 'Trans- signifie...',
    options: ['Sous', 'À travers', 'Autour', 'Avant'],
    answer: 1,
    hint: 'Porter à travers.',
    expRight: 'Trans- dit à travers, au-delà.',
    expWrong: 'Transporter déplace à travers.',
    testTip: 'trans- = à travers.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'Un petit chaton.',
    prompt: 'Dans « chaton », le suffixe -on sert à dire...',
    options: ['Un métier', 'En petit (diminutif)', 'Une qualité', 'En mauvais (péjoratif)'],
    answer: 1,
    hint: 'Petit chat.',
    expRight: '-on est diminutif : il dit « en petit ».',
    expWrong: 'Chaton = petit chat.',
    testTip: '-on diminutif.'
  },
  {
    natureId: 'familles_mots',
    sentence: 'Un marin expérimenté.',
    prompt: 'Marin appartient à...',
    options: ['chant/cant-', 'mer/mar-', 'jour-', 'nom-'],
    answer: 1,
    hint: 'Homme de la mer.',
    expRight: 'Allomorphe mar- de mer.',
    expWrong: 'Marin renvoie à la mer.',
    testTip: 'mar = mer.'
  },
  {
    natureId: 'decomposition',
    sentence: 'Une joie inexprimable.',
    prompt: 'Inexprimable se décompose en...',
    options: ['in- + exprim- + -able', 'inex- + primable', 'in- + exprime + -ment', 'inexprim- + -able'],
    answer: 0,
    hint: 'Négation + exprimer + peut.',
    expRight: 'In- + exprim- + -able.',
    expWrong: 'Radical exprim-.',
    testTip: 'in- + exprim- + -able.'
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    natureId: 'prefixes_negation',
    sentence: 'Un désaccord total.',
    prompt: 'Dés- exprime...',
    options: ['Le temps', 'Le contraire', 'Le lieu', 'La quantité'],
    answer: 1,
    hint: 'Contraire d\'accord.',
    expRight: 'Dés- marque le contraire, la séparation.',
    expWrong: 'Désaccord nie l\'accord.',
    testTip: 'dés- = contraire.'
  },
  {
    natureId: 'prefixes_temps_lieu',
    sentence: 'Un résultat postérieur.',
    prompt: 'Post- signifie...',
    options: ['Avant', 'Après', 'À nouveau', 'Contre'],
    answer: 1,
    hint: 'Après dans le temps.',
    expRight: 'Post- dit l\'après.',
    expWrong: 'Postérieur vient après.',
    testTip: 'post- = après.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'La fermière se lève tôt.',
    prompt: 'Dans « fermière », le suffixe -ière désigne...',
    options: ['Une qualité', 'Un métier', 'En petit (diminutif)', 'Un lieu'],
    answer: 1,
    hint: 'Qui travaille à la ferme.',
    expRight: '-ière forme des noms de métier.',
    expWrong: 'Fermière est un métier.',
    testTip: '-ière = métier.'
  },
  {
    natureId: 'suffixes_adjectifs',
    sentence: 'Un visage expressif.',
    prompt: 'Dans « expressif », le suffixe -if veut dire...',
    options: ['Que l\'on peut', 'Qui a le don, la capacité', 'La négation', 'En petit'],
    answer: 1,
    hint: 'Qui exprime.',
    expRight: '-if dit l\'aptitude : qui a le don, la capacité.',
    expWrong: 'Expressif = qui exprime.',
    testTip: '-if = aptitude.'
  },
  {
    type: 'axes',
    natureId: 'decomposition',
    sentence: 'Un administrateur.',
    prompt: 'Décompose « administrateur » :',
    axes: [
      {
        label: 'Préfixe ad-',
        options: ['Vers', 'Contre'],
        answer: 0
      },
      {
        label: 'Suffixe -ateur : le mot désigne...',
        options: ['Une personne, un métier', 'Un adjectif'],
        answer: 0
      }
    ],
    hint: 'Ad- + ministr- + -ateur.',
    expRight: 'Vers + ministr- + métier.',
    expWrong: 'Ad- = vers, -ateur = personne.',
    testTip: '-ateur = métier.'
  },
  {
    natureId: 'familles_mots',
    sentence: 'Un journal du matin.',
    prompt: 'Journal appartient à...',
    options: ['long-', 'jour-', 'nom-', 'terr-'],
    answer: 1,
    hint: 'Paraît chaque jour.',
    expRight: 'Famille jour-.',
    expWrong: 'Journal vient de jour.',
    testTip: 'jour- = jour.'
  },
  {
    natureId: 'prefixes_quantite',
    sentence: 'Un outil polyvalent.',
    prompt: 'Poly- signifie...',
    options: ['Un', 'Deux', 'Plusieurs', 'Petit'],
    answer: 2,
    hint: 'Plusieurs usages.',
    expRight: 'Poly- vaut plusieurs.',
    expWrong: 'Polyvalent sert à plusieurs choses.',
    testTip: 'poly = plusieurs.'
  },
  {
    natureId: 'suffixes_verbes',
    sentence: 'Ils se tutoient.',
    prompt: '-oyer forme...',
    options: ['Un nom', 'Un verbe', 'Un adjectif', 'Un adverbe'],
    answer: 1,
    hint: 'Tutoyer se conjugue.',
    expRight: '-oyer forme des verbes d\'action.',
    expWrong: 'Tutoyer est un verbe.',
    testTip: '-oyer = verbe.'
  },
  {
    natureId: 'prefixes_temps_lieu',
    sentence: 'Le périmètre du jardin.',
    prompt: 'Péri- signifie...',
    options: ['À travers', 'Autour', 'Sous', 'Avant'],
    answer: 1,
    hint: 'Fait le tour.',
    expRight: 'Péri- dit autour de.',
    expWrong: 'Le périmètre entoure.',
    testTip: 'péri- = autour.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'Une bouchée de pain.',
    prompt: 'Dans « bouchée », le suffixe -ée désigne...',
    options: ['Le métier', 'Le contenu, la mesure', 'La qualité', 'En petit (diminutif)'],
    answer: 1,
    hint: 'Contenu de la bouche.',
    expRight: '-ée dit le contenu, la mesure.',
    expWrong: 'Bouchée = ce que contient la bouche.',
    testTip: '-ée = contenu.'
  },
  {
    type: 'axes',
    natureId: 'decomposition',
    sentence: 'Une ressemblance frappante.',
    prompt: 'Décompose « ressemblance » :',
    axes: [
      {
        label: 'Radical sembl-',
        options: ['Sembler', 'Assembler'],
        answer: 0
      },
      {
        label: 'Suffixe -ance',
        options: ['Nom', 'Adjectif'],
        answer: 0
      }
    ],
    hint: 'Res- + sembl- + -ance.',
    expRight: 'Sembl- + nom en -ance.',
    expWrong: 'Radical sembl-, suffixe de nom.',
    testTip: 'sembl- + -ance.'
  },
  {
    natureId: 'familles_mots',
    sentence: 'Prolonger le délai.',
    prompt: 'Prolonger appartient à...',
    options: ['jour-', 'long-', 'port-', 'form-'],
    answer: 1,
    hint: 'Rendre plus long.',
    expRight: 'Famille long-.',
    expWrong: 'Pro- + long- + -er.',
    testTip: 'long- = longueur.'
  },
  {
    natureId: 'prefixes_negation',
    sentence: 'Un antivol solide.',
    prompt: 'Anti- signifie...',
    options: ['Avant', 'Contre', 'Dans', 'À nouveau'],
    answer: 1,
    hint: 'Contre le vol.',
    expRight: 'Anti- dit contre, opposé.',
    expWrong: 'Antivol protège contre le vol.',
    testTip: 'anti = contre.'
  },
  {
    natureId: 'suffixes_adjectifs',
    sentence: 'Un élève richissime.',
    prompt: 'Dans « richissime », le suffixe -issime veut dire...',
    options: ['En petit', 'Très, au plus haut point (superlatif)', 'Que l\'on peut', 'La négation'],
    answer: 1,
    hint: 'Très riche.',
    expRight: '-issime est superlatif : très, au plus haut point.',
    expWrong: 'Richissime = extrêmement riche.',
    testTip: '-issime superlatif.'
  },
  {
    natureId: 'decomposition',
    sentence: 'La largeur du papier.',
    prompt: 'Largeur se décompose en...',
    options: ['larg- + -eur', 'large + -ur', 'la- + -rgeur', 'l- + -argeur'],
    answer: 0,
    hint: 'Qualité d\'être large.',
    expRight: 'Larg- + -eur : nom qui désigne la qualité d\'être large.',
    expWrong: 'Radical larg-.',
    testTip: 'larg- + -eur.'
  },
  {
    natureId: 'suffixes_noms',
    sentence: 'Le journalisme moderne.',
    prompt: 'Dans « journalisme », le suffixe -isme désigne...',
    options: ['En petit (diminutif)', 'La doctrine, la profession', 'Le lieu', 'Le contenu'],
    answer: 1,
    hint: 'Métier, domaine.',
    expRight: '-isme dit doctrine ou profession.',
    expWrong: 'Journalisme est une profession.',
    testTip: '-isme = doctrine/profession.'
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  // Préfixes, suffixes et familles
  if (n.includes('négation') || n.includes('negation') || n.includes('contraire')) return 'prefixes_negation';
  if (n.includes('temps') || n.includes('lieu')) return 'prefixes_temps_lieu';
  if (n.includes('quantité') || n.includes('quantite') || n.includes('nombre')) return 'prefixes_quantite';
  if (n.includes('suffixe') && n.includes('nom')) return 'suffixes_noms';
  if (n.includes('suffixe') && n.includes('adjectif')) return 'suffixes_adjectifs';
  if (n.includes('suffixe') && n.includes('verbe')) return 'suffixes_verbes';
  if (n.includes('famille')) return 'familles_mots';
  if (n.includes('décomposition') || n.includes('decomposition') || n.includes('décomposer')) return 'decomposition';
  if (n.includes('préfixe') || n.includes('prefixe')) return topic === 'phrases' ? 'prefixes_negation' : 'derivation';
  if (n.includes('suffixe')) return topic === 'phrases' ? 'suffixes_noms' : 'derivation';
  // Morphologie lexicale
  if (n.includes('morphème') || n.includes('morpheme') || n.includes('morphologie')) return 'morpheme';
  if (n.includes('savante')) return 'composition_savante';
  if (n.includes('courante')) return 'composition_courante';
  if (n.includes('composition') || n.includes('composé') || n.includes('compose')) return 'composition_courante';
  if (n.includes('locution')) return 'locution';
  if (n.includes('dérivation') || n.includes('derivation') || n.includes('dérivé')) return 'derivation';
  if (n.includes('radical') || n.includes('racine')) return 'radical_famille';
  if (n.includes('doublet') || n.includes('emprunt')) return 'doublet_emprunt';
  if (n.includes('conversion') || n.includes('troncation') || n.includes('sigle') || n.includes('mot-valise') || n.includes('procédé')) return 'autres_procedes';
  return 'general';
}



const LEGACY_STORAGE_KEY = 'leximaitre_zen_v3';
const STORAGE_KEY = 'leximaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'leximaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `MORPHOLOGIE LEXICALE (cours de Marie Camara, ISFEC Bretagne — règles exactes) :
- Morphème = plus petite unité de signification ; lexical libre (chanter) / lié (spir- dans respirer) ; grammatical flexionnel (genre, nombre, personne, temps) / dérivationnel (affixes).
- Composition = deux morphèmes lexicaux, mot nouveau au sens propre ; savante (grec/latin : automobile, généalogie) vs courante (poisson-chat, rouge-gorge, portefeuille) ; structures (nom+nom, verbe+nom, adjectif+nom...) et écritures (soudé, trait d'union, préposition, juxtaposé) ; pluriel des composés (seuls nom et adjectif prennent la marque si le sens le permet).
- Locutions figées : verbales, adverbiales, prépositionnelles, conjonctives.
- Dérivation = radical + affixes ; famille de mots = même radical ; LE PRÉFIXE MODIFIE LE SENS (nature inchangée : nom → prénom), LE SUFFIXE MODIFIE LA NATURE (sens de base conservé : nom → nominatif).
- Autres procédés : conversion, troncation, siglaison, mot-valise, emprunt, doublet (ministère/métier), accent circonflexe étymologique.
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence", et "prompt" doit demander le procédé de formation, la décomposition ou la notion précise.`;

  const phrasesSpec = `PRÉFIXES, SUFFIXES ET FAMILLES DE MOTS (mémo du cours — règles exactes) :
- Préfixes de négation : a-/an-, in-/im-/il-/ir- (im- devant m/b/p, il- devant l, ir- devant r), dé-/dés-/dis-, mal-/mé-, non-.
- Préfixes de temps : pré- (avant), post- (après), re-/ré- (à nouveau) ; de lieu : en-/em-/im- (dans), ex-/extra- (hors), sou-/sub- (sous), sur-/super- (sur), trans- (à travers), péri- (autour), inter-/entre- (entre) ; de quantité : bi- (deux), mono- (un), poly- (plusieurs), hyper- (excès), hypo- (insuffisance) ; anti-/contre- (opposition), co-/com-/con-/col- et syn-/sym- (ensemble).
- Suffixes formant des noms : action/résultat (-ade, -age, -aison, -ation, -ance, -ment, -ure), métier (-aire, -ateur, -eur, -ien, -ier), qualité (-ie, -esse, -eur, -ise, -té), doctrine (-isme), diminutif (-eau, -et, -iche, -ille, -in, -on, -ot).
- Suffixes formant des adjectifs : possibilité (-able, -ible, -uble), origine/relatif (-ain, -aire, -al, -el, -é, -ique), possession/abondance (-é, -eux/-euse, -u), aptitude (-if/-ive, -ile) ; formant des verbes : -fier/-ir, -iser, -oyer, diminutif/péjoratif (-ailler, -eler, -eter, -iller, -oter, -asser).
- Familles de mots du cours : port-, form-, chant/cant-, tourn-, terr-, jour-, long-, mer/mar-, nom-, ministr-, livr-.
- Pour les questions préfixes/suffixes/familles, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" d'analyse de mot !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Préfixe","options":["Négation","Répétition"],"answer":0},
    {"label":"Suffixe","options":["Forme un nom","Forme un adjectif"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois, options adaptées au mot analysé !).
- Pour les questions "axes", mets "target": "" (chaîne vide) et le mot analysé dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LA MORPHOLOGIE LEXICALE.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LES PRÉFIXES, SUFFIXES ET FAMILLES DE MOTS (dont 4 questions de type "axes" d'analyse de mot et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur la morphologie lexicale + EXACTEMENT 10 questions sur les préfixes, suffixes et familles de mots (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant de français expert en didactique du lexique et de la morphologie lexicale. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur préfixes/suffixes/familles), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'decomposition',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Préfixe = sens, suffixe = nature.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la décomposition du mot pour éviter ce piège.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Morphologie lexicale',
    subtitle: 'Morphèmes, composition, locutions, dérivation et autres procédés.',
  },
  {
    id: 'phrases',
    title: 'Préfixes, suffixes et familles',
    subtitle: 'Sens des préfixes, classes des suffixes, familles et décomposition.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Morphologie lexicale et préfixes/suffixes/familles mélangés.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Morphologie lexicale' : 'Préfixes, suffixes et familles';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                LexiMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Morphologie</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Préfixes & Suffixes</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Morphologie lexicale' : 'Parcours : Préfixes, suffixes et familles'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Morphèmes, dérivation, composition, exercices sur ardoise et pièges classiques.'
                        : 'Grands préfixes et suffixes, familles de mots et décomposition complète.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Morphologie' : 'Préfixes & Suffixes'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Préfixes et suffixes',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Préfixe', right: 'change le sens' },
  { id: '2', left: 'Suffixe', right: 'change la nature' },
  { id: '3', left: 'Radical', right: 'porte le sens de base' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.items.map((item, idx) => {
                    const rowKey = `${sheet.id}_${idx}`;
                    const isHidden = hideMode && !revealed[rowKey];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleRow(rowKey)}
                        className={`p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 ${hideMode ? 'cursor-pointer hover:border-indigo-300' : ''}`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-sm text-[#1C1917]">{item.title}</span>
                          <span className="text-xs text-stone-500">{item.desc}</span>
                        </div>
                        {isHidden ? (
                          <div className="mt-2 text-xs text-indigo-600 font-medium">
                            Clique pour révéler la règle et l'exemple...
                          </div>
                        ) : (
                          <div className="mt-2 space-y-1">
                            <div className="text-xs font-mono text-stone-700 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7E5E0]/70">
                              {item.words}
                            </div>
                            <div className="text-xs text-stone-600 italic">Ex : {item.example}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à ton cours de lexique ({topic === 'natures' ? 'Morphologie lexicale' : 'Préfixes, suffixes et familles'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Morphèmes et composition', 'text-indigo-600', 'variable')}
          {renderGroup('Dérivation, familles et autres procédés', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div>
                <strong className="text-[#1C1917]">Préfixe = sens</strong> : placé avant le radical, il modifie le sens du mot (négation, temps, lieu, quantité).
              </div>
              <div>
                <strong className="text-[#1C1917]">Suffixe = nature</strong> : placé après le radical, il donne le plus souvent la classe du mot (nom, adjectif ou verbe).
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {PHRASES_COUPLES_OVERVIEW.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs font-medium text-[#1C1917]"
                >
                  <span className="text-right">{c.left}</span>
                  <span className="text-indigo-500 font-bold">↔</span>
                  <span className="text-left">{c.right}</span>
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 text-xs font-medium text-indigo-950">
                <span className="font-semibold">Famille de mots</span>
                <span className="text-indigo-500">·</span>
                <span className="text-stone-600">même radical, sens voisin</span>
              </div>
            </div>
          </div>
          {renderGroup('I. Préfixes et suffixes de noms', 'text-indigo-600', 'type')}
          {renderGroup('II. Suffixes, familles et décomposition', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des 10 pièges classiques (Morphologie)'
            : 'Mémo des 8 pièges classiques (Préfixes et suffixes)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables en morphologie' : 'Les pièges incontournables sur les préfixes et suffixes'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'composition ou dérivation, locution ou groupe libre, homophones, faux radicaux...'
                  : 'mé- dans médecin, in- négatif ou dans, -eur personne ou qualité, table sans suffixe...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Préfixes & Suffixes' : 'Morphologie'}
                  </span>
                </div>
              )}
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice de lexique (morphologie lexicale, préfixes, suffixes ou familles de mots), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice de lexique (morphologie lexicale, préfixes, suffixes ou familles de mots), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de lexique français calme, précis, concis et bienveillant intégré dans la plateforme "LexiMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser la morphologie lexicale pour son partiel, à partir du cours de Marie Camara et des fiches 16 et 41.

RÉFÉRENTIEL EXACT DU COURS :
- Morphologie lexicale = discipline qui étudie la structure et la formation des mots (morphé + logos).
- Morphème = plus petite unité de signification ; lexical libre (chanter) / lié (spir- dans respirer) ; grammatical flexionnel (genre, nombre, personne, temps) / dérivationnel (affixes).
- Composition = deux morphèmes lexicaux, mot nouveau au sens propre ; savante (grec/latin) vs courante ; structures et quatre écritures (soudé, trait d'union, préposition, juxtaposé) ; pluriel des composés.
- Locutions figées : verbales, adverbiales, prépositionnelles, conjonctives.
- Dérivation = radical + affixes ; famille de mots = même radical ; PRÉFIXE = modifie le SENS (nature inchangée), SUFFIXE = modifie la NATURE (sens de base conservé).
- Préfixes : négation (a-/an-, in-/im-/il-/ir-, dé-/dés-/dis-, mal-/mé-, non-), temps (pré-, post-, re-), lieu (en-/em-/im-, ex-/extra-, sou-/sub-, sur-/super-, trans-, péri-, inter-), quantité (bi-, mono-, poly-, hyper-, hypo-), opposition (anti-, contre-), ensemble (co-/com-/con-/col-, syn-/sym-).
- Suffixes : noms d'action (-ade, -age, -ation, -ance, -ment, -ure), métier (-aire, -ateur, -eur, -ien, -ier), qualité (-ie, -esse, -té), doctrine (-isme), diminutif (-eau, -et, -ot) ; adjectifs de possibilité (-able, -ible), origine (-al, -el, -ique), possession (-eux) ; verbes (-fier/-ir, -iser, -oyer).
- Autres procédés : conversion, troncation, siglaison, mot-valise, emprunt, doublet (ministère/métier), accent circonflexe étymologique.
- Familles du cours : port-, form-, chant/cant-, tourn-, terr-, jour-, long-, mer/mar-, nom-, ministr-, livr-.
- Chapitre actif : ${topic === 'natures' ? 'Morphologie lexicale' : 'Préfixes, suffixes et familles de mots'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Préfixe, Suffixe, Composition savante...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant lexique</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur les préfixes, suffixes et familles de mots (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
