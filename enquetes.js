// Fichier généré par Outils\gen_enquetes.py depuis Données\enquetes.xlsx et especes.js : ne pas modifier à la main.
const ENQUETES_THEMES = {
 "hiver": {
  "titre": "L'hiver : partir, dormir ou rester ?",
  "enquete": "L'enquête de l'hiver",
  "court": "l'hiver",
  "accroche": "Quand le froid arrive, chaque espèce a sa façon de passer l'hiver.",
  "apprend": "comment elle passe l'hiver",
  "champ": "hiver",
  "case_nom": "Son année · l'hiver",
  "question_facon": "L'hiver, que fait {le} ?",
  "question_tri": "L'hiver, que fait chacune ?",
  "porte_fin": "que font-elles l'hiver ?",
  "mois": [
   11,
   12,
   1,
   2
  ],
  "facons": [
   {
    "cle": "part",
    "nom": "Partir",
    "verbe": "Part",
    "court": "loin d'ici",
    "indice": "L'hiver, je quitte la région",
    "retenir": "quitte la région pour l'hiver",
    "qui": "Qui quitte la région pour l'hiver ?",
    "porte": "{Le} ne passera pas l'hiver {ou} : {il} {retenir}."
   },
   {
    "cle": "dort",
    "nom": "Dormir",
    "verbe": "Dort",
    "court": "ou au ralenti",
    "indice": "L'hiver, je dors ou je vis au ralenti",
    "retenir": "dort ou vit au ralenti tout l'hiver",
    "qui": "Qui dort ou vit au ralenti tout l'hiver ?",
    "porte": ""
   },
   {
    "cle": "reste",
    "nom": "Rester",
    "verbe": "Reste",
    "court": "ici, sans dormir",
    "indice": "L'hiver, je reste ici, sans m'endormir",
    "retenir": "reste ici tout l'hiver, sans s'endormir",
    "qui": "Qui reste ici tout l'hiver, sans s'endormir ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "part de la région": {
    "facon": "part"
   },
   "s'endort ou ralentit": {
    "facon": "dort"
   },
   "reste actif": {
    "facon": "reste"
   }
  },
  "vedette": [
   "part",
   "dort",
   "reste"
  ],
  "commun": {
   "part_dort_reste": "L'hiver, le froid compte souvent moins que la nourriture. Celles qui ne trouvent plus à manger partent ou s'endorment ; celles qui changent de menu ou gardent leurs proies peuvent rester.",
   "part_dort": "Aucune ne trouve de quoi vivre ici l'hiver. Les unes vont chercher leur nourriture ailleurs ; les autres attendent le printemps, endormies ou au ralenti.",
   "part_reste": "Toutes doivent manger chaque jour, même l'hiver. Celles dont la nourriture disparaît s'en vont ; celles qui en trouvent encore restent.",
   "dort_reste": "Aucune ne quitte la région. Les unes trouvent encore à manger et restent actives ; les autres attendent le printemps, endormies ou au ralenti.",
   "general": "Chaque espèce a sa façon de passer l'hiver, et presque toujours pour la même raison : trouver à manger."
  },
  "groupes": [
   {
    "cle": "h_part_vol",
    "facon": "part",
    "titre": "Pourquoi",
    "raison": "L'hiver, les insectes volants disparaissent : {il} n'aurait plus rien à attraper en l'air.",
    "question": "Pourquoi {le} part-{il} l'hiver ?",
    "reponse": "Les insectes volants ont disparu",
    "pieges": [
     "Les graines sont cachées sous la neige",
     "{Il} part élever ses petits au chaud"
    ]
   },
   {
    "cle": "h_part_insectes",
    "facon": "part",
    "titre": "Pourquoi",
    "raison": "L'hiver, les insectes dont {il} se nourrit se font trop rares ici.",
    "question": "Pourquoi {le} part-{il} l'hiver ?",
    "reponse": "Les insectes se font trop rares ici",
    "pieges": [
     "Les graines sont cachées sous la neige",
     "{Il} part élever ses petits au chaud"
    ]
   },
   {
    "cle": "h_dort_chauves_souris",
    "facon": "dort",
    "titre": "Pourquoi",
    "raison": "L'hiver, les insectes qu'{il} chasse la nuit se font trop rares : {il} s'endort jusqu'au printemps.",
    "question": "Pourquoi {le} s'endort-{il} l'hiver ?",
    "reponse": "Les insectes qu'{il} chasse se font trop rares",
    "pieges": [
     "Les nuits d'hiver sont trop courtes pour chasser",
     "Le gel durcit les fruits qu'{il} mange"
    ]
   },
   {
    "cle": "h_dort_hibernants",
    "facon": "dort",
    "titre": "Pourquoi",
    "raison": "L'hiver, sa nourriture vient à manquer : {il} dort et vit sur ses réserves.",
    "question": "Pourquoi {le} s'endort-{il} l'hiver ?",
    "reponse": "Sa nourriture manque : {il} vit sur ses réserves",
    "pieges": [
     "{Il} attend que son pelage d'hiver ait poussé",
     "{Il} se cache des chasseurs jusqu'au printemps"
    ]
   },
   {
    "cle": "h_dort_sang_froid",
    "facon": "dort",
    "titre": "Pourquoi",
    "raison": "Son corps ne fabrique pas de chaleur : par temps froid, {il} s'engourdit et reste à l'abri jusqu'au printemps.",
    "question": "Pourquoi {le} s'abrite-t-{il} tout l'hiver ?",
    "reponse": "Son corps ne fabrique pas sa propre chaleur",
    "pieges": [
     "Ses proies sont parties vers le sud",
     "{Il} doit changer de peau à l'abri"
    ]
   },
   {
    "cle": "h_dort_butineurs",
    "facon": "dort",
    "titre": "Pourquoi",
    "raison": "L'hiver, il n'y a plus de fleurs où trouver du nectar.",
    "question": "Pourquoi {le} ne vole-t-{il} pas l'hiver ?",
    "reponse": "Il n'y a plus de fleurs à butiner",
    "pieges": [
     "Les oiseaux chassent davantage sur la neige",
     "Ses ailes s'alourdissent sous la pluie"
    ]
   },
   {
    "cle": "h_reste_bois",
    "facon": "reste",
    "titre": "Pourquoi",
    "raison": "Fourmis, larves et insectes du bois restent à sa portée tout l'hiver, à l'abri sous l'écorce ou dans le sol.",
    "question": "Pourquoi {le} peut-{il} rester l'hiver ?",
    "reponse": "Larves et fourmis restent à sa portée, bien à l'abri",
    "pieges": [
     "{Il} dort dans un abri jusqu'au printemps",
     "{Il} ne mange que des graines tombées au sol"
    ]
   },
   {
    "cle": "h_reste_graines",
    "facon": "reste",
    "titre": "Pourquoi",
    "raison": "Les graines dont {il} se nourrit se trouvent encore tout l'hiver.",
    "question": "Pourquoi {le} peut-{il} rester l'hiver ?",
    "reponse": "Les graines qu'{il} mange restent là tout l'hiver",
    "pieges": [
     "{Il} dort dans un abri jusqu'au printemps",
     "{Il} chasse les insectes cachés sous l'écorce"
    ]
   },
   {
    "cle": "h_reste_proies",
    "facon": "reste",
    "titre": "Pourquoi",
    "raison": "Ce qu'{il} chasse ou pêche reste là tout l'hiver : {il} n'a pas besoin de partir.",
    "question": "Pourquoi {le} peut-{il} rester l'hiver ?",
    "reponse": "Ses proies restent là tout l'hiver",
    "pieges": [
     "{Il} vit de graines cachées à l'automne",
     "{Il} dort dans un abri jusqu'au printemps"
    ]
   },
   {
    "cle": "h_reste_de_tout",
    "facon": "reste",
    "titre": "Pourquoi",
    "raison": "{Il} mange de tout : quand une nourriture manque, {il} en trouve une autre.",
    "question": "Pourquoi {le} peut-{il} rester l'hiver ?",
    "reponse": "{Il} mange de tout et change de menu",
    "pieges": [
     "{Il} dort dans un abri jusqu'au printemps",
     "{Il} ne mange rien jusqu'au printemps"
    ]
   },
   {
    "cle": "h_reste_ecorces",
    "facon": "reste",
    "titre": "Pourquoi",
    "raison": "Même en hiver, il reste des bourgeons, des écorces ou des rameaux à manger.",
    "question": "Pourquoi {le} peut-{il} rester l'hiver ?",
    "reponse": "Bourgeons, écorces et rameaux restent à manger",
    "pieges": [
     "{Il} dort dans un abri jusqu'au printemps",
     "{Il} pêche sous la glace des étangs"
    ]
   }
  ],
  "hors": []
 },
 "nuit": {
  "titre": "Le jour ou la nuit : à chacune son heure",
  "enquete": "L'enquête du jour et de la nuit",
  "court": "le jour et la nuit",
  "accroche": "Certaines espèces vivent au grand jour, d'autres attendent le noir, d'autres encore ne choisissent pas.",
  "apprend": "à quel moment elle s'active",
  "champ": "activite",
  "case_nom": "Sa vie · le jour ou la nuit",
  "question_facon": "Quand {le} s'active-t-{il} surtout ?",
  "question_tri": "Quand chacune s'active-t-elle surtout ?",
  "porte_fin": "à quelle heure vivent-elles ?",
  "mois": [
   6,
   7,
   8
  ],
  "facons": [
   {
    "cle": "jour",
    "nom": "Le jour",
    "verbe": "Le jour",
    "court": "au grand jour",
    "indice": "Je vis surtout le jour",
    "retenir": "vit surtout le jour",
    "qui": "Qui vit surtout le jour ?",
    "porte": ""
   },
   {
    "cle": "nuit",
    "nom": "La nuit",
    "verbe": "La nuit",
    "court": "dans le noir",
    "indice": "Je vis surtout la nuit",
    "retenir": "vit surtout la nuit",
    "qui": "Qui vit surtout la nuit ?",
    "porte": ""
   },
   {
    "cle": "entre",
    "nom": "Entre les deux",
    "verbe": "Entre deux",
    "court": "aube, soir, ou tout le temps",
    "indice": "Je sors à l'aube et au crépuscule, ou de jour comme de nuit",
    "retenir": "sort à l'aube et au crépuscule, ou de jour comme de nuit",
    "qui": "Qui sort à l'aube et au crépuscule, ou de jour comme de nuit ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "Surtout le jour": {
    "facon": "jour"
   },
   "Surtout la nuit": {
    "facon": "nuit"
   },
   "À l'aube et au crépuscule": {
    "facon": "entre",
    "retenir": "sort surtout à l'aube et au crépuscule",
    "indice": "Je sors surtout à l'aube et au crépuscule",
    "qui": "Qui sort surtout à l'aube et au crépuscule ?"
   },
   "De jour comme de nuit": {
    "facon": "entre",
    "retenir": "s'active de jour comme de nuit",
    "indice": "Je m'active de jour comme de nuit",
    "qui": "Qui s'active de jour comme de nuit ?"
   }
  },
  "vedette": [
   "nuit",
   "entre",
   "jour"
  ],
  "commun": {
   "general": "Un même lieu ne montre pas les mêmes espèces à midi et à minuit : chacune a son heure. Pour les rencontrer toutes, il faut y revenir à d'autres moments."
  },
  "groupes": [
   {
    "cle": "n_nuit_echos",
    "facon": "nuit",
    "titre": "Dans le noir",
    "raison": "{Il} lance des cris très aigus et écoute leur écho : c'est ainsi qu'{il} repère ses proies sans les voir.",
    "question": "Comment {le} trouve-t-{il} ses proies dans le noir ?",
    "reponse": "{Il} lance des cris et écoute leur écho",
    "pieges": [
     "{Il} suit leur odeur dans le vent",
     "Ses grands yeux captent la lueur des étoiles"
    ]
   },
   {
    "cle": "n_nuit_peau",
    "facon": "nuit",
    "titre": "Pourquoi",
    "raison": "Sa peau doit rester humide : la nuit, l'air est plus frais et {il} risque moins de se dessécher.",
    "question": "Pourquoi {le} s'active-t-{il} surtout la nuit ?",
    "reponse": "Sa peau doit rester humide",
    "pieges": [
     "{Il} se guide sur la lumière de la lune",
     "{Il} se nourrit de la rosée du soir"
    ]
   },
   {
    "cle": "n_jour_soleil",
    "facon": "jour",
    "titre": "Pourquoi",
    "raison": "{Il} a besoin de la chaleur du soleil pour s'activer : son corps n'en fabrique pas.",
    "question": "Pourquoi {le} s'active-t-{il} surtout le jour ?",
    "reponse": "{Il} a besoin de la chaleur du soleil",
    "pieges": [
     "La nuit, {il} doit couver ses œufs",
     "{Il} boit la rosée du matin"
    ]
   },
   {
    "cle": "n_jour_papillons",
    "facon": "jour",
    "titre": "Pourquoi",
    "raison": "Pour voler, {il} a besoin de la chaleur du soleil.",
    "question": "Pourquoi {le} vole-t-{il} surtout le jour ?",
    "reponse": "Il lui faut la chaleur du soleil pour voler",
    "pieges": [
     "La nuit, {il} pond ses œufs sous terre",
     "{Il} se guide sur le chant des oiseaux"
    ]
   },
   {
    "cle": "n_jour_vue",
    "facon": "jour",
    "titre": "Pourquoi",
    "raison": "{Il} repère ses proies à la vue, parfois de très loin : il lui faut la lumière du jour.",
    "question": "Pourquoi {le} chasse-t-{il} le jour ?",
    "reponse": "{Il} repère ses proies à la vue",
    "pieges": [
     "{Il} repère ses proies à l'oreille",
     "{Il} craint les chouettes, qui chassent la nuit"
    ]
   }
  ],
  "hors": [
   "Grand paon de nuit",
   "Paon-du-jour",
   "Petit paon de nuit"
  ]
 },
 "table": {
  "titre": "À table : qui mange quoi ?",
  "enquete": "L'enquête « À table »",
  "court": "le menu",
  "accroche": "Insectes, plantes, graines, autres animaux : chaque espèce a son menu.",
  "apprend": "ce qu'elle mange",
  "champ": "regime_alimentaire_type",
  "case_nom": "Sa vie · son menu",
  "question_facon": "Que mange surtout {le} ?",
  "question_tri": "Que mange surtout chacune ?",
  "porte_fin": "que mangent-elles ?",
  "mois": [
   9,
   10
  ],
  "facons": [
   {
    "cle": "insectes",
    "nom": "Insectes",
    "verbe": "Insectes",
    "court": "et petites bêtes",
    "indice": "Je mange surtout des insectes",
    "retenir": "mange surtout des insectes",
    "qui": "Qui mange surtout des insectes ?",
    "porte": ""
   },
   {
    "cle": "animaux",
    "nom": "Animaux",
    "verbe": "Animaux",
    "court": "d'autres animaux",
    "indice": "Je mange d'autres animaux",
    "retenir": "mange d'autres animaux",
    "qui": "Qui mange d'autres animaux ?",
    "porte": ""
   },
   {
    "cle": "poissons",
    "nom": "Poissons",
    "verbe": "Poissons",
    "court": "surtout",
    "indice": "Je mange surtout des poissons",
    "retenir": "mange surtout des poissons",
    "qui": "Qui mange surtout des poissons ?",
    "porte": ""
   },
   {
    "cle": "plantes",
    "nom": "Plantes",
    "verbe": "Plantes",
    "court": "feuilles, fleurs, fruits",
    "indice": "Je me nourris de plantes",
    "retenir": "se nourrit de plantes",
    "qui": "Qui se nourrit de plantes ?",
    "porte": ""
   },
   {
    "cle": "graines",
    "nom": "Graines",
    "verbe": "Graines",
    "court": "surtout",
    "indice": "Je mange surtout des graines",
    "retenir": "mange surtout des graines",
    "qui": "Qui mange surtout des graines ?",
    "porte": ""
   },
   {
    "cle": "tout",
    "nom": "De tout",
    "verbe": "De tout",
    "court": "plantes et animaux",
    "indice": "Je mange de tout, plantes comme animaux",
    "retenir": "mange de tout, plantes comme animaux",
    "qui": "Qui mange de tout, plantes comme animaux ?",
    "porte": ""
   },
   {
    "cle": "filtre",
    "nom": "Filtrer l'eau",
    "verbe": "Filtre",
    "court": "l'eau",
    "indice": "Je me nourris en filtrant l'eau",
    "retenir": "se nourrit en filtrant l'eau",
    "qui": "Qui se nourrit en filtrant l'eau ?",
    "porte": ""
   },
   {
    "cle": "debris",
    "nom": "Débris",
    "verbe": "Débris",
    "court": "feuilles mortes, restes",
    "indice": "Je me nourris de débris : feuilles mortes, restes d'animaux",
    "retenir": "se nourrit de débris : feuilles mortes, restes d'animaux",
    "qui": "Qui se nourrit de débris ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "insectivore": {
    "facon": "insectes"
   },
   "carnivore": {
    "facon": "animaux"
   },
   "piscivore": {
    "facon": "poissons"
   },
   "herbivore": {
    "facon": "plantes"
   },
   "granivore": {
    "facon": "graines"
   },
   "omnivore": {
    "facon": "tout"
   },
   "filtreur": {
    "facon": "filtre"
   },
   "détritivore": {
    "facon": "debris"
   }
  },
  "vedette": [
   "insectes",
   "animaux",
   "poissons",
   "plantes",
   "graines",
   "tout",
   "filtre",
   "debris"
  ],
  "commun": {
   "general": "Dans un même lieu, tous ne mangent pas la même chose. Savoir ce que mange une espèce, c'est déjà savoir où la chercher."
  },
  "groupes": [
   {
    "cle": "a_bec_crochu",
    "facon": "animaux",
    "titre": "Son outil",
    "raison": "Son bec crochu lui sert à déchirer la chair.",
    "question": "À quoi sert le bec crochu {du} ?",
    "reponse": "À déchirer la chair",
    "pieges": [
     "À casser les graines les plus dures",
     "À fouiller la vase"
    ]
   },
   {
    "cle": "a_bec_graines",
    "facon": "graines",
    "titre": "Son outil",
    "raison": "Son bec conique, court et solide, lui sert à décortiquer les graines.",
    "question": "À quoi sert le bec court et solide {du} ?",
    "reponse": "À décortiquer les graines",
    "pieges": [
     "À déchirer la chair",
     "À attraper les insectes en plein vol"
    ]
   },
   {
    "cle": "a_bec_poissons",
    "facon": "poissons",
    "titre": "Son outil",
    "raison": "Son bec droit et pointu lui sert à saisir les poissons.",
    "question": "À quoi sert le bec droit et pointu {du} ?",
    "reponse": "À saisir les poissons",
    "pieges": [
     "À casser les graines",
     "À creuser le bois"
    ]
   },
   {
    "cle": "a_bec_fin",
    "facon": "insectes",
    "titre": "Son outil",
    "raison": "Son bec fin et courbé va chercher les insectes au fond des fentes.",
    "question": "À quoi sert le bec fin et courbé {du} ?",
    "reponse": "À déloger les insectes au fond des fentes",
    "pieges": [
     "À casser les graines",
     "À harponner les poissons"
    ]
   },
   {
    "cle": "a_toile",
    "facon": "",
    "titre": "Sa façon de chasser",
    "raison": "{Il} tisse une toile où ses proies viennent se prendre.",
    "question": "Comment {le} attrape-t-{il} ses proies ?",
    "reponse": "Dans une toile qu'{il} tisse",
    "pieges": [
     "En les poursuivant à la course",
     "En bondissant depuis une fleur"
    ]
   },
   {
    "cle": "a_affut",
    "facon": "",
    "titre": "Sa façon de chasser",
    "raison": "{Il} ne tisse pas de toile pour chasser : {il} guette ses proies et les saisit quand elles passent à sa portée.",
    "question": "Comment {le} attrape-t-{il} ses proies ?",
    "reponse": "En les guettant, sans tisser de toile",
    "pieges": [
     "Dans une grande toile ronde",
     "Dans des fils collants tendus entre les herbes"
    ]
   },
   {
    "cle": "a_plongee",
    "facon": "",
    "titre": "Sa façon de chasser",
    "raison": "{Il} plonge pour attraper ses proies sous l'eau.",
    "question": "Comment {le} attrape-t-{il} ses proies ?",
    "reponse": "En plongeant sous l'eau",
    "pieges": [
     "En les poursuivant à la course dans les prés",
     "En les guettant du haut d'une branche"
    ]
   },
   {
    "cle": "a_fouille",
    "facon": "",
    "titre": "Sa façon de chasser",
    "raison": "{Il} trouve ses proies en fouillant le sol.",
    "question": "Comment {le} attrape-t-{il} ses proies ?",
    "reponse": "En fouillant le sol",
    "pieges": [
     "En plongeant sous l'eau",
     "En les capturant en plein vol"
    ]
   }
  ],
  "hors": [
   "Balbuzard pêcheur",
   "Bondrée apivore",
   "Fourmilion",
   "Gobemouche noir",
   "Gobemouche à collier",
   "Grosbec casse-noyaux",
   "Guêpier d'Europe",
   "Martin-pêcheur d'Europe",
   "Torcol fourmilier"
  ]
 },
 "chez": {
  "titre": "Chez eux : où vivent-elles ?",
  "enquete": "L'enquête « Chez eux »",
  "court": "son milieu",
  "accroche": "Forêt, eau douce, campagne, rochers… chaque espèce a son milieu préféré.",
  "apprend": "où elle vit surtout",
  "champ": "milieu_principal",
  "case_nom": "Sa vie · son milieu",
  "question_facon": "Où vit surtout {le} ?",
  "question_tri": "Où vit surtout chacune ?",
  "porte_fin": "où vivent-elles ?",
  "mois": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "facons": [
   {
    "cle": "foret",
    "nom": "Forêt",
    "verbe": "Forêt",
    "court": "bois et forêts",
    "indice": "Je vis surtout en forêt",
    "retenir": "vit surtout en forêt",
    "qui": "Qui vit surtout en forêt ?",
    "porte": ""
   },
   {
    "cle": "eau",
    "nom": "Eau douce",
    "verbe": "Eau douce",
    "court": "rivières, mares, lacs",
    "indice": "Je vis surtout dans l'eau douce ou tout près",
    "retenir": "vit surtout dans l'eau douce ou tout près",
    "qui": "Qui vit surtout dans l'eau douce ou tout près ?",
    "porte": ""
   },
   {
    "cle": "mer",
    "nom": "Mer et côtes",
    "verbe": "Mer",
    "court": "mer, plages, estuaires",
    "indice": "Je vis surtout en mer ou sur les côtes",
    "retenir": "vit surtout en mer ou sur les côtes",
    "qui": "Qui vit surtout en mer ou sur les côtes ?",
    "porte": ""
   },
   {
    "cle": "campagne",
    "nom": "Campagne",
    "verbe": "Campagne",
    "court": "champs, haies, jardins",
    "indice": "Je vis surtout dans la campagne, les haies et les jardins",
    "retenir": "vit surtout dans la campagne, les haies et les jardins",
    "qui": "Qui vit surtout dans la campagne, les haies et les jardins ?",
    "porte": ""
   },
   {
    "cle": "sec",
    "nom": "Landes et garrigues",
    "verbe": "Landes",
    "court": "coteaux secs, maquis",
    "indice": "Je vis surtout dans les landes, les garrigues ou sur les coteaux secs",
    "retenir": "vit surtout dans les landes, les garrigues ou sur les coteaux secs",
    "qui": "Qui vit surtout dans les landes, les garrigues ou sur les coteaux secs ?",
    "porte": ""
   },
   {
    "cle": "roc",
    "nom": "Rochers et sommets",
    "verbe": "Rochers",
    "court": "falaises, alpages",
    "indice": "Je vis surtout sur les rochers, les falaises ou les alpages",
    "retenir": "vit surtout sur les rochers, les falaises ou les alpages",
    "qui": "Qui vit surtout sur les rochers, les falaises ou les alpages ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "Forêt": {
    "facon": "foret"
   },
   "Rivières et torrents": {
    "facon": "eau",
    "retenir": "vit surtout dans les rivières et les torrents",
    "indice": "Je vis surtout dans les rivières et les torrents"
   },
   "Mares et étangs": {
    "facon": "eau",
    "retenir": "vit surtout dans les mares et les étangs",
    "indice": "Je vis surtout dans les mares et les étangs"
   },
   "Lacs": {
    "facon": "eau",
    "retenir": "vit surtout dans les lacs",
    "indice": "Je vis surtout dans les lacs"
   },
   "Marais": {
    "facon": "eau",
    "retenir": "vit surtout dans les marais",
    "indice": "Je vis surtout dans les marais"
   },
   "Mer et océan": {
    "facon": "mer",
    "retenir": "vit surtout en mer",
    "indice": "Je vis surtout en mer"
   },
   "Estuaires et lagunes": {
    "facon": "mer",
    "retenir": "vit surtout dans les estuaires et les lagunes",
    "indice": "Je vis surtout dans les estuaires et les lagunes"
   },
   "Dunes et plages": {
    "facon": "mer",
    "retenir": "vit surtout sur les dunes et les plages",
    "indice": "Je vis surtout sur les dunes et les plages"
   },
   "Campagne, haies et jardins": {
    "facon": "campagne"
   },
   "Landes et coteaux secs": {
    "facon": "sec",
    "retenir": "vit surtout dans les landes et sur les coteaux secs",
    "indice": "Je vis surtout dans les landes et sur les coteaux secs"
   },
   "Garrigue et maquis": {
    "facon": "sec",
    "retenir": "vit surtout dans la garrigue et le maquis",
    "indice": "Je vis surtout dans la garrigue et le maquis"
   },
   "Falaises et rochers": {
    "facon": "roc",
    "retenir": "vit surtout sur les falaises et les rochers",
    "indice": "Je vis surtout sur les falaises et les rochers"
   },
   "Alpages et pelouses d'altitude": {
    "facon": "roc",
    "retenir": "vit surtout dans les alpages, en haute montagne",
    "indice": "Je vis surtout dans les alpages, en haute montagne"
   }
  },
  "vedette": [
   "roc",
   "mer",
   "eau",
   "sec",
   "foret",
   "campagne"
  ],
  "commun": {
   "general": "Chaque espèce a son milieu préféré, celui où elle trouve à manger et à s'abriter. Pour la rencontrer, c'est là qu'il faut la chercher."
  },
  "groupes": [
   {
    "cle": "c_roc_nid",
    "facon": "roc",
    "titre": "Pourquoi là",
    "raison": "{Il} installe son nid sur les parois des falaises.",
    "question": "Pourquoi {le} vit-{il} près des falaises ?",
    "reponse": "{Il} niche sur les parois rocheuses",
    "pieges": [
     "{Il} pond ses œufs dans les mares",
     "{Il} creuse son terrier dans le sable"
    ]
   },
   {
    "cle": "c_foret_cavite",
    "facon": "foret",
    "titre": "Pourquoi là",
    "raison": "Pour nicher, {il} a besoin d'un trou dans un tronc d'arbre : la forêt lui en offre.",
    "question": "Pourquoi {le} a-t-{il} besoin de la forêt ?",
    "reponse": "{Il} niche dans un trou d'arbre",
    "pieges": [
     "{Il} niche sur les parois rocheuses",
     "{Il} pond ses œufs dans l'eau"
    ]
   },
   {
    "cle": "c_eau_amphibiens",
    "facon": "eau",
    "titre": "Pourquoi là",
    "raison": "Ses petits, têtards ou larves, grandissent dans l'eau.",
    "question": "Pourquoi {le} vit-{il} près de l'eau douce ?",
    "reponse": "Ses têtards ou ses larves y grandissent",
    "pieges": [
     "{Il} y construit un nid dans les roseaux",
     "{Il} y trouve des graines toute l'année"
    ]
   },
   {
    "cle": "c_eau_larves",
    "facon": "eau",
    "titre": "Pourquoi là",
    "raison": "Sa larve vit sous l'eau, parfois plusieurs années, avant de devenir adulte.",
    "question": "Pourquoi {le} vit-{il} près de l'eau douce ?",
    "reponse": "Sa larve grandit sous l'eau",
    "pieges": [
     "{Il} y trouve des graines toute l'année",
     "Ses têtards y grandissent"
    ]
   },
   {
    "cle": "c_eau_peche",
    "facon": "eau",
    "titre": "Pourquoi là",
    "raison": "{Il} se nourrit de poissons, qu'{il} pêche dans l'eau douce.",
    "question": "Pourquoi {le} vit-{il} près de l'eau douce ?",
    "reponse": "{Il} y pêche les poissons qu'{il} mange",
    "pieges": [
     "{Il} y trouve des graines toute l'année",
     "{Il} niche sur les parois rocheuses"
    ]
   },
   {
    "cle": "c_mer_peche",
    "facon": "mer",
    "titre": "Pourquoi là",
    "raison": "{Il} se nourrit de poissons, qu'{il} pêche en mer.",
    "question": "Pourquoi {le} vit-{il} au bord de la mer ?",
    "reponse": "{Il} y pêche les poissons qu'{il} mange",
    "pieges": [
     "{Il} y trouve des graines toute l'année",
     "{Il} y cherche des fruits dans les buissons"
    ]
   },
   {
    "cle": "c_campagne_graines",
    "facon": "campagne",
    "titre": "Pourquoi là",
    "raison": "Champs, friches et haies lui offrent les graines dont {il} se nourrit.",
    "question": "Pourquoi {le} vit-{il} dans la campagne ?",
    "reponse": "{Il} y trouve les graines qu'{il} mange",
    "pieges": [
     "{Il} y pêche des poissons",
     "{Il} niche sur les parois rocheuses"
    ]
   }
  ],
  "hors": [
   "Accenteur alpin",
   "Alouette des champs",
   "Bec-croisé des sapins",
   "Bergeronnette des ruisseaux",
   "Bouquetin des Alpes",
   "Bourdon des Alpes",
   "Bourdon des champs",
   "Bruant des roseaux",
   "Busard des roseaux",
   "Bécasse des bois",
   "Bécassine des marais",
   "Campagnol des champs",
   "Campagnol des neiges",
   "Chat forestier",
   "Cicindèle champêtre",
   "Cigale de mer",
   "Cloporte des murs",
   "Concombre de mer",
   "Crossope aquatique",
   "Cuivré des marais",
   "Dolomède des marais",
   "Escargot des haies",
   "Escargot des jardins",
   "Fauvette des jardins",
   "Fourmi rousse des bois",
   "Gallinule poule-d'eau",
   "Goéland marin",
   "Grillon champêtre",
   "Grillon des bois",
   "Grimpereau des bois",
   "Grimpereau des jardins",
   "Gélinotte des bois",
   "Géotrupe des bois",
   "Hirondelle de rivage",
   "Hirondelle de rochers",
   "Hélice des bois",
   "Lagopède alpin",
   "Lamproie marine",
   "Loche de rivière",
   "Lézard des murailles",
   "Marmotte des Alpes",
   "Martre des pins",
   "Miramelle alpestre",
   "Monticole de roche",
   "Mulot sylvestre",
   "Musaraigne alpine",
   "Musaraigne des jardins",
   "Méduse d'eau douce",
   "Méta des cavernes",
   "Niverolle alpine",
   "Oreillard montagnard",
   "Phoque veau-marin",
   "Rosalie des Alpes",
   "Rouget de roche",
   "Tarier des prés",
   "Tourterelle des bois",
   "Triton alpestre",
   "Venturon montagnard",
   "Étoile de mer rouge"
  ],
  "moitie": {
   "Chamois": [
    "foret"
   ],
   "Cerf élaphe": [
    "campagne",
    "roc"
   ],
   "Chevreuil": [
    "campagne",
    "roc"
   ],
   "Hermine": [
    "roc"
   ],
   "Écureuil roux": [
    "campagne",
    "roc"
   ],
   "Renard roux": [
    "foret",
    "roc",
    "sec"
   ],
   "Lynx boréal": [
    "roc"
   ],
   "Loup gris": [
    "roc"
   ],
   "Blaireau européen": [
    "campagne",
    "roc"
   ],
   "Grand rhinolophe": [
    "foret"
   ],
   "Lièvre variable": [
    "foret"
   ],
   "Sanglier": [
    "campagne",
    "sec"
   ],
   "Mouflon méditerranéen": [
    "foret"
   ],
   "Fouine": [
    "foret"
   ],
   "Belette": [
    "foret",
    "roc"
   ],
   "Loir gris": [
    "campagne"
   ],
   "Lérot": [
    "roc"
   ],
   "Hérisson d'Europe": [
    "foret",
    "roc"
   ],
   "Castor d'Europe": [
    "roc"
   ],
   "Chouette hulotte": [
    "campagne"
   ],
   "Grand corbeau": [
    "foret"
   ],
   "Pic noir": [
    "roc"
   ],
   "Tétras lyre": [
    "foret",
    "roc"
   ],
   "Cincle plongeur": [
    "roc"
   ],
   "Cassenoix moucheté": [
    "roc"
   ],
   "Grand-duc d'Europe": [
    "foret"
   ],
   "Chevêchette d'Europe": [
    "roc"
   ],
   "Buse variable": [
    "foret"
   ],
   "Faucon crécerelle": [
    "roc"
   ],
   "Circaète Jean-le-Blanc": [
    "campagne",
    "foret",
    "roc"
   ],
   "Merle à plastron": [
    "foret",
    "sec"
   ],
   "Pic épeiche": [
    "campagne",
    "roc"
   ],
   "Choucas des tours": [
    "roc"
   ],
   "Salamandre noire": [
    "roc"
   ],
   "Grenouille rousse": [
    "campagne",
    "foret",
    "roc",
    "sec"
   ],
   "Sonneur à ventre jaune": [
    "campagne",
    "foret",
    "roc"
   ],
   "Crapaud commun": [
    "eau",
    "foret",
    "roc"
   ],
   "Salamandre tachetée": [
    "eau"
   ],
   "Alyte accoucheur": [
    "campagne",
    "eau"
   ],
   "Crapaud calamite": [
    "campagne",
    "sec"
   ],
   "Triton palmé": [
    "foret",
    "roc"
   ],
   "Vipère aspic": [
    "campagne",
    "roc"
   ],
   "Orvet fragile": [
    "foret",
    "roc",
    "sec"
   ],
   "Couleuvre verte et jaune": [
    "campagne",
    "roc"
   ],
   "Vipère péliade": [
    "campagne",
    "roc"
   ],
   "Coronelle lisse": [
    "campagne",
    "roc"
   ],
   "Lézard vivipare": [
    "campagne",
    "roc"
   ],
   "Lézard vert occidental": [
    "sec"
   ],
   "Couleuvre helvétique": [
    "campagne"
   ],
   "Couleuvre d'Esculape": [
    "campagne",
    "sec"
   ],
   "Truite fario": [
    "roc"
   ],
   "Omble chevalier": [
    "roc"
   ],
   "Vairon": [
    "roc"
   ],
   "Apollon": [
    "sec"
   ],
   "Machaon": [
    "roc",
    "sec"
   ],
   "Coccinelle à sept points": [
    "roc"
   ],
   "Aeschne bleue": [
    "campagne",
    "foret",
    "roc"
   ],
   "Carabe doré": [
    "foret",
    "roc"
   ],
   "Lucane cerf-volant": [
    "campagne"
   ],
   "Cétoine dorée": [
    "foret"
   ],
   "Ver luisant": [
    "foret",
    "roc",
    "sec"
   ],
   "Petite tortue": [
    "roc"
   ],
   "Isabelle de France": [
    "roc"
   ],
   "Grande sauterelle verte": [
    "roc",
    "sec"
   ],
   "Œdipode stridulante": [
    "sec"
   ],
   "Cordulégastre annelé": [
    "sec"
   ],
   "Abeille mellifère": [
    "foret",
    "roc"
   ],
   "Épeire diadème": [
    "foret"
   ],
   "Argiope frelon": [
    "sec"
   ],
   "Pisaure admirable": [
    "sec"
   ],
   "Tégénaire des maisons": [
    "foret",
    "sec"
   ],
   "Faucheux": [
    "foret",
    "sec"
   ],
   "Tique du mouton": [
    "campagne"
   ],
   "Lithobie à pinces": [
    "campagne"
   ],
   "Gloméris": [
    "campagne",
    "sec"
   ],
   "Cloporte commun": [
    "foret",
    "sec"
   ],
   "Escargot de Bourgogne": [
    "foret",
    "roc",
    "sec"
   ],
   "Limace léopard": [
    "foret"
   ],
   "Grande loche": [
    "campagne",
    "roc",
    "sec"
   ],
   "Lombric commun": [
    "foret"
   ],
   "Sangsue médicinale": [
    "sec"
   ],
   "Vison d'Amérique": [
    "mer"
   ],
   "Grue cendrée": [
    "eau",
    "roc",
    "sec"
   ],
   "Héron garde-bœufs": [
    "eau"
   ],
   "Échasse blanche": [
    "mer"
   ],
   "Barge à queue noire": [
    "eau"
   ],
   "Bruant ortolan": [
    "roc",
    "sec"
   ],
   "Milan noir": [
    "campagne"
   ],
   "Goéland leucophée": [
    "campagne",
    "eau",
    "mer"
   ],
   "Cisticole des joncs": [
    "campagne",
    "roc"
   ],
   "Ibis falcinelle": [
    "mer"
   ],
   "Rousserolle effarvatte": [
    "mer"
   ],
   "Alouette lulu": [
    "campagne",
    "foret",
    "roc"
   ],
   "Gravelot à collier interrompu": [
    "eau",
    "roc"
   ],
   "Pie-grièche à tête rousse": [
    "roc",
    "sec"
   ],
   "Esturgeon européen": [
    "eau"
   ],
   "Mulet porc": [
    "eau"
   ],
   "Gambusie": [
    "mer"
   ],
   "Fadet des laîches": [
    "foret",
    "sec"
   ],
   "Processionnaire du pin": [
    "roc"
   ],
   "Cigale rouge": [
    "campagne",
    "foret"
   ],
   "Fourmilion": [
    "foret"
   ],
   "Hanneton foulon": [
    "campagne",
    "mer"
   ],
   "Œdipode turquoise": [
    "mer"
   ],
   "Tourteau": [
    "roc"
   ],
   "Crabe vert": [
    "roc"
   ],
   "Moule commune": [
    "roc"
   ],
   "Patelle commune": [
    "roc"
   ],
   "Rat des moissons": [
    "eau"
   ],
   "Noctule commune": [
    "campagne",
    "eau",
    "roc"
   ],
   "Murin de Daubenton": [
    "foret"
   ],
   "Œdicnème criard": [
    "mer",
    "sec"
   ],
   "Busard cendré": [
    "eau",
    "sec"
   ],
   "Perdrix grise": [
    "roc"
   ],
   "Caille des blés": [
    "roc"
   ],
   "Vanneau huppé": [
    "eau",
    "mer",
    "sec"
   ],
   "Chevêche d'Athéna": [
    "sec"
   ],
   "Sterne naine": [
    "eau"
   ],
   "Guêpier d'Europe": [
    "eau",
    "roc"
   ],
   "Petit gravelot": [
    "mer"
   ],
   "Balbuzard pêcheur": [
    "foret",
    "mer"
   ],
   "Guifette moustac": [
    "roc"
   ],
   "Grèbe huppé": [
    "mer",
    "roc"
   ],
   "Héron pourpré": [
    "mer",
    "roc"
   ],
   "Grande aigrette": [
    "campagne",
    "mer"
   ],
   "Pic mar": [
    "campagne"
   ],
   "Loriot d'Europe": [
    "campagne",
    "eau"
   ],
   "Sittelle torchepot": [
    "campagne"
   ],
   "Rossignol philomèle": [
    "eau",
    "foret"
   ],
   "Pigeon ramier": [
    "foret"
   ],
   "Martinet noir": [
    "eau",
    "roc"
   ],
   "Mésange charbonnière": [
    "campagne",
    "roc"
   ],
   "Étourneau sansonnet": [
    "eau",
    "roc"
   ],
   "Cigogne blanche": [
    "eau"
   ],
   "Huppe fasciée": [
    "sec"
   ],
   "Pie-grièche écorcheur": [
    "roc",
    "sec"
   ],
   "Triton ponctué": [
    "campagne",
    "foret",
    "roc"
   ],
   "Cistude d'Europe": [
    "sec"
   ],
   "Lézard des souches": [
    "campagne",
    "foret"
   ],
   "Gardon": [
    "mer"
   ],
   "Carpe commune": [
    "mer"
   ],
   "Sandre": [
    "mer"
   ],
   "Silure glane": [
    "mer"
   ],
   "Chevesne": [
    "mer"
   ],
   "Grand capricorne": [
    "campagne"
   ],
   "Mante religieuse": [
    "eau",
    "sec"
   ],
   "Flambé": [
    "roc",
    "sec"
   ],
   "Demi-deuil": [
    "sec"
   ],
   "Aurore": [
    "roc"
   ],
   "Frelon européen": [
    "campagne"
   ],
   "Frelon asiatique": [
    "foret"
   ],
   "Gendarme": [
    "sec"
   ],
   "Noctule de Leisler": [
    "campagne",
    "roc"
   ],
   "Pipistrelle pygmée": [
    "campagne",
    "eau",
    "roc"
   ],
   "Murin à oreilles échancrées": [
    "campagne",
    "eau",
    "roc"
   ],
   "Oreillard gris": [
    "foret",
    "roc"
   ],
   "Murin du Maghreb": [
    "campagne",
    "foret"
   ],
   "Lièvre de Corse": [
    "campagne",
    "foret",
    "mer",
    "roc"
   ],
   "Corneille mantelée": [
    "foret",
    "roc"
   ],
   "Moineau cisalpin": [
    "roc"
   ],
   "Étourneau unicolore": [
    "foret",
    "roc"
   ],
   "Venturon corse": [
    "foret",
    "roc"
   ],
   "Sittelle corse": [
    "roc"
   ],
   "Hirondelle de fenêtre": [
    "eau",
    "roc"
   ],
   "Serin cini": [
    "foret",
    "sec"
   ],
   "Mésange à longue queue": [
    "campagne",
    "sec"
   ],
   "Pigeon biset": [
    "campagne"
   ],
   "Chevalier guignette": [
    "mer"
   ],
   "Roitelet à triple bandeau": [
    "campagne",
    "roc",
    "sec"
   ],
   "Fauvette sarde": [
    "roc"
   ],
   "Grèbe castagneux": [
    "mer"
   ],
   "Bruant proyer": [
    "sec"
   ],
   "Troglodyte mignon": [
    "campagne",
    "roc"
   ],
   "Goéland d'Audouin": [
    "roc"
   ],
   "Grive musicienne": [
    "campagne",
    "roc",
    "sec"
   ],
   "Martinet pâle": [
    "campagne"
   ],
   "Puffin yelkouan": [
    "roc"
   ],
   "Faucon d'Éléonore": [
    "mer"
   ],
   "Pipit rousseline": [
    "mer"
   ],
   "Salamandre de Corse": [
    "eau"
   ],
   "Rainette sarde": [
    "campagne",
    "foret",
    "sec"
   ],
   "Euprocte de Corse": [
    "foret",
    "roc",
    "sec"
   ],
   "Discoglosse sarde": [
    "foret",
    "sec"
   ],
   "Discoglosse corse": [
    "foret",
    "roc"
   ],
   "Crapaud vert des Baléares": [
    "campagne",
    "eau"
   ],
   "Lézard tyrrhénien": [
    "campagne",
    "foret",
    "mer",
    "roc"
   ],
   "Lézard sicilien": [
    "foret",
    "mer",
    "roc",
    "sec"
   ],
   "Lézard de Bedriaga": [
    "eau"
   ],
   "Algyroïde de Fitzinger": [
    "campagne",
    "roc",
    "sec"
   ],
   "Phyllodactyle d'Europe": [
    "campagne"
   ],
   "Blennie fluviatile": [
    "mer"
   ],
   "Mégère tyrrhénienne": [
    "foret",
    "roc"
   ],
   "Fadet tyrrhénien": [
    "campagne",
    "foret",
    "roc"
   ],
   "Belle-Dame": [
    "roc",
    "sec"
   ],
   "Souci": [
    "roc",
    "sec"
   ],
   "Cuivré commun": [
    "foret",
    "sec"
   ],
   "Tircis": [
    "campagne"
   ],
   "Azuré de la bugrane": [
    "mer",
    "roc",
    "sec"
   ],
   "Porte-queue de Corse": [
    "roc"
   ],
   "Citron de Provence": [
    "foret",
    "roc"
   ],
   "Cardinal": [
    "campagne",
    "roc"
   ],
   "Sylvain azuré": [
    "sec"
   ],
   "Lycose radiée": [
    "campagne",
    "foret"
   ],
   "Langouste rouge": [
    "roc"
   ],
   "Crabe verruqueux": [
    "roc"
   ],
   "Mourgette": [
    "sec"
   ],
   "Troque turbiné": [
    "roc"
   ],
   "Ormeau": [
    "roc"
   ],
   "Oursin noir": [
    "roc"
   ],
   "Gorgone rouge": [
    "roc"
   ],
   "Spirographe": [
    "roc"
   ],
   "Grand hamster": [
    "sec"
   ],
   "Cygne tuberculé": [
    "mer"
   ],
   "Nette rousse": [
    "mer"
   ],
   "Fuligule milouin": [
    "mer"
   ],
   "Grèbe à cou noir": [
    "mer",
    "roc"
   ],
   "Blongios nain": [
    "roc"
   ],
   "Gobemouche à collier": [
    "campagne"
   ],
   "Crapaud vert": [
    "campagne",
    "roc",
    "sec"
   ],
   "Grémille": [
    "mer"
   ],
   "Épinochette": [
    "mer"
   ],
   "Amaryllis": [
    "foret"
   ],
   "Piéride de la rave": [
    "roc"
   ],
   "Grande Tortue": [
    "campagne"
   ],
   "Conocéphale gracieux": [
    "campagne"
   ],
   "Courtilière": [
    "eau"
   ],
   "Petite biche": [
    "campagne"
   ],
   "Pyrale du buis": [
    "foret"
   ],
   "Zoropsis à pattes épineuses": [
    "foret"
   ],
   "Mangore petite-bouteille": [
    "campagne",
    "foret",
    "mer"
   ],
   "Philoscie des mousses": [
    "foret"
   ],
   "Corbicule asiatique": [
    "mer"
   ],
   "Murin de Natterer": [
    "campagne",
    "eau",
    "roc"
   ],
   "Pipistrelle de Nathusius": [
    "campagne",
    "eau",
    "roc"
   ],
   "Murin à moustaches": [
    "eau",
    "foret",
    "roc"
   ],
   "Sérotine bicolore": [
    "campagne",
    "eau",
    "foret"
   ],
   "Musaraigne carrelet": [
    "campagne",
    "eau",
    "roc"
   ],
   "Grive litorne": [
    "eau",
    "foret",
    "roc"
   ],
   "Pic tridactyle": [
    "roc"
   ],
   "Pic cendré": [
    "campagne"
   ],
   "Sizerin cabaret": [
    "campagne"
   ],
   "Pouillot siffleur": [
    "campagne"
   ],
   "Gobemouche noir": [
    "campagne"
   ],
   "Harle bièvre": [
    "foret"
   ],
   "Grosbec casse-noyaux": [
    "campagne"
   ],
   "Fauvette babillarde": [
    "foret",
    "roc",
    "sec"
   ],
   "Tarin des aulnes": [
    "campagne"
   ],
   "Râle des genêts": [
    "eau",
    "roc"
   ],
   "Pigeon colombin": [
    "campagne",
    "roc"
   ],
   "Grenouille rieuse": [
    "roc"
   ],
   "Solitaire": [
    "foret",
    "roc",
    "sec"
   ],
   "Fadet des tourbières": [
    "sec"
   ],
   "Bacchante": [
    "campagne"
   ],
   "Moiré franconien": [
    "foret",
    "roc",
    "sec"
   ],
   "Moiré blanc-fascié": [
    "roc"
   ],
   "Petit Mars changeant": [
    "eau"
   ],
   "Nacré de la sanguisorbe": [
    "campagne",
    "foret"
   ],
   "Cuivré de la verge-d'or": [
    "foret"
   ],
   "Robert-le-diable": [
    "campagne"
   ],
   "Myrtil": [
    "foret",
    "sec"
   ],
   "Cordulie arctique": [
    "foret",
    "roc"
   ],
   "Sauterelle cymbalière": [
    "campagne",
    "foret",
    "sec"
   ],
   "Micrommate émeraude": [
    "campagne",
    "sec"
   ],
   "Soucoupe commune": [
    "campagne",
    "roc"
   ],
   "Clausilie commune": [
    "campagne",
    "roc"
   ],
   "Lièvre d'Europe": [
    "eau",
    "foret",
    "roc",
    "sec"
   ],
   "Lapin de garenne": [
    "mer",
    "sec"
   ],
   "Putois d'Europe": [
    "campagne",
    "foret"
   ],
   "Genette commune": [
    "campagne",
    "eau",
    "roc",
    "sec"
   ],
   "Campagnol amphibie": [
    "roc",
    "sec"
   ],
   "Taupe d'Europe": [
    "foret"
   ],
   "Muscardin": [
    "foret",
    "roc"
   ],
   "Pipistrelle commune": [
    "eau",
    "foret",
    "roc"
   ],
   "Phoque gris": [
    "roc"
   ],
   "Macareux moine": [
    "mer"
   ],
   "Fou de Bassan": [
    "roc"
   ],
   "Pingouin torda": [
    "roc"
   ],
   "Guillemot de Troïl": [
    "roc"
   ],
   "Fulmar boréal": [
    "mer"
   ],
   "Puffin des Anglais": [
    "roc"
   ],
   "Océanite tempête": [
    "roc"
   ],
   "Mouette tridactyle": [
    "roc"
   ],
   "Goéland argenté": [
    "campagne",
    "roc"
   ],
   "Goéland brun": [
    "campagne",
    "roc"
   ],
   "Mouette rieuse": [
    "campagne",
    "eau"
   ],
   "Sterne pierregarin": [
    "eau"
   ],
   "Grand cormoran": [
    "eau"
   ],
   "Cormoran huppé": [
    "mer"
   ],
   "Huîtrier pie": [
    "roc"
   ],
   "Courlis cendré": [
    "eau"
   ],
   "Bécasseau variable": [
    "eau"
   ],
   "Tournepierre à collier": [
    "mer"
   ],
   "Aigrette garzette": [
    "eau"
   ],
   "Héron cendré": [
    "campagne",
    "mer"
   ],
   "Spatule blanche": [
    "eau"
   ],
   "Bernache cravant": [
    "eau"
   ],
   "Tadorne de Belon": [
    "eau"
   ],
   "Avocette élégante": [
    "eau"
   ],
   "Gorgebleue à miroir": [
    "mer"
   ],
   "Martin-pêcheur d'Europe": [
    "mer"
   ],
   "Canard colvert": [
    "roc"
   ],
   "Busard Saint-Martin": [
    "campagne",
    "eau",
    "foret",
    "roc"
   ],
   "Engoulevent d'Europe": [
    "foret",
    "roc"
   ],
   "Fauvette pitchou": [
    "roc"
   ],
   "Tarier pâtre": [
    "eau",
    "mer",
    "roc",
    "sec"
   ],
   "Linotte mélodieuse": [
    "campagne",
    "mer",
    "roc"
   ],
   "Effraie des clochers": [
    "eau"
   ],
   "Pic vert": [
    "foret"
   ],
   "Geai des chênes": [
    "campagne"
   ],
   "Rougegorge familier": [
    "foret",
    "roc"
   ],
   "Merle noir": [
    "foret"
   ],
   "Mésange bleue": [
    "foret"
   ],
   "Pinson des arbres": [
    "campagne"
   ],
   "Hirondelle rustique": [
    "eau",
    "roc"
   ],
   "Bruant zizi": [
    "sec"
   ],
   "Coucou gris": [
    "eau",
    "foret",
    "roc",
    "sec"
   ],
   "Grenouille agile": [
    "campagne",
    "eau"
   ],
   "Rainette verte": [
    "campagne",
    "foret",
    "roc"
   ],
   "Crapaud épineux": [
    "eau",
    "foret",
    "roc"
   ],
   "Pélodyte ponctué": [
    "campagne",
    "eau",
    "sec"
   ],
   "Triton marbré": [
    "campagne",
    "foret",
    "roc",
    "sec"
   ],
   "Triton crêté": [
    "campagne",
    "foret"
   ],
   "Saumon atlantique": [
    "mer"
   ],
   "Anguille européenne": [
    "mer"
   ],
   "Grande alose": [
    "mer"
   ],
   "Épinoche": [
    "mer"
   ],
   "Hanneton commun": [
    "foret"
   ],
   "Damier de la succise": [
    "campagne",
    "eau",
    "mer",
    "roc"
   ],
   "Paon-du-jour": [
    "eau",
    "foret",
    "roc"
   ],
   "Vulcain": [
    "foret",
    "mer"
   ],
   "Citron": [
    "foret",
    "roc",
    "sec"
   ],
   "Moro-sphinx": [
    "mer",
    "sec"
   ],
   "Écaille chinée": [
    "eau",
    "foret"
   ],
   "Caloptéryx vierge": [
    "campagne",
    "foret"
   ],
   "Criquet ensanglanté": [
    "sec"
   ],
   "Bourdon terrestre": [
    "foret",
    "sec"
   ],
   "Petit rhinolophe": [
    "foret",
    "roc"
   ],
   "Sérotine commune": [
    "eau",
    "foret"
   ],
   "Sérotine de Nilsson": [
    "campagne",
    "eau",
    "roc"
   ],
   "Raton laveur": [
    "campagne",
    "eau"
   ],
   "Campagnol terrestre": [
    "campagne"
   ],
   "Campagnol agreste": [
    "eau",
    "foret",
    "sec"
   ],
   "Campagnol souterrain": [
    "foret"
   ],
   "Musaraigne musette": [
    "foret",
    "roc",
    "sec"
   ],
   "Musaraigne pygmée": [
    "eau",
    "foret",
    "roc",
    "sec"
   ],
   "Crossope de Miller": [
    "roc"
   ],
   "Crocidure leucode": [
    "sec"
   ],
   "Souris grise": [
    "foret"
   ],
   "Rat noir": [
    "foret"
   ],
   "Surmulot": [
    "eau",
    "foret"
   ],
   "Vautour moine": [
    "roc"
   ],
   "Cigogne noire": [
    "eau",
    "roc"
   ],
   "Autour des palombes": [
    "campagne"
   ],
   "Épervier d'Europe": [
    "campagne"
   ],
   "Faucon hobereau": [
    "eau"
   ],
   "Hibou moyen-duc": [
    "campagne",
    "roc"
   ],
   "Pie-grièche grise": [
    "sec"
   ],
   "Traquet motteux": [
    "sec"
   ],
   "Pipit farlouse": [
    "campagne",
    "eau",
    "mer",
    "roc"
   ],
   "Pipit des arbres": [
    "foret",
    "roc",
    "sec"
   ],
   "Bruant jaune": [
    "sec"
   ],
   "Bruant fou": [
    "roc"
   ],
   "Bergeronnette grise": [
    "eau",
    "roc"
   ],
   "Grive draine": [
    "foret",
    "roc"
   ],
   "Pic épeichette": [
    "campagne"
   ],
   "Torcol fourmilier": [
    "foret"
   ],
   "Rougequeue à front blanc": [
    "campagne",
    "roc"
   ],
   "Mésange huppée": [
    "campagne",
    "roc"
   ],
   "Mésange boréale": [
    "eau"
   ],
   "Mésange nonnette": [
    "campagne"
   ],
   "Pouillot de Bonelli": [
    "roc",
    "sec"
   ],
   "Pouillot véloce": [
    "campagne",
    "roc"
   ],
   "Accenteur mouchet": [
    "campagne"
   ],
   "Fauvette à tête noire": [
    "foret",
    "roc"
   ],
   "Corneille noire": [
    "foret",
    "roc"
   ],
   "Verdier d'Europe": [
    "foret"
   ],
   "Moineau friquet": [
    "eau"
   ],
   "Vandoise": [
    "mer"
   ],
   "Brème commune": [
    "mer"
   ],
   "Cuivré de la bistorte": [
    "campagne",
    "eau",
    "roc"
   ],
   "Azuré des mouillères": [
    "campagne",
    "sec"
   ],
   "Nacré de la canneberge": [
    "eau",
    "foret"
   ],
   "Tabac d'Espagne": [
    "campagne"
   ],
   "Grand Mars changeant": [
    "campagne",
    "eau"
   ],
   "Petit paon de nuit": [
    "campagne"
   ],
   "Leucorrhine douteuse": [
    "eau",
    "roc"
   ],
   "Sympétrum noir": [
    "eau"
   ],
   "Ascalaphe soufré": [
    "campagne"
   ],
   "Éphippigère des vignes": [
    "campagne",
    "roc"
   ],
   "Nécrophore fossoyeur": [
    "eau"
   ],
   "Bourdon des pierres": [
    "roc",
    "sec"
   ],
   "Punaise arlequin": [
    "campagne"
   ],
   "Argyronète": [
    "sec"
   ],
   "Mygale à chaussette": [
    "foret",
    "roc"
   ],
   "Pachyure étrusque": [
    "campagne",
    "roc"
   ],
   "Campagnol provençal": [
    "roc"
   ],
   "Molosse de Cestoni": [
    "campagne",
    "foret"
   ],
   "Minioptère de Schreibers": [
    "campagne",
    "foret"
   ],
   "Rhinolophe euryale": [
    "campagne",
    "eau",
    "roc"
   ],
   "Vespère de Savi": [
    "campagne",
    "eau",
    "foret",
    "sec"
   ],
   "Pipistrelle de Kuhl": [
    "eau",
    "foret",
    "roc",
    "sec"
   ],
   "Flamant rose": [
    "eau"
   ],
   "Puffin de Scopoli": [
    "roc"
   ],
   "Crabier chevelu": [
    "mer",
    "roc"
   ],
   "Outarde canepetière": [
    "campagne"
   ],
   "Faucon crécerellette": [
    "campagne",
    "roc"
   ],
   "Aigle de Bonelli": [
    "sec"
   ],
   "Vautour percnoptère": [
    "sec"
   ],
   "Petit-duc scops": [
    "foret"
   ],
   "Rollier d'Europe": [
    "sec"
   ],
   "Coucou geai": [
    "campagne",
    "foret"
   ],
   "Pie-grièche méridionale": [
    "campagne"
   ],
   "Fauvette mélanocéphale": [
    "campagne"
   ],
   "Traquet oreillard": [
    "roc"
   ],
   "Rémiz penduline": [
    "mer"
   ],
   "Perdrix rouge": [
    "campagne"
   ],
   "Rainette méridionale": [
    "campagne",
    "sec"
   ],
   "Pélobate cultripède": [
    "campagne",
    "eau"
   ],
   "Discoglosse peint": [
    "campagne",
    "sec"
   ],
   "Tortue d'Hermann": [
    "campagne",
    "foret"
   ],
   "Lézard ocellé": [
    "campagne",
    "mer",
    "roc"
   ],
   "Psammodrome d'Edwards": [
    "mer"
   ],
   "Psammodrome algire": [
    "campagne",
    "foret",
    "mer"
   ],
   "Lézard catalan": [
    "campagne",
    "sec"
   ],
   "Tarente de Maurétanie": [
    "foret",
    "roc",
    "sec"
   ],
   "Hémidactyle verruqueux": [
    "roc",
    "sec"
   ],
   "Couleuvre de Montpellier": [
    "campagne",
    "mer",
    "roc"
   ],
   "Couleuvre à échelons": [
    "campagne",
    "roc"
   ],
   "Seps strié": [
    "eau",
    "roc",
    "sec"
   ],
   "Cigale plébéienne": [
    "campagne",
    "eau",
    "foret"
   ],
   "Cigale grise": [
    "foret",
    "sec"
   ],
   "Empuse pennée": [
    "campagne"
   ],
   "Magicienne dentelée": [
    "campagne"
   ],
   "Pacha à deux queues": [
    "foret"
   ],
   "Diane": [
    "campagne",
    "sec"
   ],
   "Proserpine": [
    "roc"
   ],
   "Truxale": [
    "campagne",
    "mer"
   ],
   "Criquet égyptien": [
    "campagne"
   ],
   "Fourmi moissonneuse": [
    "campagne"
   ],
   "Scorpion noir à queue jaune": [
    "sec"
   ],
   "Malmignatte": [
    "campagne",
    "mer"
   ],
   "Scolopendre ceinturée": [
    "campagne",
    "foret"
   ],
   "Crabe marbré": [
    "roc"
   ],
   "Bernard-l'ermite": [
    "roc"
   ],
   "Poulpe commun": [
    "roc"
   ],
   "Oursin violet": [
    "roc"
   ],
   "Ours brun": [
    "roc"
   ],
   "Isard": [
    "foret"
   ],
   "Bouquetin ibérique": [
    "foret"
   ],
   "Desman des Pyrénées": [
    "roc"
   ],
   "Campagnol des Pyrénées": [
    "campagne",
    "eau",
    "foret",
    "sec"
   ],
   "Campagnol roussâtre": [
    "campagne",
    "roc"
   ],
   "Mulot à collier": [
    "campagne",
    "roc"
   ],
   "Grand murin": [
    "campagne"
   ],
   "Barbastelle d'Europe": [
    "campagne",
    "roc"
   ],
   "Oreillard roux": [
    "campagne"
   ],
   "Musaraigne couronnée": [
    "campagne",
    "roc"
   ],
   "Grand tétras": [
    "roc",
    "sec"
   ],
   "Milan royal": [
    "foret"
   ],
   "Bondrée apivore": [
    "campagne",
    "roc"
   ],
   "Aigle botté": [
    "campagne",
    "sec"
   ],
   "Rougequeue noir": [
    "campagne"
   ],
   "Martinet à ventre blanc": [
    "campagne"
   ],
   "Pipit spioncelle": [
    "eau"
   ],
   "Bouvreuil pivoine": [
    "campagne",
    "roc"
   ],
   "Mésange noire": [
    "campagne"
   ],
   "Roitelet huppé": [
    "campagne"
   ],
   "Calotriton des Pyrénées": [
    "foret",
    "roc"
   ],
   "Grenouille des Pyrénées": [
    "foret",
    "roc"
   ],
   "Lézard de Bonnal": [
    "eau"
   ],
   "Vipère de Seoane": [
    "foret",
    "roc",
    "sec"
   ],
   "Coronelle girondine": [
    "campagne",
    "foret"
   ],
   "Omble de fontaine": [
    "roc"
   ],
   "Semi-Apollon": [
    "foret",
    "roc"
   ],
   "Azuré du serpolet": [
    "campagne",
    "roc"
   ],
   "Carabe splendide": [
    "roc"
   ],
   "Bourdon des Pyrénées": [
    "campagne",
    "foret"
   ],
   "Miramelle pyrénéenne": [
    "sec"
   ],
   "Cordulégastre bidenté": [
    "foret"
   ],
   "Dectique verrucivore": [
    "sec"
   ],
   "Grand paon de nuit": [
    "roc"
   ],
   "Zygène de la filipendule": [
    "roc",
    "sec"
   ],
   "Gazé": [
    "foret",
    "roc",
    "sec"
   ],
   "Abeille charpentière": [
    "foret"
   ],
   "Géotrupe du fumier": [
    "campagne",
    "roc",
    "sec"
   ],
   "Saltique chevronné": [
    "roc",
    "sec"
   ],
   "Iule à pattes blanches": [
    "campagne"
   ],
   "Patelline des fleuves": [
    "roc"
   ],
   "Pouillot fitis": [
    "campagne",
    "eau"
   ],
   "Fauvette grisette": [
    "sec"
   ],
   "Corbeau freux": [
    "roc"
   ],
   "Moiré de la canche": [
    "eau"
   ],
   "Morio": [
    "campagne",
    "eau",
    "roc",
    "sec"
   ],
   "Carte géographique": [
    "campagne",
    "eau"
   ],
   "Tristan": [
    "campagne",
    "sec"
   ],
   "Fadet commun": [
    "roc",
    "sec"
   ],
   "Piéride du chou": [
    "roc"
   ],
   "Sphinx du pin": [
    "campagne",
    "roc",
    "sec"
   ],
   "Aeschne subarctique": [
    "foret"
   ],
   "Libellule à quatre taches": [
    "roc"
   ],
   "Decticelle cendrée": [
    "campagne",
    "roc"
   ],
   "Criquet des pâtures": [
    "eau",
    "roc"
   ],
   "Carabe à reflets dorés": [
    "eau",
    "roc"
   ],
   "Timarque": [
    "foret",
    "sec"
   ],
   "Typographe": [
    "roc"
   ],
   "Pholque phalangide": [
    "roc"
   ],
   "Épeire des fissures": [
    "campagne",
    "roc"
   ],
   "Cloporte rugueux": [
    "foret"
   ],
   "Limace cendrée": [
    "campagne",
    "roc"
   ],
   "Bouton commun": [
    "campagne",
    "roc"
   ]
  }
 },
 "amours": {
  "titre": "Les amours : à chacune sa saison",
  "enquete": "L'enquête des amours",
  "court": "ses amours",
  "accroche": "Printemps, été, automne ou hiver : chaque espèce a sa saison des amours.",
  "apprend": "à quelle saison elle vit ses amours",
  "champ": "saison_reproduction",
  "case_nom": "Son année · ses amours",
  "question_facon": "À quelle saison {le} vit-{il} ses amours ?",
  "question_tri": "À quelle saison chacune vit-elle ses amours ?",
  "porte_fin": "à quelle saison vivent-elles leurs amours ?",
  "mois": [
   3,
   4,
   5
  ],
  "facons": [
   {
    "cle": "printemps",
    "nom": "Au printemps",
    "verbe": "Printemps",
    "court": "seulement",
    "indice": "Je vis mes amours au printemps",
    "retenir": "vit ses amours au printemps",
    "qui": "Qui vit ses amours au printemps ?",
    "porte": ""
   },
   {
    "cle": "ete",
    "nom": "En été",
    "verbe": "Été",
    "court": "seulement",
    "indice": "Je vis mes amours en été",
    "retenir": "vit ses amours en été",
    "qui": "Qui vit ses amours en été ?",
    "porte": ""
   },
   {
    "cle": "printemps_ete",
    "nom": "Printemps et été",
    "verbe": "Printemps, été",
    "court": "les deux saisons",
    "indice": "Je vis mes amours du printemps à l'été",
    "retenir": "vit ses amours du printemps à l'été",
    "qui": "Qui vit ses amours du printemps à l'été ?",
    "porte": ""
   },
   {
    "cle": "automne_hiver",
    "nom": "Automne ou hiver",
    "verbe": "Automne, hiver",
    "court": "quand l'été est fini",
    "indice": "Je vis mes amours en automne ou en hiver",
    "retenir": "vit ses amours en automne ou en hiver",
    "qui": "Qui vit ses amours en automne ou en hiver ?",
    "porte": ""
   },
   {
    "cle": "hiver_printemps",
    "nom": "Hiver et printemps",
    "verbe": "Hiver, printemps",
    "court": "dès la fin de l'hiver",
    "indice": "Je vis mes amours entre l'hiver et le printemps",
    "retenir": "vit ses amours entre l'hiver et le printemps",
    "qui": "Qui vit ses amours entre l'hiver et le printemps ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "Printemps": {
    "facon": "printemps"
   },
   "Été": {
    "facon": "ete"
   },
   "Printemps et été": {
    "facon": "printemps_ete"
   },
   "Automne": {
    "facon": "automne_hiver",
    "retenir": "vit ses amours en automne",
    "indice": "Je vis mes amours en automne"
   },
   "Hiver": {
    "facon": "automne_hiver",
    "retenir": "vit ses amours en hiver",
    "indice": "Je vis mes amours en hiver"
   },
   "Automne et hiver": {
    "facon": "automne_hiver",
    "retenir": "vit ses amours en automne et en hiver",
    "indice": "Je vis mes amours en automne et en hiver"
   },
   "Hiver et printemps": {
    "facon": "hiver_printemps"
   }
  },
  "vedette": [
   "automne_hiver",
   "hiver_printemps",
   "ete",
   "printemps",
   "printemps_ete"
  ],
  "commun": {
   "general": "Chaque espèce a sa saison des amours. Souvent, elle tombe pour que les petits naissent au moment où la nourriture ne manque pas."
  },
  "groupes": [
   {
    "cle": "am_chauves_souris",
    "facon": "automne_hiver",
    "titre": "Ses petits",
    "raison": "Après ses amours, ses petits ne naissent qu'au début de l'été suivant.",
    "question": "Quand naissent les petits {du} ?",
    "reponse": "Au début de l'été suivant",
    "pieges": [
     "Quelques semaines plus tard, en plein hiver",
     "Juste avant les amours, en automne"
    ]
   },
   {
    "cle": "am_longue_gestation",
    "facon": "automne_hiver",
    "titre": "Ses petits",
    "raison": "Après une longue gestation, ses petits naissent plusieurs mois après les amours, à la belle saison.",
    "question": "Quand naissent les petits {du} ?",
    "reponse": "Plusieurs mois plus tard, à la belle saison",
    "pieges": [
     "Quelques semaines plus tard, en plein hiver",
     "Un an plus tard, à l'automne suivant"
    ]
   }
  ],
  "hors": [],
  "moitie": {
   "Bouquetin des Alpes": [
    "hiver_printemps"
   ],
   "Chamois": [
    "hiver_printemps"
   ],
   "Marmotte des Alpes": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Chevreuil": [
    "printemps_ete"
   ],
   "Hermine": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Écureuil roux": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Renard roux": [
    "hiver_printemps"
   ],
   "Loup gris": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Blaireau européen": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Martre des pins": [
    "printemps_ete"
   ],
   "Sanglier": [
    "hiver_printemps"
   ],
   "Fouine": [
    "printemps_ete"
   ],
   "Belette": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Campagnol des neiges": [
    "printemps_ete"
   ],
   "Loir gris": [
    "printemps_ete"
   ],
   "Lérot": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hérisson d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Castor d'Europe": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Aigle royal": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Gypaète barbu": [
    "hiver_printemps"
   ],
   "Lagopède alpin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Chouette hulotte": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Chocard à bec jaune": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Faucon pèlerin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Vautour fauve": [
    "hiver_printemps"
   ],
   "Grand corbeau": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Pic noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tichodrome échelette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Tétras lyre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Perdrix bartavelle": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Gélinotte des bois": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Niverolle alpine": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Accenteur alpin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cincle plongeur": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Cassenoix moucheté": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crave à bec rouge": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grand-duc d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Chevêchette d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Buse variable": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Faucon crécerelle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Circaète Jean-le-Blanc": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Merle à plastron": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bec-croisé des sapins": [
    "hiver_printemps"
   ],
   "Pic épeiche": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Choucas des tours": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Salamandre noire": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grenouille rousse": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Triton alpestre": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sonneur à ventre jaune": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crapaud commun": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Alyte accoucheur": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Crapaud calamite": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Triton palmé": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Vipère aspic": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard des murailles": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Orvet fragile": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Couleuvre verte et jaune": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Vipère péliade": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Coronelle lisse": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard vivipare": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard vert occidental": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Couleuvre helvétique": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Couleuvre d'Esculape": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Vipère d'Orsini": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Apollon": [
    "printemps_ete"
   ],
   "Miramelle alpestre": [
    "printemps_ete"
   ],
   "Machaon": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bourdon des Alpes": [
    "printemps_ete"
   ],
   "Fourmi rousse des bois": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Aeschne bleue": [
    "printemps_ete"
   ],
   "Rosalie des Alpes": [
    "printemps_ete"
   ],
   "Lucane cerf-volant": [
    "printemps_ete"
   ],
   "Cétoine dorée": [
    "printemps_ete"
   ],
   "Ver luisant": [
    "printemps_ete"
   ],
   "Petite tortue": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Isabelle de France": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Œdipode stridulante": [
    "printemps_ete"
   ],
   "Abeille mellifère": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Épeire diadème": [
    "printemps_ete"
   ],
   "Argiope frelon": [
    "printemps_ete"
   ],
   "Thomise variable": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pisaure admirable": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Faucheux": [
    "printemps_ete"
   ],
   "Scutigère véloce": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Lithobie à pinces": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Gloméris": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Cloporte commun": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Escargot de Bourgogne": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Petit-gris": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Escargot des haies": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Limace léopard": [
    "printemps_ete"
   ],
   "Moule zébrée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Sangsue médicinale": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Méduse d'eau douce": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Vison d'Europe": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Vison d'Amérique": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Rat musqué": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Dauphin commun": [
    "printemps_ete"
   ],
   "Grue cendrée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Élanion blanc": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Échasse blanche": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Barge à queue noire": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bruant ortolan": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Milan noir": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Goéland leucophée": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bouscarle de Cetti": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cisticole des joncs": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tourterelle des bois": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Ibis falcinelle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rousserolle effarvatte": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Alouette lulu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Gravelot à collier interrompu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bécasseau sanderling": [
    "printemps_ete"
   ],
   "Pie-grièche à tête rousse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tortue luth": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fadet des laîches": [
    "printemps_ete"
   ],
   "Cuivré des marais": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Processionnaire du pin": [
    "printemps_ete"
   ],
   "Cordulie à corps fin": [
    "printemps_ete"
   ],
   "Gomphe de Graslin": [
    "printemps_ete"
   ],
   "Cigale rouge": [
    "printemps_ete"
   ],
   "Fourmilion": [
    "printemps_ete"
   ],
   "Hanneton foulon": [
    "printemps_ete"
   ],
   "Crevette grise": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tourteau": [
    "hiver_printemps"
   ],
   "Crabe vert": [
    "printemps_ete"
   ],
   "Talitre sauteur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Huître creuse": [
    "printemps_ete"
   ],
   "Huître plate": [
    "printemps_ete"
   ],
   "Moule commune": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Coque commune": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bigorneau": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grande mulette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Campagnol des champs": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mulot sylvestre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rat des moissons": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Chat forestier": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Œdicnème criard": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Busard cendré": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Perdrix grise": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Alouette des champs": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Caille des blés": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Vanneau huppé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Chevêche d'Athéna": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sterne naine": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Guêpier d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Hirondelle de rivage": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Petit gravelot": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Balbuzard pêcheur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bihoreau gris": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Butor étoilé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Guifette moustac": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grèbe huppé": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Héron pourpré": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grande aigrette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Foulque macroule": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pic mar": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Loriot d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sittelle torchepot": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rossignol philomèle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pigeon ramier": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Martinet noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Moineau domestique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mésange charbonnière": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Étourneau sansonnet": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tourterelle turque": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cigogne blanche": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Huppe fasciée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pie-grièche écorcheur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Triton ponctué": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Cistude d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Couleuvre vipérine": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard des souches": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grand capricorne": [
    "printemps_ete"
   ],
   "Mante religieuse": [
    "printemps_ete"
   ],
   "Flambé": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Demi-deuil": [
    "printemps_ete"
   ],
   "Aurore": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Frelon européen": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Frelon asiatique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Gendarme": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Anax empereur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grillon champêtre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Corneille mantelée": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Étourneau unicolore": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Venturon corse": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sittelle corse": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hirondelle de fenêtre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Serin cini": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mésange à longue queue": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pigeon biset": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Chevalier guignette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Roitelet à triple bandeau": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fauvette sarde": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Gallinule poule-d'eau": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grèbe castagneux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bruant proyer": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Troglodyte mignon": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Goéland d'Audouin": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grive musicienne": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Monticole bleu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Martinet pâle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Puffin yelkouan": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Faucon d'Éléonore": [
    "printemps_ete"
   ],
   "Pipit rousseline": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rainette sarde": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Euprocte de Corse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Discoglosse sarde": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Crapaud vert des Baléares": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard tyrrhénien": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard sicilien": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Lézard de Bedriaga": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Algyroïde de Fitzinger": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Phyllodactyle d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Apogon": [
    "printemps_ete"
   ],
   "Belle-Dame": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tircis": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Azuré de la bugrane": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Porte-queue de Corse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cardinal": [
    "printemps_ete"
   ],
   "Sylvain azuré": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Caloptéryx hémorroïdal": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Langouste rouge": [
    "printemps_ete"
   ],
   "Crabe verruqueux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crabe bleu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Ormeau": [
    "printemps_ete"
   ],
   "Grand hamster": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cygne tuberculé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Nette rousse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fuligule milouin": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grèbe à cou noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Blongios nain": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rousserolle turdoïde": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bruant des roseaux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Gobemouche à collier": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crapaud vert": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Amaryllis": [
    "printemps_ete"
   ],
   "Piéride de la rave": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Petit Sylvain": [
    "printemps_ete"
   ],
   "Grande Tortue": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Agrion élégant": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Courtilière": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Coccinelle asiatique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pyrale du buis": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Zoropsis à pattes épineuses": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Mangore petite-bouteille": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mulette épaisse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pipistrelle de Nathusius": [
    "printemps_ete"
   ],
   "Musaraigne carrelet": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Musaraigne alpine": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grive litorne": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pic tridactyle": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pic cendré": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sizerin cabaret": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pouillot siffleur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Gobemouche noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Harle bièvre": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grosbec casse-noyaux": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Fauvette babillarde": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tarin des aulnes": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Râle des genêts": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pigeon colombin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grenouille rieuse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Goujon commun": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Solitaire": [
    "printemps_ete"
   ],
   "Fadet des tourbières": [
    "printemps_ete"
   ],
   "Bacchante": [
    "printemps_ete"
   ],
   "Moiré franconien": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Moiré blanc-fascié": [
    "printemps_ete"
   ],
   "Grand Sylvain": [
    "printemps_ete"
   ],
   "Petit Mars changeant": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Nacré de la sanguisorbe": [
    "printemps_ete"
   ],
   "Cuivré de la verge-d'or": [
    "printemps_ete"
   ],
   "Robert-le-diable": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Myrtil": [
    "printemps_ete"
   ],
   "Cordulie arctique": [
    "printemps_ete"
   ],
   "Leucorrhine à gros thorax": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Agrion hasté": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Sauterelle cymbalière": [
    "printemps_ete"
   ],
   "Méta des cavernes": [
    "printemps_ete"
   ],
   "Micrommate émeraude": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Lièvre d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Lapin de garenne": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Putois d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Genette commune": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Campagnol amphibie": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crossope aquatique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Taupe d'Europe": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Muscardin": [
    "printemps_ete"
   ],
   "Phoque veau-marin": [
    "printemps_ete"
   ],
   "Grand dauphin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Marsouin commun": [
    "printemps_ete"
   ],
   "Macareux moine": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fou de Bassan": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pingouin torda": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Guillemot de Troïl": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fulmar boréal": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Puffin des Anglais": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Océanite tempête": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mouette tridactyle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Goéland argenté": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Goéland marin": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Goéland brun": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Mouette rieuse": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sterne caugek": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Sterne pierregarin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grand cormoran": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Cormoran huppé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Huîtrier pie": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Courlis cendré": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bécasseau variable": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grand gravelot": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tournepierre à collier": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Aigrette garzette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Héron cendré": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Spatule blanche": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bernache cravant": [
    "printemps_ete"
   ],
   "Tadorne de Belon": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Avocette élégante": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Gorgebleue à miroir": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Busard des roseaux": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Martin-pêcheur d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Canard colvert": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Busard Saint-Martin": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Engoulevent d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fauvette pitchou": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tarier pâtre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Linotte mélodieuse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Effraie des clochers": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pic vert": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Geai des chênes": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pie bavarde": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rougegorge familier": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Merle noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mésange bleue": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pinson des arbres": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Hirondelle rustique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bruant zizi": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Coucou gris": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bécasse des bois": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grenouille agile": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Grenouille verte": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rainette verte": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Crapaud épineux": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Pélodyte ponctué": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Triton marbré": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Triton crêté": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hanneton commun": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Damier de la succise": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Paon-du-jour": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Vulcain": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Citron": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Moro-sphinx": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Écaille chinée": [
    "printemps_ete"
   ],
   "Agrion de Mercure": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Caloptéryx vierge": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Criquet ensanglanté": [
    "printemps_ete"
   ],
   "Bourdon terrestre": [
    "printemps_ete"
   ],
   "Raton laveur": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Campagnol agreste": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Campagnol souterrain": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Musaraigne musette": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Musaraigne pygmée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crossope de Miller": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crocidure leucode": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Vautour moine": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Cigogne noire": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Autour des palombes": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Épervier d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Faucon hobereau": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Chouette de Tengmalm": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hibou moyen-duc": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bécassine des marais": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pie-grièche grise": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Tarier des prés": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Traquet motteux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pipit farlouse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pipit des arbres": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bruant jaune": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bruant fou": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bergeronnette des ruisseaux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bergeronnette grise": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grive draine": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pic épeichette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Torcol fourmilier": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rougequeue à front blanc": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mésange huppée": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Mésange boréale": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Mésange nonnette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pouillot de Bonelli": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pouillot véloce": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Accenteur mouchet": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fauvette à tête noire": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Corneille noire": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Chardonneret élégant": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Verdier d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Moineau friquet": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cuivré de la bistorte": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Azuré des mouillères": [
    "printemps_ete"
   ],
   "Nacré de la canneberge": [
    "printemps_ete"
   ],
   "Tabac d'Espagne": [
    "printemps_ete"
   ],
   "Grand Mars changeant": [
    "printemps_ete"
   ],
   "Petit paon de nuit": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Leucorrhine douteuse": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Sympétrum noir": [
    "printemps_ete"
   ],
   "Libellule déprimée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Caloptéryx éclatant": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Ascalaphe soufré": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Nécrophore fossoyeur": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bourdon des pierres": [
    "printemps_ete"
   ],
   "Punaise arlequin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Argyronète": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mulette perlière": [
    "printemps_ete"
   ],
   "Pachyure étrusque": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Musaraigne des jardins": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Globicéphale noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rorqual commun": [
    "hiver_printemps"
   ],
   "Puffin de Scopoli": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Crabier chevelu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Outarde canepetière": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Faucon crécerellette": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Aigle de Bonelli": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Vautour percnoptère": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Petit-duc scops": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Rollier d'Europe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Coucou geai": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pie-grièche méridionale": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Fauvette mélanocéphale": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Traquet oreillard": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rémiz penduline": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Perdrix rouge": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rainette méridionale": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pélobate cultripède": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Tortue caouanne": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Lézard ocellé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Psammodrome d'Edwards": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Psammodrome algire": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Lézard catalan": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Tarente de Maurétanie": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hémidactyle verruqueux": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Couleuvre de Montpellier": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Couleuvre à échelons": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Seps strié": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Cigale plébéienne": [
    "printemps_ete"
   ],
   "Cigale grise": [
    "printemps_ete"
   ],
   "Empuse pennée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Magicienne dentelée": [
    "printemps_ete"
   ],
   "Pacha à deux queues": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Diane": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Proserpine": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Criquet égyptien": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Scorpion languedocien": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Scorpion noir à queue jaune": [
    "printemps_ete"
   ],
   "Lycose de Narbonne": [
    "printemps_ete"
   ],
   "Scolopendre ceinturée": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Crabe marbré": [
    "printemps_ete"
   ],
   "Bernard-l'ermite": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Cigale de mer": [
    "printemps_ete"
   ],
   "Poulpe commun": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Seiche commune": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grande nacre": [
    "printemps_ete"
   ],
   "Oursin violet": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Étoile de mer rouge": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Concombre de mer": [
    "printemps_ete"
   ],
   "Anémone verte": [
    "printemps_ete"
   ],
   "Corail rouge": [
    "printemps_ete"
   ],
   "Ours brun": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bouquetin ibérique": [
    "hiver_printemps"
   ],
   "Desman des Pyrénées": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Campagnol des Pyrénées": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Campagnol roussâtre": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mulot à collier": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Barbastelle d'Europe": [
    "hiver_printemps"
   ],
   "Musaraigne couronnée": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grand tétras": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pic à dos blanc": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Milan royal": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bondrée apivore": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Aigle botté": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Rougequeue noir": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Monticole de roche": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Hirondelle de rochers": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Martinet à ventre blanc": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Pipit spioncelle": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Venturon montagnard": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bouvreuil pivoine": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Mésange noire": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Roitelet huppé": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Grimpereau des bois": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Calotriton des Pyrénées": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grenouille des Pyrénées": [
    "automne_hiver",
    "printemps",
    "printemps_ete"
   ],
   "Lézard de Bonnal": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Coronelle girondine": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Moiré de Lefèbvre": [
    "printemps_ete"
   ],
   "Semi-Apollon": [
    "printemps_ete"
   ],
   "Azuré du serpolet": [
    "printemps_ete"
   ],
   "Carabe splendide": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Bourdon des Pyrénées": [
    "printemps_ete"
   ],
   "Miramelle pyrénéenne": [
    "printemps_ete"
   ],
   "Cordulégastre bidenté": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Dectique verrucivore": [
    "printemps_ete"
   ],
   "Grand paon de nuit": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Zygène de la filipendule": [
    "printemps_ete"
   ],
   "Gazé": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Abeille charpentière": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Cicindèle champêtre": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Géotrupe du fumier": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Saltique chevronné": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Dolomède des marais": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Iule à pattes blanches": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Patelline des fleuves": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Hélice des bois": [
    "printemps_ete"
   ],
   "Grimpereau des jardins": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Pouillot fitis": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fauvette des jardins": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Fauvette grisette": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Corbeau freux": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Moiré de la canche": [
    "printemps_ete"
   ],
   "Morio": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Carte géographique": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Tristan": [
    "printemps_ete"
   ],
   "Fadet commun": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Piéride du chou": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Sphinx du pin": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Aeschne subarctique": [
    "printemps_ete"
   ],
   "Libellule à quatre taches": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Petite nymphe au corps de feu": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Grillon des bois": [
    "printemps_ete"
   ],
   "Criquet des pâtures": [
    "printemps_ete"
   ],
   "Rhagie inquisitrice": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Timarque": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Géotrupe des bois": [
    "hiver_printemps",
    "printemps_ete"
   ],
   "Typographe": [
    "ete",
    "hiver_printemps",
    "printemps"
   ],
   "Bourdon des champs": [
    "printemps_ete"
   ],
   "Pholque phalangide": [
    "printemps_ete"
   ],
   "Épeire des fissures": [
    "printemps_ete"
   ],
   "Limace cendrée": [
    "printemps_ete"
   ]
  }
 },
 "fragiles": {
  "titre": "Fragiles : comment se portent-elles ?",
  "enquete": "L'enquête des espèces fragiles",
  "court": "en France",
  "accroche": "La liste rouge de France dit comment se porte chaque espèce : bien, à surveiller, ou menacée.",
  "apprend": "comment elle se porte en France",
  "champ": "statut_conservation_france",
  "case_nom": "Son avenir · en France",
  "question_facon": "En France, comment se porte {le} ?",
  "question_tri": "En France, comment se porte chacune ?",
  "porte_fin": "comment se portent-elles en France ?",
  "mois": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "facons": [
   {
    "cle": "bien",
    "nom": "Pas menacée",
    "verbe": "Pas menacée",
    "court": "pas menacée",
    "indice": "En France, je ne suis ni à surveiller ni sur la liste des espèces menacées",
    "retenir": "n'est ni à surveiller ni sur la liste des espèces menacées en France",
    "qui": "Qui n'est ni à surveiller ni menacé en France ?",
    "porte": ""
   },
   {
    "cle": "surveiller",
    "nom": "À surveiller",
    "verbe": "À surveiller",
    "court": "presque menacée",
    "indice": "Je suis à surveiller en France",
    "retenir": "est à surveiller en France",
    "qui": "Qui est à surveiller en France ?",
    "porte": ""
   },
   {
    "cle": "menacee",
    "nom": "Menacée",
    "verbe": "Menacée",
    "court": "fragile en France",
    "indice": "Je fais partie des espèces menacées en France",
    "retenir": "fait partie des espèces menacées en France",
    "qui": "Qui fait partie des espèces menacées en France ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "Préoccupation mineure": {
    "facon": "bien"
   },
   "Quasi menacée": {
    "facon": "surveiller"
   },
   "Vulnérable": {
    "facon": "menacee",
    "retenir": "fait partie des espèces menacées en France (vulnérable)"
   },
   "En danger": {
    "facon": "menacee",
    "retenir": "fait partie des espèces menacées en France (en danger)"
   },
   "En danger critique": {
    "facon": "menacee",
    "retenir": "fait partie des espèces menacées en France (en danger critique)"
   }
  },
  "vedette": [
   "menacee",
   "surveiller",
   "bien"
  ],
  "commun": {
   "general": "Toutes ont été étudiées par les naturalistes pour la liste rouge de France. C'est ce suivi qui permet de savoir lesquelles aider en premier.",
   "bien_surveiller_menacee": "Dans un même carnet, certaines ne sont pas menacées, d'autres sont fragiles. La liste rouge de France, tenue par les naturalistes, dit lesquelles méritent le plus d'attention."
  },
  "groupes": [],
  "hors": [
   "Carpe commune",
   "Genette commune",
   "Grenouille rieuse",
   "Lièvre de Corse"
  ],
  "case": "statut_conservation",
  "recul": {
   "Lynx boréal": "Les routes morcellent ses forêts et les collisions avec les voitures sont fréquentes.",
   "Gypaète barbu": "Les câbles et le plomb des munitions lui nuisent ; des balises sur les câbles l'aident.",
   "Sonneur à ventre jaune": "Ses petites mares et ornières se raréfient ; creuser de petites mares l'aide.",
   "Vipère péliade": "L'agriculture intensive réduit et morcelle ses milieux de vie.",
   "Vipère d'Orsini": "Moins de troupeaux, et ses pelouses s'embroussaillent ; débroussailler pour les rouvrir l'aide.",
   "Ombre commun": "L'eau des rivières se réchauffe, alors qu'il lui faut une eau fraîche.",
   "Brochet": "Les prairies inondables et les herbiers où il pond se raréfient.",
   "Lote": "Ses lieux de ponte se raréfient et l'eau des rivières se réchauffe.",
   "Écrevisse à pattes blanches": "Des cousines américaines lui transmettent une maladie, et ses ruisseaux sont pollués.",
   "Vison d'Europe": "Un cousin venu d'Amérique, introduit, prend sa place ; le piéger l'aide.",
   "Grue cendrée": "Les lignes électriques et l'assèchement des zones humides lui nuisent ; des balises sur les lignes l'aident.",
   "Barge à queue noire": "Les prairies humides reculent ; des prairies inondées au printemps puis pâturées l'aident.",
   "Bruant ortolan": "Les changements agricoles et la chasse lors de sa migration pèsent sur lui.",
   "Cisticole des joncs": "Les hivers très rigoureux réduisent fortement ses effectifs.",
   "Tourterelle des bois": "L'agriculture intensive et la chasse pendant sa migration pèsent sur elle.",
   "Gravelot à collier interrompu": "Ses plages sont abîmées et très fréquentées ; des enclos autour des nids l'aident.",
   "Pie-grièche à tête rousse": "L'agriculture intensive et les pesticides privent ses campagnes de gros insectes.",
   "Esturgeon européen": "La pêche excessive, les barrages et les graviers extraits des fleuves l'ont fait reculer.",
   "Brochet aquitain": "Il se croise avec un proche cousin introduit, et les deux populations se mélangent.",
   "Grande mulette": "Ses rivières sont polluées, et l'esturgeon, hôte de ses larves, est devenu rare.",
   "Noctule commune": "Les éoliennes et l'abattage des vieux arbres où elle gîte lui nuisent.",
   "Balbuzard pêcheur": "Les pesticides et les tirs d'autrefois l'ont fait reculer en France.",
   "Butor étoilé": "Les roselières reculent et les zones humides sont drainées ; restaurer les roselières l'aide.",
   "Guifette moustac": "Les zones humides où elle niche se raréfient.",
   "Sittelle corse": "Les vieilles forêts de pins laricio, son seul logis, reculent.",
   "Puffin yelkouan": "Chats et rats introduits sur ses îles, prises par la pêche ; retirer les rats des îles l'aide.",
   "Grand hamster": "Les grandes cultures et les villes réduisent ses champs ; des bandes de luzerne et de céréales l'aident.",
   "Fuligule milouin": "Les zones humides reculent et il est chassé.",
   "Blongios nain": "Ses zones humides et ses haltes de migration se dégradent.",
   "Rousserolle turdoïde": "Les roselières et les zones humides où elle niche reculent.",
   "Pic tridactyle": "Les forêts exploitées gardent peu d'arbres morts ; garder du bois mort en forêt l'aide.",
   "Pic cendré": "Les forêts de feuillus reculent et sont exploitées de façon intensive.",
   "Gobemouche noir": "Avec le réchauffement, sa nichée arrive après l'abondance des chenilles.",
   "Râle des genêts": "Ses prairies sont fauchées trop tôt, avant l'envol des petits ; une fauche tardive l'aide.",
   "Apron du Rhône": "Les aménagements des rivières abîment les fonds de galets où il vit.",
   "Fadet des tourbières": "Ses milieux de vie, des marais acides, sont asséchés ou abîmés.",
   "Macareux moine": "Il manque de petits poissons pour nourrir ses poussins.",
   "Pingouin torda": "Les marées noires et la raréfaction des poissons en mer lui nuisent.",
   "Guillemot de Troïl": "Les marées noires et le pétrole répandu en mer lui nuisent.",
   "Océanite tempête": "Des prédateurs s'attaquent à ses nids sur les îles où il niche.",
   "Mouette tridactyle": "Ses proies se raréfient en mer, à cause de la pêche et du réchauffement.",
   "Courlis cendré": "Les prairies humides reculent ; une fauche tardive des prairies humides l'aide.",
   "Martin-pêcheur d'Europe": "L'eau polluée et les berges abîmées lui nuisent ; des berges naturelles l'aident.",
   "Fauvette pitchou": "Les hivers très rigoureux réduisent fortement ses effectifs.",
   "Linotte mélodieuse": "Les graines sauvages se raréfient ; des bandes d'herbes sauvages à graines l'aident.",
   "Anguille européenne": "La pêche excessive et les barrages lui nuisent ; des passes sur les barrages l'aident.",
   "Lamproie marine": "Les barrages bloquent sa remontée et les rivières sont polluées ; des passes à poissons l'aident.",
   "Grande alose": "Les barrages bloquent sa remontée des fleuves ; des passes à poissons l'aident.",
   "Raie bouclée": "La pêche intensive en capture beaucoup.",
   "Requin pèlerin": "Il est souvent pris dans les filets de pêche.",
   "Cigogne noire": "Ses forêts calmes et ses zones humides se transforment.",
   "Bécassine des marais": "Les zones humides sont drainées et l'agriculture s'intensifie.",
   "Pie-grièche grise": "Les haies se raréfient avec l'agriculture intensive ; planter et garder des haies l'aide.",
   "Tarier des prés": "Les prairies sont fauchées trop tôt ; une fauche tardive l'aide.",
   "Pipit farlouse": "L'agriculture intensive réduit ses prairies et ses friches.",
   "Bruant jaune": "L'agriculture intensive réduit les haies et les graines dont il vit.",
   "Pic épeichette": "Le bois mort se raréfie en forêt ; garder du bois mort l'aide.",
   "Mésange boréale": "Le bois mort se raréfie ; garder des arbres morts, surtout près de l'eau, l'aide.",
   "Chardonneret élégant": "Les jachères et les plantes à graines reculent, et il est capturé illégalement.",
   "Verdier d'Europe": "L'agriculture intensive et une maladie des oiseaux, la trichomonose, le font reculer.",
   "Moineau friquet": "L'agriculture intensive et le manque de cavités pour nicher ; des nichoirs l'aident.",
   "Mulette perlière": "Ses rivières sont colmatées et polluées ; des jeunes élevés puis relâchés l'aident.",
   "Puffin de Scopoli": "Les rats introduits sur ses îles et les prises par la pêche lui nuisent.",
   "Outarde canepetière": "L'agriculture intensive lui nuit ; une fauche retardée des prairies et des luzernes l'aide.",
   "Faucon crécerellette": "L'agriculture intensive lui nuit ; des nichoirs sur ses sites de nid l'aident.",
   "Aigle de Bonelli": "Les poteaux électriques sont un danger pour lui ; des poteaux équipés l'aident.",
   "Vautour percnoptère": "Les produits toxiques et les lignes électriques lui nuisent.",
   "Rémiz penduline": "La végétation des bords de rivière recule et les milieux d'eau se dégradent.",
   "Pélobate cultripède": "Beaucoup sont écrasés en traversant les routes.",
   "Tortue d'Hermann": "Les terrains où elle vit reculent peu à peu.",
   "Ours brun": "La chasse et les destructions par l'homme l'ont fait reculer.",
   "Bouquetin ibérique": "Une maladie, la gale, et des ongulés introduits lui font concurrence.",
   "Desman des Pyrénées": "Les aménagements des cours d'eau et un vison venu d'Amérique lui nuisent.",
   "Grand tétras": "Les loisirs le dérangent et ses forêts sont morcelées ; des zones de calme en hiver l'aident.",
   "Pic à dos blanc": "Les forêts exploitées gardent trop peu de bois mort.",
   "Milan royal": "Des appâts toxiques et la transformation des campagnes lui nuisent.",
   "Bouvreuil pivoine": "Son milieu se dégrade et le climat se réchauffe.",
   "Lézard de Bonnal": "Le changement du climat pèse sur ses milieux de haute montagne.",
   "Loup gris": "Chassé de France dans les années 1930, il est revenu seul d'Italie en 1992.",
   "Oreillard montagnard": "Ses gîtes dans les combles des vieux bâtiments se perdent souvent lors des rénovations.",
   "Aigle royal": "Longtemps pourchassé, il revient lentement dans les montagnes de France.",
   "Salamandre noire": "En France, elle ne vit que sur un petit secteur des montagnes de Haute-Savoie.",
   "Omble chevalier": "Ses œufs ont besoin d'une eau très froide, or les grands lacs alpins se réchauffent.",
   "Anodonte des cygnes": "L'eau polluée et des moules venues d'ailleurs, qui prennent sa place, la font reculer.",
   "Murin du Maghreb": "En Corse, ses prés de chasse se referment et ses gîtes de mise bas se raréfient.",
   "Serin cini": "Les désherbants le privent des graines d'herbes sauvages qu'il mange.",
   "Goéland d'Audouin": "En Corse, un grand cousin en pleine expansion occupe peu à peu ses sites de nid.",
   "Bruant des roseaux": "Les roselières et marais où il niche se raréfient, drainés ou mis en culture.",
   "Agrion hasté": "Les petites tourbières où vit sa larve s'assèchent, drainées ou envahies par la végétation.",
   "Puffin des Anglais": "En France, il ne niche que sur quelques îles de Bretagne, dans des terriers.",
   "Grand gravelot": "Il pond à même le sable des plages fréquentées ; tenir son chien en laisse l'aide.",
   "Vautour moine": "Les lignes électriques et les poisons laissés dans la nature lui nuisent encore.",
   "Sympétrum noir": "Libellule des tourbières, elle recule avec le réchauffement du climat.",
   "Minioptère de Schreibers": "Une maladie a fortement réduit ses colonies en 2002, et il craint le dérangement dans les grottes.",
   "Cachalot": "En Méditerranée, il est souvent heurté par les grands navires.",
   "Flamant rose": "En France, il ne niche qu'en Camargue, sur quelques îlots ; des îlots aménagés l'aident.",
   "Pie-grièche méridionale": "Les garrigues ouvertes et les friches où elle chasse se raréfient.",
   "Traquet oreillard": "Ses garrigues basses s'embroussaillent depuis le recul des troupeaux ; le pâturage l'aide.",
   "Lézard ocellé": "Il s'abrite dans les terriers de lapins, qui se raréfient, et ses milieux s'embroussaillent.",
   "Calotriton des Pyrénées": "Les truites lâchées dans les lacs de montagne mangent ses œufs et ses larves.",
   "Grenouille des Pyrénées": "Ses petits torrents du Pays basque sont abîmés par les coupes de bois en forêt.",
   "Vipère de Seoane": "En France, elle ne vit que dans un petit coin du Pays basque."
  }
 },
 "petits": {
  "titre": "Les petits : un, quelques-uns ou des centaines ?",
  "enquete": "L'enquête des petits",
  "court": "ses petits",
  "accroche": "Certaines espèces n'ont qu'un ou deux petits à la fois, d'autres pondent des centaines d'œufs.",
  "apprend": "combien elle a de petits ou d'œufs à la fois",
  "champ": "nb_petits_max",
  "case_nom": "Ses chiffres · petits ou œufs",
  "question_facon": "Combien {le} a-t-{il} de petits ou d'œufs à la fois ?",
  "question_tri": "Combien chacune a-t-elle de petits ou d'œufs à la fois ?",
  "porte_fin": "combien de petits ont-elles à la fois ?",
  "mois": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "facons": [
   {
    "cle": "un",
    "nom": "Un ou deux",
    "verbe": "Un ou deux",
    "court": "à la fois",
    "indice": "{je_a} un ou deux {petits} à la fois",
    "retenir": "{a} un ou deux {petits} à la fois",
    "qui": "Qui n'a qu'un ou deux petits ou œufs à la fois ?",
    "porte": ""
   },
   {
    "cle": "quelques",
    "nom": "Quelques-uns",
    "verbe": "De 3 à 15",
    "court": "de trois à quinze",
    "indice": "{je_a} de trois à quinze {petits} à la fois",
    "retenir": "{a} de trois à quinze {petits} à la fois",
    "qui": "Qui a de trois à quinze petits ou œufs à la fois ?",
    "porte": ""
   },
   {
    "cle": "dizaines",
    "nom": "Des dizaines",
    "verbe": "Des dizaines",
    "court": "de 16 à 99",
    "indice": "{je_a} des dizaines {de_petits} à la fois",
    "retenir": "{a} des dizaines {de_petits} à la fois",
    "qui": "Qui a des dizaines de petits ou d'œufs à la fois ?",
    "porte": ""
   },
   {
    "cle": "centaines",
    "nom": "Des centaines",
    "verbe": "Des centaines",
    "court": "ou bien plus",
    "indice": "{je_a} des centaines {de_petits} à la fois, ou plus",
    "retenir": "{a} des centaines {de_petits} à la fois, ou plus",
    "qui": "Qui a des centaines de petits ou d'œufs à la fois, ou plus ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "2": {
    "facon": "un"
   },
   "1": {
    "facon": "un"
   },
   "7": {
    "facon": "quelques"
   },
   "3": {
    "facon": "quelques"
   },
   "9": {
    "facon": "quelques"
   },
   "6": {
    "facon": "quelques"
   },
   "12": {
    "facon": "quelques"
   },
   "4": {
    "facon": "quelques"
   },
   "8": {
    "facon": "quelques"
   },
   "5": {
    "facon": "quelques"
   },
   "10": {
    "facon": "quelques"
   },
   "11": {
    "facon": "quelques"
   },
   "14": {
    "facon": "quelques"
   },
   "4500": {
    "facon": "centaines"
   },
   "190": {
    "facon": "centaines"
   },
   "100": {
    "facon": "centaines"
   },
   "7000": {
    "facon": "centaines"
   },
   "70": {
    "facon": "dizaines"
   },
   "80": {
    "facon": "dizaines"
   },
   "7500": {
    "facon": "centaines"
   },
   "300": {
    "facon": "centaines"
   },
   "20": {
    "facon": "dizaines"
   },
   "15": {
    "facon": "quelques"
   },
   "16": {
    "facon": "dizaines"
   },
   "25": {
    "facon": "dizaines"
   },
   "40": {
    "facon": "dizaines"
   },
   "18": {
    "facon": "dizaines"
   },
   "4000": {
    "facon": "centaines"
   },
   "5000": {
    "facon": "centaines"
   },
   "500": {
    "facon": "centaines"
   },
   "3200": {
    "facon": "centaines"
   },
   "8000": {
    "facon": "centaines"
   },
   "20000": {
    "facon": "centaines"
   },
   "300000": {
    "facon": "centaines"
   },
   "3478000": {
    "facon": "centaines"
   },
   "10000": {
    "facon": "centaines"
   },
   "200": {
    "facon": "centaines"
   },
   "400": {
    "facon": "centaines"
   },
   "50": {
    "facon": "dizaines"
   },
   "90": {
    "facon": "dizaines"
   },
   "900": {
    "facon": "centaines"
   },
   "60": {
    "facon": "dizaines"
   },
   "250": {
    "facon": "centaines"
   },
   "3000": {
    "facon": "centaines"
   },
   "151": {
    "facon": "centaines"
   },
   "150": {
    "facon": "centaines"
   },
   "28": {
    "facon": "dizaines"
   },
   "160": {
    "facon": "centaines"
   },
   "110": {
    "facon": "centaines"
   },
   "40000": {
    "facon": "centaines"
   },
   "170": {
    "facon": "centaines"
   },
   "2000000": {
    "facon": "centaines"
   },
   "800000": {
    "facon": "centaines"
   },
   "354": {
    "facon": "centaines"
   },
   "3000000": {
    "facon": "centaines"
   },
   "200000": {
    "facon": "centaines"
   },
   "100000000": {
    "facon": "centaines"
   },
   "2500000": {
    "facon": "centaines"
   },
   "40000000": {
    "facon": "centaines"
   },
   "100000": {
    "facon": "centaines"
   },
   "1000000": {
    "facon": "centaines"
   },
   "13": {
    "facon": "quelques"
   },
   "2600000": {
    "facon": "centaines"
   },
   "600000": {
    "facon": "centaines"
   },
   "1000": {
    "facon": "centaines"
   },
   "120": {
    "facon": "centaines"
   },
   "1500": {
    "facon": "centaines"
   },
   "6000": {
    "facon": "centaines"
   },
   "1200": {
    "facon": "centaines"
   },
   "140000": {
    "facon": "centaines"
   },
   "50000": {
    "facon": "centaines"
   },
   "15000": {
    "facon": "centaines"
   },
   "70000": {
    "facon": "centaines"
   },
   "16000": {
    "facon": "centaines"
   },
   "2000": {
    "facon": "centaines"
   },
   "2100": {
    "facon": "centaines"
   },
   "11000": {
    "facon": "centaines"
   },
   "1600": {
    "facon": "centaines"
   },
   "12000": {
    "facon": "centaines"
   },
   "1500000": {
    "facon": "centaines"
   },
   "304000": {
    "facon": "centaines"
   },
   "250000": {
    "facon": "centaines"
   },
   "450000": {
    "facon": "centaines"
   },
   "4000000": {
    "facon": "centaines"
   },
   "150000": {
    "facon": "centaines"
   },
   "62": {
    "facon": "dizaines"
   },
   "8000000": {
    "facon": "centaines"
   },
   "581": {
    "facon": "centaines"
   },
   "2800000": {
    "facon": "centaines"
   },
   "475": {
    "facon": "centaines"
   },
   "24": {
    "facon": "dizaines"
   },
   "73688": {
    "facon": "centaines"
   },
   "276580": {
    "facon": "centaines"
   },
   "60000": {
    "facon": "centaines"
   },
   "80000": {
    "facon": "centaines"
   },
   "30": {
    "facon": "dizaines"
   },
   "103": {
    "facon": "centaines"
   },
   "49": {
    "facon": "dizaines"
   },
   "225000": {
    "facon": "centaines"
   },
   "500000": {
    "facon": "centaines"
   },
   "19000": {
    "facon": "centaines"
   },
   "157": {
    "facon": "centaines"
   },
   "48": {
    "facon": "dizaines"
   }
  },
  "vedette": [
   "un",
   "centaines",
   "dizaines",
   "quelques"
  ],
  "commun": {
   "general": "Certaines espèces ont peu de petits à la fois, d'autres des centaines : chacune a sa façon d'assurer la suite."
  },
  "groupes": [
   {
    "cle": "p_un_longue_vie",
    "facon": "un",
    "titre": "Pourquoi si peu",
    "raison": "{Il} vit longtemps : {il} peut n'élever qu'un ou deux petits à la fois, et recommencer bien des années.",
    "question": "Pourquoi {le} peut-{il} n'avoir qu'un ou deux petits à la fois ?",
    "reponse": "{Il} vit longtemps et se reproduit pendant de nombreuses années",
    "pieges": [
     "Ses petits n'ont besoin d'aucun soin",
     "{Il} ne se reproduit qu'une seule fois dans sa vie"
    ]
   }
  ],
  "hors": [],
  "case": "nb_petits_max|nb_oeufs_ordre",
  "moitie": {
   "Marmotte des Alpes": [
    "un"
   ],
   "Chevreuil": [
    "un"
   ],
   "Écureuil roux": [
    "un"
   ],
   "Renard roux": [
    "un"
   ],
   "Lynx boréal": [
    "un"
   ],
   "Blaireau européen": [
    "un"
   ],
   "Martre des pins": [
    "un"
   ],
   "Loutre d'Europe": [
    "un"
   ],
   "Sanglier": [
    "un"
   ],
   "Fouine": [
    "un"
   ],
   "Campagnol des neiges": [
    "un"
   ],
   "Loir gris": [
    "un"
   ],
   "Lérot": [
    "un"
   ],
   "Hérisson d'Europe": [
    "un"
   ],
   "Castor d'Europe": [
    "un"
   ],
   "Aigle royal": [
    "un"
   ],
   "Cassenoix moucheté": [
    "un"
   ],
   "Grand-duc d'Europe": [
    "un"
   ],
   "Buse variable": [
    "un"
   ],
   "Salamandre noire": [
    "un"
   ],
   "Triton alpestre": [
    "dizaines"
   ],
   "Sonneur à ventre jaune": [
    "dizaines"
   ],
   "Alyte accoucheur": [
    "quelques"
   ],
   "Vipère aspic": [
    "un"
   ],
   "Orvet fragile": [
    "quelques"
   ],
   "Coronelle lisse": [
    "quelques",
    "un"
   ],
   "Lézard vert occidental": [
    "quelques"
   ],
   "Couleuvre helvétique": [
    "quelques"
   ],
   "Couleuvre d'Esculape": [
    "quelques",
    "un"
   ],
   "Faucheux": [
    "dizaines",
    "quelques"
   ],
   "Écrevisse à pattes blanches": [
    "dizaines"
   ],
   "Petit-gris": [
    "dizaines"
   ],
   "Ver du fumier": [
    "un"
   ],
   "Vison d'Europe": [
    "un"
   ],
   "Vison d'Amérique": [
    "un"
   ],
   "Milan noir": [
    "un"
   ],
   "Goéland leucophée": [
    "un"
   ],
   "Tortue luth": [
    "dizaines"
   ],
   "Tortue de Floride": [
    "quelques",
    "un"
   ],
   "Gambusie": [
    "dizaines",
    "quelques"
   ],
   "Rat des moissons": [
    "un"
   ],
   "Chat forestier": [
    "un"
   ],
   "Ragondin": [
    "un"
   ],
   "Œdicnème criard": [
    "un"
   ],
   "Perdrix grise": [
    "quelques"
   ],
   "Sterne naine": [
    "un"
   ],
   "Balbuzard pêcheur": [
    "un"
   ],
   "Martinet noir": [
    "un"
   ],
   "Cistude d'Europe": [
    "quelques"
   ],
   "Couleuvre vipérine": [
    "quelques",
    "un"
   ],
   "Lézard des souches": [
    "quelques"
   ],
   "Lièvre de Corse": [
    "un"
   ],
   "Venturon corse": [
    "un"
   ],
   "Goéland d'Audouin": [
    "un"
   ],
   "Martinet pâle": [
    "un"
   ],
   "Faucon d'Éléonore": [
    "un"
   ],
   "Euprocte de Corse": [
    "dizaines"
   ],
   "Lézard sicilien": [
    "un"
   ],
   "Algyroïde de Fitzinger": [
    "un"
   ],
   "Phyllodactyle d'Europe": [
    "un"
   ],
   "Sérotine bicolore": [
    "un"
   ],
   "Tarin des aulnes": [
    "un"
   ],
   "Écrevisse américaine": [
    "dizaines"
   ],
   "Escargot des jardins": [
    "dizaines"
   ],
   "Lièvre d'Europe": [
    "un"
   ],
   "Genette commune": [
    "un"
   ],
   "Campagnol amphibie": [
    "un"
   ],
   "Taupe d'Europe": [
    "un"
   ],
   "Muscardin": [
    "un"
   ],
   "Goéland argenté": [
    "un"
   ],
   "Goéland marin": [
    "un"
   ],
   "Goéland brun": [
    "un"
   ],
   "Mouette rieuse": [
    "un"
   ],
   "Sterne pierregarin": [
    "un"
   ],
   "Cormoran huppé": [
    "un"
   ],
   "Huîtrier pie": [
    "un"
   ],
   "Coucou gris": [
    "quelques"
   ],
   "Épinoche": [
    "dizaines"
   ],
   "Raie bouclée": [
    "dizaines"
   ],
   "Raton laveur": [
    "un"
   ],
   "Campagnol terrestre": [
    "un"
   ],
   "Campagnol souterrain": [
    "un"
   ],
   "Musaraigne musette": [
    "un"
   ],
   "Musaraigne pygmée": [
    "un"
   ],
   "Autour des palombes": [
    "un"
   ],
   "Faucon hobereau": [
    "un"
   ],
   "Pachyure étrusque": [
    "un"
   ],
   "Musaraigne des jardins": [
    "un"
   ],
   "Campagnol provençal": [
    "un"
   ],
   "Faucon crécerellette": [
    "un"
   ],
   "Vautour percnoptère": [
    "un"
   ],
   "Rollier d'Europe": [
    "un"
   ],
   "Coucou geai": [
    "quelques"
   ],
   "Pie-grièche méridionale": [
    "un"
   ],
   "Tortue d'Hermann": [
    "un"
   ],
   "Tortue caouanne": [
    "dizaines"
   ],
   "Lézard ocellé": [
    "quelques"
   ],
   "Psammodrome d'Edwards": [
    "un"
   ],
   "Psammodrome algire": [
    "un"
   ],
   "Lézard catalan": [
    "un"
   ],
   "Couleuvre de Montpellier": [
    "quelques"
   ],
   "Couleuvre à échelons": [
    "quelques"
   ],
   "Seps strié": [
    "quelques"
   ],
   "Scolopendre ceinturée": [
    "quelques"
   ],
   "Corail rouge": [
    "dizaines"
   ],
   "Ours brun": [
    "un"
   ],
   "Desman des Pyrénées": [
    "un"
   ],
   "Campagnol des Pyrénées": [
    "un"
   ],
   "Campagnol roussâtre": [
    "un"
   ],
   "Mulot à collier": [
    "un"
   ],
   "Musaraigne couronnée": [
    "un"
   ],
   "Milan royal": [
    "un"
   ],
   "Bondrée apivore": [
    "un"
   ],
   "Hirondelle de rochers": [
    "un"
   ],
   "Martinet à ventre blanc": [
    "un"
   ],
   "Calotriton des Pyrénées": [
    "quelques"
   ],
   "Grenouille des Pyrénées": [
    "dizaines",
    "quelques"
   ],
   "Lézard de Bonnal": [
    "un"
   ],
   "Coronelle girondine": [
    "quelques",
    "un"
   ],
   "Gazé": [
    "dizaines"
   ],
   "Patelline des fleuves": [
    "un"
   ],
   "Limnée tronquée": [
    "un"
   ],
   "Limace cendrée": [
    "dizaines"
   ]
  }
 },
 "ensemble": {
  "titre": "Vivre ensemble : seul, à deux ou en groupe ?",
  "enquete": "L'enquête de la vie ensemble",
  "court": "seul ou à plusieurs",
  "accroche": "Certaines espèces vivent en solitaire, d'autres en couple, d'autres encore en troupe, en banc ou en colonie.",
  "apprend": "si elle vit seule ou à plusieurs",
  "champ": "comportement_social",
  "case_nom": "Sa vie · seul ou à plusieurs",
  "question_facon": "Comment {le} vit-{il} la plus grande partie de l'année ?",
  "question_tri": "Comment chacune vit-elle la plus grande partie de l'année ?",
  "porte_fin": "vivent-elles seules ou à plusieurs ?",
  "mois": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "facons": [
   {
    "cle": "seul",
    "nom": "En solitaire",
    "verbe": "Seul",
    "court": "la plupart du temps",
    "indice": "Je vis en solitaire la plupart du temps",
    "retenir": "vit en solitaire la plupart du temps",
    "qui": "Qui vit en solitaire la plupart du temps ?",
    "porte": ""
   },
   {
    "cle": "deux",
    "nom": "En couple",
    "verbe": "À deux",
    "court": "presque toute l'année",
    "indice": "Je vis en couple la plus grande partie de l'année",
    "retenir": "vit en couple la plus grande partie de l'année",
    "qui": "Qui vit en couple la plus grande partie de l'année ?",
    "porte": ""
   },
   {
    "cle": "groupe",
    "nom": "En groupe",
    "verbe": "En groupe",
    "court": "troupe, banc, colonie",
    "indice": "Je vis en groupe",
    "retenir": "vit en groupe",
    "qui": "Qui vit en groupe ?",
    "porte": ""
   }
  ],
  "valeurs": {
   "Solitaire": {
    "facon": "seul"
   },
   "Couple": {
    "facon": "deux"
   },
   "Colonie": {
    "facon": "groupe",
    "retenir": "vit en colonie",
    "indice": "Je vis en colonie"
   },
   "Troupeau": {
    "facon": "groupe",
    "retenir": "vit en troupe ou en banc",
    "indice": "Je vis en troupe ou en banc"
   },
   "Groupe familial": {
    "facon": "groupe",
    "retenir": "vit en groupe familial",
    "indice": "Je vis en groupe familial"
   },
   "Compagnie": {
    "facon": "groupe",
    "retenir": "vit en petits groupes, les compagnies",
    "indice": "Je vis en petits groupes, les compagnies"
   }
  },
  "vedette": [
   "deux",
   "groupe",
   "seul"
  ],
  "commun": {
   "general": "Seul, à deux ou en groupe : chaque espèce a sa façon de vivre avec les autres, et elle peut changer au fil des saisons."
  },
  "groupes": [],
  "hors": [
   "Accenteur mouchet",
   "Aigle botté",
   "Alouette lulu",
   "Balbuzard pêcheur",
   "Bondrée apivore",
   "Bouvreuil pivoine",
   "Bruant des roseaux",
   "Bruant ortolan",
   "Bruant zizi",
   "Busard des roseaux",
   "Buse variable",
   "Cassenoix moucheté",
   "Cincle plongeur",
   "Circaète Jean-le-Blanc",
   "Coucou geai",
   "Crave à bec rouge",
   "Effraie des clochers",
   "Faucon crécerelle",
   "Faucon hobereau",
   "Faucon pèlerin",
   "Fauvette mélanocéphale",
   "Fauvette à tête noire",
   "Geai des chênes",
   "Gobemouche noir",
   "Gorgebleue à miroir",
   "Goéland marin",
   "Grèbe huppé",
   "Gélinotte des bois",
   "Hippocampe moucheté",
   "Hirondelle rustique",
   "Loriot d'Europe",
   "Merle à plastron",
   "Milan royal",
   "Monticole de roche",
   "Musaraigne musette",
   "Mésange bleue",
   "Petit gravelot",
   "Petit-duc scops",
   "Pic épeichette",
   "Pie-grièche grise",
   "Pie-grièche à tête rousse",
   "Pie-grièche écorcheur",
   "Pinson des arbres",
   "Pipit des arbres",
   "Pipit spioncelle",
   "Pouillot de Bonelli",
   "Pouillot siffleur",
   "Roitelet huppé",
   "Rollier d'Europe",
   "Rougequeue noir",
   "Rousserolle effarvatte",
   "Tichodrome échelette",
   "Torcol fourmilier",
   "Tourterelle des bois",
   "Tourterelle turque",
   "Traquet oreillard",
   "Vautour percnoptère",
   "Élanion blanc",
   "Épervier d'Europe"
  ],
  "case": "vie_sociale"
 }
};
const ENQUETES_GROUPE = {
"hiver": {"Guêpier d'Europe": 0, "Hirondelle de rivage": 0, "Martinet noir": 0, "Hirondelle de fenêtre": 0, "Martinet pâle": 0, "Gobemouche à collier": 0, "Gobemouche noir": 0, "Hirondelle rustique": 0, "Martinet à ventre blanc": 0, "Rousserolle effarvatte": 1, "Pie-grièche à tête rousse": 1, "Petit gravelot": 1, "Loriot d'Europe": 1, "Rossignol philomèle": 1, "Huppe fasciée": 1, "Pie-grièche écorcheur": 1, "Pipit rousseline": 1, "Rousserolle turdoïde": 1, "Pouillot siffleur": 1, "Fauvette babillarde": 1, "Gorgebleue à miroir": 1, "Engoulevent d'Europe": 1, "Coucou gris": 1, "Tarier des prés": 1, "Traquet motteux": 1, "Pipit des arbres": 1, "Rougequeue à front blanc": 1, "Pouillot de Bonelli": 1, "Faucon crécerellette": 1, "Rollier d'Europe": 1, "Coucou geai": 1, "Traquet oreillard": 1, "Bondrée apivore": 1, "Monticole de roche": 1, "Pouillot fitis": 1, "Fauvette des jardins": 1, "Fauvette grisette": 1, "Grand rhinolophe": 2, "Oreillard montagnard": 2, "Noctule commune": 2, "Murin de Daubenton": 2, "Noctule de Leisler": 2, "Pipistrelle pygmée": 2, "Murin à oreilles échancrées": 2, "Oreillard gris": 2, "Murin du Maghreb": 2, "Murin de Natterer": 2, "Pipistrelle de Nathusius": 2, "Murin à moustaches": 2, "Sérotine bicolore": 2, "Pipistrelle commune": 2, "Petit rhinolophe": 2, "Sérotine commune": 2, "Sérotine de Nilsson": 2, "Murin de Bechstein": 2, "Minioptère de Schreibers": 2, "Rhinolophe euryale": 2, "Pipistrelle de Kuhl": 2, "Grand murin": 2, "Barbastelle d'Europe": 2, "Oreillard roux": 2, "Marmotte des Alpes": 3, "Loir gris": 3, "Lérot": 3, "Hérisson d'Europe": 3, "Grand hamster": 3, "Muscardin": 3, "Ours brun": 3, "Salamandre noire": 4, "Grenouille rousse": 4, "Triton alpestre": 4, "Sonneur à ventre jaune": 4, "Crapaud commun": 4, "Salamandre tachetée": 4, "Alyte accoucheur": 4, "Crapaud calamite": 4, "Triton palmé": 4, "Vipère aspic": 4, "Orvet fragile": 4, "Couleuvre verte et jaune": 4, "Vipère péliade": 4, "Coronelle lisse": 4, "Lézard vivipare": 4, "Lézard vert occidental": 4, "Couleuvre helvétique": 4, "Couleuvre d'Esculape": 4, "Vipère d'Orsini": 4, "Tortue de Floride": 4, "Triton ponctué": 4, "Cistude d'Europe": 4, "Couleuvre vipérine": 4, "Lézard des souches": 4, "Crapaud vert": 4, "Grenouille rieuse": 4, "Grenouille agile": 4, "Grenouille verte": 4, "Rainette verte": 4, "Triton crêté": 4, "Tortue d'Hermann": 4, "Lézard ocellé": 4, "Couleuvre de Montpellier": 4, "Couleuvre à échelons": 4, "Calotriton des Pyrénées": 4, "Vipère de Seoane": 4, "Machaon": 5, "Petite tortue": 5, "Fadet des laîches": 5, "Cuivré des marais": 5, "Flambé": 5, "Demi-deuil": 5, "Aurore": 5, "Cuivré commun": 5, "Tircis": 5, "Azuré de la bugrane": 5, "Amaryllis": 5, "Piéride de la rave": 5, "Petit Sylvain": 5, "Solitaire": 5, "Robert-le-diable": 5, "Damier de la succise": 5, "Paon-du-jour": 5, "Citron": 5, "Écaille chinée": 5, "Tabac d'Espagne": 5, "Bourdon des pierres": 5, "Azuré du serpolet": 5, "Zygène de la filipendule": 5, "Gazé": 5, "Abeille charpentière": 5, "Carte géographique": 5, "Tristan": 5, "Fadet commun": 5, "Piéride du chou": 5, "Bourdon des champs": 5, "Pic noir": 6, "Pic épeiche": 6, "Pic mar": 6, "Pic tridactyle": 6, "Pic cendré": 6, "Pic vert": 6, "Pic épeichette": 6, "Pic à dos blanc": 6, "Perdrix grise": 7, "Moineau domestique": 7, "Tourterelle turque": 7, "Pigeon biset": 7, "Bruant proyer": 7, "Bruant des roseaux": 7, "Grosbec casse-noyaux": 7, "Tarin des aulnes": 7, "Pigeon colombin": 7, "Pinson des arbres": 7, "Bruant zizi": 7, "Bruant jaune": 7, "Verdier d'Europe": 7, "Moineau friquet": 7, "Perdrix rouge": 7, "Bouvreuil pivoine": 7, "Hermine": 8, "Lynx boréal": 8, "Loup gris": 8, "Loutre d'Europe": 8, "Belette": 8, "Aigle royal": 8, "Chouette hulotte": 8, "Faucon pèlerin": 8, "Grand-duc d'Europe": 8, "Chevêchette d'Europe": 8, "Buse variable": 8, "Faucon crécerelle": 8, "Vison d'Europe": 8, "Vison d'Amérique": 8, "Élanion blanc": 8, "Bécasseau sanderling": 8, "Chat forestier": 8, "Grèbe huppé": 8, "Grande aigrette": 8, "Harle bièvre": 8, "Putois d'Europe": 8, "Genette commune": 8, "Crossope aquatique": 8, "Taupe d'Europe": 8, "Phoque gris": 8, "Phoque veau-marin": 8, "Marsouin commun": 8, "Fou de Bassan": 8, "Pingouin torda": 8, "Guillemot de Troïl": 8, "Fulmar boréal": 8, "Goéland marin": 8, "Grand cormoran": 8, "Cormoran huppé": 8, "Héron cendré": 8, "Tadorne de Belon": 8, "Busard Saint-Martin": 8, "Effraie des clochers": 8, "Autour des palombes": 8, "Épervier d'Europe": 8, "Chouette de Tengmalm": 8, "Hibou moyen-duc": 8, "Pie-grièche grise": 8, "Aigle de Bonelli": 8, "Écureuil roux": 9, "Renard roux": 9, "Martre des pins": 9, "Sanglier": 9, "Fouine": 9, "Chocard à bec jaune": 9, "Grand corbeau": 9, "Gélinotte des bois": 9, "Cassenoix moucheté": 9, "Choucas des tours": 9, "Goéland leucophée": 9, "Mulot sylvestre": 9, "Rat des moissons": 9, "Alouette des champs": 9, "Foulque macroule": 9, "Sittelle torchepot": 9, "Mésange charbonnière": 9, "Étourneau sansonnet": 9, "Étourneau unicolore": 9, "Sittelle corse": 9, "Gallinule poule-d'eau": 9, "Fuligule milouin": 9, "Grive litorne": 9, "Goéland argenté": 9, "Mouette rieuse": 9, "Tournepierre à collier": 9, "Canard colvert": 9, "Geai des chênes": 9, "Pie bavarde": 9, "Merle noir": 9, "Souris grise": 9, "Rat noir": 9, "Surmulot": 9, "Grive draine": 9, "Mésange huppée": 9, "Mésange boréale": 9, "Corneille noire": 9, "Mulot à collier": 9, "Mésange noire": 9, "Corbeau freux": 9, "Lièvre variable": 10, "Campagnol des neiges": 10, "Castor d'Europe": 10, "Lagopède alpin": 10, "Tétras lyre": 10, "Pigeon ramier": 10, "Lapin de garenne": 10, "Campagnol agreste": 10, "Campagnol roussâtre": 10, "Grand tétras": 10},
"nuit": {"Grand rhinolophe": 0, "Oreillard montagnard": 0, "Murin de Daubenton": 0, "Murin de Natterer": 0, "Murin à moustaches": 0, "Pipistrelle commune": 0, "Petit rhinolophe": 0, "Sérotine de Nilsson": 0, "Murin de Bechstein": 0, "Molosse de Cestoni": 0, "Rhinolophe euryale": 0, "Pipistrelle de Kuhl": 0, "Grand murin": 0, "Barbastelle d'Europe": 0, "Oreillard roux": 0, "Salamandre noire": 1, "Triton alpestre": 1, "Crapaud commun": 1, "Salamandre tachetée": 1, "Alyte accoucheur": 1, "Crapaud calamite": 1, "Triton palmé": 1, "Escargot de Bourgogne": 1, "Petit-gris": 1, "Escargot des haies": 1, "Limace léopard": 1, "Grande loche": 1, "Triton ponctué": 1, "Salamandre de Corse": 1, "Rainette sarde": 1, "Euprocte de Corse": 1, "Discoglosse corse": 1, "Crapaud vert des Baléares": 1, "Crapaud vert": 1, "Grenouille agile": 1, "Rainette verte": 1, "Crapaud épineux": 1, "Pélodyte ponctué": 1, "Triton crêté": 1, "Rainette méridionale": 1, "Pélobate cultripède": 1, "Discoglosse peint": 1, "Calotriton des Pyrénées": 1, "Limace cendrée": 1, "Vipère aspic": 2, "Lézard des murailles": 2, "Couleuvre verte et jaune": 2, "Vipère péliade": 2, "Coronelle lisse": 2, "Lézard vivipare": 2, "Lézard vert occidental": 2, "Couleuvre helvétique": 2, "Couleuvre d'Esculape": 2, "Vipère d'Orsini": 2, "Tortue de Floride": 2, "Cistude d'Europe": 2, "Couleuvre vipérine": 2, "Lézard des souches": 2, "Lézard tyrrhénien": 2, "Lézard sicilien": 2, "Lézard de Bedriaga": 2, "Algyroïde de Fitzinger": 2, "Tortue d'Hermann": 2, "Lézard ocellé": 2, "Psammodrome d'Edwards": 2, "Psammodrome algire": 2, "Lézard catalan": 2, "Couleuvre de Montpellier": 2, "Couleuvre à échelons": 2, "Seps strié": 2, "Lézard de Bonnal": 2, "Vipère de Seoane": 2, "Apollon": 3, "Machaon": 3, "Petite tortue": 3, "Fadet des laîches": 3, "Cuivré des marais": 3, "Flambé": 3, "Demi-deuil": 3, "Aurore": 3, "Belle-Dame": 3, "Souci": 3, "Cuivré commun": 3, "Tircis": 3, "Azuré de la bugrane": 3, "Citron de Provence": 3, "Cardinal": 3, "Sylvain azuré": 3, "Amaryllis": 3, "Piéride de la rave": 3, "Petit Sylvain": 3, "Grande Tortue": 3, "Solitaire": 3, "Fadet des tourbières": 3, "Bacchante": 3, "Moiré franconien": 3, "Moiré blanc-fascié": 3, "Grand Sylvain": 3, "Petit Mars changeant": 3, "Nacré de la sanguisorbe": 3, "Robert-le-diable": 3, "Myrtil": 3, "Damier de la succise": 3, "Vulcain": 3, "Citron": 3, "Cuivré de la bistorte": 3, "Azuré des mouillères": 3, "Nacré de la canneberge": 3, "Tabac d'Espagne": 3, "Grand Mars changeant": 3, "Pacha à deux queues": 3, "Diane": 3, "Proserpine": 3, "Moiré de Lefèbvre": 3, "Semi-Apollon": 3, "Azuré du serpolet": 3, "Zygène de la filipendule": 3, "Gazé": 3, "Moiré de la canche": 3, "Morio": 3, "Carte géographique": 3, "Tristan": 3, "Fadet commun": 3, "Piéride du chou": 3, "Aigle royal": 4, "Faucon pèlerin": 4, "Faucon crécerelle": 4},
"table": {"Aigle royal": 0, "Chouette hulotte": 0, "Faucon pèlerin": 0, "Vautour fauve": 0, "Grand-duc d'Europe": 0, "Chevêchette d'Europe": 0, "Buse variable": 0, "Faucon crécerelle": 0, "Circaète Jean-le-Blanc": 0, "Élanion blanc": 0, "Milan noir": 0, "Busard cendré": 0, "Busard des roseaux": 0, "Busard Saint-Martin": 0, "Effraie des clochers": 0, "Vautour moine": 0, "Hibou moyen-duc": 0, "Pie-grièche grise": 0, "Aigle de Bonelli": 0, "Milan royal": 0, "Aigle botté": 0, "Niverolle alpine": 1, "Bruant ortolan": 1, "Moineau domestique": 1, "Venturon corse": 1, "Serin cini": 1, "Bruant proyer": 1, "Bruant des roseaux": 1, "Sizerin cabaret": 1, "Tarin des aulnes": 1, "Linotte mélodieuse": 1, "Pinson des arbres": 1, "Bruant zizi": 1, "Chardonneret élégant": 1, "Verdier d'Europe": 1, "Venturon montagnard": 1, "Bouvreuil pivoine": 1, "Sterne naine": 2, "Grèbe huppé": 2, "Héron pourpré": 2, "Grande aigrette": 2, "Guillemot de Troïl": 2, "Puffin des Anglais": 2, "Mouette tridactyle": 2, "Sterne caugek": 2, "Sterne pierregarin": 2, "Aigrette garzette": 2, "Héron cendré": 2, "Cigogne noire": 2, "Tichodrome échelette": 3, "Grimpereau des bois": 3, "Grimpereau des jardins": 3, "Épeire diadème": 4, "Argiope frelon": 4, "Tégénaire des maisons": 4, "Mangore petite-bouteille": 4, "Méta des cavernes": 4, "Malmignatte": 4, "Pholque phalangide": 4, "Épeire des fissures": 4, "Thomise variable": 5, "Synème globuleux": 5, "Lycose radiée": 5, "Zoropsis à pattes épineuses": 5, "Micrommate émeraude": 5, "Lycose de Narbonne": 5, "Saltique chevronné": 5, "Dolomède des marais": 5, "Loutre d'Europe": 6, "Vison d'Amérique": 6, "Puffin yelkouan": 6, "Grèbe à cou noir": 6, "Harle bièvre": 6, "Crossope aquatique": 6, "Desman des Pyrénées": 6, "Blaireau européen": 7, "Musaraigne carrelet": 7, "Musaraigne alpine": 7, "Taupe d'Europe": 7, "Musaraigne pygmée": 7, "Pachyure étrusque": 7, "Musaraigne des jardins": 7, "Musaraigne couronnée": 7},
"chez": {"Aigle royal": 0, "Gypaète barbu": 0, "Chocard à bec jaune": 0, "Faucon pèlerin": 0, "Vautour fauve": 0, "Tichodrome échelette": 0, "Crave à bec rouge": 0, "Grand-duc d'Europe": 0, "Pigeon biset": 0, "Monticole bleu": 0, "Faucon d'Éléonore": 0, "Fulmar boréal": 0, "Cormoran huppé": 0, "Aigle de Bonelli": 0, "Vautour percnoptère": 0, "Martinet à ventre blanc": 0, "Chouette hulotte": 1, "Pic noir": 1, "Chevêchette d'Europe": 1, "Pic épeiche": 1, "Pic mar": 1, "Sittelle torchepot": 1, "Mésange charbonnière": 1, "Sittelle corse": 1, "Gobemouche à collier": 1, "Pic tridactyle": 1, "Pic cendré": 1, "Gobemouche noir": 1, "Pigeon colombin": 1, "Chouette de Tengmalm": 1, "Pic épeichette": 1, "Rougequeue à front blanc": 1, "Mésange huppée": 1, "Mésange boréale": 1, "Mésange nonnette": 1, "Pic à dos blanc": 1, "Mésange noire": 1, "Grenouille rousse": 2, "Sonneur à ventre jaune": 2, "Crapaud calamite": 2, "Triton palmé": 2, "Triton ponctué": 2, "Rainette sarde": 2, "Euprocte de Corse": 2, "Discoglosse sarde": 2, "Discoglosse corse": 2, "Crapaud vert": 2, "Grenouille rieuse": 2, "Grenouille verte": 2, "Rainette verte": 2, "Triton marbré": 2, "Triton crêté": 2, "Rainette méridionale": 2, "Discoglosse peint": 2, "Calotriton des Pyrénées": 2, "Grenouille des Pyrénées": 2, "Aeschne bleue": 3, "Cordulégastre annelé": 3, "Cordulie à corps fin": 3, "Gomphe de Graslin": 3, "Anax empereur": 3, "Crocothémis écarlate": 3, "Agrion élégant": 3, "Pennipatte bleuâtre": 3, "Cordulie arctique": 3, "Leucorrhine à gros thorax": 3, "Agrion hasté": 3, "Agrion de Mercure": 3, "Caloptéryx vierge": 3, "Libellule déprimée": 3, "Caloptéryx éclatant": 3, "Cordulégastre bidenté": 3, "Aeschne subarctique": 3, "Libellule à quatre taches": 3, "Petite nymphe au corps de feu": 3, "Grèbe huppé": 4, "Héron pourpré": 4, "Grande aigrette": 4, "Harle bièvre": 4, "Héron cendré": 4, "Goéland d'Audouin": 5, "Puffin yelkouan": 5, "Fou de Bassan": 5, "Pingouin torda": 5, "Guillemot de Troïl": 5, "Puffin des Anglais": 5, "Mouette tridactyle": 5, "Sterne caugek": 5, "Puffin de Scopoli": 5, "Bruant ortolan": 6, "Perdrix grise": 6, "Moineau domestique": 6, "Tourterelle turque": 6, "Moineau cisalpin": 6, "Serin cini": 6, "Bruant proyer": 6, "Bruant zizi": 6, "Bruant jaune": 6, "Chardonneret élégant": 6, "Verdier d'Europe": 6, "Moineau friquet": 6},
"amours": {"Grand rhinolophe": 0, "Noctule commune": 0, "Murin de Daubenton": 0, "Noctule de Leisler": 0, "Pipistrelle pygmée": 0, "Murin à oreilles échancrées": 0, "Oreillard gris": 0, "Murin de Natterer": 0, "Sérotine bicolore": 0, "Pipistrelle commune": 0, "Petit rhinolophe": 0, "Sérotine commune": 0, "Sérotine de Nilsson": 0, "Murin de Bechstein": 0, "Minioptère de Schreibers": 0, "Rhinolophe euryale": 0, "Vespère de Savi": 0, "Pipistrelle de Kuhl": 0, "Grand murin": 0, "Barbastelle d'Europe": 0, "Oreillard roux": 0, "Bouquetin des Alpes": 1, "Chamois": 1, "Cerf élaphe": 1, "Sanglier": 1, "Mouflon méditerranéen": 1, "Isard": 1, "Bouquetin ibérique": 1},
"petits": {"Chamois": 0, "Cerf élaphe": 0, "Grand rhinolophe": 0, "Gypaète barbu": 0, "Vautour fauve": 0, "Circaète Jean-le-Blanc": 0, "Dauphin commun": 0, "Grue cendrée": 0, "Murin de Daubenton": 0, "Tourterelle turque": 0, "Oreillard gris": 0, "Pigeon biset": 0, "Puffin yelkouan": 0, "Murin de Natterer": 0, "Murin à moustaches": 0, "Phoque gris": 0, "Phoque veau-marin": 0, "Grand dauphin": 0, "Marsouin commun": 0, "Macareux moine": 0, "Fou de Bassan": 0, "Pingouin torda": 0, "Guillemot de Troïl": 0, "Fulmar boréal": 0, "Puffin des Anglais": 0, "Océanite tempête": 0, "Mouette tridactyle": 0, "Sterne caugek": 0, "Petit rhinolophe": 0, "Sérotine commune": 0, "Sérotine de Nilsson": 0, "Murin de Bechstein": 0, "Vautour moine": 0, "Minioptère de Schreibers": 0, "Dauphin bleu et blanc": 0, "Dauphin de Risso": 0, "Globicéphale noir": 0, "Rorqual commun": 0, "Cachalot": 0, "Flamant rose": 0, "Puffin de Scopoli": 0, "Aigle de Bonelli": 0, "Isard": 0, "Grand murin": 0, "Barbastelle d'Europe": 0, "Oreillard roux": 0}
};
const ENQUETES = {
"hiver|Massif central|Circaète Jean-le-Blanc": {"retenir": "part passer l'hiver en Afrique", "etonnant": "Pour repérer les serpents, il peut rester comme figé en l'air, à plusieurs dizaines de mètres du sol.", "indice": "Je reste figé en l'air pour repérer les serpents", "mystere": "Un oiseau chasseur de serpents, qui file en Afrique quand ils se cachent"},
"hiver|Massif central|Rousserolle effarvatte": {"retenir": "part pour l'Afrique, au sud du Sahara", "etonnant": "Elle apprend à se méfier du coucou : après avoir vu ses voisines l'attaquer, elle l'attaque davantage chez elle.", "indice": "J'apprends de mes voisines à me méfier du coucou", "mystere": "Un oiseau des roseaux qui passe l'hiver au sud du Sahara"},
"hiver|Massif central|Pie-grièche à tête rousse": {"retenir": "part passer l'hiver en Afrique, au Sahel", "etonnant": "Elle dépend beaucoup du bétail : les petits scarabées des bouses forment une bonne part de ses repas.", "indice": "Je mange les scarabées qui vivent dans les bouses", "mystere": "Un oiseau lié au bétail, qui passe l'hiver en Afrique"},
"hiver|Massif central|Guêpier d'Europe": {"retenir": "part pour l'Afrique tropicale", "etonnant": "Il arrive qu'un jeune guêpier, souvent un proche parent, aide un couple à construire le nid et nourrir ses petits.", "indice": "Jeune, j'aide parfois un couple à nourrir ses petits", "mystere": "Un oiseau multicolore, chasseur d'abeilles, qui rejoint l'Afrique tropicale"},
"hiver|Massif central|Hirondelle de rivage": {"retenir": "part pour l'Afrique, au sud du Sahara", "etonnant": "Quand les jeunes savent voler, leurs parents les retrouvent à la voix parmi tous les autres.", "indice": "Je retrouve mes jeunes à la voix parmi les autres", "mystere": "Un oiseau qui niche dans un terrier et passe l'hiver en Afrique"},
"hiver|Massif central|Petit gravelot": {"retenir": "s'envole vers l'Afrique, au sud du Sahara", "etonnant": "Il tapote parfois le sable ou la vase d'une patte pour faire bouger les petits animaux cachés.", "indice": "Je tapote le sable d'une patte pour débusquer mes proies", "mystere": "Un oiseau à l'œil cerclé de jaune, qui passe l'hiver en Afrique"},
"hiver|Massif central|Loriot d'Europe": {"retenir": "part pour l'Afrique dès le début de septembre", "etonnant": "En plus de son chant flûté, il pousse un cri rauque et éraillé qui ressemble à un miaulement.", "indice": "Mon cri rauque ressemble à un miaulement", "mystere": "Un oiseau jaune d'or au cri de chat, qui passe l'hiver en Afrique"},
"hiver|Massif central|Rossignol philomèle": {"retenir": "quitte la région en août pour l'Afrique", "etonnant": "Le chant de nuit vient surtout des mâles encore célibataires ; une fois en couple, ils cessent de chanter la nuit.", "indice": "Célibataire, je chante la nuit ; en couple, je me tais", "mystere": "Un oiseau qui chante la nuit au printemps et part en Afrique dès août"},
"hiver|Massif central|Martinet noir": {"retenir": "part pour l'Afrique dès le mois d'août", "etonnant": "Après la saison des nids, certains martinets restent en vol dix mois d'affilée, sans jamais se poser, jusqu'au printemps suivant.", "indice": "Je peux voler dix mois sans jamais me poser", "mystere": "Un oiseau qui peut voler dix mois d'affilée et file en Afrique en août"},
"hiver|Massif central|Huppe fasciée": {"retenir": "part passer l'hiver au Sahel", "etonnant": "Avant de les avaler, elle frappe souvent ses plus grosses proies contre le sol ou une pierre.", "indice": "Je frappe mes grosses proies contre une pierre", "mystere": "Un oiseau à crête rousse et long bec courbé, parti au Sahel l'hiver"},
"hiver|Massif central|Pie-grièche écorcheur": {"retenir": "part pour l'est et le sud de l'Afrique", "etonnant": "Partie de l'ouest de l'Europe, elle rejoint le sud de l'Afrique par un grand détour via le sud-est de l'Europe.", "indice": "Je fais un grand détour pour rejoindre l'Afrique", "mystere": "Un oiseau masqué qui gagne le sud de l'Afrique par un grand détour"},
"hiver|Massif central|Hirondelle de fenêtre": {"retenir": "quitte la région pour tout l'hiver", "etonnant": "Pour bâtir son nid, le couple rapporte environ un millier de becquées de boue.", "indice": "Mon nid demande un millier de becquées de boue", "mystere": "Un oiseau maçon, qui bâtit en boue et disparaît tout l'hiver"},
"hiver|Massif central|Pipit rousseline": {"retenir": "quitte la région pour l'hiver", "etonnant": "Le jeune, couvert de stries et de taches sombres, ressemble à d'autres grands pipits : on le confond facilement avec eux.", "indice": "Jeune, je suis couvert de stries et de taches sombres", "mystere": "Un oiseau couleur sable qui marche dressé et s'en va l'hiver"},
"hiver|Massif central|Pouillot siffleur": {"retenir": "rejoint l'Afrique tropicale pour l'hiver", "etonnant": "Il évite souvent de s'installer là où les petits rongeurs abondent, signe de danger pour son nid.", "indice": "J'évite les endroits où les rongeurs abondent", "mystere": "Un oiseau des vieilles hêtraies, à gorge jaune, parti en Afrique tropicale"},
"hiver|Massif central|Gobemouche noir": {"retenir": "part pour l'Afrique, au sud du Sahara", "etonnant": "Avec le réchauffement, les chenilles abondent plus tôt : là où il revient trop tard d'Afrique, il a fortement décliné.", "indice": "Je décline là où je reviens trop tard d'Afrique", "mystere": "Un oiseau des nichoirs qui revient parfois trop tard d'Afrique"},
"hiver|Massif central|Gorgebleue à miroir": {"retenir": "part pour l'Espagne ou l'Afrique", "etonnant": "La bavette bleue du mâle renvoie aussi des ultraviolets, invisibles pour nous : les femelles en tiennent compte pour choisir.", "indice": "Ma bavette renvoie des ultraviolets, invisibles pour vous", "mystere": "Un oiseau à bavette azur qui passe l'hiver en Espagne ou en Afrique"},
"hiver|Massif central|Engoulevent d'Europe": {"retenir": "part pour l'Afrique à l'automne, après la pleine lune", "etonnant": "En automne, il part en migration en général une dizaine de jours après la pleine lune.", "indice": "Je pars une dizaine de jours après la pleine lune", "mystere": "Un oiseau du crépuscule qui règle son départ sur la pleine lune"},
"hiver|Massif central|Hirondelle rustique": {"retenir": "part passer l'hiver en Afrique", "etonnant": "Avant de migrer, les hirondelles peuvent dormir par milliers dans les roselières.", "indice": "Avant le départ, nous dormons par milliers dans les roseaux", "mystere": "Un oiseau à gorge rouge brique qui revient d'Afrique nicher au même endroit"},
"hiver|Massif central|Coucou gris": {"retenir": "rejoint l'Afrique tropicale dès le mois d'août", "etonnant": "Seul dans le nid, le jeune coucou crie si vite qu'il sonne comme une nichée entière : ses parents adoptifs le nourrissent pour plusieurs.", "indice": "Seul au nid, je crie comme une nichée entière", "mystere": "Un oiseau élevé par d'autres, qui file en Afrique tropicale dès août"},
"hiver|Massif central|Faucon hobereau": {"retenir": "part en septembre et ne revient qu'en avril", "etonnant": "Il mange souvent les libellules en plein vol, en les passant de ses serres à son bec.", "indice": "Je mange les libellules en plein vol, sans me poser", "mystere": "Un oiseau de proie aux longues ailes pointues, qui chasse hirondelles et libellules"},
"hiver|Massif central|Tarier des prés": {"retenir": "part passer l'hiver en Afrique", "etonnant": "En Afrique, où il passe l'hiver, chacun défend un petit territoire et revient souvent au même endroit l'hiver suivant.", "indice": "En Afrique, je retrouve souvent le même coin chaque hiver", "mystere": "Un oiseau au sourcil clair, fidèle à son coin d'Afrique chaque hiver"},
"hiver|Massif central|Traquet motteux": {"retenir": "s'envole pour l'Afrique avant l'hiver", "etonnant": "Certains traquets motteux nichent en Alaska et hivernent en Afrique de l'Est : plus de 13 000 km.", "indice": "Certains des miens volent plus de 13 000 km", "mystere": "Un oiseau dont certains relient l'Alaska à l'Afrique, plus de 13 000 km"},
"hiver|Massif central|Pipit des arbres": {"retenir": "part pour l'Afrique dès septembre", "etonnant": "Le coucou gris pond parfois dans son nid : le couple de pipits élève alors le jeune coucou à la place de ses propres petits.", "indice": "J'élève parfois un jeune coucou à la place des miens", "mystere": "Un oiseau strié qui élève parfois un coucou, puis s'envole vers l'Afrique"},
"hiver|Massif central|Rougequeue à front blanc": {"retenir": "part passer l'hiver au sud du Sahara", "etonnant": "Pour séduire, le mâle montre à la femelle des trous possibles pour le nid, en se posant à l'entrée.", "indice": "Pour séduire, je montre des trous où faire le nid", "mystere": "Un oiseau à poitrine orange qui traverse le Sahara pour passer l'hiver"},
"hiver|Massif central|Pouillot de Bonelli": {"retenir": "migre jusqu'en Afrique pour l'hiver", "etonnant": "Un proche cousin de l'est lui ressemble presque trait pour trait : on les distingue surtout à leur cri.", "indice": "Mon cri me distingue surtout de mon cousin de l'est", "mystere": "Un oiseau au sosie presque parfait, qui migre jusqu'en Afrique"},
"hiver|Massif central|Rollier d'Europe": {"retenir": "part pour l'Afrique, au sud du Sahara", "etonnant": "Les fils électriques et les poteaux lui servent très souvent de perchoir : il y guette les gros insectes avant de fondre sur eux.", "indice": "Je guette les gros insectes depuis les fils électriques", "mystere": "Un oiseau turquoise perché sur les fils, parti en Afrique pour l'hiver"},
"hiver|Massif central|Bondrée apivore": {"retenir": "part passer l'hiver en Afrique, au sud du Sahara", "etonnant": "Pour son premier voyage vers l'Afrique, le jeune part après ses parents et trouve seul sa route.", "indice": "Jeune, je trouve seul ma route vers l'Afrique", "mystere": "Un oiseau de proie mangeur de larves de guêpes, qui passe l'hiver en Afrique"},
"hiver|Massif central|Monticole de roche": {"retenir": "part pour l'Afrique tropicale en septembre", "etonnant": "Dans sa longue mélodie flûtée, le mâle glisse souvent quelques imitations d'autres oiseaux.", "indice": "Je glisse des imitations dans ma longue mélodie flûtée", "mystere": "Un oiseau bleu-gris et orange des pentes ensoleillées, parti en Afrique tropicale"},
"hiver|Massif central|Martinet à ventre blanc": {"retenir": "passe l'hiver en Afrique, au sud du Sahara", "etonnant": "Par temps froid et pluvieux, quand les parents trouvent peu d'insectes, les petits au nid font baisser leur température pour économiser leur énergie.", "indice": "Petit, je baisse ma température quand les insectes manquent", "mystere": "Un oiseau des falaises qui chasse très haut et passe l'hiver en Afrique"},
"hiver|Massif central|Pouillot fitis": {"retenir": "passe l'hiver en Afrique, où il change de plumes", "etonnant": "Il change toutes ses plumes deux fois par an : en Europe après la nidification, puis en Afrique en hiver.", "indice": "Je change toutes mes plumes deux fois par an", "mystere": "Un oiseau qui renouvelle tout son plumage en Afrique, au cœur de l'hiver"},
"hiver|Massif central|Fauvette des jardins": {"retenir": "part pour l'hiver en traversant le Sahara", "etonnant": "Pendant la traversée du Sahara, sans manger, son tube digestif rétrécit : il perd plus d'un tiers de son poids.", "indice": "Mon tube digestif rétrécit quand je traverse le Sahara", "mystere": "Un oiseau brun tout uni qui traverse le Sahara sans manger"},
"hiver|Massif central|Fauvette grisette": {"retenir": "s'en va à l'automne, jusqu'au printemps", "etonnant": "Au printemps, le mâle monte au-dessus de son buisson en chantant sans arrêt, puis s'y laisse retomber.", "indice": "Je monte au-dessus de mon buisson en chantant", "mystere": "Un oiseau à gorge claire, qui chante en vol et s'en va l'hiver"},
"hiver|Massif central|Truite fario": {"retenir": "reste active dans l'eau froide des rivières", "etonnant": "Elle aime l'eau entre 4 et 19 °C ; à 25 °C plusieurs jours, l'eau devient trop chaude pour elle.", "indice": "Au-delà de 25 °C, l'eau devient trop chaude pour moi", "mystere": "Un poisson à points rouges qui préfère l'eau froide à l'eau tiède"},
"hiver|Massif central|Chabot": {"retenir": "reste actif la nuit, entre les pierres du fond", "etonnant": "Mauvais nageur, il ne peut pas remonter une petite chute d'eau d'à peine 20 cm de haut.", "indice": "Une chute d'eau de 20 cm suffit à m'arrêter", "mystere": "Un poisson à grosse tête, mauvais nageur, actif la nuit même en hiver"},
"hiver|Massif central|Ombre commun": {"retenir": "reste actif dans les rivières fraîches et courantes", "etonnant": "Fraîchement sorti de l'eau, il dégagerait une légère odeur de thym : c'est d'ailleurs ce que signifie son nom scientifique.", "indice": "Sorti de l'eau, je sentirais légèrement le thym", "mystere": "Un poisson à grande nageoire dorsale qui sentirait le thym"},
"hiver|Massif central|Carpe commune": {"retenir": "passe l'hiver au fond, en eau profonde", "etonnant": "Elle n'a aucune dent dans la bouche : ses dents sont au fond de sa gorge, où elles broient sa nourriture.", "indice": "Mes dents sont cachées au fond de ma gorge", "mystere": "Un poisson à quatre barbillons qui passe l'hiver au fond, en eau profonde"},
"hiver|Massif central|Tanche": {"retenir": "passe l'hiver enfouie dans la vase", "etonnant": "Elle supporte très bien les eaux pauvres en oxygène, là où beaucoup d'autres poissons s'asphyxient.", "indice": "Je supporte les eaux pauvres en oxygène", "mystere": "Un poisson gluant, vert doré, qui passe l'hiver enfoui dans la vase"},
"hiver|Massif central|Perche soleil": {"retenir": "passe l'hiver au ralenti, sans quitter son plan d'eau", "etonnant": "En grandissant, elle se met à manger des escargots : de puissants muscles de sa gorge lui permettent d'en briser la coquille.", "indice": "Les muscles de ma gorge brisent la coquille des escargots", "mystere": "Un poisson venu d'Amérique du Nord, qui casse les coquilles d'escargots"},
"hiver|Massif central|Saumon atlantique": {"retenir": "reste actif : il pond en rivière de novembre à janvier", "etonnant": "Quand il quitte la mer pour remonter sa rivière natale, il cesse complètement de manger jusqu'à la ponte finie.", "indice": "Je cesse de manger en remontant ma rivière natale", "mystere": "Un poisson venu de la mer pour pondre en rivière en plein hiver"},
"hiver|Massif central|Aigle royal": {"retenir": "reste sur son territoire et chasse toute l'année", "etonnant": "Le jeune aigle porte de grandes taches blanches sous les ailes et sur la queue ; elles s'estompent peu à peu jusque vers cinq ans.", "indice": "Jeune, je porte des taches blanches sous les ailes", "mystere": "Un oiseau de proie qui chasse le lièvre en montagne, été comme hiver"},
"hiver|Massif central|Chouette hulotte": {"retenir": "reste dans sa forêt et chasse la nuit", "etonnant": "En Finlande, les hulottes grises supportent mieux les hivers enneigés que les brunes ; avec des hivers plus doux, les brunes deviennent plus nombreuses.", "indice": "En Finlande, mes sœurs grises supportent mieux la neige", "mystere": "Un rapace nocturne qui reste dans sa forêt tout l'hiver"},
"hiver|Massif central|Faucon pèlerin": {"retenir": "reste ici et chasse les oiseaux en vol", "etonnant": "En ville, il lui arrive de chasser la nuit, en profitant de l'éclairage des rues.", "indice": "En ville, je chasse parfois à la lumière des rues", "mystere": "Un oiseau de proie qui attrape pigeons et canards en plein vol"},
"hiver|Massif central|Grand corbeau": {"retenir": "reste ici et mange de tout", "etonnant": "Le jeune qui trouve une carcasse appelle bruyamment d'autres jeunes : en bande, ils ne peuvent plus guère être chassés par le couple du territoire.", "indice": "Jeune, j'appelle les autres devant une carcasse", "mystere": "Un oiseau tout noir qui mange de tout et reste là l'hiver"},
"hiver|Massif central|Pic noir": {"retenir": "reste en forêt et cherche fourmis et larves", "etonnant": "Il creuse des loges à l'entrée ovale, d'environ 12 cm sur 9 : aucun autre pic d'Europe n'en fait de pareilles.", "indice": "Je creuse des loges à l'entrée ovale", "mystere": "Un oiseau des forêts qui cherche fourmis et larves toute l'année"},
"hiver|Massif central|Accenteur alpin": {"retenir": "descend dans les vallées et se met aux graines", "etonnant": "Chez l'accenteur alpin, la femelle chante aussi : son chant sert à attirer les mâles.", "indice": "L'hiver, je descends dans les vallées manger des graines", "mystere": "Un oiseau des sommets qui descend dans les vallées quand vient l'hiver"},
"hiver|Massif central|Cincle plongeur": {"retenir": "reste sur son torrent et pêche sous l'eau", "etonnant": "Le mâle et la femelle chantent tous les deux, presque toute l'année, même en hiver.", "indice": "Je marche sous l'eau pour pêcher des larves", "mystere": "Un oiseau qui marche sous l'eau des torrents, été comme hiver"},
"hiver|Massif central|Cassenoix moucheté": {"retenir": "reste ici et vit de ses cachettes de graines", "etonnant": "En hiver, il retrouve près de 8 cachettes de graines sur 10, même enfouies sous un mètre de neige.", "indice": "Je retrouve 8 de mes cachettes sur 10", "mystere": "Un oiseau de montagne qui retrouve ses cachettes sous un mètre de neige"},
"hiver|Massif central|Grand-duc d'Europe": {"retenir": "reste sur son territoire et chasse la nuit", "etonnant": "À chaque « bouhou », il gonfle une tache blanche sur sa gorge, bien visible à l'aube et au crépuscule.", "indice": "Je gonfle une tache blanche à chaque « bouhou »", "mystere": "Un oiseau de nuit qui chasse jusqu'au lièvre, hiver compris"},
"hiver|Massif central|Chevêchette d'Europe": {"retenir": "reste ici et fait des provisions de proies", "etonnant": "Elle fait des provisions : en hiver, elle entrepose ses proies dans des trous d'arbres ; au printemps, sur des branches près du nid.", "indice": "J'entrepose mes proies dans des trous d'arbres", "mystere": "Une toute petite chouette qui fait des provisions pour l'hiver"},
"hiver|Massif central|Buse variable": {"retenir": "reste ici et chasse les campagnols", "etonnant": "Le geai des chênes imite parfois si bien son cri miaulé qu'on croit entendre une buse.", "indice": "Le geai imite mon cri miaulé", "mystere": "Un oiseau de proie au cri miaulé, présent ici toute l'année"},
"hiver|Massif central|Faucon crécerelle": {"retenir": "reste ici et chasse à l'affût, depuis un perchoir", "etonnant": "Le vol sur place lui coûte cher : en hiver, il chasse surtout à l'affût, depuis un perchoir.", "indice": "L'hiver, je chasse à l'affût pour économiser mes forces", "mystere": "Un rapace qui vole sur place et se perche pour économiser ses forces"},
"hiver|Massif central|Pic épeiche": {"retenir": "reste ici et se met aux graines de conifères", "etonnant": "Au printemps, il perce parfois de petits trous en anneau autour d'un tronc, puis revient boire la sève.", "indice": "Au printemps, je perce des trous pour boire la sève", "mystere": "Un oiseau des bois qui passe aux graines de conifères en hiver"},
"hiver|Massif central|Choucas des tours": {"retenir": "reste ici et se réunit en dortoirs bruyants", "etonnant": "En hiver, au dortoir, les choucas crient de plus en plus fort, puis s'envolent ensemble quand le vacarme suffit.", "indice": "Au dortoir, nous crions fort avant de nous envoler ensemble", "mystere": "Un oiseau noir à nuque grise, très bruyant au dortoir en hiver"},
"hiver|Massif central|Élanion blanc": {"retenir": "reste ici et chasse les rongeurs toute l'année", "etonnant": "Il peut nicher en presque toute saison et élever plusieurs nichées dans la même année.", "indice": "Je peux nicher en presque toute saison", "mystere": "Un rapace aux yeux rouges qui peut nicher en presque toute saison"},
"hiver|Massif central|Goéland leucophée": {"retenir": "reste ici et mange de tout", "etonnant": "Autrefois oiseau des îles et des falaises, il niche désormais aussi sur les toits plats des villes.", "indice": "Je niche désormais sur les toits plats des villes", "mystere": "Un oiseau de mer qui niche aussi sur les toits des villes"},
"hiver|Massif central|Perdrix grise": {"retenir": "reste ici et se nourrit au sol", "etonnant": "Les couples se forment surtout entre oiseaux de compagnies différentes, ce qui évite de s'apparier en famille.", "indice": "Je choisis mon partenaire hors de ma famille", "mystere": "Un oiseau des plaines qui vit au sol et ne migre pas"},
"hiver|Massif central|Alouette des champs": {"retenir": "reste ici, en bandes, et mange graines et feuilles", "etonnant": "Les mâles voisins partagent des bouts de chant : ils se reconnaissent ainsi, et tolèrent mieux un voisin qu'un inconnu.", "indice": "L'hiver, je remplace les insectes par des feuilles de céréales", "mystere": "Un oiseau des cultures qui passe l'hiver en bandes"},
"hiver|Massif central|Chevêche d'Athéna": {"retenir": "reste ici et chasse aussi campagnols et petits oiseaux", "etonnant": "Bien qu'elle soit une chouette, il n'est pas rare de la voir en plein jour.", "indice": "Oiseau de nuit, je me montre aussi en plein jour", "mystere": "Une petite chouette qu'on voit souvent en plein jour"},
"hiver|Massif central|Grèbe huppé": {"retenir": "reste sur l'eau et pêche en plongeant", "etonnant": "Au XIXe siècle, ses plumes servaient de fausse fourrure : il a failli disparaître de Grande-Bretagne, ce qui y a lancé la protection des oiseaux.", "indice": "Mes plumes ont servi de fausse fourrure", "mystere": "Un oiseau plongeur qui commence ses parades dès l'hiver"},
"hiver|Massif central|Grande aigrette": {"retenir": "reste ici, rejointe par des oiseaux venus du nord", "etonnant": "Vers 1900, elle a failli disparaître : ses longues plumes nuptiales servaient à décorer les chapeaux des dames.", "indice": "Mes plumes ont décoré les chapeaux des dames", "mystere": "Un oiseau tout blanc des marais, plus nombreux ici en hiver"},
"hiver|Massif central|Foulque macroule": {"retenir": "reste sur l'eau, plus nombreuse encore en hiver", "etonnant": "Ses poussins sont tout noirs, avec une petite tête ébouriffée rouge orangé qui pâlit en grandissant.", "indice": "Mes poussins noirs ont la tête rouge orangé", "mystere": "Un oiseau noir des étangs, plus nombreux encore en hiver"},
"hiver|Massif central|Pic mar": {"retenir": "reste ici et fouille l'écorce des vieux arbres", "etonnant": "Plutôt que de creuser le bois, il fouille les crevasses des écorces rugueuses : il lui faut de vieux arbres.", "indice": "Je fouille les écorces plutôt que de creuser", "mystere": "Un oiseau des vieux chênes qui fouille l'écorce au lieu de creuser"},
"hiver|Massif central|Sittelle torchepot": {"retenir": "reste ici et mange noisettes, faînes et graines", "etonnant": "Quand elle quitte son nid, la femelle cache ses œufs sous l'épaisse couche d'écorce qui le tapisse.", "indice": "Je cache mes œufs sous des morceaux d'écorce", "mystere": "Un oiseau qui descend les troncs tête en bas, présent tout l'hiver"},
"hiver|Massif central|Pigeon ramier": {"retenir": "reste ici et se nourrit de plantes", "etonnant": "Son jabot sert de garde-manger : on y a trouvé plusieurs dizaines de glands avalés par un seul pigeon.", "indice": "Mon jabot peut contenir des dizaines de glands", "mystere": "Un gros oiseau gris dont le jabot sert de garde-manger"},
"hiver|Massif central|Moineau domestique": {"retenir": "reste ici, tout près des humains", "etonnant": "Il vit près des humains depuis l'agriculture, il y a 11 000 ans ; son cousin d'Asie les évite.", "indice": "Je vis près des humains depuis 11 000 ans", "mystere": "Un petit oiseau qui vit près des humains depuis 11 000 ans"},
"hiver|Massif central|Mésange charbonnière": {"retenir": "reste ici et passe aux graines et aux baies", "etonnant": "Par une nuit d'hiver, elle peut perdre environ un dixième de son poids pour rester au chaud.", "indice": "Une nuit d'hiver me coûte un dixième de mon poids", "mystere": "Un oiseau qui peut perdre un dixième de son poids en une nuit"},
"hiver|Massif central|Étourneau sansonnet": {"retenir": "reste ici et vole en grandes nuées", "etonnant": "Dans une nuée, chaque étourneau règle son vol sur six ou sept voisins seulement, et tout le groupe bouge ensemble.", "indice": "Je règle mon vol sur six ou sept voisins", "mystere": "Un oiseau qui vole en nuées serrées pour échapper aux faucons"},
"hiver|Massif central|Tourterelle turque": {"retenir": "reste ici et vient aux mangeoires", "etonnant": "Sa conquête de l'Europe est due aux jeunes, qui s'installent loin de leur naissance ; les adultes bougent peu.", "indice": "Mes jeunes ont conquis l'Europe en s'installant loin", "mystere": "Un oiseau au demi-collier noir, arrivé chez nous vers 1950"},
"hiver|Massif central|Pigeon biset": {"retenir": "reste ici et se nourrit de graines", "etonnant": "Il perçoit les infrasons, des sons très graves que notre oreille ne peut pas entendre.", "indice": "J'entends des sons trop graves pour votre oreille", "mystere": "Un oiseau qui entend des sons trop graves pour notre oreille"},
"hiver|Massif central|Gallinule poule-d'eau": {"retenir": "reste ici et mange de tout", "etonnant": "Les jeunes de la première couvée peuvent aider leurs parents à nourrir leurs frères et sœurs de la couvée suivante.", "indice": "Mes aînés aident à nourrir les plus jeunes", "mystere": "Un oiseau aux très longs doigts dont les aînés nourrissent les cadets"},
"hiver|Massif central|Grèbe castagneux": {"retenir": "reste sur l'eau et pêche en plongeant", "etonnant": "Avant de quitter son nid, il recouvre ses œufs de plantes pour les cacher.", "indice": "Je cache mes œufs sous des plantes", "mystere": "Un petit oiseau plongeur qui porte ses poussins sur son dos"},
"hiver|Massif central|Bruant proyer": {"retenir": "reste ici et se nourrit de graines", "etonnant": "Il vole souvent les pattes pendantes, surtout au printemps, d'un perchoir à l'autre.", "indice": "Je vole souvent les pattes pendantes", "mystere": "Un oiseau brun strié qui vole souvent les pattes pendantes"},
"hiver|Massif central|Troglodyte mignon": {"retenir": "reste ici et se serre contre d'autres par grand froid", "etonnant": "Par grand froid, plus de 60 troglodytes ont déjà été trouvés serrés ensemble dans un seul nichoir.", "indice": "L'hiver, nous nous serrons à soixante dans un nichoir", "mystere": "Un minuscule oiseau qui se serre contre les siens par grand froid"},
"hiver|Massif central|Cygne tuberculé": {"retenir": "reste sur l'eau et broute les plantes du fond", "etonnant": "Au Royaume-Uni, par une vieille tradition, le roi peut réclamer la propriété de tout cygne tuberculé non marqué nageant en eaux libres.", "indice": "Au Royaume-Uni, le roi peut me réclamer", "mystere": "Un grand oiseau au long cou, que le roi britannique peut réclamer"},
"hiver|Massif central|Bruant des roseaux": {"retenir": "reste en partie ici et se nourrit de graines", "etonnant": "En hiver, la tête noire du mâle est en grande partie cachée sous les bords clairs de ses plumes.", "indice": "En hiver, ma tête noire disparaît sous des bords clairs", "mystere": "Un oiseau des marais dont la tête noire se voile en hiver"},
"hiver|Massif central|Grosbec casse-noyaux": {"retenir": "reste ici et mange des graines d'arbres", "etonnant": "Certaines grandes plumes de ses ailes ont un bout de forme étrange, évasé et comme découpé.", "indice": "Certaines plumes de mes ailes ont un bout découpé", "mystere": "Un oiseau trapu au cou épais, amateur de graines d'arbres"},
"hiver|Massif central|Tarin des aulnes": {"retenir": "reste ici et picore les graines des arbres", "etonnant": "Très acrobate, il se suspend souvent la tête en bas, comme une mésange, pour picorer les graines.", "indice": "Je me suspends la tête en bas pour picorer", "mystere": "Un petit oiseau acrobate qui picore les graines la tête en bas"},
"hiver|Massif central|Mouette rieuse": {"retenir": "reste ici et se nourrit de tout", "etonnant": "Elle suit souvent les tracteurs qui labourent, pour attraper les vers et les larves remis au jour.", "indice": "Je suis les tracteurs pour attraper les vers", "mystere": "Un oiseau des étangs et des villes qui suit les tracteurs au labour"},
"hiver|Massif central|Grand cormoran": {"retenir": "reste ici et pêche tout l'hiver", "etonnant": "Sous l'eau, il ne voit pas mieux que nous : il débusque ses proies tout près plutôt que de les poursuivre.", "indice": "Sous l'eau, je ne vois pas mieux que vous", "mystere": "Un oiseau pêcheur qui écarte les ailes pour sécher son plumage"},
"hiver|Massif central|Héron cendré": {"retenir": "reste ici, pêche et chasse dans les prés", "etonnant": "Loin de l'eau, il chasse souvent les campagnols dans les prés.", "indice": "Loin de l'eau, je chasse les campagnols", "mystere": "Un oiseau pêcheur à long cou qui chasse aussi dans les prés"},
"hiver|Massif central|Canard colvert": {"retenir": "reste ici, sur les étangs et les rivières", "etonnant": "Il peut dormir un œil ouvert : une moitié de son cerveau se repose pendant que l'autre veille.", "indice": "Je peux dormir un œil ouvert", "mystere": "Un oiseau d'eau qui dort un œil ouvert"},
"hiver|Massif central|Busard Saint-Martin": {"retenir": "reste ici et chasse au ras du sol", "etonnant": "Certains mâles s'unissent à plusieurs femelles à la fois : c'est rare chez les rapaces.", "indice": "Chez moi, un mâle peut avoir plusieurs femelles", "mystere": "Un rapace au vol lent qui chasse les campagnols au ras du sol"},
"hiver|Massif central|Fauvette pitchou": {"retenir": "reste ici, à l'abri des ajoncs touffus", "etonnant": "Très sensible au froid : après l'hiver 1962-1963, il ne restait qu'une dizaine de couples en Grande-Bretagne.", "indice": "Les ajoncs me nourrissent même sous la neige", "mystere": "Un petit oiseau des landes, très sensible au froid, qui reste pourtant"},
"hiver|Massif central|Effraie des clochers": {"retenir": "reste ici et chasse la nuit, à l'oreille", "etonnant": "Ses plumes ne sont pas imperméables : par forte pluie, elle évite de sortir chasser.", "indice": "Par forte pluie, j'évite de sortir chasser", "mystere": "Un oiseau de nuit au masque blanc en forme de cœur"},
"hiver|Massif central|Pic vert": {"retenir": "reste ici et ajoute des fruits à son menu", "etonnant": "En Angleterre, on disait que son cri moqueur annonçait la pluie : on le surnommait même « l'oiseau de pluie ».", "indice": "On disait que mon cri annonçait la pluie", "mystere": "Un oiseau mangeur de fourmis, dont le cri annoncerait la pluie"},
"hiver|Massif central|Geai des chênes": {"retenir": "reste ici et vit de glands et de noix", "etonnant": "Il s'étale parfois sur une fourmilière : l'acide des fourmis dans ses plumes l'aiderait contre les parasites.", "indice": "Je m'étale parfois sur une fourmilière", "mystere": "Un oiseau de la forêt qui prend des bains de fourmis"},
"hiver|Massif central|Pie bavarde": {"retenir": "reste ici, des campagnes jusqu'aux villes", "etonnant": "Malgré sa réputation de voleuse, la pie n'est pas attirée par les objets brillants : elle s'en méfie.", "indice": "Je me méfie des objets brillants", "mystere": "Un oiseau à très longue queue, accusé à tort d'aimer ce qui brille"},
"hiver|Massif central|Rougegorge familier": {"retenir": "reste ici et chante même en hiver", "etonnant": "En hiver, la femelle chante aussi : mâle et femelle défendent chacun leur propre territoire, ce qui est rare chez nos oiseaux.", "indice": "Chez moi, la femelle chante aussi en hiver", "mystere": "Un oiseau à la poitrine orange qui chante même en plein hiver"},
"hiver|Massif central|Merle noir": {"retenir": "reste ici, dans les bois comme en ville", "etonnant": "En ville, à cause du bruit et des lampadaires, certains merles chantent jusqu'à cinq heures plus tôt.", "indice": "En ville, je chante jusqu'à cinq heures plus tôt", "mystere": "Un oiseau des forêts devenu citadin, au bec orangé chez le mâle"},
"hiver|Massif central|Mésange bleue": {"retenir": "reste ici et vient aux mangeoires", "etonnant": "Dès 1921 en Angleterre, des mésanges, surtout bleues, ont appris à percer les capsules des bouteilles de lait pour boire la crème.", "indice": "J'ai appris à percer les capsules de bouteilles de lait", "mystere": "Un petit oiseau acrobate, tête en bas, fidèle aux mangeoires en hiver"},
"hiver|Massif central|Pinson des arbres": {"retenir": "reste ici et vit surtout de graines", "etonnant": "En Suède, beaucoup de femelles partent au sud en hiver, tandis que les mâles restent sur place.", "indice": "En Suède, nos femelles partent au sud, pas nos mâles", "mystere": "Un oiseau au bec conique, dont le chant a un accent régional"},
"hiver|Massif central|Bruant zizi": {"retenir": "reste ici, à deux pas de son nid", "etonnant": "Très casanier, il passe souvent l'hiver à moins de 2 km de l'endroit où il a niché.", "indice": "Je passe l'hiver tout près de mon nid", "mystere": "Un oiseau très casanier, qui passe l'hiver près de son nid"},
"hiver|Massif central|Vautour moine": {"retenir": "reste ici et cherche des charognes", "etonnant": "Le couple réutilise et agrandit son nid d'année en année : il peut finir par mesurer près de 2 mètres de large.", "indice": "Mon nid peut atteindre 2 mètres de large", "mystere": "Un oiseau aux très grandes ailes, dont le nid atteint 2 mètres"},
"hiver|Massif central|Autour des palombes": {"retenir": "reste ici et chasse en forêt", "etonnant": "Réputé farouche, ce rapace forestier s'est installé dans de grandes villes comme Berlin, où il niche très densément.", "indice": "Réputé farouche, je niche pourtant dans de grandes villes", "mystere": "Un rapace des forêts, aux ailes courtes, qui poursuit pigeons et corneilles"},
"hiver|Massif central|Épervier d'Europe": {"retenir": "reste ici et chasse les petits oiseaux", "etonnant": "Ses yeux changent avec l'âge : jaune pâle chez le jeune, puis orange, et même rouge chez certains vieux mâles.", "indice": "Mes yeux passent du jaune à l'orange avec l'âge", "mystere": "Un petit rapace à longue queue, chasseur de mésanges et de moineaux"},
"hiver|Massif central|Chouette de Tengmalm": {"retenir": "reste ici et chasse à l'oreille", "etonnant": "Son crâne est nettement asymétrique : ses deux oreilles décalées l'aident à repérer au son une proie, même cachée sous la neige.", "indice": "Mon crâne est asymétrique, mes oreilles sont décalées", "mystere": "Un oiseau de nuit des forêts froides, qui chasse à l'oreille"},
"hiver|Massif central|Hibou moyen-duc": {"retenir": "reste ici et dort en groupe le jour", "etonnant": "En hiver, ils dorment souvent en groupe le jour, parfois une dizaine ou plus dans les mêmes arbres.", "indice": "L'hiver, nous dormons en groupe le jour", "mystere": "Un oiseau de nuit qui, dérangé, se déguise en branche cassée"},
"hiver|Massif central|Pie-grièche grise": {"retenir": "reste ici et guette les campagnols", "etonnant": "Elle sait faire du sur-place en battant des ailes, immobile dans le ciel, pour guetter une proie au sol.", "indice": "Je fais du sur-place en vol pour guetter", "mystere": "Un oiseau masqué qui empale ses proies et sait voler sur place"},
"hiver|Massif central|Pipit farlouse": {"retenir": "reste en partie ici et change de menu", "etonnant": "Au printemps, il s'élève brusquement dans le ciel puis redescend en voletant comme un petit parachute : c'est sa parade.", "indice": "Je redescends du ciel comme un petit parachute", "mystere": "Un petit oiseau brun rayé qui parade en parachute au printemps"},
"hiver|Massif central|Bruant jaune": {"retenir": "reste le plus souvent ici, près des haies", "etonnant": "En Nouvelle-Zélande, où on l'a emmené au XIXe siècle, il chante des dialectes semblant disparus de Grande-Bretagne.", "indice": "En Nouvelle-Zélande, je chante des dialectes semblant disparus de Grande-Bretagne", "mystere": "Un oiseau à tête dorée, dont le chant a ses dialectes"},
"hiver|Massif central|Grive draine": {"retenir": "reste ici et défend ses baies de gui", "etonnant": "En hiver, elle défend farouchement un arbre chargé de baies ou une touffe de gui contre les autres oiseaux.", "indice": "L'hiver, je défends ma touffe de gui", "mystere": "Un oiseau qui défend farouchement sa touffe de gui tout l'hiver"},
"hiver|Massif central|Pic épeichette": {"retenir": "reste ici et fouille l'écorce", "etonnant": "Chez ce petit pic, le mâle creuse l'essentiel de la loge et nourrit davantage les petits.", "indice": "Chez moi, le mâle creuse l'essentiel de la loge", "mystere": "Un oiseau de la taille d'un moineau, au tambourinage très rapide"},
"hiver|Massif central|Mésange huppée": {"retenir": "reste ici ou descend dans les vallées", "etonnant": "C'est surtout la femelle qui creuse elle-même la cavité du nid, dans du bois mort ou pourri.", "indice": "Femelle, je creuse moi-même mon nid dans le bois", "mystere": "Un petit oiseau des pins, à crête pointue, mangeur de graines en hiver"},
"hiver|Massif central|Mésange boréale": {"retenir": "reste ici grâce à ses graines cachées", "etonnant": "Les longues nuits d'hiver, elle laisse baisser la température de son corps pour économiser de l'énergie.", "indice": "Les nuits d'hiver, je laisse baisser ma température", "mystere": "Un petit oiseau qui refroidit son corps pendant les longues nuits d'hiver"},
"hiver|Massif central|Mésange nonnette": {"retenir": "reste ici et retrouve ses graines cachées", "etonnant": "La zone de son cerveau qui mémorise les lieux est plus grande que chez la mésange bleue, qui ne cache pas de graines.", "indice": "Mon cerveau mémorise très bien les lieux", "mystere": "Un petit oiseau à la mémoire des lieux étonnante, qui cache des graines"},
"hiver|Massif central|Accenteur mouchet": {"retenir": "reste en partie ici, caché près du sol", "etonnant": "Une femelle vit parfois avec deux mâles ; chacun aide à nourrir les petits s'il a pu s'accoupler avec elle.", "indice": "Chez moi, une femelle vit parfois avec deux mâles", "mystere": "Un petit oiseau brun rayé, discret, aux œufs d'un bleu vif"},
"hiver|Massif central|Corneille noire": {"retenir": "reste ici, à la campagne comme en ville", "etonnant": "Au Japon, certaines posent des noix sur la route pour que les voitures cassent la coquille.", "indice": "Au Japon, je fais casser mes noix par les voitures", "mystere": "Un oiseau sombre et malin, qui fait casser ses noix par les voitures"},
"hiver|Massif central|Verdier d'Europe": {"retenir": "reste le plus souvent ici et décortique des graines", "etonnant": "Avec les mûres, il presse le fruit dans son bec, jette la pulpe et ne garde que les graines.", "indice": "Des mûres, je ne garde que les graines", "mystere": "Un oiseau olive au gros bec, qui jette la pulpe des mûres"},
"hiver|Massif central|Moineau friquet": {"retenir": "reste le plus souvent ici, dans les campagnes", "etonnant": "Il installe parfois son nid dans les parois des grands nids de branches d'autres oiseaux, comme les cigognes blanches.", "indice": "Je niche parfois dans la paroi d'un nid de cigogne", "mystere": "Un petit oiseau des campagnes qui loge parfois chez les cigognes"},
"hiver|Massif central|Perdrix rouge": {"retenir": "reste ici et se nourrit de plantes", "etonnant": "La femelle pond parfois dans deux nids différents : le mâle couve l'un pendant qu'elle couve l'autre.", "indice": "Je ponds parfois dans deux nids à la fois", "mystere": "Un oiseau fait pour courir, dont le mâle couve son propre nid"},
"hiver|Massif central|Bouvreuil pivoine": {"retenir": "reste ici et mange graines et bourgeons", "etonnant": "Il se nourrit beaucoup de graines de frêne, et choisit les arbres aux graines les plus grasses.", "indice": "Je choisis les frênes aux graines les plus grasses", "mystere": "Un oiseau discret au bec épais, amateur de graines de frêne"},
"hiver|Massif central|Mésange noire": {"retenir": "reste ici grâce à ses caches de graines", "etonnant": "En hiver, ses globules rouges produisent plus de chaleur qu'en automne, ce qui l'aide à rester au chaud.", "indice": "En hiver, mes globules rouges produisent plus de chaleur", "mystere": "Un petit oiseau des conifères dont le sang chauffe davantage en hiver"},
"hiver|Massif central|Roitelet huppé": {"retenir": "reste ici et dort serré contre ses voisins", "etonnant": "Autrefois, on croyait qu'il traversait la mer du Nord caché sur le dos des bécasses, d'où son surnom anglais de « pilote des bécasses ».", "indice": "Je passe mes nuits serré contre mes voisins", "mystere": "Un oiseau minuscule qui passe les nuits d'hiver blotti contre ses voisins"},
"hiver|Massif central|Grimpereau des bois": {"retenir": "reste ici ou descend plus bas en montagne", "etonnant": "Il ne descend pas les troncs la tête en bas : il s'envole au pied de l'arbre voisin.", "indice": "Je ne descends jamais un tronc la tête en bas", "mystere": "Un petit oiseau couleur d'écorce qui monte les troncs en spirale"},
"hiver|Massif central|Grimpereau des jardins": {"retenir": "reste ici et ajoute des graines à son menu", "etonnant": "Par grand froid, plusieurs individus passent parfois la nuit ensemble dans le même abri, serrés les uns contre les autres.", "indice": "Par grand froid, nous dormons serrés dans le même abri", "mystere": "Un petit oiseau couleur d'écorce, au bec courbé, qui dort en groupe"},
"hiver|Massif central|Corbeau freux": {"retenir": "reste ici et sonde la terre du bec", "etonnant": "Dans la colonie, certains construisent leur nid en chipant des brindilles dans les nids de leurs voisins.", "indice": "Je chipe parfois des brindilles dans le nid des voisins", "mystere": "Un oiseau sombre à la face nue, qui vole les brindilles des voisins"},
"hiver|Massif central|Chamois": {"retenir": "reste en montagne, en pelage d'hiver presque noir", "etonnant": "Son sang est bien plus riche en globules rouges que le nôtre : un atout pour l'effort en montagne, où l'air manque d'oxygène.", "indice": "Mon sang est très riche en globules rouges", "mystere": "Un mammifère de montagne qui devient presque noir pour l'hiver"},
"hiver|Massif central|Cerf élaphe": {"retenir": "reste en forêt, en pelage d'hiver gris-brun", "etonnant": "Au printemps et en été, ses bois repoussent très vite : jusqu'à environ 2 cm par jour.", "indice": "Mes bois repoussent jusqu'à 2 cm par jour", "mystere": "Un mammifère dont les bois repoussent jusqu'à 2 cm par jour"},
"hiver|Massif central|Chevreuil": {"retenir": "reste ici et refait ses bois en plein hiver", "etonnant": "Le mâle perd ses bois à la fin de l'automne et les refait pousser en plein hiver, en une centaine de jours.", "indice": "Je refais pousser mes bois en plein hiver", "mystere": "Un mammifère dont le mâle refait ses bois en plein hiver"},
"hiver|Massif central|Hermine": {"retenir": "reste ici et devient blanche pour l'hiver", "etonnant": "Même quand son pelage devient blanc l'hiver, le bout de sa queue reste noir.", "indice": "Mon pelage blanchit, sauf le bout de ma queue", "mystere": "Un mammifère qui devient blanc pur en hiver, sauf le bout de la queue"},
"hiver|Massif central|Écureuil roux": {"retenir": "reste ici et puise dans ses réserves", "etonnant": "Il coince des champignons dans les branches pour les faire sécher, en réserve pour l'hiver.", "indice": "Je fais sécher des champignons dans les branches", "mystere": "Un mammifère qui fait sécher des champignons dans les arbres pour l'hiver"},
"hiver|Massif central|Renard roux": {"retenir": "reste ici, sous un pelage plus dense", "etonnant": "Quand la nourriture abonde, il cache ses restes pour plus tard, et retrouve très bien ses cachettes.", "indice": "Je cache mes restes et je retrouve mes cachettes", "mystere": "Un mammifère qui cache ses restes pour les jours difficiles"},
"hiver|Massif central|Loup gris": {"retenir": "reste ici et chasse en pelage d'hiver plus épais", "etonnant": "En hurlant en chœur avec des notes qui changent sans cesse, un simple couple de loups peut sembler former une meute bien plus grande.", "indice": "À deux, nous hurlons comme une meute entière", "mystere": "Un mammifère dont le couple, en hurlant, semble former une meute"},
"hiver|Massif central|Martre des pins": {"retenir": "reste ici et retrouve la nourriture mise de côté", "etonnant": "Elle met de côté une partie de sa nourriture en été et en automne, pour la retrouver plus tard.", "indice": "Je mets de la nourriture de côté dès l'été", "mystere": "Un mammifère des arbres qui garde des provisions pour la mauvaise saison"},
"hiver|Massif central|Loutre d'Europe": {"retenir": "reste ici et pêche toute l'année", "etonnant": "Contrairement à beaucoup d'animaux, la loutre peut avoir ses petits à n'importe quel moment de l'année.", "indice": "Mes petits peuvent naître à n'importe quelle saison", "mystere": "Un mammifère pêcheur dont les petits naissent à n'importe quelle saison"},
"hiver|Massif central|Sanglier": {"retenir": "reste ici et fouille le sol de son groin", "etonnant": "Avant le rut, le mâle se forge une épaisse « armure » sous la peau des épaules et des flancs.", "indice": "Je me forge une armure sous la peau des épaules", "mystere": "Un mammifère qui retourne le sol de son groin, hiver comme été"},
"hiver|Massif central|Fouine": {"retenir": "reste ici et loge dans les granges et les greniers", "etonnant": "Accouplée en été, la femelle garde ses œufs fécondés « en pause » : les petits naissent au printemps suivant.", "indice": "Mes petits attendent le printemps suivant pour naître", "mystere": "Un mammifère nocturne qui loge volontiers dans les granges et les greniers"},
"hiver|Massif central|Belette": {"retenir": "reste ici et chasse jusque dans les galeries", "etonnant": "La belette est le plus petit carnivore du monde, dans le groupe des chats, renards et loups.", "indice": "Je suis le plus petit carnivore du monde", "mystere": "Un mammifère assez fin pour se glisser dans les galeries des campagnols"},
"hiver|Massif central|Castor d'Europe": {"retenir": "reste ici et ronge écorces et branches", "etonnant": "À chaque patte arrière, un doigt porte une griffe dédoublée qui lui sert de peigne pour sa fourrure.", "indice": "Une de mes griffes me sert de peigne", "mystere": "Un mammifère bâtisseur de huttes, qui se peigne avec une griffe dédoublée"},
"hiver|Massif central|Vison d'Amérique": {"retenir": "reste sur place, sous une fourrure d'hiver dense", "etonnant": "L'œuf fécondé attend avant de se fixer : les petits naissent entre 40 et 75 jours après l'accouplement.", "indice": "Mes petits naissent 40 à 75 jours après l'accouplement", "mystere": "Un mammifère venu d'outre-Atlantique, à la fourrure d'hiver très dense"},
"hiver|Massif central|Rat musqué": {"retenir": "reste sur place et vit sous la glace", "etonnant": "En hiver, il pousse des plantes par des trous de la glace : ces petits abris lui servent à respirer.", "indice": "Je pousse des plantes par les trous de la glace", "mystere": "Un mammifère qui se fait des abris pour respirer à travers la glace"},
"hiver|Massif central|Campagnol des champs": {"retenir": "reste actif, autour de son nid sous terre", "etonnant": "Le jour, il sort environ toutes les deux heures ; le matin, ses voisins sortent souvent en même temps.", "indice": "Le jour, je sors environ toutes les deux heures", "mystere": "Un rongeur en colonie, dont le nid est caché sous terre"},
"hiver|Massif central|Mulot sylvestre": {"retenir": "reste ici, près de ses réserves de graines", "etonnant": "Il profite des champs au printemps et en été, puis se replie vers les haies et les bois.", "indice": "Après l'été, je me replie vers les haies", "mystere": "Un rongeur qui stocke des graines au fond de ses galeries"},
"hiver|Massif central|Rat des moissons": {"retenir": "reste ici, sous une fourrure plus épaisse et plus longue", "etonnant": "Pour bâtir son nid, il tresse des feuilles encore vivantes, fendues en fines lanières avec ses dents.", "indice": "Je tresse mon nid avec des feuilles encore vivantes", "mystere": "Un rongeur minuscule qui tresse son nid en boule dans les herbes"},
"hiver|Massif central|Chat forestier": {"retenir": "reste ici, sous une fourrure plus épaisse", "etonnant": "Il évite les régions où plus de 20 cm de neige restent au sol plus de 100 jours par an.", "indice": "J'évite les régions où la neige reste trop longtemps", "mystere": "Un mammifère qui évite les régions trop longtemps couvertes de neige"},
"hiver|Massif central|Ragondin": {"retenir": "reste actif, mais supporte mal les hivers rigoureux", "etonnant": "Il supporte mal les hivers rigoureux : sa queue peut geler, et beaucoup en meurent.", "indice": "Ma queue peut geler lors des hivers rigoureux", "mystere": "Un mammifère venu d'Amérique du Sud, que les grands froids éprouvent"},
"hiver|Massif central|Lapin de garenne": {"retenir": "reste ici, à l'abri de son terrier", "etonnant": "En broutant, il freine l'avancée des arbustes et garde certaines pelouses rases et ouvertes.", "indice": "En broutant, je garde les pelouses rases et ouvertes", "mystere": "Un mammifère qui vit en colonie dans un réseau de terriers"},
"hiver|Massif central|Putois d'Europe": {"retenir": "reste ici et se rapproche des bâtiments agricoles", "etonnant": "Le furet, gardé comme animal de compagnie, descend très probablement du putois, domestiqué par l'humain.", "indice": "Le furet descend très probablement de moi", "mystere": "Un mammifère au masque sombre, qui se rapproche des fermes en hiver"},
"hiver|Massif central|Genette commune": {"retenir": "reste ici et chasse les petits rongeurs la nuit", "etonnant": "Chaque genette possède plusieurs gîtes de repos pour la journée, qu'elle réutilise tour à tour.", "indice": "J'ai plusieurs gîtes, que j'utilise tour à tour", "mystere": "Un mammifère à longue queue annelée, venu d'Afrique du Nord"},
"hiver|Massif central|Crossope aquatique": {"retenir": "reste active et chasse sous l'eau toute l'année", "etonnant": "En se faufilant dans l'entrée étroite de son terrier, elle s'essore : sa fourrure ressort presque sèche.", "indice": "Je m'essore en entrant dans mon terrier", "mystere": "Un mammifère à salive venimeuse, argenté de bulles quand il plonge"},
"hiver|Massif central|Taupe d'Europe": {"retenir": "reste active sous terre, dans ses galeries", "etonnant": "Elle peut creuser jusqu'à 20 mètres de galerie en une seule journée.", "indice": "Je creuse jusqu'à 20 mètres de galerie par jour", "mystere": "Un mammifère qui vit sous terre et n'hiberne pourtant pas"},
"hiver|Massif central|Campagnol terrestre": {"retenir": "reste actif dans ses galeries, parmi les racines", "etonnant": "Il creuse ses galeries surtout avec ses dents : ses incisives du haut pointent nettement vers l'avant.", "indice": "Je creuse mes galeries surtout avec mes dents", "mystere": "Un rongeur qui creuse avec ses dents et mange racines et bulbes"},
"hiver|Massif central|Campagnol agreste": {"retenir": "reste actif, sous un pelage d'hiver dense", "etonnant": "Quand il broute beaucoup, les herbes accumulent de la silice, qui les rend moins nourrissantes pour lui.", "indice": "Les herbes que je broute trop se chargent de silice", "mystere": "Un rongeur au pelage ébouriffé, qui ronge l'écorce en hiver"},
"hiver|Massif central|Campagnol souterrain": {"retenir": "reste actif dans ses galeries, parmi les racines", "etonnant": "Malgré son nom, il se déplace aussi en surface, de préférence à l'abri d'une végétation dense.", "indice": "Malgré mon nom, je circule aussi en surface", "mystere": "Un rongeur aux yeux minuscules, qui vit de racines"},
"hiver|Massif central|Musaraigne musette": {"retenir": "reste ici et partage son nid en hiver", "etonnant": "Pour quitter le nid, les petits suivent leur mère en « caravane », chacun tenant la queue du précédent.", "indice": "Mes petits me suivent en caravane, queue après queue", "mystere": "Un mammifère au museau pointu dont les petits marchent en caravane"},
"hiver|Massif central|Musaraigne pygmée": {"retenir": "reste active et mange toutes les deux ou trois heures", "etonnant": "Elle doit manger toutes les deux ou trois heures, et avale chaque jour plus que son poids en petits animaux.", "indice": "Je mange chaque jour plus que mon propre poids", "mystere": "Un mammifère minuscule qui doit manger toutes les deux ou trois heures"},
"hiver|Massif central|Crocidure leucode": {"retenir": "reste ici et se réfugie parfois dans les bâtiments", "etonnant": "En hiver, elle se réfugie parfois dans les bâtiments, jusque dans les maisons.", "indice": "L'hiver, j'entre parfois jusque dans les maisons", "mystere": "Un mammifère au ventre blanc qui entre parfois dans les maisons l'hiver"},
"hiver|Massif central|Souris grise": {"retenir": "reste sur place, près des habitations humaines", "etonnant": "Près d'une femelle, le mâle chante une suite de notes variées, en ultrasons, trop aiguës pour nos oreilles.", "indice": "Mâle, je chante en ultrasons, trop aigus pour vous", "mystere": "Un rongeur dont le mâle chante en ultrasons"},
"hiver|Massif central|Rat noir": {"retenir": "reste ici, à l'abri dans les bâtiments", "etonnant": "Sa queue fine est plus longue que son corps : un bon indice pour le reconnaître.", "indice": "Ma queue fine est plus longue que mon corps", "mystere": "Un rongeur grimpeur à la queue plus longue que le corps"},
"hiver|Massif central|Surmulot": {"retenir": "reste ici, surtout en ville et dans les égouts", "etonnant": "Pendant son sommeil, son cerveau « rejoue » les trajets qu'il a parcourus éveillé.", "indice": "En dormant, mon cerveau rejoue mes trajets", "mystere": "Un rongeur dont le cerveau rejoue ses trajets pendant son sommeil"},
"hiver|Massif central|Campagnol roussâtre": {"retenir": "reste actif et circule sous la neige", "etonnant": "Quand il neige, il creuse des tunnels sous la neige pour continuer à circuler bien à l'abri.", "indice": "Je creuse des tunnels sous la neige", "mystere": "Un rongeur qui creuse des tunnels sous la neige"},
"hiver|Massif central|Mulot à collier": {"retenir": "reste ici et se serre contre d'autres en hiver", "etonnant": "Après une année riche en glands ou faînes, il peut faire des petits en plein hiver : ses effectifs explosent.", "indice": "Après une année à glands, j'ai des petits en hiver", "mystere": "Un rongeur grimpeur qui peut avoir des petits en plein hiver"},
"hiver|Massif central|Thomise variable": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Elle change de couleur lentement : environ six jours du jaune au blanc, jusqu'à 25 jours du blanc au jaune.", "indice": "Je mets des jours à passer du jaune au blanc", "mystere": "Une araignée qui prend lentement la couleur de sa fleur"},
"hiver|Massif central|Pisaure admirable": {"retenir": "passe l'hiver jeune, cachée au ras du sol", "etonnant": "Elle passe l'hiver jeune, à moitié grandie, cachée au ras du sol dans l'herbe.", "indice": "Je passe l'hiver jeune, à moitié grandie", "mystere": "Une araignée qui passe l'hiver à moitié grandie, au ras du sol"},
"hiver|Massif central|Gammare": {"retenir": "reste actif toute l'année dans l'eau douce", "etonnant": "Avant l'accouplement, le mâle tient une femelle et nage avec elle plusieurs jours, en attendant qu'elle soit prête.", "indice": "Mâle, je nage des jours accroché à une femelle", "mystere": "Un crustacé d'eau douce qui se nourrit de feuilles mortes"},
"hiver|Massif central|Aselle": {"retenir": "reste actif dans les eaux calmes", "etonnant": "Dans certaines grottes d'Europe, des aselles de la même espèce vivent toutes pâles, avec des yeux très réduits.", "indice": "Dans certaines grottes, je vis tout pâle", "mystere": "Un crustacé aplati qui vit de débris au fond des mares"},
"hiver|Massif central|Cloporte des murs": {"retenir": "reste actif sous les pierres et le bois mort", "etonnant": "Contrairement au cloporte commun, il est incapable de se rouler complètement en boule.", "indice": "Je suis incapable de me rouler complètement en boule", "mystere": "Un crustacé qui vit sous les pierres et ne se roule pas en boule"},
"hiver|Massif central|Escargot de Bourgogne": {"retenir": "s'enfouit sous terre et ferme sa coquille", "etonnant": "Pour passer l'hiver, il peut s'enfouir jusqu'à 30 cm sous terre avant de fermer sa coquille.", "indice": "Je ferme ma coquille d'un couvercle calcaire", "mystere": "Un mollusque qui s'enfouit jusqu'à 30 cm sous terre pour l'hiver"},
"hiver|Massif central|Mangore petite-bouteille": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Les Anglais l'appellent « araignée batte de cricket » : ils voient une batte là où les Français voient une petite bouteille, sur son abdomen.", "indice": "Les Anglais voient une batte de cricket sur mon abdomen", "mystere": "Une araignée à la toile très serrée, adulte tôt dans la saison"},
"hiver|Massif central|Marmotte des Alpes": {"retenir": "hiberne six mois en famille, au fond du terrier", "etonnant": "En hiver, toute la famille hiberne dans le même terrier : les autres membres aident à le réchauffer, ce qui aide les marmottons à survivre.", "indice": "Ma famille réchauffe le terrier où dorment les plus jeunes", "mystere": "Un mammifère qui dort six mois en famille, d'octobre à mars"},
"hiver|Massif central|Grand rhinolophe": {"retenir": "hiberne de novembre à avril dans son gîte", "etonnant": "Il émet ses ultrasons par son nez en forme de fer à cheval, et non par la bouche.", "indice": "J'émets mes ultrasons par le nez, pas par la bouche", "mystere": "Une chauve-souris au nez en fer à cheval qui dort de novembre à avril"},
"hiver|Massif central|Loir gris": {"retenir": "hiberne sept mois dans un nid creusé sous terre", "etonnant": "Les années sans faînes, il peut hiberner onze mois d'affilée, dès le début de l'été.", "indice": "Sans faînes, je peux dormir onze mois d'affilée", "mystere": "Un rongeur qui s'enterre pour dormir sept mois, d'octobre à avril"},
"hiver|Massif central|Lérot": {"retenir": "hiberne tout l'hiver, bien à l'abri", "etonnant": "De tous les loirs, c'est le plus amateur de viande : insectes, petits animaux, œufs d'oiseaux.", "indice": "Parmi les loirs, je suis le plus amateur de viande", "mystere": "Un petit rongeur amateur de viande, endormi tout l'hiver"},
"hiver|Massif central|Hérisson d'Europe": {"retenir": "hiberne dans un nid de feuilles, et en change parfois", "etonnant": "Pendant son hibernation, son corps peut se refroidir d'au moins 20 °C.", "indice": "Endormi, mon corps se refroidit d'au moins 20 °C", "mystere": "Un mammifère à piquants qui s'endort dans un nid de feuilles"},
"hiver|Massif central|Noctule commune": {"retenir": "hiberne dès novembre dans un arbre creux ou un bâtiment", "etonnant": "En hiver, plusieurs centaines peuvent dormir serrées dans un même gîte, parfois un seul vieux platane.", "indice": "L'hiver, nous dormons à plusieurs centaines dans un vieux platane", "mystere": "Une chauve-souris qui dort l'hiver par centaines dans un arbre creux"},
"hiver|Massif central|Murin de Daubenton": {"retenir": "hiberne de septembre à avril en grotte ou en cave", "etonnant": "Il chasse en rase-mottes, à quelques centimètres seulement de la surface de l'eau.", "indice": "Je chasse à quelques centimètres de la surface de l'eau", "mystere": "Une chauve-souris qui chasse au ras de l'eau et dort jusqu'en avril"},
"hiver|Massif central|Noctule de Leisler": {"retenir": "hiberne à l'abri, surtout dans des bâtiments", "etonnant": "Elle chasse souvent autour des lampadaires, où se rassemblent les insectes attirés par la lumière.", "indice": "Je chasse souvent autour des lampadaires", "mystere": "Une chauve-souris aux bras velus qui chasse autour des lampadaires"},
"hiver|Massif central|Pipistrelle pygmée": {"retenir": "hiberne dans un bâtiment, une cheminée ou un arbre creux", "etonnant": "Ses colonies de mise bas, grandes et bruyantes, réunissent souvent plusieurs centaines de chauves-souris dans un même gîte.", "indice": "Mes colonies bruyantes réunissent des centaines de chauves-souris", "mystere": "Une chauve-souris aux colonies très bruyantes, endormie tout l'hiver"},
"hiver|Massif central|Murin à oreilles échancrées": {"retenir": "hiberne dans une grotte, une carrière ou une grande cave", "etonnant": "Il n'est pas rare que ses colonies élèvent leurs petits en compagnie d'une autre chauve-souris, le grand rhinolophe.", "indice": "J'élève souvent mes petits en compagnie du grand rhinolophe", "mystere": "Une chauve-souris qui cueille les araignées dans leur toile, endormie l'hiver"},
"hiver|Massif central|Oreillard gris": {"retenir": "hiberne dans une grotte ou une cave, à 2-9 °C", "etonnant": "Très casanier, il passe souvent l'hiver à quelques kilomètres à peine de son gîte d'été.", "indice": "Casanier, je dors l'hiver tout près de mon gîte d'été", "mystere": "Une chauve-souris casanière qui dort l'hiver dans une cave fraîche"},
"hiver|Massif central|Murin de Natterer": {"retenir": "hiberne glissé dans une fente de grotte ou de cave", "etonnant": "En hiver, il dort souvent couché sur le dos ou sur le côté, glissé dans une fente.", "indice": "L'hiver, je dors souvent couché sur le dos", "mystere": "Une chauve-souris qui dort l'hiver couchée sur le dos, dans une fente"},
"hiver|Massif central|Pipistrelle de Nathusius": {"retenir": "hiberne à l'abri, parfois dans un tas de bois", "etonnant": "En hiver, elle se cache parfois dans des tas de bois de chauffage, près des maisons.", "indice": "L'hiver, je me cache parfois dans un tas de bois", "mystere": "Une chauve-souris voyageuse qui dort parfois dans le bois de chauffage"},
"hiver|Massif central|Murin à moustaches": {"retenir": "hiberne dans une grotte, une mine ou une cave", "etonnant": "Pour se déplacer, il suit souvent les haies et les lisières, comme des chemins.", "indice": "Je suis les haies et les lisières comme des chemins", "mystere": "Une chauve-souris au poil ébouriffé qui dort l'hiver dans une grotte"},
"hiver|Massif central|Sérotine bicolore": {"retenir": "hiberne seule, d'octobre à mars, dans une fissure", "etonnant": "En fin d'automne, le mâle chante en volant devant les falaises ou les grands immeubles : ses cris s'entendent à l'oreille nue.", "indice": "Chez moi, le mâle chante en vol devant les falaises", "mystere": "Une chauve-souris au dos givré d'argent, qui dort seule l'hiver"},
"hiver|Massif central|Muscardin": {"retenir": "hiberne sept mois dans un nid posé par terre", "etonnant": "Il vit dans les branches et descend rarement au sol, sauf pour hiberner, dans un nid posé par terre.", "indice": "Je ne descends guère des branches, sauf pour dormir l'hiver", "mystere": "Un rongeur des branches qui descend dormir sept mois par terre"},
"hiver|Massif central|Pipistrelle commune": {"retenir": "hiberne environ cinq mois, de novembre à mars", "etonnant": "Elle peut se glisser dans une fente de moins d'un centimètre.", "indice": "Je me glisse dans une fente de moins d'un centimètre", "mystere": "Une chauve-souris qui se glisse dans une fente d'un centimètre"},
"hiver|Massif central|Petit rhinolophe": {"retenir": "hiberne suspendu dans une cavité humide, enveloppé dans ses ailes", "etonnant": "Pour rentrer dans son gîte, il a besoin d'une entrée assez large : il y pénètre en plein vol.", "indice": "J'entre dans mon gîte en plein vol", "mystere": "Une chauve-souris qui dort l'hiver suspendue, enveloppée dans ses ailes"},
"hiver|Massif central|Sérotine commune": {"retenir": "hiberne d'octobre à mars, surtout dans les bâtiments", "etonnant": "En hiver, on la trouve très rarement : ses cachettes d'hiver restent mal connues.", "indice": "Mes cachettes d'hiver restent mal connues", "mystere": "Une chauve-souris dont on connaît mal les cachettes d'hiver"},
"hiver|Massif central|Sérotine de Nilsson": {"retenir": "hiberne d'octobre à avril dans une fissure ou une grotte", "etonnant": "Elle élève ses petits jusqu'en Norvège arctique, où la nuit ne tombe plus en été.", "indice": "J'élève mes petits jusqu'en Norvège arctique", "mystere": "Une chauve-souris qui vit jusqu'en Norvège arctique et dort tout l'hiver"},
"hiver|Massif central|Murin de Bechstein": {"retenir": "hiberne jusqu'en mars dans une grotte ou une cave humide", "etonnant": "Les femelles passent souvent toute leur vie dans la colonie où elles sont nées.", "indice": "Mes femelles restent toute leur vie dans leur colonie natale", "mystere": "Une chauve-souris des vieilles forêts qui dort l'hiver dans une cave humide"},
"hiver|Massif central|Pipistrelle de Kuhl": {"retenir": "hiberne dans un bâtiment ou une fissure de rocher", "etonnant": "Depuis 1980, sa zone de présence en Europe s'est fortement agrandie, probablement grâce à des hivers plus doux.", "indice": "Les hivers plus doux m'ont sans doute aidée à m'étendre", "mystere": "Une chauve-souris au liseré blanc qui gagne du terrain depuis 1980"},
"hiver|Massif central|Grand murin": {"retenir": "hiberne de fin octobre à fin mars dans une grotte", "etonnant": "Pour trouver les carabes, il compte moins sur ses ultrasons que sur son ouïe : il écoute leurs pas.", "indice": "J'écoute les pas des carabes pour les trouver", "mystere": "Une chauve-souris qui écoute marcher les carabes et dort tout l'hiver"},
"hiver|Massif central|Barbastelle d'Europe": {"retenir": "hiberne environ quatre mois dans un gîte froid", "etonnant": "Peu frileuse, elle hiberne dans des gîtes froids et variés : grottes, tunnels, caves ou simples arbres creux.", "indice": "Peu frileuse, je dors l'hiver dans des gîtes froids", "mystere": "Une chauve-souris peu frileuse qui dort quatre mois dans un gîte froid"},
"hiver|Massif central|Oreillard roux": {"retenir": "hiberne de l'automne à mars en grotte ou arbre creux", "etonnant": "Il emporte parfois ses grosses proies sur un perchoir : un tas d'ailes de papillons au sol trahit sa présence.", "indice": "Un tas d'ailes de papillons au sol trahit ma présence", "mystere": "Une chauve-souris qui laisse des ailes de papillons sous son perchoir"},
"hiver|Massif central|Grenouille rousse": {"retenir": "passe l'hiver au ralenti, parfois dans la vase d'une mare", "etonnant": "Elle passe parfois l'hiver au fond des mares, dans la vase, et peut même bouger sous la glace.", "indice": "L'hiver, je peux bouger sous la glace d'une mare", "mystere": "Un amphibien qui peut bouger sous la glace et pond dès janvier"},
"hiver|Massif central|Triton alpestre": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "En haute montagne, il peut vivre jusqu'à 20 ans et ne devient adulte que vers 9 à 11 ans.", "indice": "En haute montagne, je deviens adulte vers 9 ans", "mystere": "Un amphibien de montagne qui peut vivre jusqu'à vingt ans"},
"hiver|Massif central|Sonneur à ventre jaune": {"retenir": "disparaît d'octobre à avril, à l'abri, au ralenti", "etonnant": "Le mâle n'a pas de sac vocal pour amplifier sa voix : il chante un petit « hou… hou… » très doux.", "indice": "Sans sac vocal, je chante un « hou… hou… » très doux", "mystere": "Un amphibien au chant très doux, invisible d'octobre à avril"},
"hiver|Massif central|Salamandre tachetée": {"retenir": "reste cachée tout l'hiver, au ralenti", "etonnant": "Ses larves naissent avec déjà quatre pattes et des branchies en plumeau.", "indice": "Mes larves naissent avec quatre pattes et des branchies", "mystere": "Un amphibien noir et luisant, à la peau toxique, caché l'hiver"},
"hiver|Massif central|Alyte accoucheur": {"retenir": "s'abrite l'hiver ; ses têtards peuvent rester dans l'eau", "etonnant": "Ses têtards peuvent passer l'hiver dans l'eau et ne se transformer qu'au printemps.", "indice": "Mes têtards peuvent passer l'hiver dans l'eau", "mystere": "Un amphibien dont le mâle porte les œufs autour de ses pattes"},
"hiver|Massif central|Crapaud calamite": {"retenir": "passe l'hiver caché, au ralenti", "etonnant": "Ses têtards grandissent dans des flaques peu profondes et supportent une eau très chaude, parfois plus de 30 °C.", "indice": "Mes têtards supportent une eau à plus de 30 °C", "mystere": "Un amphibien qui court au lieu de sauter, caché tout l'hiver"},
"hiver|Massif central|Triton palmé": {"retenir": "s'abrite l'hiver ; ses larves restent parfois dans la mare", "etonnant": "Dans les mares froides, ses larves passent souvent l'hiver dans l'eau et ne se transforment que l'année suivante.", "indice": "Mes larves attendent parfois l'année suivante pour se transformer", "mystere": "Un amphibien des mares acides, au filament au bout de la queue"},
"hiver|Massif central|Vipère aspic": {"retenir": "passe l'hiver à l'abri, de novembre à février", "etonnant": "Mettre bas l'épuise : la femelle n'a souvent pas de petits chaque année, le temps de refaire ses réserves.", "indice": "Mettre bas m'épuise : je n'ai pas de petits chaque année", "mystere": "Un serpent à venin qui cherche 30 °C au soleil et dort l'hiver"},
"hiver|Massif central|Orvet fragile": {"retenir": "passe l'hiver sous terre, souvent à plusieurs", "etonnant": "En hiver, plusieurs orvets partagent souvent le même abri sous terre.", "indice": "L'hiver, nous partageons souvent à plusieurs le même abri", "mystere": "Un lézard sans pattes qui partage son abri d'hiver sous terre"},
"hiver|Massif central|Couleuvre verte et jaune": {"retenir": "passe l'hiver cachée, au ralenti", "etonnant": "Les jeunes sont grisâtres, sans taches jaunes sur le corps : ils prennent leurs couleurs d'adulte vers quatre ans.", "indice": "Je ne prends mes couleurs d'adulte que vers quatre ans", "mystere": "Un serpent amateur de bains de soleil, qui grimpe et nage"},
"hiver|Massif central|Vipère péliade": {"retenir": "passe l'hiver dans un gîte, de novembre à février", "etonnant": "C'est l'un des reptiles qui vivent le plus au nord : on la trouve jusqu'au cercle polaire arctique.", "indice": "On me trouve jusqu'au cercle polaire arctique", "mystere": "Un serpent au zigzag sombre, présent jusqu'au cercle polaire arctique"},
"hiver|Massif central|Coronelle lisse": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Pour se chauffer, elle reste souvent à couvert : enroulée dans la bruyère ou sous une pierre.", "indice": "Je me chauffe enroulée dans la bruyère", "mystere": "Un serpent discret qui enserre ses proies dans ses anneaux"},
"hiver|Massif central|Lézard vivipare": {"retenir": "passe l'hiver dans un abri, et résiste au gel", "etonnant": "C'est le lézard qui vit le plus au nord du monde, jusqu'au-delà du cercle polaire en Scandinavie.", "indice": "Aucun de mes cousins ne vit aussi au nord", "mystere": "Un reptile qui résiste au gel et vit jusqu'au cercle polaire"},
"hiver|Massif central|Lézard vert occidental": {"retenir": "reste caché tout l'hiver, au ralenti", "etonnant": "En plus des insectes, il mange parfois des fruits sucrés et juteux.", "indice": "Outre les insectes, je mange parfois des fruits sucrés", "mystere": "Un reptile à gorge bleue au printemps, caché tout l'hiver"},
"hiver|Massif central|Couleuvre helvétique": {"retenir": "passe l'hiver sous terre, d'octobre à avril", "etonnant": "La femelle pond volontiers dans un tas de compost ou de fumier : la chaleur de la décomposition couve ses œufs.", "indice": "La chaleur du compost couve mes œufs à ma place", "mystere": "Un serpent nageur qui fait le mort et dort sous terre l'hiver"},
"hiver|Massif central|Couleuvre d'Esculape": {"retenir": "disparaît d'octobre à avril, endormie à l'abri", "etonnant": "Les écailles de son ventre forment une petite arête de chaque côté, qui l'aide à grimper aux arbres.", "indice": "Les arêtes de mon ventre m'aident à grimper aux arbres", "mystere": "Un très long serpent qui grimpe aux arbres et dort l'hiver"},
"hiver|Massif central|Tortue de Floride": {"retenir": "passe l'hiver au fond de l'eau, au ralenti", "etonnant": "Nés tard dans la saison, ses petits restent souvent tout l'hiver dans le nid et sortent au printemps.", "indice": "Mes petits nés tard passent souvent l'hiver dans le nid", "mystere": "Un reptile à carapace venu d'Amérique, qui passe l'hiver sous l'eau"},
"hiver|Massif central|Couleuvre vipérine": {"retenir": "passe l'hiver à l'abri, d'octobre à mars", "etonnant": "Excellente nageuse, elle peut rester jusqu'à un quart d'heure sous l'eau sans remonter respirer.", "indice": "Je reste un quart d'heure sous l'eau sans respirer", "mystere": "Un serpent pêcheur qui tient un quart d'heure sous l'eau"},
"hiver|Massif central|Lézard des souches": {"retenir": "passe l'hiver à l'abri ; les mâles ressortent les premiers", "etonnant": "Au printemps, les mâles sortent d'hibernation avant les femelles.", "indice": "Chez moi, les mâles se réveillent avant les femelles", "mystere": "Un reptile trapu dont les mâles se réveillent les premiers au printemps"},
"hiver|Massif central|Grenouille rieuse": {"retenir": "passe l'hiver enfouie dans la vase, au fond de l'eau", "etonnant": "Pour passer l'hiver, elle s'enfouit souvent dans la vase au fond de l'eau, et non à terre.", "indice": "Je passe l'hiver dans la vase, pas à terre", "mystere": "Un amphibien venu de l'Est qui s'enfouit dans la vase l'hiver"},
"hiver|Massif central|Grenouille agile": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Elle peut faire des bonds jusqu'à 2 mètres de long.", "indice": "Je peux faire des bonds de 2 mètres de long", "mystere": "Un amphibien capable de bonds de 2 mètres, caché tout l'hiver"},
"hiver|Massif central|Grenouille verte": {"retenir": "disparaît de novembre à février, au ralenti", "etonnant": "Elle attrape parfois des libellules, en bondissant sur elles quand elles passent ou se posent à sa portée.", "indice": "J'attrape parfois des libellules en bondissant sur elles", "mystere": "Un amphibien qui bondit sur les libellules, puis disparaît l'hiver"},
"hiver|Massif central|Rainette verte": {"retenir": "reste cachée de novembre à février, au ralenti", "etonnant": "Malgré sa petite taille, son chant est si puissant qu'on peut l'entendre à plus d'un kilomètre.", "indice": "Mon chant s'entend à plus d'un kilomètre", "mystere": "Un amphibien à ventouses dont le chant porte à un kilomètre"},
"hiver|Massif central|Triton crêté": {"retenir": "se met à l'abri pour l'hiver, au ralenti", "etonnant": "Ses larves nagent librement en pleine eau, au lieu de rester cachées dans les plantes comme celles des petits tritons.", "indice": "Mes larves nagent en pleine eau, sans se cacher", "mystere": "Un amphibien à peau toxique dont les larves nagent en pleine eau"},
"hiver|Massif central|Lézard ocellé": {"retenir": "reste inactif tout l'hiver, à l'abri", "etonnant": "C'est le plus grand lézard de France.", "indice": "Je suis le plus grand de ma famille en France", "mystere": "Un reptile de plus de 70 cm, à taches bleues sur les flancs"},
"hiver|Massif central|Machaon": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Pour butiner, il se pose à peine et continue de battre des ailes.", "indice": "Je butine sans cesser de battre des ailes", "mystere": "Un papillon jaune et noir qui butine sans cesser de battre des ailes"},
"hiver|Massif central|Fourmi rousse des bois": {"retenir": "passe l'hiver au ralenti, à l'abri de sa fourmilière", "etonnant": "Au printemps, les ouvrières se massent au soleil sur le dôme, puis rapporteraient cette chaleur dans le nid.", "indice": "Au printemps, je me chauffe au soleil sur mon dôme", "mystere": "Un insecte en colonie qui attend le printemps sous son dôme"},
"hiver|Massif central|Coccinelle à sept points": {"retenir": "s'abrite en petit groupe sous une pierre", "etonnant": "Elle peut dévorer jusqu'à une centaine de pucerons en une seule journée.", "indice": "Je dévore jusqu'à cent pucerons par jour", "mystere": "Un insecte rouge qui passe l'hiver serré contre d'autres, sous une pierre"},
"hiver|Massif central|Aeschne bleue": {"retenir": "passe l'hiver en œuf, dans le bois pourri des berges", "etonnant": "Elle pond dans le bois pourri ou la mousse des berges ; ses œufs y passent l'hiver.", "indice": "Mes œufs passent l'hiver dans le bois pourri", "mystere": "Une libellule curieuse dont les œufs passent l'hiver dans la mousse"},
"hiver|Massif central|Carabe doré": {"retenir": "se met à l'abri sous une pierre ou la mousse", "etonnant": "Bien qu'il ne puisse pas voler, il grimpe parfois aux arbres pour y chercher des proies.", "indice": "Je ne vole pas, mais je grimpe aux arbres", "mystere": "Un insecte vert métallique, chasseur de limaces, incapable de voler"},
"hiver|Massif central|Lucane cerf-volant": {"retenir": "passe plusieurs hivers en larve, dans le bois mort", "etonnant": "Sous terre, ses larves frottent leurs pattes l'une contre l'autre pour produire de petits sons.", "indice": "Ma larve produit de petits sons en frottant ses pattes", "mystere": "Un insecte géant dont la larve grandit des années dans le bois mort"},
"hiver|Massif central|Cétoine dorée": {"retenir": "reste souvent dans sa coque de terre jusqu'au printemps", "etonnant": "Devenue adulte dès la fin de l'été, elle reste souvent dans sa coque pour l'hiver et sort au printemps.", "indice": "Déjà adulte, j'attends le printemps dans ma coque", "mystere": "Un insecte vert métallique qui passe l'hiver enfermé dans une coque de terre"},
"hiver|Massif central|Ver luisant": {"retenir": "passe l'hiver en larve, dans le sol", "etonnant": "Même ses œufs et ses larves brillent, mais bien plus faiblement que la femelle adulte.", "indice": "Même mes œufs brillent un peu", "mystere": "Un insecte dont la femelle s'allume le soir pour attirer un mâle"},
"hiver|Massif central|Petite tortue": {"retenir": "passe l'hiver en papillon adulte, à l'abri", "etonnant": "Pour pondre, la femelle choisit de jeunes pousses d'orties, au soleil mais à l'abri du vent.", "indice": "Je ponds sur de jeunes orties, au soleil", "mystere": "Un papillon orange qui traverse l'hiver à l'état adulte"},
"hiver|Massif central|Cordulégastre annelé": {"retenir": "passe plusieurs hivers en larve, enfouie dans le sable", "etonnant": "Pour pondre, la femelle vole presque debout au-dessus du ruisseau et pique le bout de son corps dans le fond.", "indice": "Ma femelle pond en piquant le fond du ruisseau", "mystere": "Une libellule noire et jaune dont la larve vit enfouie dans le sable"},
"hiver|Massif central|Abeille mellifère": {"retenir": "passe l'hiver éveillée, serrée contre les autres dans la ruche", "etonnant": "Ses ouvrières d'hiver vivent environ six mois, contre six semaines l'été.", "indice": "Mes ouvrières d'hiver vivent six mois", "mystere": "Un insecte dont les ouvrières d'hiver vivent six mois"},
"hiver|Massif central|Cuivré des marais": {"retenir": "passe l'hiver en chenille, dans une feuille sèche d'oseille", "etonnant": "Pour coloniser de nouveaux marais, il peut parcourir jusqu'à 20 km ; les femelles vagabondent souvent loin.", "indice": "Je peux parcourir 20 km pour m'installer ailleurs", "mystere": "Un papillon orange dont la chenille passe l'hiver dans une feuille sèche"},
"hiver|Massif central|Processionnaire du pin": {"retenir": "reste active en chenille, dans un nid de soie", "etonnant": "L'hiver, ses chenilles sortent manger la nuit, si le nid a chauffé à 9 °C et s'il ne gèle pas.", "indice": "L'hiver, je sors manger la nuit s'il ne gèle pas", "mystere": "Un papillon dont les chenilles passent l'hiver dans un nid de soie"},
"hiver|Massif central|Cordulie à corps fin": {"retenir": "passe l'hiver en larve, sous l'eau, entre les racines", "etonnant": "Sa larve vit cachée dans les débris coincés entre les racines des arbres de la berge, sous l'eau.", "indice": "Ma larve se cache entre les racines, sous l'eau", "mystere": "Une libellule aux yeux verts dont la larve vit entre les racines"},
"hiver|Massif central|Fourmilion": {"retenir": "passe l'hiver en larve, au ralenti", "etonnant": "Quand une proie tente de remonter, la larve lui lance du sable d'un coup de tête : le petit éboulement la fait redescendre.", "indice": "Ma larve lance du sable sur ses proies", "mystere": "Un insecte dont la larve creuse un piège en entonnoir dans le sable"},
"hiver|Massif central|Flambé": {"retenir": "passe l'hiver en chrysalide brune, cachée près du sol", "etonnant": "Sa chrysalide d'été est verte, accrochée à la plante ; celle qui passe l'hiver est brune, cachée près du sol.", "indice": "Ma chrysalide d'hiver est brune, celle d'été verte", "mystere": "Un papillon à longues queues qui passe l'hiver en chrysalide brune"},
"hiver|Massif central|Demi-deuil": {"retenir": "passe l'hiver en jeune chenille, à jeun dans l'herbe", "etonnant": "À peine éclose, sa chenille ne mange rien : cachée au fond de l'herbe, elle passe l'hiver à jeun.", "indice": "Ma chenille passe tout l'hiver sans manger", "mystere": "Un papillon noir et blanc dont la chenille passe l'hiver à jeun"},
"hiver|Massif central|Aurore": {"retenir": "attend le printemps à l'abri, au ralenti", "etonnant": "Après sa ponte, la femelle laisse sur la plante une odeur qui dissuade les autres femelles d'y pondre.", "indice": "Après ma ponte, je laisse une odeur sur la plante", "mystere": "Un papillon blanc et orange qu'on voit surtout au printemps"},
"hiver|Massif central|Frelon européen": {"retenir": "passe l'hiver à l'abri, au ralenti", "etonnant": "Par nuit douce, il peut continuer à voler et chasser, et se laisse attirer par les lumières.", "indice": "Par nuit douce, je continue à chasser", "mystere": "Une très grande guêpe qui chasse aussi par nuit douce"},
"hiver|Massif central|Frelon asiatique": {"retenir": "vit au ralenti, à l'abri, jusqu'au printemps", "etonnant": "D'après leurs gènes, les frelons asiatiques d'Europe descendent de très peu de reines, peut-être d'une seule.", "indice": "En Europe, nous descendons peut-être d'une seule reine", "mystere": "Un insecte venu de Chine, qui guette les abeilles devant les ruches"},
"hiver|Massif central|Anax empereur": {"retenir": "passe l'hiver en larve, sous l'eau des étangs", "etonnant": "C'est surtout la nuit que sa larve sort de l'eau et se transforme en libellule adulte.", "indice": "Ma larve sort de l'eau surtout la nuit", "mystere": "Une très grande libellule dont la larve passe l'hiver sous l'eau"},
"hiver|Massif central|Cuivré commun": {"retenir": "traverse l'hiver à l'abri, au ralenti", "etonnant": "Sa chenille ronge le dessous des feuilles d'oseille sans percer le dessus : il reste de petites « fenêtres » transparentes.", "indice": "Ma chenille laisse de petites « fenêtres » dans les feuilles", "mystere": "Un papillon dont la chenille découpe des « fenêtres » dans les feuilles d'oseille"},
"hiver|Massif central|Tircis": {"retenir": "passe l'hiver en chenille ou en chrysalide", "etonnant": "Selon la date de ponte, il passe l'hiver soit en chenille, soit en chrysalide : c'est rare chez les papillons.", "indice": "Je passe l'hiver en chenille ou en chrysalide", "mystere": "Un papillon des forêts qui passe l'hiver sous deux formes possibles"},
"hiver|Massif central|Azuré de la bugrane": {"retenir": "attend le printemps à l'abri, au ralenti", "etonnant": "La nuit, il dort perché en haut des herbes, souvent en petit groupe, jusqu'à 4 ou 5.", "indice": "Je dors en haut des herbes, en petit groupe", "mystere": "Un papillon bleu-violet qui dort perché en haut des herbes"},
"hiver|Massif central|Sylvain azuré": {"retenir": "passe l'hiver en chenille, dans une feuille enroulée", "etonnant": "Sa chenille passe l'hiver dans un petit abri fait d'une feuille de chèvrefeuille enroulée et desséchée.", "indice": "Ma chenille passe l'hiver dans une feuille enroulée", "mystere": "Un papillon à reflets bleus dont la chenille dort dans une feuille"},
"hiver|Massif central|Crocothémis écarlate": {"retenir": "passe l'hiver au ralenti, à l'abri", "etonnant": "Par été chaud, il peut passer de l'œuf à la libellule adulte en deux à trois mois seulement.", "indice": "Par été chaud, je grandis en deux à trois mois", "mystere": "Une libellule dont le mâle est tout rouge vif, sans noir"},
"hiver|Massif central|Amaryllis": {"retenir": "passe l'hiver en chenille, au ralenti", "etonnant": "En anglais, on l'appelle « gardien de barrière » : le mâle patrouille le long des haies et des chemins, souvent près des barrières.", "indice": "En anglais, on m'appelle « gardien de barrière »", "mystere": "Un papillon orange dont la chenille traverse l'hiver"},
"hiver|Massif central|Piéride de la rave": {"retenir": "traverse l'hiver à l'abri, au ralenti", "etonnant": "Arrivée par accident au Québec vers 1860, elle a conquis toute l'Amérique du Nord en quelques dizaines d'années.", "indice": "J'ai conquis l'Amérique du Nord en quelques dizaines d'années", "mystere": "Un papillon dont la chenille verte se cache sur les nervures des feuilles"},
"hiver|Massif central|Petit Sylvain": {"retenir": "passe l'hiver en chenille, dans une feuille roulée", "etonnant": "La femelle pond sur de fins brins de chèvrefeuille qui poussent à l'ombre, dans des bois touffus.", "indice": "Je ponds sur le chèvrefeuille, à l'ombre des bois touffus", "mystere": "Un papillon brun à bande blanche dont la chenille dort dans une feuille"},
"hiver|Massif central|Agrion élégant": {"retenir": "vit au ralenti, à l'abri, jusqu'au printemps", "etonnant": "Très résistant, il supporte les eaux un peu salées ou polluées : c'est parfois la seule demoiselle d'une mare abîmée.", "indice": "Je supporte les eaux un peu salées ou polluées", "mystere": "Une demoiselle très résistante, parfois la seule d'une mare abîmée"},
"hiver|Massif central|Pennipatte bleuâtre": {"retenir": "passe l'hiver en larve, sous l'eau", "etonnant": "Juste après la sortie de l'eau, les jeunes adultes, mâles comme femelles, sont d'abord couleur crème.", "indice": "Jeune adulte, je suis d'abord couleur crème", "mystere": "Un insecte dont la larve passe un à deux ans sous l'eau"},
"hiver|Massif central|Petite biche": {"retenir": "passe l'hiver en larve, dans le bois pourri", "etonnant": "Contrairement au lucane cerf-volant, l'adulte peut vivre plus d'une saison.", "indice": "Adulte, je peux vivre plus d'une saison", "mystere": "Un insecte tout noir dont la larve grandit dans le bois pourri"},
"hiver|Massif central|Coccinelle asiatique": {"retenir": "passe l'hiver en groupe, parfois dans les maisons", "etonnant": "En automne, elle se rassemble sur les murs ensoleillés ; des milliers peuvent entrer dans une maison pour l'hiver.", "indice": "Avec des milliers d'autres, j'entre dans une maison pour l'hiver", "mystere": "Un insecte venu de loin qui entre par milliers dans les maisons"},
"hiver|Massif central|Pyrale du buis": {"retenir": "passe l'hiver en chenille, dans un cocon de soie", "etonnant": "Par ses propres vols, sans l'aide de l'homme, elle gagne environ 5 à 10 km par an.", "indice": "Je gagne 5 à 10 km par an en volant", "mystere": "Un papillon blanc nacré dont la chenille passe l'hiver dans un cocon"},
"hiver|Massif central|Petit Mars changeant": {"retenir": "passe l'hiver en chenille, au ralenti", "etonnant": "Selon les individus, les taches claires de ses ailes sont blanches ou fauve orangé.", "indice": "Mes taches claires sont blanches ou fauve orangé", "mystere": "Un papillon à reflets bleu-violet qui passe l'hiver en chenille"},
"hiver|Massif central|Nacré de la sanguisorbe": {"retenir": "passe l'hiver en chenille, à l'abri dans son œuf", "etonnant": "Sa chenille se forme dans l'œuf avant l'hiver, mais n'en sort qu'au printemps : elle hiverne à l'abri de la coquille.", "indice": "Ma chenille passe l'hiver sans sortir de son œuf", "mystere": "Un papillon dont la chenille attend le printemps enfermée dans son œuf"},
"hiver|Massif central|Robert-le-diable": {"retenir": "passe l'hiver en papillon, déguisé en feuille morte", "etonnant": "Ceux nés en début d'été ont le dessous des ailes clair ; ceux qui passent l'hiver l'ont bien plus sombre.", "indice": "Je passe l'hiver avec le dessous des ailes sombre", "mystere": "Un papillon qui passe l'hiver déguisé en feuille morte"},
"hiver|Massif central|Hanneton commun": {"retenir": "passe plusieurs hivers sous terre, en ver blanc", "etonnant": "Le mâle a des antennes en éventail à 7 lamelles, plus grandes ; la femelle n'en a que 6.", "indice": "Je mets trois à quatre ans à devenir adulte", "mystere": "Un insecte qui grandit trois à quatre ans sous terre avant de voler"},
"hiver|Massif central|Paon-du-jour": {"retenir": "passe l'hiver en papillon adulte, endormi à l'abri", "etonnant": "Un redoux en plein hiver peut le réveiller et le faire voler quelques heures.", "indice": "Un redoux en plein hiver peut me réveiller", "mystere": "Un papillon qu'un redoux d'hiver peut réveiller pour quelques heures de vol"},
"hiver|Massif central|Citron": {"retenir": "passe l'hiver en papillon adulte, caché dans le lierre", "etonnant": "En plein été, par fortes chaleurs, l'adulte cesse souvent de voler et se met au repos.", "indice": "Je fabrique mon propre antigel pour passer l'hiver dehors", "mystere": "Un papillon qui passe l'hiver dehors, caché dans le lierre"},
"hiver|Massif central|Agrion de Mercure": {"retenir": "passe un ou deux hivers en larve, dans son ruisseau", "etonnant": "La plupart des adultes passent leur courte vie tout près du ruisseau où ils sont nés : ils s'en éloignent très peu.", "indice": "Adulte, je m'éloigne très peu de mon ruisseau natal", "mystere": "Une petite libellule bleue dont la larve passe un ou deux hivers sous l'eau"},
"hiver|Massif central|Caloptéryx vierge": {"retenir": "passe l'hiver en larve, dans l'eau d'un ruisseau", "etonnant": "Très sensible à la pollution de l'eau, il revient dans les rivières qui ont été assainies : sa présence est un bon signe.", "indice": "Ma présence est bon signe pour la rivière", "mystere": "Une libellule aux ailes sombres, signe d'une rivière en bonne santé"},
"hiver|Massif central|Tabac d'Espagne": {"retenir": "passe l'hiver en chenille, dans l'écorce d'un arbre", "etonnant": "La femelle pond ses œufs sur l'écorce des troncs d'arbres, et non sur les violettes que mangera sa chenille.", "indice": "Je ponds sur les troncs, pas sur les violettes", "mystere": "Un papillon dont la chenille passe l'hiver dans l'écorce d'un arbre"},
"hiver|Massif central|Grand Mars changeant": {"retenir": "passe l'hiver en chenille", "etonnant": "Contrairement à beaucoup de papillons, l'adulte ne butine presque jamais les fleurs.", "indice": "Adulte, je ne butine presque jamais les fleurs", "mystere": "Un papillon qui passe l'hiver en chenille et ne butine presque jamais"},
"hiver|Massif central|Petit paon de nuit": {"retenir": "passe l'hiver en chrysalide, dans son cocon", "etonnant": "L'entrée de son cocon forme un entonnoir tourné vers l'extérieur : le papillon peut sortir, mais les prédateurs ne peuvent entrer.", "indice": "L'entrée de mon cocon forme un entonnoir", "mystere": "Un papillon qui passe l'hiver en chrysalide, dans un cocon à entonnoir"},
"hiver|Massif central|Libellule déprimée": {"retenir": "passe l'hiver en larve, à demi enfouie dans la vase", "etonnant": "Sa larve, à demi enfouie dans la vase, supporte parfois que la mare s'assèche en partie.", "indice": "Ma larve supporte que la mare s'assèche en partie", "mystere": "Un insecte dont la larve vit à demi enfouie dans la vase"},
"hiver|Massif central|Caloptéryx éclatant": {"retenir": "passe l'hiver en larve, sous l'eau", "etonnant": "Pour pondre, la femelle peut descendre entièrement sous l'eau en s'agrippant aux plantes, souvent surveillée par le mâle.", "indice": "Ma femelle descend sous l'eau pour pondre", "mystere": "Une libellule dont la femelle descend entièrement sous l'eau pour pondre"},
"hiver|Massif central|Ascalaphe soufré": {"retenir": "reste larve deux ans, hivers compris", "etonnant": "Avec son air mi-papillon, mi-libellule, il n'est ni l'un ni l'autre : il appartient à un autre groupe d'insectes, les névroptères.", "indice": "J'ai l'air mi-papillon, mi-libellule, sans être l'un ni l'autre", "mystere": "Un insecte mi-papillon, mi-libellule d'allure, qui reste larve deux ans"},
"hiver|Massif central|Grand paon de nuit": {"retenir": "passe un ou plusieurs hivers dans son cocon", "etonnant": "Le mâle repère une femelle de très loin, en captant son odeur grâce à ses grandes antennes en plumeau.", "indice": "Adulte, je ne mange jamais : je n'ai pas de trompe", "mystere": "Un papillon qui peut rester plusieurs hivers dans son cocon"},
"hiver|Massif central|Gazé": {"retenir": "passe l'hiver en chenille, à plusieurs dans un nid soyeux", "etonnant": "Ses effectifs varient énormément d'une année à l'autre : certaines années, il devient très abondant.", "indice": "Certaines années, je deviens très abondant", "mystere": "Un papillon dont les chenilles passent l'hiver ensemble dans un nid soyeux"},
"hiver|Massif central|Abeille charpentière": {"retenir": "passe l'hiver adulte, cachée dans le bois", "etonnant": "Elle peut réutiliser une ancienne galerie dans le bois et l'allonger, parfois plusieurs années de suite.", "indice": "Je réutilise parfois une ancienne galerie dans le bois", "mystere": "Un insecte noir à reflets bleus qui passe l'hiver adulte, dans le bois"},
"hiver|Massif central|Morio": {"retenir": "passe l'hiver en papillon adulte, au ralenti", "etonnant": "Après l'hiver, la bordure jaune pâle de ses ailes a pâli : elle est devenue blanc crème.", "indice": "Après l'hiver, la bordure de mes ailes a pâli", "mystere": "Un papillon qui vit près d'un an et traverse l'hiver adulte"},
"hiver|Massif central|Carte géographique": {"retenir": "passe l'hiver en chrysalide", "etonnant": "Sa couleur se décide chez la chenille : si elle grandit avec plus de 16 heures de jour, elle donnera un papillon d'été noir.", "indice": "Ma couleur se décide quand je suis chenille", "mystere": "Un papillon orange au printemps, noir en été, qui passe l'hiver en chrysalide"},
"hiver|Massif central|Libellule à quatre taches": {"retenir": "reste deux ans en larve sous l'eau, hivers compris", "etonnant": "En 1995, elle est devenue l'insecte officiel de l'Alaska, élue par des écoliers… face à un moustique, entre autres !", "indice": "Des écoliers m'ont élue insecte officiel de l'Alaska", "mystere": "Un insecte chasseur de moustiques dont la larve vit deux ans sous l'eau"},
"hiver|Massif central|Petite nymphe au corps de feu": {"retenir": "passe l'hiver en larve, dans l'eau", "etonnant": "C'est souvent la toute première demoiselle à voler au printemps, annonçant le retour des beaux jours au bord des mares.", "indice": "Je suis souvent la première demoiselle à voler au printemps", "mystere": "Une demoiselle rouge dont la larve passe deux ans sous l'eau"},
"hiver|Massif central|Grillon des bois": {"retenir": "passe l'hiver en larve, caché dans les feuilles mortes", "etonnant": "Ni le mâle ni la femelle ne peuvent voler : il se déplace peu et gagne difficilement de nouveaux bois.", "indice": "Mâle ou femelle, je ne peux pas voler", "mystere": "Un insecte qui ne vole pas et passe l'hiver sous les feuilles mortes"},
"hiver|Massif central|Rhagie inquisitrice": {"retenir": "passe l'hiver adulte, dans sa loge sous l'écorce", "etonnant": "Formé à l'automne, l'adulte reste tout l'hiver dans sa loge et ne sort qu'au printemps.", "indice": "Adulte dès l'automne, je ne sors qu'au printemps", "mystere": "Un insecte qui passe l'hiver sous l'écorce, protégé par son antigel"},
"hiver|Massif central|Bourdon des champs": {"retenir": "ne passe l'hiver que par sa reine, endormie", "etonnant": "Il vole longtemps : on peut le voir de mars à octobre, parfois jusqu'en novembre.", "indice": "On me voit de mars à octobre, parfois novembre", "mystere": "Un insecte butineur dont seule la reine passe l'hiver"}
};
const ENQUETES_LIENS = {
 "theme": {"titre": "Qui mange qui ?", "enquete": "L'enquête « Qui mange qui ? »", "court": "qui mange qui", "accroche": "Vos espèces ne vivent pas chacune de leur côté : certaines en chassent d'autres, et beaucoup ont leurs chasseurs.", "apprend": "qui elle chasse et qui la chasse, parmi les autres", "case_nom": "Sa vie · ses liens", "porte_fin": "qui chasse qui ?", "mois": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "commun_general": "Elles se tiennent entre elles : un chasseur a besoin de ses proies, et chaque proie a besoin d'un milieu où vivre. Protéger l'une, c'est aider les autres.", "question_chasse": "Qui chasse {le} ?", "question_proie": "Que chasse {le} ?", "fiche_chasse": "{Il} chasse", "fiche_craint": "{Il} craint", "indice_chasse": "Je chasse : {nom}", "indice_craint": "Je crains : {nom}", "relier_titre": "Qui chasse qui ?", "relier_consigne": "Touchez un chasseur, puis ce qu'il mange.", "annonce_relier": "Relier chaque chasseur à sa proie", "fin_reseau": "Le réseau de votre carnet", "fin_manque": "En silhouette, des espèces de ce réseau pas encore dans votre carnet."},
 "liens": [
  ["Accenteur mouchet", "Escargot des haies", "proies_items (Accenteur mouchet) : Escargots"],
  ["Accenteur mouchet", "Escargot des jardins", "proies_items (Accenteur mouchet) : Escargots"],
  ["Aigle botté", "Lapin de garenne", "proies_items (Aigle botté) : Lapins"],
  ["Aigle de Bonelli", "Autour des palombes", "predateurs_items (Autour des palombes) : Aigles"],
  ["Aigle de Bonelli", "Faucon pèlerin", "predateurs_items (Faucon pèlerin) : Aigles"],
  ["Aigle de Bonelli", "Grue cendrée", "predateurs_items (Grue cendrée) : Aigles"],
  ["Aigle de Bonelli", "Lapin de garenne", "proies_items (Aigle de Bonelli) : Lapins"],
  ["Aigle de Bonelli", "Pigeon biset", "proies_items (Aigle de Bonelli) : Pigeons"],
  ["Aigle de Bonelli", "Pigeon colombin", "proies_items (Aigle de Bonelli) : Pigeons"],
  ["Aigle de Bonelli", "Pigeon ramier", "proies_items (Aigle de Bonelli) : Pigeons"],
  ["Aigle royal", "Autour des palombes", "predateurs_items (Autour des palombes) : Aigles"],
  ["Aigle royal", "Balbuzard pêcheur", "predateurs_items (Balbuzard pêcheur) : Aigles"],
  ["Aigle royal", "Blaireau européen", "predateurs_items (Blaireau européen) : Aigle"],
  ["Aigle royal", "Bouquetin des Alpes", "predateurs_items (Bouquetin des Alpes) : Aigle royal"],
  ["Aigle royal", "Bouquetin ibérique", "predateurs_items (Bouquetin ibérique) : Aigle royal"],
  ["Aigle royal", "Chamois", "predateurs_items (Chamois) : Aigle royal"],
  ["Aigle royal", "Chocard à bec jaune", "predateurs_items (Chocard à bec jaune) : Aigle royal"],
  ["Aigle royal", "Crave à bec rouge", "predateurs_items (Crave à bec rouge) : Aigle royal"],
  ["Aigle royal", "Faucon pèlerin", "predateurs_items (Faucon pèlerin) : Aigles"],
  ["Aigle royal", "Fouine", "predateurs_items (Fouine) : Aigle royal"],
  ["Aigle royal", "Grive draine", "predateurs_items (Grive draine) : Aigle royal"],
  ["Aigle royal", "Grue cendrée", "predateurs_items (Grue cendrée) : Aigles"],
  ["Aigle royal", "Hérisson d'Europe", "predateurs_items (Hérisson d'Europe) : Aigle royal"],
  ["Aigle royal", "Isard", "predateurs_items (Isard) : Aigle royal"],
  ["Aigle royal", "Lagopède alpin", "predateurs_items (Lagopède alpin) : Aigle royal"],
  ["Aigle royal", "Lièvre d'Europe", "proies_items (Aigle royal) : Lièvres"],
  ["Aigle royal", "Lièvre de Corse", "proies_items (Aigle royal) : Lièvres"],
  ["Aigle royal", "Lièvre variable", "predateurs_items (Lièvre variable) : Aigle royal ; proies_items (Aigle royal) : Lièvres"],
  ["Aigle royal", "Marmotte des Alpes", "predateurs_items (Marmotte des Alpes) : Aigle royal ; proies_items (Aigle royal) : Marmottes"],
  ["Aigle royal", "Martre des pins", "predateurs_items (Martre des pins) : Aigle royal"],
  ["Aigle royal", "Perdrix bartavelle", "predateurs_items (Perdrix bartavelle) : Aigle royal"],
  ["Aigle royal", "Renard roux", "predateurs_items (Renard roux) : Aigle royal"],
  ["Alouette des champs", "Piéride de la rave", "predateurs_items (Piéride de la rave) : Alouette des champs"],
  ["Alyte accoucheur", "Cloporte commun", "proies_items (Alyte accoucheur) : Cloportes"],
  ["Alyte accoucheur", "Cloporte des murs", "proies_items (Alyte accoucheur) : Cloportes"],
  ["Alyte accoucheur", "Cloporte rugueux", "proies_items (Alyte accoucheur) : Cloportes"],
  ["Alyte accoucheur", "Limace cendrée", "proies_items (Alyte accoucheur) : Limaces"],
  ["Alyte accoucheur", "Limace léopard", "proies_items (Alyte accoucheur) : Limaces"],
  ["Anax empereur", "Libellule à quatre taches", "proies_items (Anax empereur) : Libellules ; predateurs_items (Libellule à quatre taches) : Anax empereur"],
  ["Anax empereur", "Libellule déprimée", "proies_items (Anax empereur) : Libellules"],
  ["Anguille européenne", "Chabot", "predateurs_items (Chabot) : Anguille"],
  ["Anguille européenne", "Crabe bleu", "predateurs_items (Crabe bleu) : Anguille"],
  ["Anguille européenne", "Écrevisse à pattes blanches", "predateurs_items (Écrevisse à pattes blanches) : Anguille"],
  ["Anguille européenne", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Anguille"],
  ["Anguille européenne", "Gardon", "predateurs_items (Gardon) : Anguille"],
  ["Anguille européenne", "Grémille", "predateurs_items (Grémille) : Anguille"],
  ["Anguille européenne", "Sandre", "predateurs_items (Sandre) : Anguille"],
  ["Autour des palombes", "Bondrée apivore", "predateurs_items (Bondrée apivore) : Autour des palombes"],
  ["Autour des palombes", "Bruant jaune", "predateurs_items (Bruant jaune) : Autour"],
  ["Autour des palombes", "Busard Saint-Martin", "predateurs_items (Busard Saint-Martin) : Autour des palombes"],
  ["Autour des palombes", "Buse variable", "predateurs_items (Buse variable) : Autour des palombes"],
  ["Autour des palombes", "Chevêchette d'Europe", "predateurs_items (Chevêchette d'Europe) : Autour des palombes"],
  ["Autour des palombes", "Chouette hulotte", "predateurs_items (Chouette hulotte) : Autour des palombes"],
  ["Autour des palombes", "Corneille noire", "predateurs_items (Corneille noire) : Autour des palombes"],
  ["Autour des palombes", "Écureuil roux", "predateurs_items (Écureuil roux) : Autour ; proies_items (Autour des palombes) : Écureuils"],
  ["Autour des palombes", "Effraie des clochers", "predateurs_items (Effraie des clochers) : Autour"],
  ["Autour des palombes", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Autour des palombes"],
  ["Autour des palombes", "Foulque macroule", "predateurs_items (Foulque macroule) : Autour des palombes"],
  ["Autour des palombes", "Geai des chênes", "predateurs_items (Geai des chênes) : Autour"],
  ["Autour des palombes", "Gélinotte des bois", "predateurs_items (Gélinotte des bois) : Autour des palombes"],
  ["Autour des palombes", "Grand tétras", "predateurs_items (Grand tétras) : Autour des palombes"],
  ["Autour des palombes", "Grive draine", "proies_items (Autour des palombes) : Grives ; predateurs_items (Grive draine) : Autour"],
  ["Autour des palombes", "Grive litorne", "proies_items (Autour des palombes) : Grives"],
  ["Autour des palombes", "Grive musicienne", "proies_items (Autour des palombes) : Grives"],
  ["Autour des palombes", "Lapin de garenne", "proies_items (Autour des palombes) : Lapins"],
  ["Autour des palombes", "Merle noir", "predateurs_items (Merle noir) : Autour"],
  ["Autour des palombes", "Milan royal", "predateurs_items (Milan royal) : Autour des palombes"],
  ["Autour des palombes", "Pic noir", "predateurs_items (Pic noir) : Autour des palombes"],
  ["Autour des palombes", "Pie bavarde", "predateurs_items (Pie bavarde) : Autour"],
  ["Autour des palombes", "Pigeon biset", "proies_items (Autour des palombes) : Pigeons"],
  ["Autour des palombes", "Pigeon colombin", "proies_items (Autour des palombes) : Pigeons"],
  ["Autour des palombes", "Pigeon ramier", "predateurs_items (Pigeon ramier) : Autour ; proies_items (Autour des palombes) : Pigeons"],
  ["Autour des palombes", "Tétras lyre", "predateurs_items (Tétras lyre) : Autour des palombes"],
  ["Autour des palombes", "Torcol fourmilier", "predateurs_items (Torcol fourmilier) : Autours"],
  ["Azuré du serpolet", "Fourmi moissonneuse", "proies_items (Azuré du serpolet) : Fourmis"],
  ["Azuré du serpolet", "Fourmi rousse des bois", "proies_items (Azuré du serpolet) : Fourmis"],
  ["Bar commun", "Tourteau", "predateurs_items (Tourteau) : Bar"],
  ["Bécasse des bois", "Ver du fumier", "predateurs_items (Ver du fumier) : Bécasses"],
  ["Bécasseau sanderling", "Arénicole", "predateurs_items (Arénicole) : Bécasseaux"],
  ["Bécasseau variable", "Arénicole", "predateurs_items (Arénicole) : Bécasseaux"],
  ["Belette", "Bouvreuil pivoine", "predateurs_items (Bouvreuil pivoine) : Belettes"],
  ["Belette", "Campagnol agreste", "predateurs_items (Campagnol agreste) : Belettes et martres"],
  ["Belette", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Belette"],
  ["Belette", "Campagnol des neiges", "predateurs_items (Campagnol des neiges) : Belette"],
  ["Belette", "Campagnol provençal", "predateurs_items (Campagnol provençal) : Belette"],
  ["Belette", "Campagnol roussâtre", "predateurs_items (Campagnol roussâtre) : Belette"],
  ["Belette", "Choucas des tours", "predateurs_items (Choucas des tours) : Belette"],
  ["Belette", "Coronelle lisse", "predateurs_items (Coronelle lisse) : Belettes et martres"],
  ["Belette", "Coucou gris", "predateurs_items (Coucou gris) : Belette"],
  ["Belette", "Couleuvre d'Esculape", "predateurs_items (Couleuvre d'Esculape) : Belettes et martres"],
  ["Belette", "Couleuvre verte et jaune", "predateurs_items (Couleuvre verte et jaune) : Belette"],
  ["Belette", "Crapaud épineux", "predateurs_items (Crapaud épineux) : Belettes et martres"],
  ["Belette", "Étourneau sansonnet", "predateurs_items (Étourneau sansonnet) : Belette"],
  ["Belette", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Belette"],
  ["Belette", "Goéland leucophée", "predateurs_items (Goéland leucophée) : Belettes et martres"],
  ["Belette", "Gorgebleue à miroir", "predateurs_items (Gorgebleue à miroir) : Belette"],
  ["Belette", "Grand hamster", "predateurs_items (Grand hamster) : Belette"],
  ["Belette", "Grimpereau des bois", "predateurs_items (Grimpereau des bois) : Belettes"],
  ["Belette", "Lapin de garenne", "proies_items (Belette) : Lapins ; predateurs_items (Lapin de garenne) : Belette"],
  ["Belette", "Lézard des souches", "predateurs_items (Lézard des souches) : Belettes et martres"],
  ["Belette", "Merle à plastron", "predateurs_items (Merle à plastron) : Belette"],
  ["Belette", "Mésange bleue", "predateurs_items (Mésange bleue) : Belettes"],
  ["Belette", "Mésange charbonnière", "predateurs_items (Mésange charbonnière) : Belette"],
  ["Belette", "Moineau friquet", "predateurs_items (Moineau friquet) : Belette"],
  ["Belette", "Mulot sylvestre", "predateurs_items (Mulot sylvestre) : Belette"],
  ["Belette", "Musaraigne alpine", "predateurs_items (Musaraigne alpine) : Belette"],
  ["Belette", "Musaraigne carrelet", "predateurs_items (Musaraigne carrelet) : Belette"],
  ["Belette", "Musaraigne musette", "predateurs_items (Musaraigne musette) : Belettes"],
  ["Belette", "Musaraigne pygmée", "predateurs_items (Musaraigne pygmée) : Belette"],
  ["Belette", "Muscardin", "predateurs_items (Muscardin) : Belette"],
  ["Belette", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Belettes"],
  ["Belette", "Pouillot véloce", "predateurs_items (Pouillot véloce) : Belette"],
  ["Belette", "Rougegorge familier", "predateurs_items (Rougegorge familier) : Belette"],
  ["Belette", "Souris grise", "predateurs_items (Souris grise) : Belettes"],
  ["Belette", "Surmulot", "predateurs_items (Surmulot) : Belettes et martres"],
  ["Belette", "Tarente de Maurétanie", "predateurs_items (Tarente de Maurétanie) : Belette"],
  ["Belette", "Tarier des prés", "predateurs_items (Tarier des prés) : Belette"],
  ["Belette", "Vipère péliade", "predateurs_items (Vipère péliade) : Belette"],
  ["Blaireau européen", "Bourdon des Alpes", "predateurs_items (Bourdon des Alpes) : Blaireaux"],
  ["Blaireau européen", "Busard Saint-Martin", "predateurs_items (Busard Saint-Martin) : Blaireau"],
  ["Blaireau européen", "Cistude d'Europe", "predateurs_items (Cistude d'Europe) : Blaireau"],
  ["Blaireau européen", "Escargot de Bourgogne", "predateurs_items (Escargot de Bourgogne) : Blaireau"],
  ["Blaireau européen", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Blaireaux"],
  ["Blaireau européen", "Grand hamster", "predateurs_items (Grand hamster) : Blaireau"],
  ["Blaireau européen", "Hérisson d'Europe", "predateurs_items (Hérisson d'Europe) : Blaireau"],
  ["Blaireau européen", "Lézard des souches", "predateurs_items (Lézard des souches) : Blaireau"],
  ["Blaireau européen", "Lombric commun", "predateurs_items (Lombric commun) : Blaireau"],
  ["Blaireau européen", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Blaireau"],
  ["Blaireau européen", "Sonneur à ventre jaune", "predateurs_items (Sonneur à ventre jaune) : Blaireaux"],
  ["Blaireau européen", "Triton crêté", "predateurs_items (Triton crêté) : Blaireau"],
  ["Blaireau européen", "Triton ponctué", "predateurs_items (Triton ponctué) : Blaireau"],
  ["Blaireau européen", "Ver du fumier", "predateurs_items (Ver du fumier) : Blaireaux"],
  ["Bondrée apivore", "Bourdon terrestre", "predateurs_items (Bourdon terrestre) : Bondrée apivore"],
  ["Bondrée apivore", "Frelon asiatique", "predateurs_items (Frelon asiatique) : Bondrée apivore"],
  ["Bondrée apivore", "Frelon européen", "predateurs_items (Frelon européen) : Bondrée apivore"],
  ["Brochet", "Ablette", "predateurs_items (Ablette) : Brochet"],
  ["Brochet", "Anguille européenne", "predateurs_items (Anguille européenne) : Brochets"],
  ["Brochet", "Brème commune", "predateurs_items (Brème commune) : Brochet"],
  ["Brochet", "Carpe commune", "predateurs_items (Carpe commune) : Brochet"],
  ["Brochet", "Chabot", "predateurs_items (Chabot) : Brochet"],
  ["Brochet", "Corégone", "predateurs_items (Corégone) : Brochet"],
  ["Brochet", "Crossope aquatique", "predateurs_items (Crossope aquatique) : Brochet"],
  ["Brochet", "Cygne tuberculé", "predateurs_items (Cygne tuberculé) : Brochet"],
  ["Brochet", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Brochet"],
  ["Brochet", "Écrevisse à pattes blanches", "predateurs_items (Écrevisse à pattes blanches) : Brochet"],
  ["Brochet", "Épinoche", "predateurs_items (Épinoche) : Brochets"],
  ["Brochet", "Gardon", "predateurs_items (Gardon) : Brochet"],
  ["Brochet", "Grémille", "predateurs_items (Grémille) : Brochet"],
  ["Brochet", "Lote", "predateurs_items (Lote) : Brochet"],
  ["Brochet", "Omble chevalier", "predateurs_items (Omble chevalier) : Brochet"],
  ["Brochet", "Perche commune", "predateurs_items (Perche commune) : Brochet"],
  ["Brochet", "Perche soleil", "predateurs_items (Perche soleil) : Brochet"],
  ["Brochet", "Pseudorasbora", "predateurs_items (Pseudorasbora) : Brochet"],
  ["Brochet", "Rotengle", "predateurs_items (Rotengle) : Brochet"],
  ["Brochet", "Sandre", "predateurs_items (Sandre) : Brochet"],
  ["Brochet", "Vairon", "predateurs_items (Vairon) : Brochet"],
  ["Busard des roseaux", "Fuligule milouin", "predateurs_items (Fuligule milouin) : Busard des roseaux"],
  ["Busard des roseaux", "Grèbe à cou noir", "predateurs_items (Grèbe à cou noir) : Busard des roseaux"],
  ["Busard Saint-Martin", "Pipit farlouse", "predateurs_items (Pipit farlouse) : Busard Saint-Martin"],
  ["Buse variable", "Belette", "predateurs_items (Belette) : Buses"],
  ["Buse variable", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Buse"],
  ["Buse variable", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Buse"],
  ["Buse variable", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Buse"],
  ["Buse variable", "Effraie des clochers", "predateurs_items (Effraie des clochers) : Buse"],
  ["Buse variable", "Faucon crécerelle", "predateurs_items (Faucon crécerelle) : Buse variable"],
  ["Buse variable", "Grand hamster", "predateurs_items (Grand hamster) : Buse"],
  ["Buse variable", "Grive draine", "predateurs_items (Grive draine) : Buses"],
  ["Buse variable", "Hibou moyen-duc", "predateurs_items (Hibou moyen-duc) : Buse variable"],
  ["Buse variable", "Merle à plastron", "predateurs_items (Merle à plastron) : Buse"],
  ["Buse variable", "Murin de Daubenton", "predateurs_items (Murin de Daubenton) : Buse"],
  ["Buse variable", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Buse variable"],
  ["Buse variable", "Ragondin", "predateurs_items (Ragondin) : Buse"],
  ["Buse variable", "Râle des genêts", "predateurs_items (Râle des genêts) : Buse variable"],
  ["Buse variable", "Vipère de Seoane", "predateurs_items (Vipère de Seoane) : Buse"],
  ["Buse variable", "Vipère péliade", "predateurs_items (Vipère péliade) : Buse"],
  ["Canard colvert", "Escargot de Bourgogne", "proies_items (Canard colvert) : Escargots"],
  ["Canard colvert", "Escargot des haies", "proies_items (Canard colvert) : Escargots"],
  ["Canard colvert", "Escargot des jardins", "proies_items (Canard colvert) : Escargots"],
  ["Carabe à reflets dorés", "Damier de la succise", "predateurs_items (Damier de la succise) : Carabes"],
  ["Carabe à reflets dorés", "Escargot de Bourgogne", "proies_items (Carabe à reflets dorés) : Escargots"],
  ["Carabe à reflets dorés", "Escargot des haies", "proies_items (Carabe à reflets dorés) : Escargots"],
  ["Carabe à reflets dorés", "Escargot des jardins", "proies_items (Carabe à reflets dorés) : Escargots"],
  ["Carabe doré", "Damier de la succise", "predateurs_items (Damier de la succise) : Carabes"],
  ["Carabe doré", "Escargot de Bourgogne", "proies_items (Carabe doré) : Escargots"],
  ["Carabe doré", "Escargot des haies", "proies_items (Carabe doré) : Escargots"],
  ["Carabe doré", "Escargot des jardins", "proies_items (Carabe doré) : Escargots"],
  ["Carabe doré", "Limace cendrée", "proies_items (Carabe doré) : Limaces"],
  ["Carabe doré", "Limace léopard", "proies_items (Carabe doré) : Limaces"],
  ["Carabe splendide", "Damier de la succise", "predateurs_items (Damier de la succise) : Carabes"],
  ["Carabe splendide", "Escargot de Bourgogne", "proies_items (Carabe splendide) : Escargots"],
  ["Carabe splendide", "Escargot des haies", "proies_items (Carabe splendide) : Escargots"],
  ["Carabe splendide", "Limace léopard", "proies_items (Carabe splendide) : Limaces"],
  ["Chabot", "Gammare", "predateurs_items (Gammare) : Chabot"],
  ["Chardonneret élégant", "Piéride de la rave", "predateurs_items (Piéride de la rave) : Chardonneret élégant"],
  ["Chat forestier", "Lapin de garenne", "proies_items (Chat forestier) : Lapins ; predateurs_items (Lapin de garenne) : Chat forestier"],
  ["Chat forestier", "Loir gris", "predateurs_items (Loir gris) : Chat forestier"],
  ["Chevêche d'Athéna", "Rat des moissons", "predateurs_items (Rat des moissons) : Chevêche"],
  ["Chevêchette d'Europe", "Grimpereau des jardins", "predateurs_items (Grimpereau des jardins) : Chevêchette d'Europe"],
  ["Chevêchette d'Europe", "Roitelet huppé", "predateurs_items (Roitelet huppé) : Chevêchette d'Europe"],
  ["Chocard à bec jaune", "Escargot de Bourgogne", "proies_items (Chocard à bec jaune) : Escargots"],
  ["Chocard à bec jaune", "Escargot des haies", "proies_items (Chocard à bec jaune) : Escargots"],
  ["Chocard à bec jaune", "Escargot des jardins", "proies_items (Chocard à bec jaune) : Escargots"],
  ["Choucas des tours", "Escargot de Bourgogne", "proies_items (Choucas des tours) : Escargots"],
  ["Choucas des tours", "Escargot des haies", "proies_items (Choucas des tours) : Escargots"],
  ["Choucas des tours", "Escargot des jardins", "proies_items (Choucas des tours) : Escargots"],
  ["Chouette de Tengmalm", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Chouettes"],
  ["Chouette de Tengmalm", "Carabe doré", "predateurs_items (Carabe doré) : Chouettes"],
  ["Chouette de Tengmalm", "Couleuvre helvétique", "predateurs_items (Couleuvre helvétique) : Chouettes"],
  ["Chouette de Tengmalm", "Crocidure leucode", "predateurs_items (Crocidure leucode) : Chouettes"],
  ["Chouette de Tengmalm", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Chouettes"],
  ["Chouette de Tengmalm", "Hirondelle rustique", "predateurs_items (Hirondelle rustique) : Chouettes"],
  ["Chouette de Tengmalm", "Mésange bleue", "predateurs_items (Mésange bleue) : Chouettes"],
  ["Chouette de Tengmalm", "Mulot sylvestre", "predateurs_items (Mulot sylvestre) : Chouettes"],
  ["Chouette de Tengmalm", "Murin de Daubenton", "predateurs_items (Murin de Daubenton) : Chouettes"],
  ["Chouette de Tengmalm", "Musaraigne couronnée", "predateurs_items (Musaraigne couronnée) : Chouettes"],
  ["Chouette de Tengmalm", "Musaraigne des jardins", "predateurs_items (Musaraigne des jardins) : Chouettes"],
  ["Chouette de Tengmalm", "Musaraigne pygmée", "predateurs_items (Musaraigne pygmée) : Chouettes"],
  ["Chouette de Tengmalm", "Muscardin", "predateurs_items (Muscardin) : Chouettes"],
  ["Chouette de Tengmalm", "Pachyure étrusque", "predateurs_items (Pachyure étrusque) : Chouettes"],
  ["Chouette de Tengmalm", "Petit rhinolophe", "predateurs_items (Petit rhinolophe) : Chouettes"],
  ["Chouette de Tengmalm", "Rainette verte", "predateurs_items (Rainette verte) : Chouettes"],
  ["Chouette de Tengmalm", "Souris grise", "predateurs_items (Souris grise) : Chouettes"],
  ["Chouette de Tengmalm", "Vespère de Savi", "predateurs_items (Vespère de Savi) : Chouettes"],
  ["Chouette hulotte", "Belette", "predateurs_items (Belette) : Chouettes"],
  ["Chouette hulotte", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Chouettes"],
  ["Chouette hulotte", "Campagnol roussâtre", "predateurs_items (Campagnol roussâtre) : Chouette hulotte"],
  ["Chouette hulotte", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Chouette hulotte"],
  ["Chouette hulotte", "Carabe doré", "predateurs_items (Carabe doré) : Chouettes"],
  ["Chouette hulotte", "Chevêche d'Athéna", "predateurs_items (Chevêche d'Athéna) : Chouette hulotte"],
  ["Chouette hulotte", "Chevêchette d'Europe", "predateurs_items (Chevêchette d'Europe) : Chouette hulotte"],
  ["Chouette hulotte", "Choucas des tours", "predateurs_items (Choucas des tours) : Chouette hulotte"],
  ["Chouette hulotte", "Chouette de Tengmalm", "predateurs_items (Chouette de Tengmalm) : Chouette hulotte"],
  ["Chouette hulotte", "Couleuvre helvétique", "predateurs_items (Couleuvre helvétique) : Chouettes"],
  ["Chouette hulotte", "Crocidure leucode", "predateurs_items (Crocidure leucode) : Chouettes"],
  ["Chouette hulotte", "Crossope aquatique", "predateurs_items (Crossope aquatique) : Chouette hulotte"],
  ["Chouette hulotte", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Hulotte"],
  ["Chouette hulotte", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Chouette hulotte"],
  ["Chouette hulotte", "Étourneau sansonnet", "predateurs_items (Étourneau sansonnet) : Chouettes"],
  ["Chouette hulotte", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Chouettes"],
  ["Chouette hulotte", "Grand murin", "predateurs_items (Grand murin) : Chouette hulotte"],
  ["Chouette hulotte", "Grand rhinolophe", "predateurs_items (Grand rhinolophe) : Chouette hulotte"],
  ["Chouette hulotte", "Grimpereau des jardins", "predateurs_items (Grimpereau des jardins) : Chouette hulotte"],
  ["Chouette hulotte", "Grive draine", "predateurs_items (Grive draine) : Chouette hulotte"],
  ["Chouette hulotte", "Hirondelle rustique", "predateurs_items (Hirondelle rustique) : Chouettes"],
  ["Chouette hulotte", "Lérot", "predateurs_items (Lérot) : Chouettes"],
  ["Chouette hulotte", "Loir gris", "predateurs_items (Loir gris) : Chouette hulotte"],
  ["Chouette hulotte", "Merle à plastron", "predateurs_items (Merle à plastron) : Chouette hulotte"],
  ["Chouette hulotte", "Mésange bleue", "predateurs_items (Mésange bleue) : Chouettes"],
  ["Chouette hulotte", "Mulot sylvestre", "predateurs_items (Mulot sylvestre) : Chouettes"],
  ["Chouette hulotte", "Murin de Daubenton", "predateurs_items (Murin de Daubenton) : Chouettes"],
  ["Chouette hulotte", "Musaraigne alpine", "predateurs_items (Musaraigne alpine) : Chouette hulotte"],
  ["Chouette hulotte", "Musaraigne couronnée", "predateurs_items (Musaraigne couronnée) : Chouettes"],
  ["Chouette hulotte", "Musaraigne des jardins", "predateurs_items (Musaraigne des jardins) : Chouettes"],
  ["Chouette hulotte", "Musaraigne pygmée", "predateurs_items (Musaraigne pygmée) : Chouettes"],
  ["Chouette hulotte", "Muscardin", "predateurs_items (Muscardin) : Chouettes"],
  ["Chouette hulotte", "Oreillard roux", "predateurs_items (Oreillard roux) : Chouette hulotte"],
  ["Chouette hulotte", "Pachyure étrusque", "predateurs_items (Pachyure étrusque) : Chouettes"],
  ["Chouette hulotte", "Petit rhinolophe", "predateurs_items (Petit rhinolophe) : Chouettes"],
  ["Chouette hulotte", "Rainette verte", "predateurs_items (Rainette verte) : Chouettes"],
  ["Chouette hulotte", "Rat des moissons", "predateurs_items (Rat des moissons) : Chouette hulotte"],
  ["Chouette hulotte", "Rat noir", "predateurs_items (Rat noir) : Chouettes"],
  ["Chouette hulotte", "Roitelet à triple bandeau", "predateurs_items (Roitelet à triple bandeau) : Chouette hulotte"],
  ["Chouette hulotte", "Rougegorge familier", "predateurs_items (Rougegorge familier) : Chouette hulotte"],
  ["Chouette hulotte", "Sérotine commune", "predateurs_items (Sérotine commune) : Chouette hulotte"],
  ["Chouette hulotte", "Souris grise", "predateurs_items (Souris grise) : Chouettes"],
  ["Chouette hulotte", "Vespère de Savi", "predateurs_items (Vespère de Savi) : Chouettes"],
  ["Cicindèle champêtre", "Fourmi moissonneuse", "proies_items (Cicindèle champêtre) : Fourmis"],
  ["Cicindèle champêtre", "Fourmi rousse des bois", "proies_items (Cicindèle champêtre) : Fourmis"],
  ["Cicindèle champêtre", "Libellule à quatre taches", "predateurs_items (Libellule à quatre taches) : Cicindèle champêtre"],
  ["Cigogne blanche", "Couleuvre helvétique", "predateurs_items (Couleuvre helvétique) : Cigognes"],
  ["Cigogne blanche", "Crapaud épineux", "predateurs_items (Crapaud épineux) : Cigognes"],
  ["Cigogne blanche", "Grenouille verte", "predateurs_items (Grenouille verte) : Cigogne"],
  ["Cigogne blanche", "Rainette verte", "predateurs_items (Rainette verte) : Cigogne"],
  ["Cigogne noire", "Couleuvre helvétique", "predateurs_items (Couleuvre helvétique) : Cigognes"],
  ["Cigogne noire", "Crapaud épineux", "predateurs_items (Crapaud épineux) : Cigognes"],
  ["Cigogne noire", "Grenouille verte", "predateurs_items (Grenouille verte) : Cigogne"],
  ["Cigogne noire", "Rainette verte", "predateurs_items (Rainette verte) : Cigogne"],
  ["Circaète Jean-le-Blanc", "Couleuvre à échelons", "predateurs_items (Couleuvre à échelons) : Circaète Jean-le-Blanc"],
  ["Circaète Jean-le-Blanc", "Couleuvre de Montpellier", "predateurs_items (Couleuvre de Montpellier) : Circaète Jean-le-Blanc"],
  ["Circaète Jean-le-Blanc", "Vipère de Seoane", "predateurs_items (Vipère de Seoane) : Circaète"],
  ["Congre", "Baudroie commune", "predateurs_items (Baudroie commune) : Congres"],
  ["Congre", "Vieille commune", "predateurs_items (Vieille commune) : Congres"],
  ["Corbeau freux", "Escargot des haies", "predateurs_items (Escargot des haies) : Corbeau freux"],
  ["Cormoran huppé", "Lançon", "predateurs_items (Lançon) : Cormorans"],
  ["Corneille mantelée", "Avocette élégante", "predateurs_items (Avocette élégante) : Corneille"],
  ["Corneille mantelée", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Corneilles"],
  ["Corneille mantelée", "Canard colvert", "predateurs_items (Canard colvert) : Corneilles"],
  ["Corneille mantelée", "Courlis cendré", "predateurs_items (Courlis cendré) : Corneilles"],
  ["Corneille mantelée", "Crapaud commun", "predateurs_items (Crapaud commun) : Corneille"],
  ["Corneille mantelée", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Corneilles"],
  ["Corneille mantelée", "Grand gravelot", "predateurs_items (Grand gravelot) : Corneilles"],
  ["Corneille mantelée", "Gravelot à collier interrompu", "predateurs_items (Gravelot à collier interrompu) : Corneilles"],
  ["Corneille mantelée", "Hanneton commun", "predateurs_items (Hanneton commun) : Corneilles"],
  ["Corneille mantelée", "Huîtrier pie", "predateurs_items (Huîtrier pie) : Corneilles"],
  ["Corneille mantelée", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Corneilles"],
  ["Corneille mantelée", "Râle des genêts", "predateurs_items (Râle des genêts) : Corneille mantelée"],
  ["Corneille mantelée", "Tarier des prés", "predateurs_items (Tarier des prés) : Corneilles"],
  ["Corneille mantelée", "Tétras lyre", "predateurs_items (Tétras lyre) : Corneilles"],
  ["Corneille noire", "Avocette élégante", "predateurs_items (Avocette élégante) : Corneille"],
  ["Corneille noire", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Corneilles"],
  ["Corneille noire", "Canard colvert", "predateurs_items (Canard colvert) : Corneilles"],
  ["Corneille noire", "Courlis cendré", "predateurs_items (Courlis cendré) : Corneilles"],
  ["Corneille noire", "Crapaud commun", "predateurs_items (Crapaud commun) : Corneille"],
  ["Corneille noire", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Corneilles"],
  ["Corneille noire", "Goéland argenté", "predateurs_items (Goéland argenté) : Corneilles"],
  ["Corneille noire", "Goéland marin", "predateurs_items (Goéland marin) : Corneilles"],
  ["Corneille noire", "Gorgebleue à miroir", "predateurs_items (Gorgebleue à miroir) : Corneille noire"],
  ["Corneille noire", "Grand gravelot", "predateurs_items (Grand gravelot) : Corneilles"],
  ["Corneille noire", "Gravelot à collier interrompu", "predateurs_items (Gravelot à collier interrompu) : Corneilles"],
  ["Corneille noire", "Grèbe à cou noir", "predateurs_items (Grèbe à cou noir) : Corneille noire"],
  ["Corneille noire", "Guillemot de Troïl", "predateurs_items (Guillemot de Troïl) : Corneilles"],
  ["Corneille noire", "Hanneton commun", "predateurs_items (Hanneton commun) : Corneilles"],
  ["Corneille noire", "Huîtrier pie", "predateurs_items (Huîtrier pie) : Corneilles"],
  ["Corneille noire", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Corneilles"],
  ["Corneille noire", "Pie bavarde", "predateurs_items (Pie bavarde) : Corneille noire"],
  ["Corneille noire", "Pingouin torda", "predateurs_items (Pingouin torda) : Corneilles"],
  ["Corneille noire", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Corneilles"],
  ["Corneille noire", "Tarier des prés", "predateurs_items (Tarier des prés) : Corneilles"],
  ["Corneille noire", "Tétras lyre", "predateurs_items (Tétras lyre) : Corneilles"],
  ["Coronelle lisse", "Lézard des souches", "predateurs_items (Lézard des souches) : Coronelle lisse"],
  ["Coronelle lisse", "Lézard vivipare", "predateurs_items (Lézard vivipare) : Coronelle lisse"],
  ["Coronelle lisse", "Orvet fragile", "predateurs_items (Orvet fragile) : Coronelle lisse ; proies_items (Coronelle lisse) : Orvets"],
  ["Coucou geai", "Damier de la succise", "predateurs_items (Damier de la succise) : Coucous"],
  ["Coucou gris", "Damier de la succise", "predateurs_items (Damier de la succise) : Coucous"],
  ["Coucou gris", "Libellule à quatre taches", "proies_items (Coucou gris) : Libellules"],
  ["Coucou gris", "Libellule déprimée", "proies_items (Coucou gris) : Libellules"],
  ["Coucou gris", "Processionnaire du pin", "predateurs_items (Processionnaire du pin) : Coucou gris"],
  ["Couleuvre à échelons", "Lapin de garenne", "proies_items (Couleuvre à échelons) : Lapins"],
  ["Couleuvre de Montpellier", "Lapin de garenne", "proies_items (Couleuvre de Montpellier) : Lapins"],
  ["Couleuvre helvétique", "Crapaud commun", "predateurs_items (Crapaud commun) : Couleuvre helvétique"],
  ["Couleuvre helvétique", "Grenouille rousse", "predateurs_items (Grenouille rousse) : Couleuvre helvétique"],
  ["Couleuvre vipérine", "Triton marbré", "predateurs_items (Triton marbré) : Couleuvre vipérine"],
  ["Couleuvre vipérine", "Vairon", "predateurs_items (Vairon) : Couleuvre vipérine"],
  ["Crabe vert", "Coque commune", "predateurs_items (Coque commune) : Crabe vert"],
  ["Crapaud calamite", "Cloporte commun", "proies_items (Crapaud calamite) : Cloportes"],
  ["Crapaud calamite", "Cloporte des murs", "proies_items (Crapaud calamite) : Cloportes"],
  ["Crapaud calamite", "Cloporte rugueux", "proies_items (Crapaud calamite) : Cloportes"],
  ["Crapaud calamite", "Fourmi moissonneuse", "proies_items (Crapaud calamite) : Fourmis"],
  ["Crapaud calamite", "Fourmi rousse des bois", "proies_items (Crapaud calamite) : Fourmis"],
  ["Crapaud commun", "Cloporte commun", "proies_items (Crapaud commun) : Cloportes"],
  ["Crapaud commun", "Cloporte des murs", "proies_items (Crapaud commun) : Cloportes"],
  ["Crapaud commun", "Cloporte rugueux", "proies_items (Crapaud commun) : Cloportes"],
  ["Crapaud commun", "Gloméris", "predateurs_items (Gloméris) : Crapauds communs"],
  ["Crapaud commun", "Limace cendrée", "proies_items (Crapaud commun) : Limaces"],
  ["Crapaud commun", "Limace léopard", "proies_items (Crapaud commun) : Limaces"],
  ["Crapaud épineux", "Cloporte commun", "proies_items (Crapaud épineux) : Cloportes"],
  ["Crapaud épineux", "Cloporte des murs", "proies_items (Crapaud épineux) : Cloportes"],
  ["Crapaud épineux", "Cloporte rugueux", "proies_items (Crapaud épineux) : Cloportes"],
  ["Crapaud épineux", "Fourmi moissonneuse", "proies_items (Crapaud épineux) : Fourmis"],
  ["Crapaud épineux", "Fourmi rousse des bois", "proies_items (Crapaud épineux) : Fourmis"],
  ["Crapaud vert", "Cloporte commun", "proies_items (Crapaud vert) : Cloportes"],
  ["Crapaud vert", "Cloporte des murs", "proies_items (Crapaud vert) : Cloportes"],
  ["Crapaud vert", "Cloporte rugueux", "proies_items (Crapaud vert) : Cloportes"],
  ["Crapaud vert", "Escargot de Bourgogne", "proies_items (Crapaud vert) : Escargots"],
  ["Crapaud vert", "Escargot des haies", "proies_items (Crapaud vert) : Escargots"],
  ["Crapaud vert", "Escargot des jardins", "proies_items (Crapaud vert) : Escargots"],
  ["Crave à bec rouge", "Escargot de Bourgogne", "proies_items (Crave à bec rouge) : Escargots"],
  ["Crave à bec rouge", "Escargot des haies", "proies_items (Crave à bec rouge) : Escargots"],
  ["Crave à bec rouge", "Escargot des jardins", "proies_items (Crave à bec rouge) : Escargots"],
  ["Crave à bec rouge", "Fourmi rousse des bois", "proies_items (Crave à bec rouge) : Fourmis"],
  ["Crevette grise", "Coque commune", "predateurs_items (Coque commune) : Crevette grise"],
  ["Dauphin bleu et blanc", "Maquereau commun", "predateurs_items (Maquereau commun) : Dauphins"],
  ["Dauphin bleu et blanc", "Seiche commune", "predateurs_items (Seiche commune) : Dauphins"],
  ["Dauphin commun", "Maquereau commun", "predateurs_items (Maquereau commun) : Dauphins"],
  ["Dauphin commun", "Seiche commune", "predateurs_items (Seiche commune) : Dauphins"],
  ["Dauphin de Risso", "Congre", "predateurs_items (Congre) : Dauphins"],
  ["Dauphin de Risso", "Maquereau commun", "predateurs_items (Maquereau commun) : Dauphins"],
  ["Dauphin de Risso", "Seiche commune", "predateurs_items (Seiche commune) : Dauphins"],
  ["Discoglosse sarde", "Cloporte commun", "proies_items (Discoglosse sarde) : Cloportes"],
  ["Discoglosse sarde", "Cloporte des murs", "proies_items (Discoglosse sarde) : Cloportes"],
  ["Écureuil roux", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Écureuil"],
  ["Écureuil roux", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Écureuil"],
  ["Écureuil roux", "Grimpereau des bois", "predateurs_items (Grimpereau des bois) : Écureuil roux"],
  ["Écureuil roux", "Grosbec casse-noyaux", "predateurs_items (Grosbec casse-noyaux) : Écureuil"],
  ["Écureuil roux", "Mésange bleue", "predateurs_items (Mésange bleue) : Écureuils"],
  ["Écureuil roux", "Mésange charbonnière", "predateurs_items (Mésange charbonnière) : Écureuil"],
  ["Écureuil roux", "Pic épeiche", "predateurs_items (Pic épeiche) : Écureuil"],
  ["Écureuil roux", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Écureuils"],
  ["Écureuil roux", "Rousserolle effarvatte", "predateurs_items (Rousserolle effarvatte) : Écureuil"],
  ["Effraie des clochers", "Campagnol amphibie", "predateurs_items (Campagnol amphibie) : Effraie des clochers"],
  ["Effraie des clochers", "Campagnol des Pyrénées", "predateurs_items (Campagnol des Pyrénées) : Effraie des clochers"],
  ["Effraie des clochers", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Effraie"],
  ["Effraie des clochers", "Chevêche d'Athéna", "predateurs_items (Chevêche d'Athéna) : Effraie"],
  ["Effraie des clochers", "Crossope aquatique", "predateurs_items (Crossope aquatique) : Effraie"],
  ["Effraie des clochers", "Grand murin", "predateurs_items (Grand murin) : Effraie des clochers"],
  ["Effraie des clochers", "Grand rhinolophe", "predateurs_items (Grand rhinolophe) : Effraie des clochers"],
  ["Effraie des clochers", "Moineau domestique", "predateurs_items (Moineau domestique) : Effraie"],
  ["Effraie des clochers", "Oreillard montagnard", "predateurs_items (Oreillard montagnard) : Effraie des clochers"],
  ["Effraie des clochers", "Oreillard roux", "predateurs_items (Oreillard roux) : Effraie"],
  ["Engoulevent d'Europe", "Libellule à quatre taches", "proies_items (Engoulevent d'Europe) : Libellules"],
  ["Engoulevent d'Europe", "Libellule déprimée", "proies_items (Engoulevent d'Europe) : Libellules"],
  ["Épervier d'Europe", "Bruant jaune", "predateurs_items (Bruant jaune) : Épervier d'Europe"],
  ["Épervier d'Europe", "Coucou gris", "predateurs_items (Coucou gris) : Épervier"],
  ["Épervier d'Europe", "Étourneau sansonnet", "predateurs_items (Étourneau sansonnet) : Éperviers"],
  ["Épervier d'Europe", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Épervier"],
  ["Épervier d'Europe", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Épervier"],
  ["Épervier d'Europe", "Geai des chênes", "predateurs_items (Geai des chênes) : Épervier"],
  ["Épervier d'Europe", "Grimpereau des jardins", "predateurs_items (Grimpereau des jardins) : Épervier d'Europe"],
  ["Épervier d'Europe", "Grive draine", "proies_items (Épervier d'Europe) : Grives"],
  ["Épervier d'Europe", "Grive litorne", "proies_items (Épervier d'Europe) : Grives"],
  ["Épervier d'Europe", "Grive musicienne", "predateurs_items (Grive musicienne) : Épervier d'Europe ; proies_items (Épervier d'Europe) : Grives"],
  ["Épervier d'Europe", "Hirondelle de rochers", "predateurs_items (Hirondelle de rochers) : Éperviers"],
  ["Épervier d'Europe", "Linotte mélodieuse", "predateurs_items (Linotte mélodieuse) : Épervier"],
  ["Épervier d'Europe", "Merle à plastron", "predateurs_items (Merle à plastron) : Épervier"],
  ["Épervier d'Europe", "Merle noir", "predateurs_items (Merle noir) : Épervier"],
  ["Épervier d'Europe", "Mésange bleue", "predateurs_items (Mésange bleue) : Épervier"],
  ["Épervier d'Europe", "Mésange charbonnière", "predateurs_items (Mésange charbonnière) : Épervier"],
  ["Épervier d'Europe", "Mésange noire", "predateurs_items (Mésange noire) : Épervier"],
  ["Épervier d'Europe", "Moineau cisalpin", "proies_items (Épervier d'Europe) : Moineaux"],
  ["Épervier d'Europe", "Moineau domestique", "predateurs_items (Moineau domestique) : Épervier ; proies_items (Épervier d'Europe) : Moineaux"],
  ["Épervier d'Europe", "Moineau friquet", "proies_items (Épervier d'Europe) : Moineaux ; predateurs_items (Moineau friquet) : Épervier d'Europe"],
  ["Épervier d'Europe", "Pic épeiche", "predateurs_items (Pic épeiche) : Épervier"],
  ["Épervier d'Europe", "Pie bavarde", "predateurs_items (Pie bavarde) : Épervier"],
  ["Épervier d'Europe", "Pigeon ramier", "predateurs_items (Pigeon ramier) : Épervier"],
  ["Épervier d'Europe", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Épervier ; proies_items (Épervier d'Europe) : Pinsons"],
  ["Épervier d'Europe", "Pipit des arbres", "predateurs_items (Pipit des arbres) : Épervier d'Europe"],
  ["Épervier d'Europe", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Épervier d'Europe"],
  ["Épervier d'Europe", "Pouillot véloce", "predateurs_items (Pouillot véloce) : Épervier d'Europe"],
  ["Épervier d'Europe", "Roitelet à triple bandeau", "predateurs_items (Roitelet à triple bandeau) : Épervier d'Europe"],
  ["Épervier d'Europe", "Roitelet huppé", "predateurs_items (Roitelet huppé) : Épervier d'Europe"],
  ["Épervier d'Europe", "Rougegorge familier", "predateurs_items (Rougegorge familier) : Épervier"],
  ["Épervier d'Europe", "Rousserolle effarvatte", "predateurs_items (Rousserolle effarvatte) : Épervier"],
  ["Épervier d'Europe", "Sittelle torchepot", "predateurs_items (Sittelle torchepot) : Épervier d'Europe"],
  ["Épervier d'Europe", "Tichodrome échelette", "predateurs_items (Tichodrome échelette) : Épervier d'Europe"],
  ["Étourneau sansonnet", "Gloméris", "predateurs_items (Gloméris) : Étourneaux"],
  ["Étourneau sansonnet", "Hanneton commun", "predateurs_items (Hanneton commun) : Étourneaux"],
  ["Euprocte de Corse", "Discoglosse sarde", "predateurs_items (Discoglosse sarde) : Euprocte de Corse"],
  ["Faucon crécerelle", "Avocette élégante", "predateurs_items (Avocette élégante) : Crécerelle"],
  ["Faucon crécerelle", "Bergeronnette des ruisseaux", "predateurs_items (Bergeronnette des ruisseaux) : Faucon crécerelle"],
  ["Faucon crécerelle", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Crécerelle"],
  ["Faucon crécerelle", "Campagnol roussâtre", "predateurs_items (Campagnol roussâtre) : Crécerelle"],
  ["Faucon crécerelle", "Hirondelle de rochers", "predateurs_items (Hirondelle de rochers) : Crécerelles"],
  ["Faucon crécerelle", "Moineau domestique", "predateurs_items (Moineau domestique) : Faucon crécerelle"],
  ["Faucon crécerelle", "Moineau friquet", "predateurs_items (Moineau friquet) : Faucon crécerelle"],
  ["Faucon crécerelle", "Niverolle alpine", "predateurs_items (Niverolle alpine) : Faucon crécerelle"],
  ["Faucon crécerelle", "Pie-grièche méridionale", "predateurs_items (Pie-grièche méridionale) : Faucon crécerelle"],
  ["Faucon crécerelle", "Rat des moissons", "predateurs_items (Rat des moissons) : Crécerelle"],
  ["Faucon crécerelle", "Sérotine commune", "predateurs_items (Sérotine commune) : Faucon crécerelle"],
  ["Faucon crécerelle", "Sterne pierregarin", "predateurs_items (Sterne pierregarin) : Faucon crécerelle"],
  ["Faucon d'Éléonore", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Faucon d'Éléonore"],
  ["Faucon d'Éléonore", "Guêpier d'Europe", "predateurs_items (Guêpier d'Europe) : Faucon d'Éléonore"],
  ["Faucon d'Éléonore", "Libellule à quatre taches", "proies_items (Faucon d'Éléonore) : Libellules"],
  ["Faucon d'Éléonore", "Libellule déprimée", "proies_items (Faucon d'Éléonore) : Libellules"],
  ["Faucon d'Éléonore", "Pie-grièche à tête rousse", "predateurs_items (Pie-grièche à tête rousse) : Faucon d'Éléonore"],
  ["Faucon hobereau", "Bruant jaune", "predateurs_items (Bruant jaune) : Faucon hobereau"],
  ["Faucon hobereau", "Libellule à quatre taches", "proies_items (Faucon hobereau) : Libellules"],
  ["Faucon hobereau", "Libellule déprimée", "proies_items (Faucon hobereau) : Libellules"],
  ["Faucon hobereau", "Martinet à ventre blanc", "proies_items (Faucon hobereau) : Martinets"],
  ["Faucon hobereau", "Martinet noir", "proies_items (Faucon hobereau) : Martinets"],
  ["Faucon hobereau", "Martinet pâle", "proies_items (Faucon hobereau) : Martinets"],
  ["Faucon hobereau", "Pipit des arbres", "predateurs_items (Pipit des arbres) : Faucon hobereau"],
  ["Faucon pèlerin", "Bécasseau variable", "predateurs_items (Bécasseau variable) : Faucon pèlerin"],
  ["Faucon pèlerin", "Buse variable", "predateurs_items (Buse variable) : Faucon pèlerin"],
  ["Faucon pèlerin", "Canard colvert", "predateurs_items (Canard colvert) : Faucon pèlerin"],
  ["Faucon pèlerin", "Crave à bec rouge", "predateurs_items (Crave à bec rouge) : Faucon pèlerin"],
  ["Faucon pèlerin", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Faucon pèlerin"],
  ["Faucon pèlerin", "Foulque macroule", "predateurs_items (Foulque macroule) : Faucon pèlerin"],
  ["Faucon pèlerin", "Goéland leucophée", "predateurs_items (Goéland leucophée) : Faucon pèlerin"],
  ["Faucon pèlerin", "Hirondelle de rochers", "predateurs_items (Hirondelle de rochers) : Faucons pèlerins"],
  ["Faucon pèlerin", "Océanite tempête", "predateurs_items (Océanite tempête) : Faucons pèlerins"],
  ["Faucon pèlerin", "Pigeon biset", "proies_items (Faucon pèlerin) : Pigeons ; predateurs_items (Pigeon biset) : Faucon pèlerin"],
  ["Faucon pèlerin", "Pigeon colombin", "proies_items (Faucon pèlerin) : Pigeons"],
  ["Faucon pèlerin", "Pigeon ramier", "proies_items (Faucon pèlerin) : Pigeons ; predateurs_items (Pigeon ramier) : Faucon pèlerin"],
  ["Faucon pèlerin", "Pingouin torda", "predateurs_items (Pingouin torda) : Faucons pèlerins"],
  ["Faucon pèlerin", "Puffin des Anglais", "predateurs_items (Puffin des Anglais) : Faucons pèlerins"],
  ["Faucon pèlerin", "Sterne pierregarin", "predateurs_items (Sterne pierregarin) : Faucon pèlerin"],
  ["Faucon pèlerin", "Tournepierre à collier", "predateurs_items (Tournepierre à collier) : Faucon pèlerin"],
  ["Faucon pèlerin", "Vanneau huppé", "predateurs_items (Vanneau huppé) : Faucon pèlerin"],
  ["Fouine", "Campagnol provençal", "predateurs_items (Campagnol provençal) : Fouine"],
  ["Fouine", "Canard colvert", "predateurs_items (Canard colvert) : Fouine"],
  ["Fouine", "Chevêche d'Athéna", "predateurs_items (Chevêche d'Athéna) : Fouine"],
  ["Fouine", "Effraie des clochers", "predateurs_items (Effraie des clochers) : Fouine"],
  ["Fouine", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Fouine"],
  ["Fouine", "Hirondelle rustique", "predateurs_items (Hirondelle rustique) : Fouines"],
  ["Fouine", "Lapin de garenne", "predateurs_items (Lapin de garenne) : Fouine"],
  ["Fouine", "Lérot", "predateurs_items (Lérot) : Fouine"],
  ["Fouine", "Loir gris", "predateurs_items (Loir gris) : Fouine"],
  ["Fouine", "Merle noir", "predateurs_items (Merle noir) : Fouine"],
  ["Fouine", "Moineau domestique", "predateurs_items (Moineau domestique) : Fouine"],
  ["Fouine", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Fouines"],
  ["Fouine", "Murin de Daubenton", "predateurs_items (Murin de Daubenton) : Fouine"],
  ["Fouine", "Pic épeiche", "predateurs_items (Pic épeiche) : Fouine"],
  ["Fouine", "Pinson des arbres", "predateurs_items (Pinson des arbres) : Fouines"],
  ["Fouine", "Pipistrelle commune", "predateurs_items (Pipistrelle commune) : Fouine"],
  ["Fouine", "Ragondin", "predateurs_items (Ragondin) : Fouine"],
  ["Fouine", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Fouine"],
  ["Fouine", "Tortue d'Hermann", "predateurs_items (Tortue d'Hermann) : Fouines"],
  ["Fourmi rousse des bois", "Azuré du serpolet", "predateurs_items (Azuré du serpolet) : Fourmis"],
  ["Fourmi rousse des bois", "Belle-Dame", "predateurs_items (Belle-Dame) : Fourmis"],
  ["Fourmi rousse des bois", "Coccinelle asiatique", "predateurs_items (Coccinelle asiatique) : Fourmis"],
  ["Fourmi rousse des bois", "Machaon", "predateurs_items (Machaon) : Fourmis"],
  ["Fourmi rousse des bois", "Thomise variable", "predateurs_items (Thomise variable) : Fourmis"],
  ["Fourmilion", "Fourmi rousse des bois", "proies_items (Fourmilion) : Fourmis"],
  ["Frelon asiatique", "Abeille mellifère", "predateurs_items (Abeille mellifère) : Frelons"],
  ["Frelon asiatique", "Bourdon terrestre", "predateurs_items (Bourdon terrestre) : Frelon asiatique"],
  ["Frelon asiatique", "Libellule à quatre taches", "proies_items (Frelon asiatique) : Libellules"],
  ["Frelon asiatique", "Libellule déprimée", "proies_items (Frelon asiatique) : Libellules"],
  ["Frelon asiatique", "Pyrale du buis", "predateurs_items (Pyrale du buis) : Frelon asiatique"],
  ["Frelon européen", "Abeille mellifère", "predateurs_items (Abeille mellifère) : Frelons"],
  ["Frelon européen", "Libellule à quatre taches", "proies_items (Frelon européen) : Libellules"],
  ["Frelon européen", "Libellule déprimée", "proies_items (Frelon européen) : Libellules"],
  ["Geai des chênes", "Bouvreuil pivoine", "predateurs_items (Bouvreuil pivoine) : Geais"],
  ["Geai des chênes", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Geai"],
  ["Geai des chênes", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Geai"],
  ["Geai des chênes", "Grive musicienne", "predateurs_items (Grive musicienne) : Geai des chênes"],
  ["Geai des chênes", "Grosbec casse-noyaux", "predateurs_items (Grosbec casse-noyaux) : Geai des chênes"],
  ["Geai des chênes", "Lucane cerf-volant", "predateurs_items (Lucane cerf-volant) : Geais"],
  ["Geai des chênes", "Mésange charbonnière", "predateurs_items (Mésange charbonnière) : Geai"],
  ["Geai des chênes", "Moineau friquet", "predateurs_items (Moineau friquet) : Geai"],
  ["Geai des chênes", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Geai des chênes"],
  ["Geai des chênes", "Rougegorge familier", "predateurs_items (Rougegorge familier) : Geai"],
  ["Geai des chênes", "Rousserolle effarvatte", "predateurs_items (Rousserolle effarvatte) : Geai"],
  ["Gélinotte des bois", "Limace cendrée", "proies_items (Gélinotte des bois) : Limaces"],
  ["Gélinotte des bois", "Limace léopard", "proies_items (Gélinotte des bois) : Limaces"],
  ["Genette commune", "Minioptère de Schreibers", "predateurs_items (Minioptère de Schreibers) : Genette"],
  ["Genette commune", "Musaraigne musette", "predateurs_items (Musaraigne musette) : Genettes"],
  ["Genette commune", "Vipère de Seoane", "predateurs_items (Vipère de Seoane) : Genette"],
  ["Gobemouche à collier", "Paon-du-jour", "predateurs_items (Paon-du-jour) : Gobemouches"],
  ["Gobemouche noir", "Paon-du-jour", "predateurs_items (Paon-du-jour) : Gobemouches"],
  ["Goéland argenté", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Goélands argentés"],
  ["Goéland leucophée", "Échasse blanche", "predateurs_items (Échasse blanche) : Goéland leucophée"],
  ["Goéland leucophée", "Flamant rose", "predateurs_items (Flamant rose) : Goéland leucophée"],
  ["Goéland leucophée", "Goéland d'Audouin", "predateurs_items (Goéland d'Audouin) : Goéland leucophée"],
  ["Goéland leucophée", "Pigeon biset", "proies_items (Goéland leucophée) : Pigeons"],
  ["Goéland leucophée", "Pigeon colombin", "proies_items (Goéland leucophée) : Pigeons"],
  ["Goéland leucophée", "Pigeon ramier", "proies_items (Goéland leucophée) : Pigeons"],
  ["Goéland marin", "Fou de Bassan", "predateurs_items (Fou de Bassan) : Goélands marins"],
  ["Goéland marin", "Goéland argenté", "predateurs_items (Goéland argenté) : Goéland marin"],
  ["Goéland marin", "Goéland brun", "predateurs_items (Goéland brun) : Goéland marin"],
  ["Goéland marin", "Lapin de garenne", "proies_items (Goéland marin) : Lapins"],
  ["Goéland marin", "Macareux moine", "predateurs_items (Macareux moine) : Goélands marins"],
  ["Goéland marin", "Pingouin torda", "predateurs_items (Pingouin torda) : Goélands marins"],
  ["Goéland marin", "Puffin des Anglais", "predateurs_items (Puffin des Anglais) : Goélands marins"],
  ["Grand corbeau", "Choucas des tours", "predateurs_items (Choucas des tours) : Grand corbeau"],
  ["Grand corbeau", "Crave à bec rouge", "predateurs_items (Crave à bec rouge) : Grand corbeau"],
  ["Grand corbeau", "Fou de Bassan", "predateurs_items (Fou de Bassan) : Grands corbeaux"],
  ["Grand corbeau", "Guillemot de Troïl", "predateurs_items (Guillemot de Troïl) : Grands corbeaux"],
  ["Grand corbeau", "Huîtrier pie", "predateurs_items (Huîtrier pie) : Grand corbeau"],
  ["Grand corbeau", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Grands corbeaux"],
  ["Grand corbeau", "Pie-grièche à tête rousse", "predateurs_items (Pie-grièche à tête rousse) : Grand corbeau"],
  ["Grand corbeau", "Pingouin torda", "predateurs_items (Pingouin torda) : Grands corbeaux"],
  ["Grand cormoran", "Anguille européenne", "predateurs_items (Anguille européenne) : Cormorans"],
  ["Grand cormoran", "Corégone", "predateurs_items (Corégone) : Grand cormoran"],
  ["Grand cormoran", "Grémille", "predateurs_items (Grémille) : Grand cormoran"],
  ["Grand cormoran", "Lançon", "predateurs_items (Lançon) : Cormorans"],
  ["Grand cormoran", "Perche commune", "predateurs_items (Perche commune) : Cormoran"],
  ["Grand dauphin", "Marsouin commun", "predateurs_items (Marsouin commun) : Grand dauphin"],
  ["Grand-duc d'Europe", "Aigle de Bonelli", "predateurs_items (Aigle de Bonelli) : Grand-duc"],
  ["Grand-duc d'Europe", "Autour des palombes", "predateurs_items (Autour des palombes) : Grand-duc d'Europe"],
  ["Grand-duc d'Europe", "Belette", "predateurs_items (Belette) : Grand-duc"],
  ["Grand-duc d'Europe", "Blaireau européen", "predateurs_items (Blaireau européen) : Grand-duc"],
  ["Grand-duc d'Europe", "Buse variable", "predateurs_items (Buse variable) : Grand-duc d'Europe"],
  ["Grand-duc d'Europe", "Chouette hulotte", "predateurs_items (Chouette hulotte) : Grand-duc d'Europe"],
  ["Grand-duc d'Europe", "Crave à bec rouge", "predateurs_items (Crave à bec rouge) : Grand-duc"],
  ["Grand-duc d'Europe", "Effraie des clochers", "predateurs_items (Effraie des clochers) : Grand-duc"],
  ["Grand-duc d'Europe", "Faucon pèlerin", "predateurs_items (Faucon pèlerin) : Grand-duc d'Europe"],
  ["Grand-duc d'Europe", "Fouine", "predateurs_items (Fouine) : Grand-duc"],
  ["Grand-duc d'Europe", "Grand hamster", "predateurs_items (Grand hamster) : Grand-duc"],
  ["Grand-duc d'Europe", "Hérisson d'Europe", "predateurs_items (Hérisson d'Europe) : Grand-duc"],
  ["Grand-duc d'Europe", "Hibou moyen-duc", "predateurs_items (Hibou moyen-duc) : Grand-duc"],
  ["Grand-duc d'Europe", "Lièvre d'Europe", "proies_items (Grand-duc d'Europe) : Lièvres"],
  ["Grand-duc d'Europe", "Lièvre variable", "predateurs_items (Lièvre variable) : Grand-duc ; proies_items (Grand-duc d'Europe) : Lièvres"],
  ["Grand-duc d'Europe", "Loir gris", "predateurs_items (Loir gris) : Grand-duc"],
  ["Grand-duc d'Europe", "Milan noir", "predateurs_items (Milan noir) : Grand-duc d'Europe"],
  ["Grand-duc d'Europe", "Rat musqué", "predateurs_items (Rat musqué) : Grand-duc"],
  ["Grand-duc d'Europe", "Surmulot", "predateurs_items (Surmulot) : Grand-duc"],
  ["Grenouille verte", "Escargot de Bourgogne", "proies_items (Grenouille verte) : Escargots"],
  ["Grenouille verte", "Escargot des haies", "proies_items (Grenouille verte) : Escargots"],
  ["Grenouille verte", "Escargot des jardins", "proies_items (Grenouille verte) : Escargots"],
  ["Grive litorne", "Escargot de Bourgogne", "proies_items (Grive litorne) : Escargots"],
  ["Grive litorne", "Escargot des haies", "proies_items (Grive litorne) : Escargots"],
  ["Grive litorne", "Escargot des jardins", "proies_items (Grive litorne) : Escargots"],
  ["Grive musicienne", "Escargot de Bourgogne", "proies_items (Grive musicienne) : Escargots"],
  ["Grive musicienne", "Escargot des haies", "predateurs_items (Escargot des haies) : Grive musicienne ; proies_items (Grive musicienne) : Escargots"],
  ["Grive musicienne", "Escargot des jardins", "proies_items (Grive musicienne) : Escargots ; predateurs_items (Escargot des jardins) : Grive musicienne"],
  ["Grive musicienne", "Limace cendrée", "proies_items (Grive musicienne) : Limaces"],
  ["Grive musicienne", "Limace léopard", "proies_items (Grive musicienne) : Limaces"],
  ["Grue cendrée", "Escargot de Bourgogne", "proies_items (Grue cendrée) : Escargots"],
  ["Grue cendrée", "Escargot des haies", "proies_items (Grue cendrée) : Escargots"],
  ["Grue cendrée", "Escargot des jardins", "proies_items (Grue cendrée) : Escargots"],
  ["Guêpier d'Europe", "Bourdon des Alpes", "predateurs_items (Bourdon des Alpes) : Guêpiers"],
  ["Guêpier d'Europe", "Frelon asiatique", "predateurs_items (Frelon asiatique) : Guêpier d'Europe"],
  ["Guêpier d'Europe", "Frelon européen", "predateurs_items (Frelon européen) : Guêpier d'Europe"],
  ["Guêpier d'Europe", "Libellule à quatre taches", "proies_items (Guêpier d'Europe) : Libellules"],
  ["Guêpier d'Europe", "Libellule déprimée", "proies_items (Guêpier d'Europe) : Libellules"],
  ["Hérisson d'Europe", "Carabe doré", "predateurs_items (Carabe doré) : Hérissons"],
  ["Hérisson d'Europe", "Cloporte commun", "predateurs_items (Cloporte commun) : Hérissons"],
  ["Hérisson d'Europe", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Hérisson"],
  ["Hérisson d'Europe", "Crapaud commun", "predateurs_items (Crapaud commun) : Hérisson"],
  ["Hérisson d'Europe", "Engoulevent d'Europe", "predateurs_items (Engoulevent d'Europe) : Hérisson"],
  ["Hérisson d'Europe", "Escargot de Bourgogne", "proies_items (Hérisson d'Europe) : Escargots ; predateurs_items (Escargot de Bourgogne) : Hérisson"],
  ["Hérisson d'Europe", "Escargot des haies", "proies_items (Hérisson d'Europe) : Escargots ; predateurs_items (Escargot des haies) : Hérisson"],
  ["Hérisson d'Europe", "Escargot des jardins", "proies_items (Hérisson d'Europe) : Escargots"],
  ["Hérisson d'Europe", "Hanneton commun", "predateurs_items (Hanneton commun) : Hérissons"],
  ["Hérisson d'Europe", "Iule à pattes blanches", "predateurs_items (Iule à pattes blanches) : Hérissons"],
  ["Hérisson d'Europe", "Limace cendrée", "proies_items (Hérisson d'Europe) : Limaces"],
  ["Hérisson d'Europe", "Limace léopard", "proies_items (Hérisson d'Europe) : Limaces ; predateurs_items (Limace léopard) : Hérisson"],
  ["Hérisson d'Europe", "Tarente de Maurétanie", "predateurs_items (Tarente de Maurétanie) : Hérisson"],
  ["Hérisson d'Europe", "Triton crêté", "predateurs_items (Triton crêté) : Hérisson"],
  ["Hermine", "Belette", "predateurs_items (Belette) : Hermine"],
  ["Hermine", "Bouvreuil pivoine", "predateurs_items (Bouvreuil pivoine) : Hermines"],
  ["Hermine", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Hermine"],
  ["Hermine", "Campagnol des neiges", "predateurs_items (Campagnol des neiges) : Hermine"],
  ["Hermine", "Campagnol roussâtre", "predateurs_items (Campagnol roussâtre) : Hermine"],
  ["Hermine", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Hermine"],
  ["Hermine", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Hermine"],
  ["Hermine", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Hermine"],
  ["Hermine", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Hermine"],
  ["Hermine", "Gorgebleue à miroir", "predateurs_items (Gorgebleue à miroir) : Hermine"],
  ["Hermine", "Grand hamster", "predateurs_items (Grand hamster) : Hermine"],
  ["Hermine", "Lézard des murailles", "predateurs_items (Lézard des murailles) : Hermine"],
  ["Hermine", "Lièvre variable", "predateurs_items (Lièvre variable) : Hermine"],
  ["Hermine", "Merle à plastron", "predateurs_items (Merle à plastron) : Hermine"],
  ["Hermine", "Merle noir", "predateurs_items (Merle noir) : Hermine"],
  ["Hermine", "Mouette rieuse", "predateurs_items (Mouette rieuse) : Hermine"],
  ["Hermine", "Musaraigne carrelet", "predateurs_items (Musaraigne carrelet) : Hermine"],
  ["Hermine", "Musaraigne couronnée", "predateurs_items (Musaraigne couronnée) : Hermine"],
  ["Hermine", "Musaraigne pygmée", "predateurs_items (Musaraigne pygmée) : Hermine"],
  ["Hermine", "Niverolle alpine", "predateurs_items (Niverolle alpine) : Hermine"],
  ["Hermine", "Perdrix bartavelle", "predateurs_items (Perdrix bartavelle) : Hermine"],
  ["Hermine", "Pipit spioncelle", "predateurs_items (Pipit spioncelle) : Hermines"],
  ["Hermine", "Pouillot véloce", "predateurs_items (Pouillot véloce) : Hermine"],
  ["Hermine", "Rat noir", "predateurs_items (Rat noir) : Hermine"],
  ["Hermine", "Rousserolle effarvatte", "predateurs_items (Rousserolle effarvatte) : Hermine"],
  ["Hermine", "Tarier des prés", "predateurs_items (Tarier des prés) : Hermine"],
  ["Hermine", "Torcol fourmilier", "predateurs_items (Torcol fourmilier) : Hermines"],
  ["Héron cendré", "Anguille européenne", "predateurs_items (Anguille européenne) : Hérons"],
  ["Héron cendré", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Hérons"],
  ["Héron cendré", "Campagnol provençal", "predateurs_items (Campagnol provençal) : Héron cendré"],
  ["Héron cendré", "Cistude d'Europe", "predateurs_items (Cistude d'Europe) : Hérons"],
  ["Héron cendré", "Crabe bleu", "predateurs_items (Crabe bleu) : Hérons"],
  ["Héron cendré", "Crabe marbré", "predateurs_items (Crabe marbré) : Hérons"],
  ["Héron cendré", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Hérons"],
  ["Héron cendré", "Crapaud commun", "predateurs_items (Crapaud commun) : Héron"],
  ["Héron cendré", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Hérons"],
  ["Héron cendré", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Hérons"],
  ["Héron cendré", "Épinochette", "predateurs_items (Épinochette) : Hérons"],
  ["Héron cendré", "Gallinule poule-d'eau", "predateurs_items (Gallinule poule-d'eau) : Héron cendré"],
  ["Héron cendré", "Grémille", "predateurs_items (Grémille) : Héron cendré"],
  ["Héron cendré", "Grenouille rousse", "predateurs_items (Grenouille rousse) : Héron cendré"],
  ["Héron cendré", "Grenouille verte", "predateurs_items (Grenouille verte) : Héron"],
  ["Héron cendré", "Perche commune", "predateurs_items (Perche commune) : Héron"],
  ["Héron cendré", "Rainette verte", "predateurs_items (Rainette verte) : Héron"],
  ["Héron cendré", "Sonneur à ventre jaune", "predateurs_items (Sonneur à ventre jaune) : Hérons"],
  ["Héron cendré", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Hérons"],
  ["Héron cendré", "Triton crêté", "predateurs_items (Triton crêté) : Hérons"],
  ["Héron garde-bœufs", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Hérons"],
  ["Héron garde-bœufs", "Crabe marbré", "predateurs_items (Crabe marbré) : Hérons"],
  ["Héron garde-bœufs", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Hérons"],
  ["Héron garde-bœufs", "Crapaud commun", "predateurs_items (Crapaud commun) : Héron"],
  ["Héron garde-bœufs", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Hérons"],
  ["Héron garde-bœufs", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Hérons"],
  ["Héron garde-bœufs", "Épinochette", "predateurs_items (Épinochette) : Hérons"],
  ["Héron garde-bœufs", "Grenouille verte", "predateurs_items (Grenouille verte) : Héron"],
  ["Héron garde-bœufs", "Rainette verte", "predateurs_items (Rainette verte) : Héron"],
  ["Héron garde-bœufs", "Sonneur à ventre jaune", "predateurs_items (Sonneur à ventre jaune) : Hérons"],
  ["Héron garde-bœufs", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Hérons"],
  ["Héron garde-bœufs", "Triton crêté", "predateurs_items (Triton crêté) : Hérons"],
  ["Héron pourpré", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Hérons"],
  ["Héron pourpré", "Crabe marbré", "predateurs_items (Crabe marbré) : Hérons"],
  ["Héron pourpré", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Hérons"],
  ["Héron pourpré", "Crapaud commun", "predateurs_items (Crapaud commun) : Héron"],
  ["Héron pourpré", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Hérons"],
  ["Héron pourpré", "Épinochette", "predateurs_items (Épinochette) : Hérons"],
  ["Héron pourpré", "Grenouille verte", "predateurs_items (Grenouille verte) : Héron"],
  ["Héron pourpré", "Rainette verte", "predateurs_items (Rainette verte) : Héron"],
  ["Héron pourpré", "Sonneur à ventre jaune", "predateurs_items (Sonneur à ventre jaune) : Hérons"],
  ["Héron pourpré", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Hérons"],
  ["Héron pourpré", "Triton crêté", "predateurs_items (Triton crêté) : Hérons"],
  ["Hibou moyen-duc", "Merle à plastron", "predateurs_items (Merle à plastron) : Hibou moyen-duc"],
  ["Hibou moyen-duc", "Oreillard roux", "predateurs_items (Oreillard roux) : Hibou moyen-duc"],
  ["Hirondelle de rochers", "Fourmi moissonneuse", "proies_items (Hirondelle de rochers) : Fourmis"],
  ["Hirondelle de rochers", "Fourmi rousse des bois", "proies_items (Hirondelle de rochers) : Fourmis"],
  ["Huîtrier pie", "Arénicole", "predateurs_items (Arénicole) : Huîtrier pie"],
  ["Huîtrier pie", "Coque commune", "predateurs_items (Coque commune) : Huîtrier pie"],
  ["Huîtrier pie", "Huître plate", "predateurs_items (Huître plate) : Huîtrier pie"],
  ["Huppe fasciée", "Limace cendrée", "proies_items (Huppe fasciée) : Limaces"],
  ["Huppe fasciée", "Limace léopard", "proies_items (Huppe fasciée) : Limaces"],
  ["Huppe fasciée", "Processionnaire du pin", "predateurs_items (Processionnaire du pin) : Huppe fasciée"],
  ["Ibis falcinelle", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Ibis falcinelle"],
  ["Langouste rouge", "Oursin noir", "predateurs_items (Oursin noir) : Langouste"],
  ["Langouste rouge", "Oursin violet", "predateurs_items (Oursin violet) : Langouste"],
  ["Lérot", "Hirondelle rustique", "predateurs_items (Hirondelle rustique) : Lérots"],
  ["Lérot", "Minioptère de Schreibers", "predateurs_items (Minioptère de Schreibers) : Lérot"],
  ["Lérot", "Molosse de Cestoni", "predateurs_items (Molosse de Cestoni) : Lérot"],
  ["Lézard catalan", "Cloporte commun", "proies_items (Lézard catalan) : Cloportes"],
  ["Lézard catalan", "Cloporte des murs", "proies_items (Lézard catalan) : Cloportes"],
  ["Lézard catalan", "Cloporte rugueux", "proies_items (Lézard catalan) : Cloportes"],
  ["Lézard de Bonnal", "Fourmi rousse des bois", "proies_items (Lézard de Bonnal) : Fourmis"],
  ["Lézard des murailles", "Limace cendrée", "proies_items (Lézard des murailles) : Limaces"],
  ["Lézard des murailles", "Limace léopard", "proies_items (Lézard des murailles) : Limaces"],
  ["Lézard ocellé", "Escargot de Bourgogne", "proies_items (Lézard ocellé) : Escargots"],
  ["Lézard ocellé", "Escargot des haies", "proies_items (Lézard ocellé) : Escargots"],
  ["Lézard ocellé", "Escargot des jardins", "proies_items (Lézard ocellé) : Escargots"],
  ["Lézard vert occidental", "Cloporte commun", "proies_items (Lézard vert occidental) : Cloportes"],
  ["Lézard vert occidental", "Cloporte des murs", "proies_items (Lézard vert occidental) : Cloportes"],
  ["Lézard vert occidental", "Cloporte rugueux", "proies_items (Lézard vert occidental) : Cloportes"],
  ["Lézard vivipare", "Fourmi rousse des bois", "proies_items (Lézard vivipare) : Fourmis"],
  ["Libellule à quatre taches", "Agrion de Mercure", "predateurs_items (Agrion de Mercure) : Libellules"],
  ["Libellule à quatre taches", "Ascalaphe soufré", "predateurs_items (Ascalaphe soufré) : Libellules"],
  ["Libellule à quatre taches", "Morio", "predateurs_items (Morio) : Libellules"],
  ["Libellule déprimée", "Agrion de Mercure", "predateurs_items (Agrion de Mercure) : Libellules"],
  ["Libellule déprimée", "Ascalaphe soufré", "predateurs_items (Ascalaphe soufré) : Libellules"],
  ["Libellule déprimée", "Morio", "predateurs_items (Morio) : Libellules"],
  ["Limace léopard", "Limace cendrée", "proies_items (Limace léopard) : Limaces"],
  ["Lithobie à pinces", "Cloporte commun", "proies_items (Lithobie à pinces) : Cloportes"],
  ["Lithobie à pinces", "Cloporte des murs", "proies_items (Lithobie à pinces) : Cloportes"],
  ["Lithobie à pinces", "Cloporte rugueux", "proies_items (Lithobie à pinces) : Cloportes"],
  ["Lithobie à pinces", "Limace cendrée", "proies_items (Lithobie à pinces) : Limaces"],
  ["Lithobie à pinces", "Limace léopard", "proies_items (Lithobie à pinces) : Limaces"],
  ["Lote", "Chabot", "predateurs_items (Chabot) : Lote"],
  ["Lote", "Corégone", "predateurs_items (Corégone) : Lote"],
  ["Loup gris", "Blaireau européen", "predateurs_items (Blaireau européen) : Loup"],
  ["Loup gris", "Castor d'Europe", "predateurs_items (Castor d'Europe) : Loup"],
  ["Loup gris", "Cerf élaphe", "predateurs_items (Cerf élaphe) : Loup ; proies_items (Loup gris) : Cerfs"],
  ["Loup gris", "Chamois", "predateurs_items (Chamois) : Loup ; proies_items (Loup gris) : Chamois"],
  ["Loup gris", "Chat forestier", "predateurs_items (Chat forestier) : Loup"],
  ["Loup gris", "Chevreuil", "predateurs_items (Chevreuil) : Loup ; proies_items (Loup gris) : Chevreuils"],
  ["Loup gris", "Lynx boréal", "predateurs_items (Lynx boréal) : Loup gris"],
  ["Loup gris", "Martre des pins", "predateurs_items (Martre des pins) : Loup"],
  ["Loup gris", "Mouflon méditerranéen", "predateurs_items (Mouflon méditerranéen) : Loup"],
  ["Loup gris", "Renard roux", "predateurs_items (Renard roux) : Loup"],
  ["Loup gris", "Sanglier", "predateurs_items (Sanglier) : Loup"],
  ["Loutre d'Europe", "Barbeau fluviatile", "predateurs_items (Barbeau fluviatile) : Loutre"],
  ["Loutre d'Europe", "Brochet", "predateurs_items (Brochet) : Loutre d'Europe"],
  ["Loutre d'Europe", "Canard colvert", "predateurs_items (Canard colvert) : Loutre"],
  ["Loutre d'Europe", "Crabe marbré", "predateurs_items (Crabe marbré) : Loutre"],
  ["Loutre d'Europe", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Loutre"],
  ["Loutre d'Europe", "Crapaud épineux", "predateurs_items (Crapaud épineux) : Loutre"],
  ["Loutre d'Europe", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Loutre"],
  ["Loutre d'Europe", "Écrevisse à pattes blanches", "predateurs_items (Écrevisse à pattes blanches) : Loutre"],
  ["Loutre d'Europe", "Goujon commun", "predateurs_items (Goujon commun) : Loutre"],
  ["Loutre d'Europe", "Grenouille rieuse", "predateurs_items (Grenouille rieuse) : Loutre"],
  ["Loutre d'Europe", "Grenouille rousse", "predateurs_items (Grenouille rousse) : Loutre"],
  ["Loutre d'Europe", "Râle des genêts", "predateurs_items (Râle des genêts) : Loutre d'Europe"],
  ["Loutre d'Europe", "Rat musqué", "predateurs_items (Rat musqué) : Loutre"],
  ["Loutre d'Europe", "Tortue de Floride", "predateurs_items (Tortue de Floride) : Loutres"],
  ["Loutre d'Europe", "Vipère de Seoane", "predateurs_items (Vipère de Seoane) : Loutre"],
  ["Lycose de Narbonne", "Cloporte commun", "proies_items (Lycose de Narbonne) : Cloportes"],
  ["Lycose de Narbonne", "Cloporte des murs", "proies_items (Lycose de Narbonne) : Cloportes"],
  ["Lynx boréal", "Blaireau européen", "predateurs_items (Blaireau européen) : Lynx"],
  ["Lynx boréal", "Castor d'Europe", "predateurs_items (Castor d'Europe) : Lynx"],
  ["Lynx boréal", "Cerf élaphe", "predateurs_items (Cerf élaphe) : Lynx"],
  ["Lynx boréal", "Chamois", "predateurs_items (Chamois) : Lynx ; proies_items (Lynx boréal) : Chamois"],
  ["Lynx boréal", "Chevreuil", "predateurs_items (Chevreuil) : Lynx ; proies_items (Lynx boréal) : Chevreuils"],
  ["Lynx boréal", "Fouine", "predateurs_items (Fouine) : Lynx"],
  ["Lynx boréal", "Lièvre d'Europe", "proies_items (Lynx boréal) : Lièvres"],
  ["Lynx boréal", "Lièvre variable", "proies_items (Lynx boréal) : Lièvres"],
  ["Lynx boréal", "Martre des pins", "predateurs_items (Martre des pins) : Lynx"],
  ["Lynx boréal", "Mouflon méditerranéen", "predateurs_items (Mouflon méditerranéen) : Lynx"],
  ["Lynx boréal", "Renard roux", "predateurs_items (Renard roux) : Lynx"],
  ["Lynx boréal", "Sanglier", "predateurs_items (Sanglier) : Lynx"],
  ["Macareux moine", "Lançon", "predateurs_items (Lançon) : Macareux"],
  ["Mante religieuse", "Cigale plébéienne", "predateurs_items (Cigale plébéienne) : Mantes"],
  ["Mante religieuse", "Morio", "predateurs_items (Morio) : Mantes"],
  ["Martin-pêcheur d'Europe", "Goujon commun", "predateurs_items (Goujon commun) : Martin-pêcheur"],
  ["Martin-pêcheur d'Europe", "Vairon", "predateurs_items (Vairon) : Martin-pêcheur"],
  ["Martre des pins", "Autour des palombes", "predateurs_items (Autour des palombes) : Martres"],
  ["Martre des pins", "Campagnol agreste", "predateurs_items (Campagnol agreste) : Belettes et martres"],
  ["Martre des pins", "Chevêchette d'Europe", "predateurs_items (Chevêchette d'Europe) : Martre"],
  ["Martre des pins", "Choucas des tours", "predateurs_items (Choucas des tours) : Martre"],
  ["Martre des pins", "Chouette de Tengmalm", "predateurs_items (Chouette de Tengmalm) : Martre des pins"],
  ["Martre des pins", "Coronelle lisse", "predateurs_items (Coronelle lisse) : Belettes et martres"],
  ["Martre des pins", "Couleuvre d'Esculape", "predateurs_items (Couleuvre d'Esculape) : Belettes et martres"],
  ["Martre des pins", "Crapaud épineux", "predateurs_items (Crapaud épineux) : Belettes et martres"],
  ["Martre des pins", "Écureuil roux", "predateurs_items (Écureuil roux) : Martre des pins"],
  ["Martre des pins", "Engoulevent d'Europe", "predateurs_items (Engoulevent d'Europe) : Martre"],
  ["Martre des pins", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Martre"],
  ["Martre des pins", "Geai des chênes", "predateurs_items (Geai des chênes) : Martre des pins"],
  ["Martre des pins", "Gélinotte des bois", "predateurs_items (Gélinotte des bois) : Martre"],
  ["Martre des pins", "Goéland leucophée", "predateurs_items (Goéland leucophée) : Belettes et martres"],
  ["Martre des pins", "Grand tétras", "predateurs_items (Grand tétras) : Martres"],
  ["Martre des pins", "Grenouille verte", "predateurs_items (Grenouille verte) : Martre"],
  ["Martre des pins", "Grosbec casse-noyaux", "predateurs_items (Grosbec casse-noyaux) : Martres"],
  ["Martre des pins", "Hérisson d'Europe", "predateurs_items (Hérisson d'Europe) : Martre"],
  ["Martre des pins", "Hibou moyen-duc", "predateurs_items (Hibou moyen-duc) : Martres"],
  ["Martre des pins", "Lézard des souches", "predateurs_items (Lézard des souches) : Belettes et martres"],
  ["Martre des pins", "Lièvre variable", "predateurs_items (Lièvre variable) : Martre"],
  ["Martre des pins", "Loir gris", "predateurs_items (Loir gris) : Martre"],
  ["Martre des pins", "Musaraigne des jardins", "predateurs_items (Musaraigne des jardins) : Martre"],
  ["Martre des pins", "Petit rhinolophe", "predateurs_items (Petit rhinolophe) : Martre des pins"],
  ["Martre des pins", "Pic épeiche", "predateurs_items (Pic épeiche) : Martre"],
  ["Martre des pins", "Pic noir", "predateurs_items (Pic noir) : Martre des pins"],
  ["Martre des pins", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Martre"],
  ["Martre des pins", "Rat noir", "predateurs_items (Rat noir) : Martre"],
  ["Martre des pins", "Rollier d'Europe", "predateurs_items (Rollier d'Europe) : Martres"],
  ["Martre des pins", "Surmulot", "predateurs_items (Surmulot) : Belettes et martres"],
  ["Martre des pins", "Tétras lyre", "predateurs_items (Tétras lyre) : Belettes et martres"],
  ["Martre des pins", "Torcol fourmilier", "predateurs_items (Torcol fourmilier) : Martres"],
  ["Martre des pins", "Tourterelle des bois", "predateurs_items (Tourterelle des bois) : Belettes et martres"],
  ["Merle à plastron", "Escargot de Bourgogne", "proies_items (Merle à plastron) : Escargots"],
  ["Merle à plastron", "Escargot des haies", "proies_items (Merle à plastron) : Escargots"],
  ["Merle à plastron", "Escargot des jardins", "proies_items (Merle à plastron) : Escargots"],
  ["Merle à plastron", "Ver du fumier", "predateurs_items (Ver du fumier) : Merles"],
  ["Merle noir", "Escargot de Bourgogne", "proies_items (Merle noir) : Escargots"],
  ["Merle noir", "Escargot des haies", "proies_items (Merle noir) : Escargots"],
  ["Merle noir", "Escargot des jardins", "proies_items (Merle noir) : Escargots"],
  ["Merle noir", "Ver du fumier", "predateurs_items (Ver du fumier) : Merles"],
  ["Mérou brun", "Rouget de roche", "predateurs_items (Rouget de roche) : Mérou brun"],
  ["Mésange bleue", "Robert-le-diable", "predateurs_items (Robert-le-diable) : Mésanges bleues"],
  ["Méta des cavernes", "Limace cendrée", "proies_items (Méta des cavernes) : Limaces"],
  ["Méta des cavernes", "Limace léopard", "proies_items (Méta des cavernes) : Limaces"],
  ["Milan noir", "Grand hamster", "predateurs_items (Grand hamster) : Milan noir"],
  ["Milan royal", "Grand hamster", "predateurs_items (Grand hamster) : Milan royal"],
  ["Milan royal", "Lapin de garenne", "proies_items (Milan royal) : Lapins"],
  ["Moineau domestique", "Piéride de la rave", "predateurs_items (Piéride de la rave) : Moineau domestique"],
  ["Moineau domestique", "Pyrale du buis", "predateurs_items (Pyrale du buis) : Moineau domestique"],
  ["Mouette rieuse", "Sterne naine", "predateurs_items (Sterne naine) : Mouettes"],
  ["Mouette rieuse", "Ver du fumier", "predateurs_items (Ver du fumier) : Mouettes"],
  ["Mouette tridactyle", "Sterne naine", "predateurs_items (Sterne naine) : Mouettes"],
  ["Mouette tridactyle", "Ver du fumier", "predateurs_items (Ver du fumier) : Mouettes"],
  ["Mulot à collier", "Escargot des haies", "predateurs_items (Escargot des haies) : Mulot"],
  ["Mulot sylvestre", "Escargot des haies", "predateurs_items (Escargot des haies) : Mulot ; proies_items (Mulot sylvestre) : Escargots"],
  ["Mulot sylvestre", "Escargot des jardins", "proies_items (Mulot sylvestre) : Escargots"],
  ["Murin du Maghreb", "Criquet égyptien", "proies_items (Murin du Maghreb) : Criquets"],
  ["Murin du Maghreb", "Grillon champêtre", "proies_items (Murin du Maghreb) : Grillons"],
  ["Murin du Maghreb", "Scorpion noir à queue jaune", "proies_items (Murin du Maghreb) : Scorpions"],
  ["Musaraigne alpine", "Escargot des haies", "proies_items (Musaraigne alpine) : Escargots"],
  ["Musaraigne alpine", "Escargot des jardins", "proies_items (Musaraigne alpine) : Escargots"],
  ["Musaraigne carrelet", "Escargot des haies", "proies_items (Musaraigne carrelet) : Escargots"],
  ["Musaraigne carrelet", "Escargot des jardins", "proies_items (Musaraigne carrelet) : Escargots"],
  ["Musaraigne carrelet", "Limace cendrée", "proies_items (Musaraigne carrelet) : Limaces"],
  ["Musaraigne carrelet", "Limace léopard", "proies_items (Musaraigne carrelet) : Limaces"],
  ["Musaraigne couronnée", "Escargot des haies", "proies_items (Musaraigne couronnée) : Escargots"],
  ["Musaraigne couronnée", "Escargot des jardins", "proies_items (Musaraigne couronnée) : Escargots"],
  ["Musaraigne des jardins", "Escargot des haies", "proies_items (Musaraigne des jardins) : Escargots"],
  ["Musaraigne des jardins", "Escargot des jardins", "proies_items (Musaraigne des jardins) : Escargots"],
  ["Noctule commune", "Fourmi rousse des bois", "proies_items (Noctule commune) : Fourmis"],
  ["Œdicnème criard", "Escargot de Bourgogne", "proies_items (Œdicnème criard) : Escargots"],
  ["Œdicnème criard", "Escargot des haies", "proies_items (Œdicnème criard) : Escargots"],
  ["Œdicnème criard", "Escargot des jardins", "proies_items (Œdicnème criard) : Escargots"],
  ["Orvet fragile", "Escargot de Bourgogne", "proies_items (Orvet fragile) : Escargots"],
  ["Orvet fragile", "Escargot des haies", "proies_items (Orvet fragile) : Escargots"],
  ["Orvet fragile", "Escargot des jardins", "proies_items (Orvet fragile) : Escargots"],
  ["Orvet fragile", "Limace cendrée", "proies_items (Orvet fragile) : Limaces"],
  ["Orvet fragile", "Limace léopard", "proies_items (Orvet fragile) : Limaces"],
  ["Ours brun", "Bouquetin ibérique", "predateurs_items (Bouquetin ibérique) : Ours"],
  ["Pachyure étrusque", "Escargot des haies", "proies_items (Pachyure étrusque) : Escargots"],
  ["Pachyure étrusque", "Escargot des jardins", "proies_items (Pachyure étrusque) : Escargots"],
  ["Perche commune", "Ablette", "predateurs_items (Ablette) : Perche"],
  ["Perche commune", "Brème commune", "predateurs_items (Brème commune) : Perche"],
  ["Perche commune", "Chabot", "predateurs_items (Chabot) : Perche"],
  ["Perche commune", "Écrevisse à pattes blanches", "predateurs_items (Écrevisse à pattes blanches) : Perche"],
  ["Perche commune", "Gardon", "predateurs_items (Gardon) : Perche"],
  ["Perche commune", "Pseudorasbora", "predateurs_items (Pseudorasbora) : Perche"],
  ["Perche commune", "Spirlin", "predateurs_items (Spirlin) : Perche"],
  ["Perche commune", "Triton palmé", "predateurs_items (Triton palmé) : Perches"],
  ["Perche commune", "Vairon", "predateurs_items (Vairon) : Perche"],
  ["Perche soleil", "Triton palmé", "predateurs_items (Triton palmé) : Perches"],
  ["Pholque phalangide", "Cloporte commun", "proies_items (Pholque phalangide) : Cloportes"],
  ["Pholque phalangide", "Cloporte des murs", "proies_items (Pholque phalangide) : Cloportes"],
  ["Pholque phalangide", "Cloporte rugueux", "proies_items (Pholque phalangide) : Cloportes"],
  ["Pholque phalangide", "Tégénaire des maisons", "predateurs_items (Tégénaire des maisons) : Pholque"],
  ["Phoque gris", "Congre", "predateurs_items (Congre) : Phoques"],
  ["Phoque gris", "Goéland argenté", "predateurs_items (Goéland argenté) : Phoques gris"],
  ["Phoque gris", "Maquereau commun", "predateurs_items (Maquereau commun) : Phoques"],
  ["Phoque gris", "Marsouin commun", "predateurs_items (Marsouin commun) : Phoque gris"],
  ["Phoque gris", "Saumon atlantique", "predateurs_items (Saumon atlantique) : Phoques"],
  ["Phoque gris", "Seiche commune", "predateurs_items (Seiche commune) : Phoques"],
  ["Phoque gris", "Sole commune", "predateurs_items (Sole commune) : Phoques"],
  ["Phoque veau-marin", "Maquereau commun", "predateurs_items (Maquereau commun) : Phoques"],
  ["Phoque veau-marin", "Saumon atlantique", "predateurs_items (Saumon atlantique) : Phoques"],
  ["Phoque veau-marin", "Seiche commune", "predateurs_items (Seiche commune) : Phoques"],
  ["Phoque veau-marin", "Sole commune", "predateurs_items (Sole commune) : Phoques"],
  ["Pic cendré", "Fourmi rousse des bois", "predateurs_items (Fourmi rousse des bois) : Pic cendré ; proies_items (Pic cendré) : Fourmis"],
  ["Pic épeiche", "Fourmi moissonneuse", "proies_items (Pic épeiche) : Fourmis"],
  ["Pic épeiche", "Fourmi rousse des bois", "proies_items (Pic épeiche) : Fourmis"],
  ["Pic épeiche", "Grimpereau des bois", "predateurs_items (Grimpereau des bois) : Pic épeiche"],
  ["Pic épeiche", "Mésange boréale", "predateurs_items (Mésange boréale) : Pic épeiche"],
  ["Pic épeiche", "Mésange charbonnière", "predateurs_items (Mésange charbonnière) : Pic épeiche"],
  ["Pic épeiche", "Mésange noire", "predateurs_items (Mésange noire) : Pic épeiche"],
  ["Pic épeiche", "Sittelle corse", "predateurs_items (Sittelle corse) : Pics épeiches"],
  ["Pic noir", "Fourmi rousse des bois", "proies_items (Pic noir) : Fourmis ; predateurs_items (Fourmi rousse des bois) : Pic noir"],
  ["Pic vert", "Fourmi moissonneuse", "proies_items (Pic vert) : Fourmis"],
  ["Pic vert", "Fourmi rousse des bois", "predateurs_items (Fourmi rousse des bois) : Pic vert ; proies_items (Pic vert) : Fourmis"],
  ["Pie bavarde", "Avocette élégante", "predateurs_items (Avocette élégante) : Pie"],
  ["Pie bavarde", "Bouvreuil pivoine", "predateurs_items (Bouvreuil pivoine) : Pies"],
  ["Pie bavarde", "Écureuil roux", "predateurs_items (Écureuil roux) : Pies"],
  ["Pie bavarde", "Fauvette à tête noire", "predateurs_items (Fauvette à tête noire) : Pie"],
  ["Pie bavarde", "Fauvette des jardins", "predateurs_items (Fauvette des jardins) : Pie"],
  ["Pie bavarde", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Pies"],
  ["Pie bavarde", "Gorgebleue à miroir", "predateurs_items (Gorgebleue à miroir) : Pie"],
  ["Pie bavarde", "Grive musicienne", "predateurs_items (Grive musicienne) : Pie bavarde"],
  ["Pie bavarde", "Lucane cerf-volant", "predateurs_items (Lucane cerf-volant) : Pies"],
  ["Pie bavarde", "Moineau friquet", "predateurs_items (Moineau friquet) : Pie"],
  ["Pie bavarde", "Pie-grièche méridionale", "predateurs_items (Pie-grièche méridionale) : Pie"],
  ["Pie bavarde", "Pouillot véloce", "predateurs_items (Pouillot véloce) : Pie bavarde"],
  ["Pie bavarde", "Rougegorge familier", "predateurs_items (Rougegorge familier) : Pie"],
  ["Pie bavarde", "Tarier des prés", "predateurs_items (Tarier des prés) : Pies"],
  ["Pie bavarde", "Tortue d'Hermann", "predateurs_items (Tortue d'Hermann) : Pies"],
  ["Pie bavarde", "Troglodyte mignon", "predateurs_items (Troglodyte mignon) : Pie bavarde"],
  ["Pie-grièche à tête rousse", "Escargot des haies", "proies_items (Pie-grièche à tête rousse) : Escargots"],
  ["Pie-grièche à tête rousse", "Escargot des jardins", "proies_items (Pie-grièche à tête rousse) : Escargots"],
  ["Pipit farlouse", "Escargot des haies", "proies_items (Pipit farlouse) : Escargots"],
  ["Pipit farlouse", "Escargot des jardins", "proies_items (Pipit farlouse) : Escargots"],
  ["Pipit rousseline", "Fourmi moissonneuse", "proies_items (Pipit rousseline) : Fourmis"],
  ["Pipit rousseline", "Fourmi rousse des bois", "proies_items (Pipit rousseline) : Fourmis"],
  ["Pipit spioncelle", "Escargot des haies", "proies_items (Pipit spioncelle) : Escargots"],
  ["Pipit spioncelle", "Escargot des jardins", "proies_items (Pipit spioncelle) : Escargots"],
  ["Poulpe commun", "Anémone verte", "predateurs_items (Anémone verte) : Poulpes"],
  ["Poulpe commun", "Crabe vert", "predateurs_items (Crabe vert) : Poulpes"],
  ["Poulpe commun", "Grande nacre", "predateurs_items (Grande nacre) : Poulpes"],
  ["Poulpe commun", "Tourteau", "predateurs_items (Tourteau) : Poulpe"],
  ["Psammodrome algire", "Fourmi moissonneuse", "proies_items (Psammodrome algire) : Fourmis"],
  ["Psammodrome algire", "Fourmi rousse des bois", "proies_items (Psammodrome algire) : Fourmis"],
  ["Putois d'Europe", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Putois"],
  ["Putois d'Europe", "Crapaud commun", "predateurs_items (Crapaud commun) : Putois"],
  ["Putois d'Europe", "Crapaud vert", "predateurs_items (Crapaud vert) : Putois"],
  ["Putois d'Europe", "Grand hamster", "predateurs_items (Grand hamster) : Putois"],
  ["Putois d'Europe", "Grenouille agile", "predateurs_items (Grenouille agile) : Putois"],
  ["Putois d'Europe", "Lapin de garenne", "proies_items (Putois d'Europe) : Lapins"],
  ["Putois d'Europe", "Musaraigne couronnée", "predateurs_items (Musaraigne couronnée) : Putois"],
  ["Putois d'Europe", "Râle des genêts", "predateurs_items (Râle des genêts) : Putois"],
  ["Putois d'Europe", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Putois"],
  ["Putois d'Europe", "Vison d'Europe", "predateurs_items (Vison d'Europe) : Putois"],
  ["Raie bouclée", "Rouget de roche", "predateurs_items (Rouget de roche) : Raie bouclée"],
  ["Rainette méridionale", "Pisaure admirable", "predateurs_items (Pisaure admirable) : Rainettes"],
  ["Rainette sarde", "Pisaure admirable", "predateurs_items (Pisaure admirable) : Rainettes"],
  ["Rainette verte", "Limace cendrée", "proies_items (Rainette verte) : Limaces"],
  ["Rainette verte", "Limace léopard", "proies_items (Rainette verte) : Limaces"],
  ["Rainette verte", "Pisaure admirable", "predateurs_items (Pisaure admirable) : Rainettes"],
  ["Râle des genêts", "Escargot de Bourgogne", "proies_items (Râle des genêts) : Escargots"],
  ["Râle des genêts", "Escargot des haies", "proies_items (Râle des genêts) : Escargots"],
  ["Râle des genêts", "Escargot des jardins", "proies_items (Râle des genêts) : Escargots"],
  ["Râle des genêts", "Limace cendrée", "proies_items (Râle des genêts) : Limaces"],
  ["Râle des genêts", "Limace léopard", "proies_items (Râle des genêts) : Limaces"],
  ["Rat des moissons", "Rousserolle effarvatte", "predateurs_items (Rousserolle effarvatte) : Rat des moissons"],
  ["Rat musqué", "Anodonte des cygnes", "predateurs_items (Anodonte des cygnes) : Rat musqué"],
  ["Rat musqué", "Corbicule asiatique", "predateurs_items (Corbicule asiatique) : Rat musqué"],
  ["Rat musqué", "Moule zébrée", "predateurs_items (Moule zébrée) : Rat musqué"],
  ["Rat musqué", "Mulette épaisse", "predateurs_items (Mulette épaisse) : Rat musqué"],
  ["Rat musqué", "Mulette perlière", "predateurs_items (Mulette perlière) : Rat musqué"],
  ["Raton laveur", "Fuligule milouin", "predateurs_items (Fuligule milouin) : Raton laveur"],
  ["Raton laveur", "Grande aigrette", "predateurs_items (Grande aigrette) : Ratons laveurs"],
  ["Raton laveur", "Mulette perlière", "predateurs_items (Mulette perlière) : Raton laveur"],
  ["Renard roux", "Alouette des champs", "predateurs_items (Alouette des champs) : Renards"],
  ["Renard roux", "Avocette élégante", "predateurs_items (Avocette élégante) : Renard"],
  ["Renard roux", "Barge à queue noire", "predateurs_items (Barge à queue noire) : Renard"],
  ["Renard roux", "Bécasseau variable", "predateurs_items (Bécasseau variable) : Renard"],
  ["Renard roux", "Belette", "predateurs_items (Belette) : Renard"],
  ["Renard roux", "Blaireau européen", "predateurs_items (Blaireau européen) : Renard"],
  ["Renard roux", "Bouquetin ibérique", "predateurs_items (Bouquetin ibérique) : Renard"],
  ["Renard roux", "Busard cendré", "predateurs_items (Busard cendré) : Renards"],
  ["Renard roux", "Busard Saint-Martin", "predateurs_items (Busard Saint-Martin) : Renard"],
  ["Renard roux", "Campagnol des champs", "predateurs_items (Campagnol des champs) : Renard"],
  ["Renard roux", "Campagnol des neiges", "predateurs_items (Campagnol des neiges) : Renard"],
  ["Renard roux", "Campagnol provençal", "predateurs_items (Campagnol provençal) : Renard"],
  ["Renard roux", "Campagnol roussâtre", "predateurs_items (Campagnol roussâtre) : Renard"],
  ["Renard roux", "Campagnol terrestre", "predateurs_items (Campagnol terrestre) : Renard"],
  ["Renard roux", "Canard colvert", "predateurs_items (Canard colvert) : Renard"],
  ["Renard roux", "Castor d'Europe", "predateurs_items (Castor d'Europe) : Renard"],
  ["Renard roux", "Chat forestier", "predateurs_items (Chat forestier) : Renard"],
  ["Renard roux", "Chevreuil", "predateurs_items (Chevreuil) : Renard"],
  ["Renard roux", "Chouette hulotte", "predateurs_items (Chouette hulotte) : Renard"],
  ["Renard roux", "Cistude d'Europe", "predateurs_items (Cistude d'Europe) : Renard"],
  ["Renard roux", "Coucou gris", "predateurs_items (Coucou gris) : Renard"],
  ["Renard roux", "Couleuvre helvétique", "predateurs_items (Couleuvre helvétique) : Renard"],
  ["Renard roux", "Courlis cendré", "predateurs_items (Courlis cendré) : Renard"],
  ["Renard roux", "Courtilière", "predateurs_items (Courtilière) : Renards"],
  ["Renard roux", "Crapaud calamite", "predateurs_items (Crapaud calamite) : Renard"],
  ["Renard roux", "Crossope aquatique", "predateurs_items (Crossope aquatique) : Renard"],
  ["Renard roux", "Cygne tuberculé", "predateurs_items (Cygne tuberculé) : Renard"],
  ["Renard roux", "Engoulevent d'Europe", "predateurs_items (Engoulevent d'Europe) : Renard"],
  ["Renard roux", "Épervier d'Europe", "predateurs_items (Épervier d'Europe) : Renard"],
  ["Renard roux", "Faucon pèlerin", "predateurs_items (Faucon pèlerin) : Renards"],
  ["Renard roux", "Flamant rose", "predateurs_items (Flamant rose) : Renard"],
  ["Renard roux", "Fou de Bassan", "predateurs_items (Fou de Bassan) : Renards"],
  ["Renard roux", "Fouine", "predateurs_items (Fouine) : Renard"],
  ["Renard roux", "Gélinotte des bois", "predateurs_items (Gélinotte des bois) : Renard"],
  ["Renard roux", "Goéland argenté", "predateurs_items (Goéland argenté) : Renard"],
  ["Renard roux", "Goéland brun", "predateurs_items (Goéland brun) : Renard"],
  ["Renard roux", "Grand gravelot", "predateurs_items (Grand gravelot) : Renard"],
  ["Renard roux", "Grand hamster", "predateurs_items (Grand hamster) : Renard"],
  ["Renard roux", "Grand tétras", "predateurs_items (Grand tétras) : Renard"],
  ["Renard roux", "Grenouille verte", "predateurs_items (Grenouille verte) : Renard"],
  ["Renard roux", "Hérisson d'Europe", "predateurs_items (Hérisson d'Europe) : Renard"],
  ["Renard roux", "Hermine", "predateurs_items (Hermine) : Renard"],
  ["Renard roux", "Huîtrier pie", "predateurs_items (Huîtrier pie) : Renard"],
  ["Renard roux", "Isard", "predateurs_items (Isard) : Renard"],
  ["Renard roux", "Lagopède alpin", "predateurs_items (Lagopède alpin) : Renard"],
  ["Renard roux", "Lapin de garenne", "proies_items (Renard roux) : Lapins ; predateurs_items (Lapin de garenne) : Renard"],
  ["Renard roux", "Lézard des murailles", "predateurs_items (Lézard des murailles) : Renard"],
  ["Renard roux", "Lézard des souches", "predateurs_items (Lézard des souches) : Renard"],
  ["Renard roux", "Lièvre d'Europe", "predateurs_items (Lièvre d'Europe) : Renard"],
  ["Renard roux", "Lièvre variable", "predateurs_items (Lièvre variable) : Renard"],
  ["Renard roux", "Lombric commun", "predateurs_items (Lombric commun) : Renard"],
  ["Renard roux", "Macareux moine", "predateurs_items (Macareux moine) : Renards"],
  ["Renard roux", "Marmotte des Alpes", "predateurs_items (Marmotte des Alpes) : Renard"],
  ["Renard roux", "Martre des pins", "predateurs_items (Martre des pins) : Renard roux"],
  ["Renard roux", "Merle noir", "predateurs_items (Merle noir) : Renard"],
  ["Renard roux", "Mouette rieuse", "predateurs_items (Mouette rieuse) : Renard"],
  ["Renard roux", "Mulot sylvestre", "predateurs_items (Mulot sylvestre) : Renard"],
  ["Renard roux", "Musaraigne alpine", "predateurs_items (Musaraigne alpine) : Renard"],
  ["Renard roux", "Musaraigne carrelet", "predateurs_items (Musaraigne carrelet) : Renard roux"],
  ["Renard roux", "Musaraigne pygmée", "predateurs_items (Musaraigne pygmée) : Renard"],
  ["Renard roux", "Muscardin", "predateurs_items (Muscardin) : Renard"],
  ["Renard roux", "Orvet fragile", "predateurs_items (Orvet fragile) : Renards"],
  ["Renard roux", "Perdrix bartavelle", "predateurs_items (Perdrix bartavelle) : Renard"],
  ["Renard roux", "Perdrix grise", "predateurs_items (Perdrix grise) : Renard"],
  ["Renard roux", "Pic noir", "predateurs_items (Pic noir) : Renard"],
  ["Renard roux", "Pie-grièche méridionale", "predateurs_items (Pie-grièche méridionale) : Renard"],
  ["Renard roux", "Pouillot siffleur", "predateurs_items (Pouillot siffleur) : Renard roux"],
  ["Renard roux", "Putois d'Europe", "predateurs_items (Putois d'Europe) : Renard roux"],
  ["Renard roux", "Ragondin", "predateurs_items (Ragondin) : Renard"],
  ["Renard roux", "Râle des genêts", "predateurs_items (Râle des genêts) : Renard roux"],
  ["Renard roux", "Rat musqué", "predateurs_items (Rat musqué) : Renard"],
  ["Renard roux", "Souris grise", "predateurs_items (Souris grise) : Renards"],
  ["Renard roux", "Spatule blanche", "predateurs_items (Spatule blanche) : Renard roux"],
  ["Renard roux", "Sterne caugek", "predateurs_items (Sterne caugek) : Renard"],
  ["Renard roux", "Taupe d'Europe", "predateurs_items (Taupe d'Europe) : Renard"],
  ["Renard roux", "Tétras lyre", "predateurs_items (Tétras lyre) : Renard"],
  ["Renard roux", "Tortue d'Hermann", "predateurs_items (Tortue d'Hermann) : Renards"],
  ["Renard roux", "Tournepierre à collier", "predateurs_items (Tournepierre à collier) : Renard"],
  ["Renard roux", "Vipère de Seoane", "predateurs_items (Vipère de Seoane) : Renard"],
  ["Renard roux", "Vison d'Europe", "predateurs_items (Vison d'Europe) : Renard roux"],
  ["Rossignol philomèle", "Fourmi moissonneuse", "proies_items (Rossignol philomèle) : Fourmis"],
  ["Rossignol philomèle", "Fourmi rousse des bois", "proies_items (Rossignol philomèle) : Fourmis"],
  ["Rougegorge familier", "Escargot des haies", "proies_items (Rougegorge familier) : Escargots"],
  ["Rougegorge familier", "Escargot des jardins", "proies_items (Rougegorge familier) : Escargots"],
  ["Rousserolle turdoïde", "Libellule à quatre taches", "proies_items (Rousserolle turdoïde) : Libellules"],
  ["Rousserolle turdoïde", "Libellule déprimée", "proies_items (Rousserolle turdoïde) : Libellules"],
  ["Salamandre de Corse", "Cloporte commun", "proies_items (Salamandre de Corse) : Cloportes"],
  ["Salamandre tachetée", "Limace cendrée", "proies_items (Salamandre tachetée) : Limaces"],
  ["Salamandre tachetée", "Limace léopard", "proies_items (Salamandre tachetée) : Limaces"],
  ["Sandre", "Ablette", "predateurs_items (Ablette) : Sandre"],
  ["Sandre", "Gardon", "predateurs_items (Gardon) : Sandre"],
  ["Sandre", "Loche de rivière", "predateurs_items (Loche de rivière) : Sandre"],
  ["Sandre", "Perche commune", "predateurs_items (Perche commune) : Sandre"],
  ["Sandre", "Pseudorasbora", "predateurs_items (Pseudorasbora) : Sandre"],
  ["Sandre", "Rotengle", "predateurs_items (Rotengle) : Sandre"],
  ["Sandre", "Vairon", "predateurs_items (Vairon) : Sandre"],
  ["Sanglier", "Carabe à reflets dorés", "predateurs_items (Carabe à reflets dorés) : Sangliers"],
  ["Sanglier", "Cygne tuberculé", "predateurs_items (Cygne tuberculé) : Sanglier"],
  ["Sanglier", "Discoglosse sarde", "predateurs_items (Discoglosse sarde) : Sanglier"],
  ["Sanglier", "Flamant rose", "predateurs_items (Flamant rose) : Sanglier"],
  ["Sanglier", "Géotrupe du fumier", "predateurs_items (Géotrupe du fumier) : Sangliers"],
  ["Sanglier", "Grand tétras", "predateurs_items (Grand tétras) : Sanglier"],
  ["Sanglier", "Muscardin", "predateurs_items (Muscardin) : Sanglier"],
  ["Sanglier", "Tortue d'Hermann", "predateurs_items (Tortue d'Hermann) : Sangliers"],
  ["Sanglier", "Ver du fumier", "predateurs_items (Ver du fumier) : Sangliers"],
  ["Sanglier", "Vipère péliade", "predateurs_items (Vipère péliade) : Sanglier"],
  ["Sar à tête noire", "Oursin noir", "predateurs_items (Oursin noir) : Sars"],
  ["Sar à tête noire", "Oursin violet", "predateurs_items (Oursin violet) : Sars"],
  ["Sar commun", "Oursin noir", "predateurs_items (Oursin noir) : Sars"],
  ["Sar commun", "Oursin violet", "predateurs_items (Oursin violet) : Sars"],
  ["Scorpion noir à queue jaune", "Cloporte commun", "proies_items (Scorpion noir à queue jaune) : Cloportes"],
  ["Scorpion noir à queue jaune", "Cloporte des murs", "proies_items (Scorpion noir à queue jaune) : Cloportes"],
  ["Scorpion noir à queue jaune", "Cloporte rugueux", "proies_items (Scorpion noir à queue jaune) : Cloportes"],
  ["Scutigère véloce", "Fourmi moissonneuse", "proies_items (Scutigère véloce) : Fourmis"],
  ["Scutigère véloce", "Fourmi rousse des bois", "proies_items (Scutigère véloce) : Fourmis"],
  ["Seps strié", "Limace léopard", "proies_items (Seps strié) : Limaces"],
  ["Silure glane", "Carpe commune", "predateurs_items (Carpe commune) : Silure"],
  ["Silure glane", "Gardon", "predateurs_items (Gardon) : Silure"],
  ["Silure glane", "Lamproie marine", "predateurs_items (Lamproie marine) : Silures"],
  ["Silure glane", "Loche de rivière", "predateurs_items (Loche de rivière) : Silure glane"],
  ["Silure glane", "Pigeon biset", "proies_items (Silure glane) : Pigeons"],
  ["Silure glane", "Pigeon colombin", "proies_items (Silure glane) : Pigeons"],
  ["Silure glane", "Pigeon ramier", "proies_items (Silure glane) : Pigeons"],
  ["Silure glane", "Rotengle", "predateurs_items (Rotengle) : Silure"],
  ["Silure glane", "Sandre", "predateurs_items (Sandre) : Silure"],
  ["Silure glane", "Spirlin", "predateurs_items (Spirlin) : Silure"],
  ["Sonneur à ventre jaune", "Escargot des haies", "proies_items (Sonneur à ventre jaune) : Escargots"],
  ["Sonneur à ventre jaune", "Escargot des jardins", "proies_items (Sonneur à ventre jaune) : Escargots"],
  ["Sonneur à ventre jaune", "Limace cendrée", "proies_items (Sonneur à ventre jaune) : Limaces"],
  ["Sonneur à ventre jaune", "Limace léopard", "proies_items (Sonneur à ventre jaune) : Limaces"],
  ["Spatule blanche", "Écrevisse de Louisiane", "predateurs_items (Écrevisse de Louisiane) : Spatule blanche"],
  ["Sterne caugek", "Lançon", "predateurs_items (Lançon) : Sternes"],
  ["Sterne naine", "Lançon", "predateurs_items (Lançon) : Sternes"],
  ["Sterne pierregarin", "Lançon", "predateurs_items (Lançon) : Sternes"],
  ["Surmulot", "Campagnol amphibie", "predateurs_items (Campagnol amphibie) : Surmulot"],
  ["Tarier des prés", "Escargot des haies", "proies_items (Tarier des prés) : Escargots"],
  ["Tarier des prés", "Escargot des jardins", "proies_items (Tarier des prés) : Escargots"],
  ["Tarier pâtre", "Escargot des haies", "proies_items (Tarier pâtre) : Escargots"],
  ["Tarier pâtre", "Escargot des jardins", "proies_items (Tarier pâtre) : Escargots"],
  ["Taupe d'Europe", "Courtilière", "predateurs_items (Courtilière) : Taupe"],
  ["Taupe d'Europe", "Escargot des haies", "predateurs_items (Escargot des haies) : Taupe"],
  ["Taupe d'Europe", "Hanneton commun", "predateurs_items (Hanneton commun) : Taupes"],
  ["Taupe d'Europe", "Lombric commun", "predateurs_items (Lombric commun) : Taupe"],
  ["Taupe d'Europe", "Ver du fumier", "predateurs_items (Ver du fumier) : Taupes"],
  ["Tégénaire des maisons", "Cloporte commun", "proies_items (Tégénaire des maisons) : Cloportes"],
  ["Tégénaire des maisons", "Cloporte des murs", "proies_items (Tégénaire des maisons) : Cloportes"],
  ["Tégénaire des maisons", "Cloporte rugueux", "proies_items (Tégénaire des maisons) : Cloportes"],
  ["Torcol fourmilier", "Fourmi moissonneuse", "proies_items (Torcol fourmilier) : Fourmis"],
  ["Torcol fourmilier", "Fourmi rousse des bois", "proies_items (Torcol fourmilier) : Fourmis"],
  ["Triton crêté", "Triton ponctué", "predateurs_items (Triton ponctué) : Triton crêté"],
  ["Triton ponctué", "Escargot des haies", "proies_items (Triton ponctué) : Escargots"],
  ["Triton ponctué", "Escargot des jardins", "proies_items (Triton ponctué) : Escargots"],
  ["Truite fario", "Calotriton des Pyrénées", "predateurs_items (Calotriton des Pyrénées) : Truites"],
  ["Truite fario", "Chabot", "predateurs_items (Chabot) : Truite fario"],
  ["Truite fario", "Discoglosse sarde", "predateurs_items (Discoglosse sarde) : Truites"],
  ["Truite fario", "Épinoche", "predateurs_items (Épinoche) : Truites"],
  ["Truite fario", "Euprocte de Corse", "predateurs_items (Euprocte de Corse) : Truites"],
  ["Truite fario", "Grémille", "predateurs_items (Grémille) : Truite"],
  ["Truite fario", "Grenouille des Pyrénées", "predateurs_items (Grenouille des Pyrénées) : Truites"],
  ["Truite fario", "Loche franche", "predateurs_items (Loche franche) : Truite fario"],
  ["Truite fario", "Omble chevalier", "predateurs_items (Omble chevalier) : Truites"],
  ["Truite fario", "Ombre commun", "predateurs_items (Ombre commun) : Truite fario"],
  ["Truite fario", "Salamandre tachetée", "predateurs_items (Salamandre tachetée) : Truites"],
  ["Truite fario", "Spirlin", "predateurs_items (Spirlin) : Truite fario"],
  ["Truite fario", "Triton palmé", "predateurs_items (Triton palmé) : Truites"],
  ["Truite fario", "Vairon", "predateurs_items (Vairon) : Truite fario"],
  ["Vautour moine", "Lapin de garenne", "proies_items (Vautour moine) : Lapins"],
  ["Vautour moine", "Lièvre d'Europe", "proies_items (Vautour moine) : Lièvres"],
  ["Vautour moine", "Lièvre variable", "proies_items (Vautour moine) : Lièvres"],
  ["Ver luisant", "Escargot de Bourgogne", "proies_items (Ver luisant) : Escargots"],
  ["Ver luisant", "Escargot des haies", "proies_items (Ver luisant) : Escargots"],
  ["Ver luisant", "Escargot des jardins", "proies_items (Ver luisant) : Escargots"],
  ["Ver luisant", "Limace cendrée", "proies_items (Ver luisant) : Limaces"],
  ["Ver luisant", "Limace léopard", "proies_items (Ver luisant) : Limaces"],
  ["Ver luisant", "Petit-gris", "predateurs_items (Petit-gris) : Vers luisants"],
  ["Vipère aspic", "Lézard de Bonnal", "predateurs_items (Lézard de Bonnal) : Vipère aspic"],
  ["Vipère de Seoane", "Orvet fragile", "proies_items (Vipère de Seoane) : Orvets"],
  ["Vipère péliade", "Engoulevent d'Europe", "predateurs_items (Engoulevent d'Europe) : Vipère péliade"],
  ["Vipère péliade", "Lézard vivipare", "predateurs_items (Lézard vivipare) : Vipère péliade"],
  ["Vison d'Amérique", "Campagnol amphibie", "predateurs_items (Campagnol amphibie) : Vison d'Amérique"],
  ["Vison d'Amérique", "Cygne tuberculé", "predateurs_items (Cygne tuberculé) : Vison d'Amérique"],
  ["Vison d'Amérique", "Desman des Pyrénées", "predateurs_items (Desman des Pyrénées) : Vison d'Amérique"],
  ["Vison d'Amérique", "Fuligule milouin", "predateurs_items (Fuligule milouin) : Vison d'Amérique"],
  ["Vison d'Amérique", "Grenouille rieuse", "predateurs_items (Grenouille rieuse) : Vison d'Amérique"],
  ["Vison d'Amérique", "Macareux moine", "predateurs_items (Macareux moine) : Visons"],
  ["Vison d'Amérique", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Visons"],
  ["Vison d'Amérique", "Pingouin torda", "predateurs_items (Pingouin torda) : Visons"],
  ["Vison d'Amérique", "Puffin des Anglais", "predateurs_items (Puffin des Anglais) : Visons"],
  ["Vison d'Amérique", "Rat musqué", "predateurs_items (Rat musqué) : Vison d'Amérique"],
  ["Vison d'Amérique", "Vison d'Europe", "predateurs_items (Vison d'Europe) : Vison d'Amérique"],
  ["Vison d'Europe", "Mouette tridactyle", "predateurs_items (Mouette tridactyle) : Visons"]
 ],
 "profils": {
  "Bouquetin des Alpes": {"vt":1,"p":100,"pg":["Rapaces"],"cat":[],"a":0,"v":0,"c":0},
  "Chamois": {"vt":1,"p":60,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Marmotte des Alpes": {"vt":1,"p":6,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Cerf élaphe": {"vt":1,"p":250,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Chevreuil": {"vt":1,"p":25,"pg":["Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Hermine": {"vt":1,"p":0.32,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Écureuil roux": {"vt":1,"p":0.43,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Renard roux": {"vt":1,"p":14,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Lynx boréal": {"vt":1,"p":30,"pg":["Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Loup gris": {"vt":1,"p":45,"pg":[],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Blaireau européen": {"vt":1,"p":17,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Martre des pins": {"vt":1,"p":2.2,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Grand rhinolophe": {"vt":1,"p":0.034,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Loutre d'Europe": {"vt":1,"p":12,"pg":[],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Lièvre variable": {"vt":1,"p":5.3,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Sanglier": {"vt":1,"p":160,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Mouflon méditerranéen": {"vt":1,"p":55,"pg":["Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Fouine": {"vt":1,"p":2.1,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Belette": {"vt":1,"p":0.25,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Campagnol des neiges": {"vt":1,"p":0.057,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Loir gris": {"vt":1,"p":0.25,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Lérot": {"vt":1,"p":0.14,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Hérisson d'Europe": {"vt":1,"p":2,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Castor d'Europe": {"vt":1,"p":28,"pg":["Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Oreillard montagnard": {"vt":1,"p":0.01,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Aigle royal": {"vt":1,"p":6.35,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Gypaète barbu": {"vt":1,"p":7.8,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Lagopède alpin": {"vt":1,"p":0.6,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Chouette hulotte": {"vt":1,"p":0.6,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Chocard à bec jaune": {"vt":1,"p":0.24,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Faucon pèlerin": {"vt":1,"p":1.3,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Vautour fauve": {"vt":1,"p":11.5,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Grand corbeau": {"vt":1,"p":1.7,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Pic noir": {"vt":1,"p":0.4,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Tichodrome échelette": {"vt":1,"p":0.019,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Tétras lyre": {"vt":1,"p":1.5,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Perdrix bartavelle": {"vt":1,"p":0.77,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Gélinotte des bois": {"vt":1,"p":0.5,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Niverolle alpine": {"vt":1,"p":0.05,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Accenteur alpin": {"vt":1,"p":0.035,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Cincle plongeur": {"vt":1,"p":0.075,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Cassenoix moucheté": {"vt":1,"p":0.2,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Crave à bec rouge": {"vt":1,"p":0.36,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Grand-duc d'Europe": {"vt":1,"p":3.3,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Chevêchette d'Europe": {"vt":1,"p":0.08,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Buse variable": {"vt":1,"p":1.364,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Faucon crécerelle": {"vt":1,"p":0.28,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Circaète Jean-le-Blanc": {"vt":1,"p":1.7,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Merle à plastron": {"vt":1,"p":0.138,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Bec-croisé des sapins": {"vt":1,"p":0.05,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pic épeiche": {"vt":1,"p":0.098,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Choucas des tours": {"vt":1,"p":0.257,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Salamandre noire": {"vt":1,"p":null,"pg":["Rapaces","Serpents et lézards"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Grenouille rousse": {"vt":1,"p":0.1,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards","Poissons"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Triton alpestre": {"vt":1,"p":0.0064,"pg":["Serpents et lézards","Poissons","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Sonneur à ventre jaune": {"vt":1,"p":0.015,"pg":["Mammifères carnivores","Serpents et lézards","Amphibiens","Poissons"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Crapaud commun": {"vt":1,"p":null,"pg":["Mammifères carnivores","Serpents et lézards"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Salamandre tachetée": {"vt":1,"p":0.04,"pg":[],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Alyte accoucheur": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Crapaud calamite": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Triton palmé": {"vt":1,"p":null,"pg":["Rapaces","Poissons","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Vipère aspic": {"vt":1,"p":null,"pg":[],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Lézard des murailles": {"vt":1,"p":null,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Orvet fragile": {"vt":1,"p":0.1,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Couleuvre verte et jaune": {"vt":1,"p":0.3,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Vipère péliade": {"vt":1,"p":0.18,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Coronelle lisse": {"vt":1,"p":0.06,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Lézard vivipare": {"vt":1,"p":0.005,"pg":["Rapaces","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Lézard vert occidental": {"vt":1,"p":0.035,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Couleuvre helvétique": {"vt":1,"p":null,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Couleuvre d'Esculape": {"vt":1,"p":0.89,"pg":["Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Vipère d'Orsini": {"vt":1,"p":0.084,"pg":["Rapaces"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Truite fario": {"vt":1,"p":7,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Omble chevalier": {"vt":1,"p":8.5,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Chabot": {"vt":1,"p":0.08,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Vairon": {"vt":1,"p":0.01,"pg":["Serpents et lézards","Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Ombre commun": {"vt":1,"p":1.5,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Brochet": {"vt":1,"p":28.4,"pg":["Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Perche commune": {"vt":1,"p":2,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Lote": {"vt":1,"p":12,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Corégone": {"vt":1,"p":3,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Loche franche": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Apollon": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Miramelle alpestre": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Machaon": {"vt":0,"p":null,"pg":["Rapaces","Serpents et lézards","Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Bourdon des Alpes": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Fourmi rousse des bois": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Coccinelle à sept points": {"vt":0,"p":null,"pg":["Rapaces","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Aeschne bleue": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Carabe doré": {"vt":0,"p":null,"pg":["Rapaces","Amphibiens","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Rosalie des Alpes": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Lucane cerf-volant": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cétoine dorée": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Ver luisant": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Petite tortue": {"vt":0,"p":null,"pg":["Rapaces","Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Isabelle de France": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Grande sauterelle verte": {"vt":0,"p":null,"pg":["Rapaces","Mammifères carnivores"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Œdipode stridulante": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cordulégastre annelé": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Abeille mellifère": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Épeire diadème": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Argiope frelon": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Thomise variable": {"vt":0,"p":null,"pg":["Rapaces","Serpents et lézards","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Pisaure admirable": {"vt":0,"p":6.8e-05,"pg":["Rapaces","Serpents et lézards","Amphibiens","Insectes et araignées"],"cat":["Insectes et araignées"]},
  "Tégénaire des maisons": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Faucheux": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":1},
  "Tique du mouton": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":1},
  "Scutigère véloce": {"vt":0,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Lithobie à pinces": {"vt":0,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Gloméris": {"vt":0,"p":null,"pg":["Amphibiens","Insectes et araignées"],"cat":[],"a":1,"v":1,"c":1},
  "Écrevisse à pattes blanches": {"vt":0,"p":0.09,"pg":["Rapaces","Mammifères carnivores","Poissons"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Écrevisse signal": {"vt":0,"p":0.11,"pg":[],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Gammare": {"vt":0,"p":null,"pg":["Rapaces","Poissons"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Aselle": {"vt":0,"p":null,"pg":["Poissons","Insectes et araignées"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Cloporte des murs": {"vt":0,"p":null,"pg":["Amphibiens"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Cloporte commun": {"vt":0,"p":0.000116,"pg":["Rapaces","Amphibiens","Insectes et araignées"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Escargot de Bourgogne": {"vt":0,"p":0.045,"pg":["Rapaces","Mammifères carnivores","Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Petit-gris": {"vt":0,"p":0.015,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards","Amphibiens","Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Escargot des haies": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Limace léopard": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Grande loche": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Grande limnée": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Moule zébrée": {"vt":0,"p":null,"pg":["Poissons","Crustacés"],"cat":["Mollusques"],"a":1,"v":0,"c":0},
  "Lombric commun": {"vt":0,"p":0.005,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards","Amphibiens"],"cat":[],"a":1,"v":1,"c":1},
  "Sangsue médicinale": {"vt":0,"p":0.005,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Méduse d'eau douce": {"vt":0,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Ver du fumier": {"vt":0,"p":0.0003,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Vison d'Europe": {"vt":1,"p":1.53,"pg":["Mammifères carnivores","Rapaces"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Vison d'Amérique": {"vt":1,"p":1.58,"pg":["Serpents et lézards","Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Rat musqué": {"vt":1,"p":2,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Dauphin commun": {"vt":1,"p":115,"pg":["Poissons","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Grue cendrée": {"vt":1,"p":7,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Élanion blanc": {"vt":1,"p":0.343,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Héron garde-bœufs": {"vt":1,"p":0.512,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Échasse blanche": {"vt":1,"p":0.2,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Barge à queue noire": {"vt":1,"p":0.34,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Bruant ortolan": {"vt":1,"p":0.027,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Milan noir": {"vt":1,"p":null,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Goéland leucophée": {"vt":1,"p":null,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Bouscarle de Cetti": {"vt":1,"p":0.0171,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Cisticole des joncs": {"vt":1,"p":0.012,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Tourterelle des bois": {"vt":1,"p":0.17,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Ibis falcinelle": {"vt":1,"p":0.97,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Rousserolle effarvatte": {"vt":1,"p":0.015,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Alouette lulu": {"vt":1,"p":0.035,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Gravelot à collier interrompu": {"vt":1,"p":0.052,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Bécasseau sanderling": {"vt":1,"p":0.1,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Pie-grièche à tête rousse": {"vt":1,"p":0.035,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Tortue luth": {"vt":1,"p":700,"pg":["Mammifères carnivores","Poissons","Crustacés","Serpents et lézards"],"cat":["Tortues marines"],"a":1,"v":1,"c":0},
  "Tortue de Floride": {"vt":1,"p":3.2,"pg":["Serpents et lézards","Poissons","Mammifères carnivores"],"cat":["Tortues marines"],"a":1,"v":1,"c":1},
  "Esturgeon européen": {"vt":1,"p":400,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Mulet porc": {"vt":1,"p":2.9,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Maigre": {"vt":1,"p":103,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Brochet aquitain": {"vt":1,"p":null,"pg":[],"cat":["Poissons"]},
  "Gambusie": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Fadet des laîches": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cuivré des marais": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Processionnaire du pin": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cordulie à corps fin": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Gomphe de Graslin": {"vt":0,"p":null,"pg":["Poissons","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Cigale rouge": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Fourmilion": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Hanneton foulon": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Œdipode turquoise": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Crevette grise": {"vt":0,"p":null,"pg":["Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Tourteau": {"vt":0,"p":3,"pg":["Invertébrés marins","Poissons","Mammifères carnivores"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Crabe vert": {"vt":0,"p":null,"pg":["Mammifères carnivores","Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Talitre sauteur": {"vt":0,"p":null,"pg":[],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Huître creuse": {"vt":0,"p":null,"pg":["Invertébrés marins","Mollusques","Crustacés"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":0,"c":0},
  "Huître plate": {"vt":0,"p":null,"pg":["Invertébrés marins","Poissons","Mollusques","Crustacés"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":1},
  "Moule commune": {"vt":0,"p":null,"pg":["Invertébrés marins","Mollusques","Crustacés","Poissons"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":1},
  "Coque commune": {"vt":0,"p":null,"pg":["Crustacés","Poissons","Invertébrés marins"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":1},
  "Bigorneau": {"vt":0,"p":null,"pg":["Crustacés"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":0,"c":0},
  "Patelle commune": {"vt":0,"p":null,"pg":["Mollusques","Crustacés"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":0,"c":0},
  "Grande mulette": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":0,"c":0},
  "Physalie": {"vt":0,"p":null,"pg":["Tortues marines","Invertébrés marins","Poissons"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":0},
  "Vélelle": {"vt":0,"p":null,"pg":["Invertébrés marins"],"cat":["Invertébrés marins"],"a":1,"v":0,"c":0},
  "Arénicole": {"vt":0,"p":null,"pg":["Poissons"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":1},
  "Campagnol des champs": {"vt":1,"p":0.051,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":0,"v":0,"c":0},
  "Mulot sylvestre": {"vt":1,"p":0.035,"pg":["Mammifères carnivores","Rapaces","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":0},
  "Rat des moissons": {"vt":1,"p":0.011,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Chat forestier": {"vt":1,"p":8.1,"pg":["Mammifères carnivores","Rapaces"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Noctule commune": {"vt":1,"p":0.042,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Murin de Daubenton": {"vt":1,"p":0.015,"pg":["Mammifères carnivores","Rapaces","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Ragondin": {"vt":1,"p":10,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Œdicnème criard": {"vt":1,"p":0.535,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Busard cendré": {"vt":1,"p":0.45,"pg":["Mammifères carnivores","Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Perdrix grise": {"vt":1,"p":0.455,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Alouette des champs": {"vt":1,"p":0.05,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Caille des blés": {"vt":1,"p":0.14,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Vanneau huppé": {"vt":1,"p":0.33,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Chevêche d'Athéna": {"vt":1,"p":0.2,"pg":["Mammifères carnivores","Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Sterne naine": {"vt":1,"p":0.06,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Guêpier d'Europe": {"vt":1,"p":0.078,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Hirondelle de rivage": {"vt":1,"p":0.0185,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Petit gravelot": {"vt":1,"p":0.054,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Balbuzard pêcheur": {"vt":1,"p":2,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Bihoreau gris": {"vt":1,"p":0.8,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Butor étoilé": {"vt":1,"p":1.94,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Guifette moustac": {"vt":1,"p":0.095,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Grèbe huppé": {"vt":1,"p":1.2,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Héron pourpré": {"vt":1,"p":1.35,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Grande aigrette": {"vt":1,"p":1.5,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Foulque macroule": {"vt":1,"p":1.2,"pg":["Rapaces","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Pic mar": {"vt":1,"p":0.085,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Loriot d'Europe": {"vt":1,"p":0.079,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Sittelle torchepot": {"vt":1,"p":0.028,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Rossignol philomèle": {"vt":1,"p":0.039,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pigeon ramier": {"vt":1,"p":0.57,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Martinet noir": {"vt":1,"p":0.05,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Moineau domestique": {"vt":1,"p":0.0395,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Mésange charbonnière": {"vt":1,"p":0.022,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Étourneau sansonnet": {"vt":1,"p":0.096,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Tourterelle turque": {"vt":1,"p":0.24,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Cigogne blanche": {"vt":1,"p":4.5,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Huppe fasciée": {"vt":1,"p":0.089,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Pie-grièche écorcheur": {"vt":1,"p":0.04,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Triton ponctué": {"vt":1,"p":0.0052,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards","Amphibiens","Poissons","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Cistude d'Europe": {"vt":1,"p":1,"pg":["Mammifères carnivores","Rapaces"],"cat":["Tortues marines"],"a":1,"v":1,"c":1},
  "Couleuvre vipérine": {"vt":1,"p":null,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Lézard des souches": {"vt":1,"p":null,"pg":["Mammifères carnivores","Rapaces","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Gardon": {"vt":1,"p":1.8,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Carpe commune": {"vt":1,"p":45.59,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Tanche": {"vt":1,"p":7.5,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Sandre": {"vt":1,"p":20,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Silure glane": {"vt":1,"p":134.97,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Barbeau fluviatile": {"vt":1,"p":12,"pg":["Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Bouvière": {"vt":1,"p":0.02,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Chevesne": {"vt":1,"p":8,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Grand capricorne": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Mante religieuse": {"vt":0,"p":null,"pg":["Serpents et lézards","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Flambé": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Demi-deuil": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Aurore": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Frelon européen": {"vt":0,"p":null,"pg":["Rapaces","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Frelon asiatique": {"vt":0,"p":null,"pg":["Rapaces"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Gendarme": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Anax empereur": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Grillon champêtre": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Écrevisse de Louisiane": {"vt":0,"p":0.05,"pg":["Rapaces","Poissons"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Anodonte des cygnes": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Noctule de Leisler": {"vt":1,"p":0.02,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pipistrelle pygmée": {"vt":1,"p":0.008,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Murin à oreilles échancrées": {"vt":1,"p":0.015,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Oreillard gris": {"vt":1,"p":0.013,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Murin du Maghreb": {"vt":1,"p":0.025,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Lièvre de Corse": {"vt":1,"p":3.8,"pg":[],"cat":[]},
  "Corneille mantelée": {"vt":1,"p":0.6,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Moineau cisalpin": {"vt":1,"p":0.03,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Étourneau unicolore": {"vt":1,"p":0.115,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Venturon corse": {"vt":1,"p":0.012,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Sittelle corse": {"vt":1,"p":0.0126,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Hirondelle de fenêtre": {"vt":1,"p":0.021,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Serin cini": {"vt":1,"p":0.014,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Mésange à longue queue": {"vt":1,"p":0.01,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pigeon biset": {"vt":1,"p":0.38,"pg":["Rapaces","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Chevalier guignette": {"vt":1,"p":0.06,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Roitelet à triple bandeau": {"vt":1,"p":0.007,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette sarde": {"vt":1,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Gallinule poule-d'eau": {"vt":1,"p":0.5,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Grèbe castagneux": {"vt":1,"p":0.235,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Fauvette de Moltoni": {"vt":1,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Bruant proyer": {"vt":1,"p":0.064,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Troglodyte mignon": {"vt":1,"p":0.013,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Goéland d'Audouin": {"vt":1,"p":0.6,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Grive musicienne": {"vt":1,"p":0.09,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Monticole bleu": {"vt":1,"p":0.054,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Martinet pâle": {"vt":1,"p":0.044,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Puffin yelkouan": {"vt":1,"p":0.485,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Faucon d'Éléonore": {"vt":1,"p":0.45,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Pipit rousseline": {"vt":1,"p":null,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Salamandre de Corse": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Rainette sarde": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"]},
  "Euprocte de Corse": {"vt":1,"p":null,"pg":["Serpents et lézards","Poissons","Amphibiens"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Discoglosse sarde": {"vt":1,"p":null,"pg":["Serpents et lézards","Poissons","Amphibiens","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Discoglosse corse": {"vt":1,"p":null,"pg":["Serpents et lézards","Poissons","Amphibiens","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Crapaud vert des Baléares": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"]},
  "Lézard tyrrhénien": {"vt":1,"p":null,"pg":["Mammifères carnivores","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Lézard sicilien": {"vt":1,"p":null,"pg":["Serpents et lézards","Mammifères carnivores","Insectes et araignées"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Lézard de Bedriaga": {"vt":1,"p":null,"pg":["Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Algyroïde de Fitzinger": {"vt":1,"p":null,"pg":["Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Phyllodactyle d'Europe": {"vt":1,"p":null,"pg":["Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Blennie fluviatile": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Sar à tête noire": {"vt":1,"p":1.3,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Oblade": {"vt":1,"p":1,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Girelle paon": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Crénilabre paon": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Apogon": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Rouget de roche": {"vt":1,"p":1,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Serran chevrette": {"vt":1,"p":1,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Pastenague commune": {"vt":1,"p":15,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Mégère tyrrhénienne": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Fadet tyrrhénien": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Belle-Dame": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Souci": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cuivré commun": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Tircis": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Azuré de la bugrane": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Porte-queue de Corse": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Citron de Provence": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cardinal": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Sylvain azuré": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Caloptéryx hémorroïdal": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Crocothémis écarlate": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Œdipode de Corse": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Synème globuleux": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Lycose radiée": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Langouste rouge": {"vt":0,"p":4,"pg":["Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Crabe verruqueux": {"vt":0,"p":null,"pg":[],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Crabe bleu": {"vt":0,"p":0.9,"pg":["Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Hélice de Raspail": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"]},
  "Mourgette": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":0,"v":0,"c":0},
  "Troque turbiné": {"vt":0,"p":null,"pg":[],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":1},
  "Ormeau": {"vt":0,"p":null,"pg":[],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":0,"c":0},
  "Oursin noir": {"vt":0,"p":null,"pg":["Invertébrés marins","Poissons"],"cat":["Invertébrés marins"],"a":1,"v":0,"c":0},
  "Gorgone rouge": {"vt":0,"p":null,"pg":["Invertébrés marins"],"cat":["Invertébrés marins"],"a":1,"v":0,"c":0},
  "Spirographe": {"vt":0,"p":null,"pg":["Poissons"],"cat":["Invertébrés marins"],"a":1,"v":0,"c":0},
  "Grand hamster": {"vt":1,"p":0.65,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Cygne tuberculé": {"vt":1,"p":14.3,"pg":["Mammifères carnivores","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Nette rousse": {"vt":1,"p":1.3,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Fuligule milouin": {"vt":1,"p":1.1,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Grèbe à cou noir": {"vt":1,"p":0.45,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Blongios nain": {"vt":1,"p":0.125,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Rousserolle turdoïde": {"vt":1,"p":0.037,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Bruant des roseaux": {"vt":1,"p":0.025,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Gobemouche à collier": {"vt":1,"p":0.0127,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Crapaud vert": {"vt":1,"p":null,"pg":["Insectes et araignées","Mammifères carnivores","Poissons","Serpents et lézards","Amphibiens"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Grémille": {"vt":1,"p":0.4,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Loche de rivière": {"vt":1,"p":0.06,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Épinochette": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Pseudorasbora": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Amaryllis": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Piéride de la rave": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Petit Sylvain": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Grande Tortue": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Agrion élégant": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Pennipatte bleuâtre": {"vt":0,"p":null,"pg":["Insectes et araignées","Amphibiens","Poissons"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Conocéphale gracieux": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Courtilière": {"vt":0,"p":null,"pg":["Mammifères carnivores","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Petite biche": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Coccinelle asiatique": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Pyrale du buis": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Zoropsis à pattes épineuses": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Mangore petite-bouteille": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Philoscie des mousses": {"vt":0,"p":null,"pg":[],"cat":["Crustacés"]},
  "Mulette épaisse": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Corbicule asiatique": {"vt":0,"p":null,"pg":["Poissons"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Murin de Natterer": {"vt":1,"p":0.012,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Pipistrelle de Nathusius": {"vt":1,"p":0.0155,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Murin à moustaches": {"vt":1,"p":0.008,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Sérotine bicolore": {"vt":1,"p":0.024,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Musaraigne carrelet": {"vt":1,"p":0.013,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":0},
  "Musaraigne alpine": {"vt":1,"p":0.011,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Grive litorne": {"vt":1,"p":0.14,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pic tridactyle": {"vt":1,"p":0.08,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pic cendré": {"vt":1,"p":0.2,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Sizerin cabaret": {"vt":1,"p":0.012,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pouillot siffleur": {"vt":1,"p":0.013,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Gobemouche noir": {"vt":1,"p":0.015,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Harle bièvre": {"vt":1,"p":1.65,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Grosbec casse-noyaux": {"vt":1,"p":0.062,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette babillarde": {"vt":1,"p":0.016,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Tarin des aulnes": {"vt":1,"p":0.018,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Râle des genêts": {"vt":1,"p":0.21,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Pigeon colombin": {"vt":1,"p":0.365,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Grenouille rieuse": {"vt":1,"p":null,"pg":["Poissons","Serpents et lézards","Mammifères carnivores"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Goujon commun": {"vt":1,"p":0.03,"pg":["Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Rotengle": {"vt":1,"p":2.1,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Perche soleil": {"vt":1,"p":0.62,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Apron du Rhône": {"vt":1,"p":0.1,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Solitaire": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Fadet des tourbières": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Bacchante": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Moiré franconien": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Moiré blanc-fascié": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Grand Sylvain": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":1},
  "Petit Mars changeant": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Nacré de la sanguisorbe": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cuivré de la verge-d'or": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Robert-le-diable": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Myrtil": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cordulie arctique": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Leucorrhine à gros thorax": {"vt":0,"p":null,"pg":["Poissons","Insectes et araignées","Amphibiens","Serpents et lézards"],"cat":["Insectes et araignées"]},
  "Agrion hasté": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Sauterelle cymbalière": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Méta des cavernes": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Micrommate émeraude": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Écrevisse américaine": {"vt":0,"p":null,"pg":[],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Soucoupe commune": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":0,"v":0,"c":0},
  "Escargot des jardins": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Clausilie commune": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":0,"v":0,"c":0},
  "Lièvre d'Europe": {"vt":1,"p":5,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":0,"v":0,"c":0},
  "Lapin de garenne": {"vt":1,"p":2.5,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":0,"v":0,"c":0},
  "Putois d'Europe": {"vt":1,"p":1.7,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Genette commune": {"vt":1,"p":2.25,"pg":["Rapaces","Mammifères carnivores"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Campagnol amphibie": {"vt":1,"p":0.3,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Crossope aquatique": {"vt":1,"p":0.02,"pg":["Rapaces","Mammifères carnivores","Poissons"],"cat":[]},
  "Taupe d'Europe": {"vt":1,"p":0.128,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Muscardin": {"vt":1,"p":0.04,"pg":["Mammifères carnivores","Rapaces"],"cat":[]},
  "Pipistrelle commune": {"vt":1,"p":0.008,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Phoque gris": {"vt":1,"p":310,"pg":["Mammifères carnivores","Poissons"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Phoque veau-marin": {"vt":1,"p":170,"pg":["Mammifères carnivores","Poissons"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":0},
  "Grand dauphin": {"vt":1,"p":650,"pg":["Mammifères carnivores","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Marsouin commun": {"vt":1,"p":76,"pg":["Mammifères carnivores","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Macareux moine": {"vt":1,"p":0.65,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Fou de Bassan": {"vt":1,"p":3.6,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Pingouin torda": {"vt":1,"p":0.75,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Guillemot de Troïl": {"vt":1,"p":1.13,"pg":[],"cat":[],"a":1,"v":1,"c":1},
  "Fulmar boréal": {"vt":1,"p":1,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Puffin des Anglais": {"vt":1,"p":0.45,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Océanite tempête": {"vt":1,"p":0.029,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Mouette tridactyle": {"vt":1,"p":0.525,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Goéland argenté": {"vt":1,"p":1.525,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Goéland marin": {"vt":1,"p":2.3,"pg":["Mammifères carnivores","Rapaces"],"cat":[]},
  "Goéland brun": {"vt":1,"p":1,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Mouette rieuse": {"vt":1,"p":0.4,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Sterne caugek": {"vt":1,"p":0.26,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Sterne pierregarin": {"vt":1,"p":0.15,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Grand cormoran": {"vt":1,"p":3.7,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Cormoran huppé": {"vt":1,"p":2.25,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Huîtrier pie": {"vt":1,"p":0.7,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Courlis cendré": {"vt":1,"p":0.985,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Bécasseau variable": {"vt":1,"p":0.062,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Grand gravelot": {"vt":1,"p":0.083,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Tournepierre à collier": {"vt":1,"p":0.176,"pg":["Rapaces","Mammifères carnivores"],"cat":[]},
  "Aigrette garzette": {"vt":1,"p":0.55,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Héron cendré": {"vt":1,"p":2,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Spatule blanche": {"vt":1,"p":2,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Bernache cravant": {"vt":1,"p":1.7,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Tadorne de Belon": {"vt":1,"p":1.5,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Avocette élégante": {"vt":1,"p":0.4,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Gorgebleue à miroir": {"vt":1,"p":0.023,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Busard des roseaux": {"vt":1,"p":0.8,"pg":["Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Martin-pêcheur d'Europe": {"vt":1,"p":0.046,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Canard colvert": {"vt":1,"p":1.6,"pg":["Mammifères carnivores","Rapaces","Poissons"],"cat":[],"a":1,"v":1,"c":1},
  "Busard Saint-Martin": {"vt":1,"p":0.75,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Engoulevent d'Europe": {"vt":1,"p":0.101,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette pitchou": {"vt":1,"p":0.012,"pg":["Serpents et lézards","Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Tarier pâtre": {"vt":1,"p":0.017,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":0},
  "Linotte mélodieuse": {"vt":1,"p":0.02,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Effraie des clochers": {"vt":1,"p":0.36,"pg":["Mammifères carnivores","Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Pic vert": {"vt":1,"p":0.22,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Geai des chênes": {"vt":1,"p":0.19,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Pie bavarde": {"vt":1,"p":0.25,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Rougegorge familier": {"vt":1,"p":0.022,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Merle noir": {"vt":1,"p":0.125,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Mésange bleue": {"vt":1,"p":0.011,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Pinson des arbres": {"vt":1,"p":0.029,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Hirondelle rustique": {"vt":1,"p":0.022,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Bruant zizi": {"vt":1,"p":0.025,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Coucou gris": {"vt":1,"p":0.13,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Bécasse des bois": {"vt":1,"p":0.31,"pg":["Mammifères carnivores","Rapaces"],"cat":[]},
  "Grenouille agile": {"vt":1,"p":null,"pg":["Mammifères carnivores","Poissons","Serpents et lézards","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Grenouille verte": {"vt":1,"p":null,"pg":["Mammifères carnivores","Serpents et lézards","Poissons"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Rainette verte": {"vt":1,"p":null,"pg":["Poissons","Rapaces","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Crapaud épineux": {"vt":1,"p":null,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Pélodyte ponctué": {"vt":1,"p":null,"pg":["Poissons","Crustacés","Insectes et araignées","Rapaces"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Triton marbré": {"vt":1,"p":null,"pg":["Poissons","Crustacés","Serpents et lézards","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Triton crêté": {"vt":1,"p":0.0105,"pg":["Mammifères carnivores","Serpents et lézards","Poissons","Insectes et araignées"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Saumon atlantique": {"vt":1,"p":null,"pg":["Mammifères carnivores","Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Anguille européenne": {"vt":1,"p":4,"pg":["Mammifères carnivores","Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Lamproie marine": {"vt":1,"p":2,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Grande alose": {"vt":1,"p":4,"pg":["Poissons"],"cat":["Poissons"]},
  "Épinoche": {"vt":1,"p":0.01,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Bar commun": {"vt":1,"p":12,"pg":["Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Maquereau commun": {"vt":1,"p":1,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Lieu jaune": {"vt":1,"p":14.1,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Vieille commune": {"vt":1,"p":2,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Petite roussette": {"vt":1,"p":3.7,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Raie bouclée": {"vt":1,"p":18,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Sole commune": {"vt":1,"p":3,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Congre": {"vt":1,"p":110,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Hippocampe moucheté": {"vt":1,"p":0.02,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Lançon": {"vt":1,"p":0.02,"pg":["Poissons","Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Baudroie commune": {"vt":1,"p":51,"pg":["Mammifères carnivores"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Saint-Pierre": {"vt":1,"p":8,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Requin pèlerin": {"vt":1,"p":5000,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Hanneton commun": {"vt":0,"p":null,"pg":["Serpents et lézards","Amphibiens","Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Damier de la succise": {"vt":0,"p":null,"pg":["Amphibiens","Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Paon-du-jour": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Vulcain": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Citron": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Moro-sphinx": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Écaille chinée": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Agrion de Mercure": {"vt":0,"p":null,"pg":["Insectes et araignées","Amphibiens","Serpents et lézards"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Caloptéryx vierge": {"vt":0,"p":null,"pg":["Insectes et araignées","Amphibiens","Poissons"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Criquet ensanglanté": {"vt":0,"p":null,"pg":["Insectes et araignées","Amphibiens","Rapaces"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Bourdon terrestre": {"vt":0,"p":null,"pg":["Rapaces","Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Petit rhinolophe": {"vt":1,"p":0.007,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Sérotine commune": {"vt":1,"p":0.03,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Sérotine de Nilsson": {"vt":1,"p":0.016,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Murin de Bechstein": {"vt":1,"p":0.014,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Raton laveur": {"vt":1,"p":12,"pg":["Mammifères carnivores","Rapaces"],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Campagnol terrestre": {"vt":1,"p":0.13,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Campagnol agreste": {"vt":1,"p":0.05,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Campagnol souterrain": {"vt":1,"p":0.023,"pg":[],"cat":[],"a":0,"v":0,"c":0},
  "Musaraigne musette": {"vt":1,"p":0.014,"pg":["Rapaces","Serpents et lézards","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Musaraigne pygmée": {"vt":1,"p":0.006,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Crossope de Miller": {"vt":1,"p":0.016,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Crocidure leucode": {"vt":1,"p":0.013,"pg":["Rapaces","Serpents et lézards","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Souris grise": {"vt":1,"p":0.03,"pg":["Mammifères carnivores","Rapaces","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":1},
  "Rat noir": {"vt":1,"p":0.3,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Surmulot": {"vt":1,"p":0.5,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":1},
  "Vautour moine": {"vt":1,"p":12.5,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Cigogne noire": {"vt":1,"p":3,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Autour des palombes": {"vt":1,"p":1.36,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Épervier d'Europe": {"vt":1,"p":0.342,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Faucon hobereau": {"vt":1,"p":0.3125,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Chouette de Tengmalm": {"vt":1,"p":0.215,"pg":["Mammifères carnivores","Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Hibou moyen-duc": {"vt":1,"p":0.435,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Bécassine des marais": {"vt":1,"p":0.14,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Pie-grièche grise": {"vt":1,"p":0.081,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":1},
  "Tarier des prés": {"vt":1,"p":0.026,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Traquet motteux": {"vt":1,"p":0.03,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pipit farlouse": {"vt":1,"p":0.022,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pipit des arbres": {"vt":1,"p":0.025,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Bruant jaune": {"vt":1,"p":0.029,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Bruant fou": {"vt":1,"p":0.029,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Bergeronnette des ruisseaux": {"vt":1,"p":0.0205,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Bergeronnette grise": {"vt":1,"p":0.027,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Grive draine": {"vt":1,"p":0.14,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Pic épeichette": {"vt":1,"p":0.022,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Torcol fourmilier": {"vt":1,"p":0.052,"pg":["Rapaces","Serpents et lézards","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Rougequeue à front blanc": {"vt":1,"p":0.017,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Mésange huppée": {"vt":1,"p":0.013,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Mésange boréale": {"vt":1,"p":0.012,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Mésange nonnette": {"vt":1,"p":0.015,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pouillot de Bonelli": {"vt":1,"p":0.0115,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Pouillot véloce": {"vt":1,"p":0.008,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Accenteur mouchet": {"vt":1,"p":0.024,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette à tête noire": {"vt":1,"p":0.025,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Corneille noire": {"vt":1,"p":0.602,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Chardonneret élégant": {"vt":1,"p":0.019,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Verdier d'Europe": {"vt":1,"p":0.035,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Moineau friquet": {"vt":1,"p":0.026,"pg":["Serpents et lézards","Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Vandoise": {"vt":1,"p":1,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Hotu": {"vt":1,"p":1.5,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Spirlin": {"vt":1,"p":0.03,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Blageon": {"vt":1,"p":0.1,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Ablette": {"vt":1,"p":0.06,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Brème commune": {"vt":1,"p":9,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Cuivré de la bistorte": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Azuré des mouillères": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"]},
  "Nacré de la canneberge": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Tabac d'Espagne": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Grand Mars changeant": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Petit paon de nuit": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Leucorrhine douteuse": {"vt":0,"p":null,"pg":["Poissons","Amphibiens"],"cat":["Insectes et araignées"]},
  "Sympétrum noir": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Libellule déprimée": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Caloptéryx éclatant": {"vt":0,"p":null,"pg":["Poissons","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Ascalaphe soufré": {"vt":0,"p":null,"pg":["Insectes et araignées","Serpents et lézards"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Éphippigère des vignes": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Nécrophore fossoyeur": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":1},
  "Bourdon des pierres": {"vt":0,"p":null,"pg":["Insectes et araignées","Mammifères carnivores"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Punaise arlequin": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Argyronète": {"vt":0,"p":null,"pg":["Amphibiens"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Mygale à chaussette": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Mulette perlière": {"vt":0,"p":null,"pg":["Mammifères carnivores"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Pachyure étrusque": {"vt":1,"p":0.0025,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":1,"c":0},
  "Musaraigne des jardins": {"vt":1,"p":0.008,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Campagnol provençal": {"vt":1,"p":0.029,"pg":["Mammifères carnivores","Rapaces","Serpents et lézards"],"cat":[],"a":0,"v":0,"c":0},
  "Molosse de Cestoni": {"vt":1,"p":0.05,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Minioptère de Schreibers": {"vt":1,"p":0.017,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Rhinolophe euryale": {"vt":1,"p":0.0175,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Vespère de Savi": {"vt":1,"p":0.01,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pipistrelle de Kuhl": {"vt":1,"p":0.01,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Dauphin bleu et blanc": {"vt":1,"p":160,"pg":["Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Dauphin de Risso": {"vt":1,"p":500,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Globicéphale noir": {"vt":1,"p":4500,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Rorqual commun": {"vt":1,"p":70000,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Cachalot": {"vt":1,"p":45000,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Flamant rose": {"vt":1,"p":4,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Puffin de Scopoli": {"vt":1,"p":0.8,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Crabier chevelu": {"vt":1,"p":0.3,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Outarde canepetière": {"vt":1,"p":0.975,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Faucon crécerellette": {"vt":1,"p":0.21,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Aigle de Bonelli": {"vt":1,"p":3.03,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Vautour percnoptère": {"vt":1,"p":2.5,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Petit-duc scops": {"vt":1,"p":0.12,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Rollier d'Europe": {"vt":1,"p":0.2,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Coucou geai": {"vt":1,"p":0.17,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":0},
  "Pie-grièche méridionale": {"vt":1,"p":0.093,"pg":["Rapaces","Serpents et lézards","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Fauvette mélanocéphale": {"vt":1,"p":0.016,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Traquet oreillard": {"vt":1,"p":0.022,"pg":["Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Rémiz penduline": {"vt":1,"p":0.0123,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Perdrix rouge": {"vt":1,"p":0.63,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Rainette méridionale": {"vt":1,"p":null,"pg":["Poissons","Crustacés","Amphibiens"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Pélobate cultripède": {"vt":1,"p":null,"pg":["Poissons","Crustacés","Amphibiens"],"cat":["Amphibiens"],"a":1,"v":0,"c":0},
  "Discoglosse peint": {"vt":1,"p":null,"pg":[],"cat":["Amphibiens"]},
  "Tortue d'Hermann": {"vt":1,"p":null,"pg":["Mammifères carnivores","Serpents et lézards"],"cat":["Tortues marines"],"a":1,"v":0,"c":0},
  "Tortue caouanne": {"vt":1,"p":200,"pg":["Poissons","Crustacés","Mammifères carnivores"],"cat":["Tortues marines"],"a":1,"v":1,"c":0},
  "Lézard ocellé": {"vt":1,"p":0.35,"pg":["Serpents et lézards","Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Psammodrome d'Edwards": {"vt":1,"p":null,"pg":["Rapaces","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Psammodrome algire": {"vt":1,"p":null,"pg":["Serpents et lézards","Rapaces"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Lézard catalan": {"vt":1,"p":null,"pg":["Serpents et lézards","Rapaces","Insectes et araignées"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Tarente de Maurétanie": {"vt":1,"p":0.00654,"pg":["Rapaces","Serpents et lézards","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Hémidactyle verruqueux": {"vt":1,"p":0.00253,"pg":["Serpents et lézards","Rapaces"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Couleuvre de Montpellier": {"vt":1,"p":2,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Couleuvre à échelons": {"vt":1,"p":null,"pg":["Rapaces","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Seps strié": {"vt":1,"p":null,"pg":["Serpents et lézards","Rapaces","Mammifères carnivores"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Mérou brun": {"vt":1,"p":60,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Girelle commune": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Saupe": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Castagnole": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Rascasse brune": {"vt":1,"p":0.87,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Murène": {"vt":1,"p":6.5,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Serran écriture": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Sar commun": {"vt":1,"p":1.9,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Corb": {"vt":1,"p":3.5,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Daurade royale": {"vt":1,"p":17.2,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Barbeau méridional": {"vt":1,"p":0.2,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Cigale plébéienne": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cigale grise": {"vt":0,"p":null,"pg":["Serpents et lézards"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Empuse pennée": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Magicienne dentelée": {"vt":0,"p":null,"pg":["Serpents et lézards","Amphibiens","Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Pacha à deux queues": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Diane": {"vt":0,"p":null,"pg":["Insectes et araignées","Serpents et lézards"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Proserpine": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Truxale": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Criquet égyptien": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Fourmi moissonneuse": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Scorpion languedocien": {"vt":0,"p":null,"pg":["Amphibiens","Insectes et araignées","Serpents et lézards"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Scorpion noir à queue jaune": {"vt":0,"p":0.0011,"pg":["Serpents et lézards"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Lycose de Narbonne": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"]},
  "Malmignatte": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Scolopendre ceinturée": {"vt":0,"p":null,"pg":["Serpents et lézards"],"cat":[],"a":1,"v":1,"c":0},
  "Crabe marbré": {"vt":0,"p":null,"pg":["Mammifères carnivores","Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Bernard-l'ermite": {"vt":0,"p":null,"pg":[],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Cigale de mer": {"vt":0,"p":1.5,"pg":["Poissons"],"cat":["Crustacés","Invertébrés marins"],"a":1,"v":1,"c":1},
  "Poulpe commun": {"vt":0,"p":9,"pg":["Poissons"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":0},
  "Seiche commune": {"vt":0,"p":4,"pg":["Poissons","Mammifères carnivores"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":1,"c":0},
  "Grande nacre": {"vt":0,"p":null,"pg":["Poissons","Invertébrés marins"],"cat":["Invertébrés marins","Mollusques"],"a":1,"v":0,"c":0},
  "Oursin violet": {"vt":0,"p":null,"pg":["Poissons","Invertébrés marins"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":1},
  "Étoile de mer rouge": {"vt":0,"p":null,"pg":["Invertébrés marins"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":1},
  "Concombre de mer": {"vt":0,"p":0.34,"pg":[],"cat":["Invertébrés marins"],"a":1,"v":1,"c":1},
  "Anémone verte": {"vt":0,"p":0.018,"pg":["Invertébrés marins","Poissons"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":0},
  "Pélagie": {"vt":0,"p":null,"pg":["Poissons"],"cat":["Invertébrés marins"],"a":1,"v":1,"c":0},
  "Corail rouge": {"vt":0,"p":null,"pg":["Invertébrés marins"],"cat":["Invertébrés marins"],"a":1,"v":0,"c":0},
  "Ours brun": {"vt":1,"p":230,"pg":[],"cat":["Mammifères carnivores"],"a":1,"v":1,"c":1},
  "Isard": {"vt":1,"p":40,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Bouquetin ibérique": {"vt":1,"p":90,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":0,"v":0,"c":0},
  "Desman des Pyrénées": {"vt":1,"p":0.06,"pg":["Mammifères carnivores","Rapaces","Poissons"],"cat":[],"a":1,"v":1,"c":0},
  "Campagnol des Pyrénées": {"vt":1,"p":0.024,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Campagnol roussâtre": {"vt":1,"p":0.036,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":1,"c":0},
  "Mulot à collier": {"vt":1,"p":0.045,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Grand murin": {"vt":1,"p":0.045,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Barbastelle d'Europe": {"vt":1,"p":0.014,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Oreillard roux": {"vt":1,"p":0.012,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Musaraigne couronnée": {"vt":1,"p":0.0135,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Grand tétras": {"vt":1,"p":4.1,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pic à dos blanc": {"vt":1,"p":0.115,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Milan royal": {"vt":1,"p":1.3,"pg":["Rapaces","Mammifères carnivores"],"cat":["Rapaces"],"a":1,"v":1,"c":1},
  "Bondrée apivore": {"vt":1,"p":1.1,"pg":["Rapaces"],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Aigle botté": {"vt":1,"p":1.25,"pg":[],"cat":["Rapaces"],"a":1,"v":1,"c":0},
  "Rougequeue noir": {"vt":1,"p":0.02,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Monticole de roche": {"vt":1,"p":0.065,"pg":[],"cat":[],"a":1,"v":1,"c":0},
  "Hirondelle de rochers": {"vt":1,"p":0.022,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Martinet à ventre blanc": {"vt":1,"p":0.12,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pipit spioncelle": {"vt":1,"p":0.03,"pg":["Rapaces","Mammifères carnivores","Serpents et lézards"],"cat":[],"a":1,"v":0,"c":0},
  "Venturon montagnard": {"vt":1,"p":0.015,"pg":[],"cat":[],"a":1,"v":0,"c":0},
  "Bouvreuil pivoine": {"vt":1,"p":0.024,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Mésange noire": {"vt":1,"p":0.01,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Roitelet huppé": {"vt":1,"p":0.007,"pg":["Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Grimpereau des bois": {"vt":1,"p":0.013,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Calotriton des Pyrénées": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Amphibiens"],"a":1,"v":1,"c":0},
  "Grenouille des Pyrénées": {"vt":1,"p":null,"pg":["Poissons"],"cat":["Amphibiens"]},
  "Lézard de Bonnal": {"vt":1,"p":null,"pg":["Insectes et araignées","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":0,"c":0},
  "Vipère de Seoane": {"vt":1,"p":null,"pg":["Mammifères carnivores","Rapaces","Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Coronelle girondine": {"vt":1,"p":null,"pg":["Serpents et lézards"],"cat":["Serpents et lézards"],"a":1,"v":1,"c":0},
  "Chabot des Pyrénées": {"vt":1,"p":0.012,"pg":[],"cat":["Poissons"]},
  "Omble de fontaine": {"vt":1,"p":6.7,"pg":[],"cat":["Poissons"],"a":1,"v":1,"c":0},
  "Lamproie de Planer": {"vt":1,"p":0.005,"pg":["Poissons"],"cat":["Poissons"],"a":1,"v":1,"c":1},
  "Goujon occitan": {"vt":1,"p":null,"pg":[],"cat":["Poissons"],"a":1,"v":0,"c":0},
  "Moiré de Lefèbvre": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Semi-Apollon": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Azuré du serpolet": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Carabe splendide": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Bourdon des Pyrénées": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Miramelle pyrénéenne": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"]},
  "Cordulégastre bidenté": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Dectique verrucivore": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Grand paon de nuit": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Zygène de la filipendule": {"vt":0,"p":null,"pg":["Serpents et lézards"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Gazé": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Abeille charpentière": {"vt":0,"p":0.001,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Cicindèle champêtre": {"vt":0,"p":null,"pg":["Insectes et araignées","Serpents et lézards"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Géotrupe du fumier": {"vt":0,"p":null,"pg":["Mammifères carnivores"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Saltique chevronné": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Dolomède des marais": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Iule à pattes blanches": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":[],"a":1,"v":1,"c":1},
  "Patelline des fleuves": {"vt":0,"p":null,"pg":["Poissons","Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Hélice des bois": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Limnée tronquée": {"vt":0,"p":null,"pg":["Mollusques","Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Grimpereau des jardins": {"vt":1,"p":0.012,"pg":["Mammifères carnivores","Rapaces"],"cat":[],"a":1,"v":0,"c":0},
  "Pouillot fitis": {"vt":1,"p":0.011,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette des jardins": {"vt":1,"p":0.022,"pg":["Rapaces","Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Fauvette grisette": {"vt":1,"p":0.017,"pg":["Mammifères carnivores"],"cat":[],"a":1,"v":0,"c":0},
  "Corbeau freux": {"vt":1,"p":0.545,"pg":["Rapaces"],"cat":[],"a":1,"v":1,"c":1},
  "Moiré de la canche": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Morio": {"vt":0,"p":null,"pg":["Insectes et araignées","Serpents et lézards","Amphibiens"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Carte géographique": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Tristan": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Fadet commun": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Piéride du chou": {"vt":0,"p":null,"pg":["Insectes et araignées","Serpents et lézards","Amphibiens"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Sphinx du pin": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Aeschne subarctique": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Libellule à quatre taches": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":1,"c":0},
  "Petite nymphe au corps de feu": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Grillon des bois": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Decticelle cendrée": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Criquet des pâtures": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Carabe à reflets dorés": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Rhagie inquisitrice": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Timarque": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Géotrupe des bois": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":1,"c":1},
  "Typographe": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Bourdon des champs": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":0,"v":0,"c":0},
  "Pholque phalangide": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Épeire des fissures": {"vt":0,"p":null,"pg":[],"cat":["Insectes et araignées"],"a":1,"v":0,"c":0},
  "Cloporte rugueux": {"vt":0,"p":null,"pg":["Amphibiens","Insectes et araignées"],"cat":["Crustacés"],"a":1,"v":1,"c":1},
  "Limace cendrée": {"vt":0,"p":null,"pg":["Insectes et araignées"],"cat":["Mollusques"],"a":1,"v":1,"c":1},
  "Bouton commun": {"vt":0,"p":null,"pg":[],"cat":["Mollusques"],"a":1,"v":1,"c":1}
 },
 "proches": ["Ablette|Ver du fumier", "Ablette|Ver luisant", "Accenteur alpin|Ver du fumier", "Accenteur alpin|Ver luisant", "Accenteur mouchet|Escargot de Bourgogne", "Accenteur mouchet|Escargot des haies", "Accenteur mouchet|Escargot des jardins", "Accenteur mouchet|Ver du fumier", "Accenteur mouchet|Ver luisant", "Aigle botté|Autour des palombes", "Aigle botté|Balbuzard pêcheur", "Aigle botté|Blaireau européen", "Aigle botté|Faucon pèlerin", "Aigle botté|Grue cendrée", "Aigle botté|Lapin de garenne", "Aigle botté|Lézard catalan", "Aigle botté|Lézard de Bedriaga", "Aigle botté|Lézard de Bonnal", "Aigle botté|Lézard des murailles", "Aigle botté|Lézard des souches", "Aigle botté|Lézard ocellé", "Aigle botté|Lézard sicilien", "Aigle botté|Lézard tyrrhénien", "Aigle botté|Lézard vert occidental", "Aigle botté|Lézard vivipare", "Aigle de Bonelli|Autour des palombes", "Aigle de Bonelli|Balbuzard pêcheur", "Aigle de Bonelli|Blaireau européen", "Aigle de Bonelli|Faucon pèlerin", "Aigle de Bonelli|Grue cendrée", "Aigle de Bonelli|Lapin de garenne", "Aigle de Bonelli|Pigeon biset", "Aigle de Bonelli|Pigeon colombin", "Aigle de Bonelli|Pigeon ramier", "Aigle royal|Autour des palombes", "Aigle royal|Balbuzard pêcheur", "Aigle royal|Blaireau européen", "Aigle royal|Bouquetin des Alpes", "Aigle royal|Bouquetin ibérique", "Aigle royal|Chamois", "Aigle royal|Chocard à bec jaune", "Aigle royal|Crave à bec rouge", "Aigle royal|Faucon pèlerin", "Aigle royal|Fouine", "Aigle royal|Grive draine", "Aigle royal|Grue cendrée", "Aigle royal|Hérisson d'Europe", "Aigle royal|Isard", "Aigle royal|Lagopède alpin", "Aigle royal|Lièvre d'Europe", "Aigle royal|Lièvre de Corse", "Aigle royal|Lièvre variable", "Aigle royal|Marmotte des Alpes", "Aigle royal|Martre des pins", "Aigle royal|Perdrix bartavelle", "Aigle royal|Renard roux", "Aigle royal|Vison d'Europe", "Aigrette garzette|Crabe bleu", "Aigrette garzette|Crabe marbré", "Aigrette garzette|Crabe verruqueux", "Aigrette garzette|Crabe vert", "Aigrette garzette|Crevette grise", "Aigrette garzette|Grenouille agile", "Aigrette garzette|Grenouille des Pyrénées", "Aigrette garzette|Grenouille rieuse", "Aigrette garzette|Grenouille rousse", "Aigrette garzette|Grenouille verte", "Algyroïde de Fitzinger|Ver du fumier", "Algyroïde de Fitzinger|Ver luisant", "Alouette des champs|Piéride de la rave", "Alyte accoucheur|Cloporte commun", "Alyte accoucheur|Cloporte des murs", "Alyte accoucheur|Cloporte rugueux", "Alyte accoucheur|Limace cendrée", "Alyte accoucheur|Limace léopard", "Alyte accoucheur|Ver du fumier", "Alyte accoucheur|Ver luisant", "Anax empereur|Libellule déprimée", "Anax empereur|Libellule à quatre taches", "Anguille européenne|Chabot", "Anguille européenne|Crabe bleu", "Anguille européenne|Gardon", "Anguille européenne|Grémille", "Anguille européenne|Sandre", "Anguille européenne|Ver du fumier", "Anguille européenne|Ver luisant", "Anguille européenne|Écrevisse de Louisiane", "Anguille européenne|Écrevisse à pattes blanches", "Anémone verte|Crevette grise", "Argiope frelon|Abeille charpentière", "Argiope frelon|Abeille mellifère", "Argiope frelon|Criquet des pâtures", "Argiope frelon|Criquet ensanglanté", "Argiope frelon|Criquet égyptien", "Argiope frelon|Sauterelle cymbalière", "Argyronète|Crevette grise", "Autour des palombes|Bondrée apivore", "Autour des palombes|Bruant jaune", "Autour des palombes|Busard Saint-Martin", "Autour des palombes|Buse variable", "Autour des palombes|Chevêchette d'Europe", "Autour des palombes|Chouette hulotte", "Autour des palombes|Corbeau freux", "Autour des palombes|Corneille mantelée", "Autour des palombes|Corneille noire", "Autour des palombes|Effraie des clochers", "Autour des palombes|Foulque macroule", "Autour des palombes|Geai des chênes", "Autour des palombes|Grand tétras", "Autour des palombes|Grive draine", "Autour des palombes|Grive litorne", "Autour des palombes|Grive musicienne", "Autour des palombes|Gélinotte des bois", "Autour des palombes|Lapin de garenne", "Autour des palombes|Merle noir", "Autour des palombes|Milan royal", "Autour des palombes|Pic noir", "Autour des palombes|Pie bavarde", "Autour des palombes|Pigeon biset", "Autour des palombes|Pigeon colombin", "Autour des palombes|Pigeon ramier", "Autour des palombes|Torcol fourmilier", "Autour des palombes|Tétras lyre", "Autour des palombes|Écureuil roux", "Autour des palombes|Épervier d'Europe", "Avocette élégante|Moule commune", "Avocette élégante|Moule zébrée", "Avocette élégante|Ver du fumier", "Avocette élégante|Ver luisant", "Azuré du serpolet|Fourmi moissonneuse", "Azuré du serpolet|Fourmi rousse des bois", "Bar commun|Crabe bleu", "Bar commun|Crabe marbré", "Bar commun|Crabe verruqueux", "Bar commun|Crabe vert", "Bar commun|Crevette grise", "Bar commun|Poulpe commun", "Bar commun|Tourteau", "Bar commun|Ver du fumier", "Bar commun|Ver luisant", "Barbeau méridional|Ver du fumier", "Barbeau méridional|Ver luisant", "Barge à queue noire|Ver du fumier", "Barge à queue noire|Ver luisant", "Baudroie commune|Crabe bleu", "Baudroie commune|Crabe marbré", "Baudroie commune|Crabe verruqueux", "Baudroie commune|Crabe vert", "Baudroie commune|Poulpe commun", "Belette|Bouvreuil pivoine", "Belette|Campagnol agreste", "Belette|Campagnol amphibie", "Belette|Campagnol des Pyrénées", "Belette|Campagnol des champs", "Belette|Campagnol des neiges", "Belette|Campagnol provençal", "Belette|Campagnol roussâtre", "Belette|Campagnol souterrain", "Belette|Campagnol terrestre", "Belette|Choucas des tours", "Belette|Coronelle lisse", "Belette|Coucou gris", "Belette|Couleuvre d'Esculape", "Belette|Couleuvre verte et jaune", "Belette|Crapaud épineux", "Belette|Fauvette à tête noire", "Belette|Gorgebleue à miroir", "Belette|Goéland leucophée", "Belette|Grand hamster", "Belette|Grenouille agile", "Belette|Grenouille des Pyrénées", "Belette|Grenouille rieuse", "Belette|Grenouille rousse", "Belette|Grenouille verte", "Belette|Grimpereau des bois", "Belette|Lapin de garenne", "Belette|Lièvre d'Europe", "Belette|Lézard des souches", "Belette|Merle à plastron", "Belette|Moineau friquet", "Belette|Mulot sylvestre", "Belette|Mulot à collier", "Belette|Musaraigne alpine", "Belette|Musaraigne carrelet", "Belette|Musaraigne musette", "Belette|Musaraigne pygmée", "Belette|Muscardin", "Belette|Mésange bleue", "Belette|Mésange charbonnière", "Belette|Pinson des arbres", "Belette|Pouillot véloce", "Belette|Rougegorge familier", "Belette|Souris grise", "Belette|Surmulot", "Belette|Tarente de Maurétanie", "Belette|Tarier des prés", "Belette|Tourterelle des bois", "Belette|Tétras lyre", "Belette|Vipère péliade", "Belette|Étourneau sansonnet", "Bihoreau gris|Campagnol agreste", "Bihoreau gris|Campagnol amphibie", "Bihoreau gris|Campagnol des Pyrénées", "Bihoreau gris|Campagnol des champs", "Bihoreau gris|Campagnol des neiges", "Bihoreau gris|Campagnol provençal", "Bihoreau gris|Campagnol roussâtre", "Bihoreau gris|Campagnol souterrain", "Bihoreau gris|Campagnol terrestre", "Bihoreau gris|Mulot sylvestre", "Bihoreau gris|Mulot à collier", "Blaireau européen|Bourdon des Alpes", "Blaireau européen|Busard Saint-Martin", "Blaireau européen|Campagnol agreste", "Blaireau européen|Campagnol amphibie", "Blaireau européen|Campagnol des Pyrénées", "Blaireau européen|Campagnol des champs", "Blaireau européen|Campagnol des neiges", "Blaireau européen|Campagnol provençal", "Blaireau européen|Campagnol roussâtre", "Blaireau européen|Campagnol souterrain", "Blaireau européen|Campagnol terrestre", "Blaireau européen|Cistude d'Europe", "Blaireau européen|Escargot de Bourgogne", "Blaireau européen|Grand hamster", "Blaireau européen|Grenouille agile", "Blaireau européen|Grenouille des Pyrénées", "Blaireau européen|Grenouille rieuse", "Blaireau européen|Grenouille rousse", "Blaireau européen|Grenouille verte", "Blaireau européen|Géotrupe du fumier", "Blaireau européen|Hérisson d'Europe", "Blaireau européen|Lombric commun", "Blaireau européen|Lézard des souches", "Blaireau européen|Mulot sylvestre", "Blaireau européen|Mulot à collier", "Blaireau européen|Pouillot siffleur", "Blaireau européen|Sonneur à ventre jaune", "Blaireau européen|Triton crêté", "Blaireau européen|Triton ponctué", "Blaireau européen|Ver du fumier", "Blongios nain|Grenouille agile", "Blongios nain|Grenouille des Pyrénées", "Blongios nain|Grenouille rieuse", "Blongios nain|Grenouille rousse", "Blongios nain|Grenouille verte", "Blongios nain|Ver du fumier", "Blongios nain|Ver luisant", "Bondrée apivore|Abeille charpentière", "Bondrée apivore|Abeille mellifère", "Bondrée apivore|Bourdon terrestre", "Bondrée apivore|Frelon asiatique", "Bondrée apivore|Frelon européen", "Bondrée apivore|Grenouille agile", "Bondrée apivore|Grenouille des Pyrénées", "Bondrée apivore|Grenouille rieuse", "Bondrée apivore|Grenouille rousse", "Bondrée apivore|Grenouille verte", "Bouquetin des Alpes|Philoscie des mousses", "Bouscarle de Cetti|Ver du fumier", "Bouscarle de Cetti|Ver luisant", "Bouvière|Ver du fumier", "Bouvière|Ver luisant", "Brochet|Ablette", "Brochet|Anguille européenne", "Brochet|Brème commune", "Brochet|Carpe commune", "Brochet|Chabot", "Brochet|Corégone", "Brochet|Crossope aquatique", "Brochet|Cygne tuberculé", "Brochet|Desman des Pyrénées", "Brochet|Gardon", "Brochet|Grenouille agile", "Brochet|Grenouille des Pyrénées", "Brochet|Grenouille rieuse", "Brochet|Grenouille rousse", "Brochet|Grenouille verte", "Brochet|Grémille", "Brochet|Lote", "Brochet|Omble chevalier", "Brochet|Perche commune", "Brochet|Perche soleil", "Brochet|Pseudorasbora", "Brochet|Rotengle", "Brochet|Sandre", "Brochet|Vairon", "Brochet|Écrevisse américaine", "Brochet|Écrevisse de Louisiane", "Brochet|Écrevisse signal", "Brochet|Écrevisse à pattes blanches", "Brochet|Épinoche", "Bruant des roseaux|Escargot de Bourgogne", "Bruant des roseaux|Escargot des haies", "Bruant des roseaux|Escargot des jardins", "Bruant des roseaux|Libellule déprimée", "Bruant des roseaux|Libellule à quatre taches", "Bruant des roseaux|Limace cendrée", "Bruant des roseaux|Limace léopard", "Bruant des roseaux|Ver du fumier", "Bruant des roseaux|Ver luisant", "Bruant fou|Ver du fumier", "Bruant fou|Ver luisant", "Bruant jaune|Criquet des pâtures", "Bruant jaune|Criquet ensanglanté", "Bruant jaune|Criquet égyptien", "Bruant jaune|Sauterelle cymbalière", "Bruant ortolan|Criquet des pâtures", "Bruant ortolan|Criquet ensanglanté", "Bruant ortolan|Criquet égyptien", "Bruant ortolan|Sauterelle cymbalière", "Bruant zizi|Criquet des pâtures", "Bruant zizi|Criquet ensanglanté", "Bruant zizi|Criquet égyptien", "Bruant zizi|Sauterelle cymbalière", "Brème commune|Ver du fumier", "Brème commune|Ver luisant", "Busard Saint-Martin|Campagnol agreste", "Busard Saint-Martin|Campagnol amphibie", "Busard Saint-Martin|Campagnol des Pyrénées", "Busard Saint-Martin|Campagnol des champs", "Busard Saint-Martin|Campagnol des neiges", "Busard Saint-Martin|Campagnol provençal", "Busard Saint-Martin|Campagnol roussâtre", "Busard Saint-Martin|Campagnol souterrain", "Busard Saint-Martin|Campagnol terrestre", "Busard Saint-Martin|Goéland argenté", "Busard Saint-Martin|Grenouille agile", "Busard Saint-Martin|Grenouille des Pyrénées", "Busard Saint-Martin|Grenouille rieuse", "Busard Saint-Martin|Grenouille rousse", "Busard Saint-Martin|Grenouille verte", "Busard Saint-Martin|Lézard catalan", "Busard Saint-Martin|Lézard de Bedriaga", "Busard Saint-Martin|Lézard de Bonnal", "Busard Saint-Martin|Lézard des murailles", "Busard Saint-Martin|Lézard des souches", "Busard Saint-Martin|Lézard ocellé", "Busard Saint-Martin|Lézard sicilien", "Busard Saint-Martin|Lézard tyrrhénien", "Busard Saint-Martin|Lézard vert occidental", "Busard Saint-Martin|Lézard vivipare", "Busard Saint-Martin|Mulot sylvestre", "Busard Saint-Martin|Mulot à collier", "Busard Saint-Martin|Pipit farlouse", "Busard cendré|Campagnol agreste", "Busard cendré|Campagnol amphibie", "Busard cendré|Campagnol des Pyrénées", "Busard cendré|Campagnol des champs", "Busard cendré|Campagnol des neiges", "Busard cendré|Campagnol provençal", "Busard cendré|Campagnol roussâtre", "Busard cendré|Campagnol souterrain", "Busard cendré|Campagnol terrestre", "Busard cendré|Goéland argenté", "Busard cendré|Lézard catalan", "Busard cendré|Lézard de Bedriaga", "Busard cendré|Lézard de Bonnal", "Busard cendré|Lézard des murailles", "Busard cendré|Lézard des souches", "Busard cendré|Lézard ocellé", "Busard cendré|Lézard sicilien", "Busard cendré|Lézard tyrrhénien", "Busard cendré|Lézard vert occidental", "Busard cendré|Lézard vivipare", "Busard cendré|Mulot sylvestre", "Busard cendré|Mulot à collier", "Busard des roseaux|Campagnol agreste", "Busard des roseaux|Campagnol amphibie", "Busard des roseaux|Campagnol des Pyrénées", "Busard des roseaux|Campagnol des champs", "Busard des roseaux|Campagnol des neiges", "Busard des roseaux|Campagnol provençal", "Busard des roseaux|Campagnol roussâtre", "Busard des roseaux|Campagnol souterrain", "Busard des roseaux|Campagnol terrestre", "Busard des roseaux|Fuligule milouin", "Busard des roseaux|Goéland argenté", "Busard des roseaux|Grenouille agile", "Busard des roseaux|Grenouille des Pyrénées", "Busard des roseaux|Grenouille rieuse", "Busard des roseaux|Grenouille rousse", "Busard des roseaux|Grenouille verte", "Busard des roseaux|Grèbe à cou noir", "Busard des roseaux|Mulot sylvestre", "Busard des roseaux|Mulot à collier", "Buse variable|Belette", "Buse variable|Campagnol agreste", "Buse variable|Campagnol amphibie", "Buse variable|Campagnol des Pyrénées", "Buse variable|Campagnol des champs", "Buse variable|Campagnol des neiges", "Buse variable|Campagnol provençal", "Buse variable|Campagnol roussâtre", "Buse variable|Campagnol souterrain", "Buse variable|Campagnol terrestre", "Buse variable|Desman des Pyrénées", "Buse variable|Effraie des clochers", "Buse variable|Faucon crécerelle", "Buse variable|Grand hamster", "Buse variable|Grive draine", "Buse variable|Hibou moyen-duc", "Buse variable|Merle à plastron", "Buse variable|Mulot sylvestre", "Buse variable|Mulot à collier", "Buse variable|Murin de Daubenton", "Buse variable|Pouillot siffleur", "Buse variable|Ragondin", "Buse variable|Râle des genêts", "Buse variable|Vipère de Seoane", "Buse variable|Vipère péliade", "Bécasse des bois|Ver du fumier", "Bécasseau sanderling|Arénicole", "Bécasseau sanderling|Crabe bleu", "Bécasseau sanderling|Crabe marbré", "Bécasseau sanderling|Crabe verruqueux", "Bécasseau sanderling|Crabe vert", "Bécasseau sanderling|Moule commune", "Bécasseau sanderling|Moule zébrée", "Bécasseau variable|Arénicole", "Cachalot|Poulpe commun", "Calotriton des Pyrénées|Crevette grise", "Calotriton des Pyrénées|Ver du fumier", "Calotriton des Pyrénées|Ver luisant", "Campagnol agreste|Bourdon terrestre", "Campagnol amphibie|Bourdon terrestre", "Campagnol des Pyrénées|Bourdon terrestre", "Campagnol des champs|Bourdon terrestre", "Campagnol des neiges|Bourdon terrestre", "Campagnol provençal|Bourdon terrestre", "Campagnol roussâtre|Bourdon terrestre", "Campagnol souterrain|Bourdon terrestre", "Campagnol terrestre|Bourdon terrestre", "Canard colvert|Escargot de Bourgogne", "Canard colvert|Escargot des haies", "Canard colvert|Escargot des jardins", "Carabe doré|Damier de la succise", "Carabe doré|Escargot de Bourgogne", "Carabe doré|Escargot des haies", "Carabe doré|Escargot des jardins", "Carabe doré|Limace cendrée", "Carabe doré|Limace léopard", "Carabe splendide|Damier de la succise", "Carabe splendide|Escargot de Bourgogne", "Carabe splendide|Escargot des haies", "Carabe splendide|Escargot des jardins", "Carabe splendide|Limace cendrée", "Carabe splendide|Limace léopard", "Carabe à reflets dorés|Damier de la succise", "Carabe à reflets dorés|Escargot de Bourgogne", "Carabe à reflets dorés|Escargot des haies", "Carabe à reflets dorés|Escargot des jardins", "Carabe à reflets dorés|Ver du fumier", "Carabe à reflets dorés|Ver luisant", "Carpe commune|Ver du fumier", "Carpe commune|Ver luisant", "Chabot|Gammare", "Chabot|Ver du fumier", "Chabot|Ver luisant", "Chardonneret élégant|Piéride de la rave", "Chat forestier|Campagnol agreste", "Chat forestier|Campagnol amphibie", "Chat forestier|Campagnol des Pyrénées", "Chat forestier|Campagnol des champs", "Chat forestier|Campagnol des neiges", "Chat forestier|Campagnol provençal", "Chat forestier|Campagnol roussâtre", "Chat forestier|Campagnol souterrain", "Chat forestier|Campagnol terrestre", "Chat forestier|Chevêche d'Athéna", "Chat forestier|Coronelle lisse", "Chat forestier|Couleuvre helvétique", "Chat forestier|Courtilière", "Chat forestier|Effraie des clochers", "Chat forestier|Fauvette des jardins", "Chat forestier|Fauvette à tête noire", "Chat forestier|Grive draine", "Chat forestier|Grive musicienne", "Chat forestier|Hirondelle rustique", "Chat forestier|Lapin de garenne", "Chat forestier|Linotte mélodieuse", "Chat forestier|Lièvre d'Europe", "Chat forestier|Loir gris", "Chat forestier|Lérot", "Chat forestier|Lézard des souches", "Chat forestier|Lézard ocellé", "Chat forestier|Lézard sicilien", "Chat forestier|Lézard vert occidental", "Chat forestier|Macareux moine", "Chat forestier|Martin-pêcheur d'Europe", "Chat forestier|Merle noir", "Chat forestier|Moineau domestique", "Chat forestier|Moineau friquet", "Chat forestier|Mulot sylvestre", "Chat forestier|Mulot à collier", "Chat forestier|Murin de Daubenton", "Chat forestier|Musaraigne alpine", "Chat forestier|Musaraigne carrelet", "Chat forestier|Musaraigne couronnée", "Chat forestier|Musaraigne des jardins", "Chat forestier|Musaraigne musette", "Chat forestier|Musaraigne pygmée", "Chat forestier|Muscardin", "Chat forestier|Mésange bleue", "Chat forestier|Mésange charbonnière", "Chat forestier|Mésange noire", "Chat forestier|Orvet fragile", "Chat forestier|Perdrix grise", "Chat forestier|Pie bavarde", "Chat forestier|Pigeon ramier", "Chat forestier|Pinson des arbres", "Chat forestier|Pouillot fitis", "Chat forestier|Puffin de Scopoli", "Chat forestier|Puffin des Anglais", "Chat forestier|Puffin yelkouan", "Chat forestier|Rat des moissons", "Chat forestier|Rat noir", "Chat forestier|Rougegorge familier", "Chat forestier|Rougequeue noir", "Chat forestier|Râle des genêts", "Chat forestier|Souris grise", "Chat forestier|Surmulot", "Chat forestier|Tarente de Maurétanie", "Chat forestier|Torcol fourmilier", "Chat forestier|Troglodyte mignon", "Chat forestier|Verdier d'Europe", "Chat forestier|Étourneau sansonnet", "Chevalier guignette|Ver du fumier", "Chevalier guignette|Ver luisant", "Chevêche d'Athéna|Campagnol agreste", "Chevêche d'Athéna|Campagnol amphibie", "Chevêche d'Athéna|Campagnol des Pyrénées", "Chevêche d'Athéna|Campagnol des champs", "Chevêche d'Athéna|Campagnol des neiges", "Chevêche d'Athéna|Campagnol provençal", "Chevêche d'Athéna|Campagnol roussâtre", "Chevêche d'Athéna|Campagnol souterrain", "Chevêche d'Athéna|Campagnol terrestre", "Chevêche d'Athéna|Mulot sylvestre", "Chevêche d'Athéna|Mulot à collier", "Chevêche d'Athéna|Rat des moissons", "Chevêchette d'Europe|Campagnol agreste", "Chevêchette d'Europe|Campagnol amphibie", "Chevêchette d'Europe|Campagnol des Pyrénées", "Chevêchette d'Europe|Campagnol des champs", "Chevêchette d'Europe|Campagnol des neiges", "Chevêchette d'Europe|Campagnol provençal", "Chevêchette d'Europe|Campagnol roussâtre", "Chevêchette d'Europe|Campagnol souterrain", "Chevêchette d'Europe|Campagnol terrestre", "Chevêchette d'Europe|Grimpereau des jardins", "Chevêchette d'Europe|Mulot sylvestre", "Chevêchette d'Europe|Mulot à collier", "Chevêchette d'Europe|Musaraigne alpine", "Chevêchette d'Europe|Musaraigne carrelet", "Chevêchette d'Europe|Musaraigne couronnée", "Chevêchette d'Europe|Musaraigne des jardins", "Chevêchette d'Europe|Musaraigne musette", "Chevêchette d'Europe|Musaraigne pygmée", "Chevêchette d'Europe|Roitelet huppé", "Chocard à bec jaune|Escargot de Bourgogne", "Chocard à bec jaune|Escargot des haies", "Chocard à bec jaune|Escargot des jardins", "Choucas des tours|Escargot de Bourgogne", "Choucas des tours|Escargot des haies", "Choucas des tours|Escargot des jardins", "Choucas des tours|Ver du fumier", "Choucas des tours|Ver luisant", "Chouette de Tengmalm|Belette", "Chouette de Tengmalm|Campagnol agreste", "Chouette de Tengmalm|Campagnol amphibie", "Chouette de Tengmalm|Campagnol des Pyrénées", "Chouette de Tengmalm|Campagnol des champs", "Chouette de Tengmalm|Campagnol des neiges", "Chouette de Tengmalm|Campagnol provençal", "Chouette de Tengmalm|Campagnol roussâtre", "Chouette de Tengmalm|Campagnol souterrain", "Chouette de Tengmalm|Campagnol terrestre", "Chouette de Tengmalm|Carabe doré", "Chouette de Tengmalm|Couleuvre helvétique", "Chouette de Tengmalm|Crocidure leucode", "Chouette de Tengmalm|Géotrupe du fumier", "Chouette de Tengmalm|Hirondelle rustique", "Chouette de Tengmalm|Lérot", "Chouette de Tengmalm|Mulot sylvestre", "Chouette de Tengmalm|Mulot à collier", "Chouette de Tengmalm|Murin de Daubenton", "Chouette de Tengmalm|Musaraigne alpine", "Chouette de Tengmalm|Musaraigne carrelet", "Chouette de Tengmalm|Musaraigne couronnée", "Chouette de Tengmalm|Musaraigne des jardins", "Chouette de Tengmalm|Musaraigne musette", "Chouette de Tengmalm|Musaraigne pygmée", "Chouette de Tengmalm|Muscardin", "Chouette de Tengmalm|Mésange bleue", "Chouette de Tengmalm|Pachyure étrusque", "Chouette de Tengmalm|Petit rhinolophe", "Chouette de Tengmalm|Rainette verte", "Chouette de Tengmalm|Rat noir", "Chouette de Tengmalm|Souris grise", "Chouette de Tengmalm|Vespère de Savi", "Chouette de Tengmalm|Étourneau sansonnet", "Chouette hulotte|Belette", "Chouette hulotte|Campagnol agreste", "Chouette hulotte|Campagnol amphibie", "Chouette hulotte|Campagnol des Pyrénées", "Chouette hulotte|Campagnol des champs", "Chouette hulotte|Campagnol des neiges", "Chouette hulotte|Campagnol provençal", "Chouette hulotte|Campagnol roussâtre", "Chouette hulotte|Campagnol souterrain", "Chouette hulotte|Campagnol terrestre", "Chouette hulotte|Carabe doré", "Chouette hulotte|Chevêche d'Athéna", "Chouette hulotte|Chevêchette d'Europe", "Chouette hulotte|Choucas des tours", "Chouette hulotte|Chouette de Tengmalm", "Chouette hulotte|Couleuvre helvétique", "Chouette hulotte|Crocidure leucode", "Chouette hulotte|Crossope aquatique", "Chouette hulotte|Desman des Pyrénées", "Chouette hulotte|Grand murin", "Chouette hulotte|Grand rhinolophe", "Chouette hulotte|Grimpereau des jardins", "Chouette hulotte|Grive draine", "Chouette hulotte|Géotrupe du fumier", "Chouette hulotte|Hirondelle rustique", "Chouette hulotte|Loir gris", "Chouette hulotte|Lérot", "Chouette hulotte|Merle à plastron", "Chouette hulotte|Mulot sylvestre", "Chouette hulotte|Mulot à collier", "Chouette hulotte|Murin de Daubenton", "Chouette hulotte|Musaraigne alpine", "Chouette hulotte|Musaraigne carrelet", "Chouette hulotte|Musaraigne couronnée", "Chouette hulotte|Musaraigne des jardins", "Chouette hulotte|Musaraigne musette", "Chouette hulotte|Musaraigne pygmée", "Chouette hulotte|Muscardin", "Chouette hulotte|Mésange bleue", "Chouette hulotte|Oreillard roux", "Chouette hulotte|Pachyure étrusque", "Chouette hulotte|Petit rhinolophe", "Chouette hulotte|Rainette verte", "Chouette hulotte|Rat des moissons", "Chouette hulotte|Rat noir", "Chouette hulotte|Roitelet à triple bandeau", "Chouette hulotte|Rougegorge familier", "Chouette hulotte|Souris grise", "Chouette hulotte|Sérotine commune", "Chouette hulotte|Vespère de Savi", "Chouette hulotte|Épervier d'Europe", "Chouette hulotte|Étourneau sansonnet", "Cicindèle champêtre|Fourmi moissonneuse", "Cicindèle champêtre|Fourmi rousse des bois", "Cicindèle champêtre|Libellule à quatre taches", "Cigogne blanche|Campagnol agreste", "Cigogne blanche|Campagnol amphibie", "Cigogne blanche|Campagnol des Pyrénées", "Cigogne blanche|Campagnol des champs", "Cigogne blanche|Campagnol des neiges", "Cigogne blanche|Campagnol provençal", "Cigogne blanche|Campagnol roussâtre", "Cigogne blanche|Campagnol souterrain", "Cigogne blanche|Campagnol terrestre", "Cigogne blanche|Couleuvre helvétique", "Cigogne blanche|Crapaud épineux", "Cigogne blanche|Grenouille agile", "Cigogne blanche|Grenouille des Pyrénées", "Cigogne blanche|Grenouille rieuse", "Cigogne blanche|Grenouille rousse", "Cigogne blanche|Grenouille verte", "Cigogne blanche|Lézard catalan", "Cigogne blanche|Lézard de Bedriaga", "Cigogne blanche|Lézard de Bonnal", "Cigogne blanche|Lézard des murailles", "Cigogne blanche|Lézard des souches", "Cigogne blanche|Lézard ocellé", "Cigogne blanche|Lézard sicilien", "Cigogne blanche|Lézard tyrrhénien", "Cigogne blanche|Lézard vert occidental", "Cigogne blanche|Lézard vivipare", "Cigogne blanche|Mulot sylvestre", "Cigogne blanche|Mulot à collier", "Cigogne blanche|Rainette verte", "Cigogne blanche|Ver du fumier", "Cigogne blanche|Ver luisant", "Cigogne noire|Couleuvre helvétique", "Cigogne noire|Crabe bleu", "Cigogne noire|Crabe marbré", "Cigogne noire|Crabe verruqueux", "Cigogne noire|Crabe vert", "Cigogne noire|Crapaud épineux", "Cigogne noire|Grenouille agile", "Cigogne noire|Grenouille des Pyrénées", "Cigogne noire|Grenouille rieuse", "Cigogne noire|Grenouille rousse", "Cigogne noire|Grenouille verte", "Cigogne noire|Rainette verte", "Circaète Jean-le-Blanc|Couleuvre de Montpellier", "Circaète Jean-le-Blanc|Couleuvre à échelons", "Circaète Jean-le-Blanc|Lézard catalan", "Circaète Jean-le-Blanc|Lézard de Bedriaga", "Circaète Jean-le-Blanc|Lézard de Bonnal", "Circaète Jean-le-Blanc|Lézard des murailles", "Circaète Jean-le-Blanc|Lézard des souches", "Circaète Jean-le-Blanc|Lézard ocellé", "Circaète Jean-le-Blanc|Lézard sicilien", "Circaète Jean-le-Blanc|Lézard tyrrhénien", "Circaète Jean-le-Blanc|Lézard vert occidental", "Circaète Jean-le-Blanc|Lézard vivipare", "Circaète Jean-le-Blanc|Vipère de Seoane", "Congre|Baudroie commune", "Congre|Crabe bleu", "Congre|Crabe marbré", "Congre|Crabe verruqueux", "Congre|Crabe vert", "Congre|Poulpe commun", "Congre|Vieille commune", "Corbeau freux|Bruant jaune", "Corbeau freux|Busard Saint-Martin", "Corbeau freux|Busard cendré", "Corbeau freux|Couleuvre helvétique", "Corbeau freux|Couleuvre verte et jaune", "Corbeau freux|Crapaud vert", "Corbeau freux|Engoulevent d'Europe", "Corbeau freux|Escargot des haies", "Corbeau freux|Faucon crécerelle", "Corbeau freux|Grive draine", "Corbeau freux|Grive litorne", "Corbeau freux|Grue cendrée", "Corbeau freux|Hirondelle de rochers", "Corbeau freux|Lézard vivipare", "Corbeau freux|Merle noir", "Corbeau freux|Moineau domestique", "Corbeau freux|Mésange bleue", "Corbeau freux|Pie-grièche grise", "Corbeau freux|Rainette verte", "Corbeau freux|Tourterelle des bois", "Cordulégastre annelé|Abeille charpentière", "Cordulégastre annelé|Abeille mellifère", "Cormoran huppé|Anguille européenne", "Cormoran huppé|Lançon", "Cormoran huppé|Perche commune", "Cormoran huppé|Tourteau", "Corneille mantelée|Avocette élégante", "Corneille mantelée|Barge à queue noire", "Corneille mantelée|Bruant jaune", "Corneille mantelée|Busard Saint-Martin", "Corneille mantelée|Busard cendré", "Corneille mantelée|Canard colvert", "Corneille mantelée|Cistude d'Europe", "Corneille mantelée|Couleuvre helvétique", "Corneille mantelée|Couleuvre verte et jaune", "Corneille mantelée|Courlis cendré", "Corneille mantelée|Crapaud commun", "Corneille mantelée|Crapaud vert", "Corneille mantelée|Cygne tuberculé", "Corneille mantelée|Engoulevent d'Europe", "Corneille mantelée|Faucon crécerelle", "Corneille mantelée|Goéland argenté", "Corneille mantelée|Goéland brun", "Corneille mantelée|Goéland marin", "Corneille mantelée|Grand gravelot", "Corneille mantelée|Gravelot à collier interrompu", "Corneille mantelée|Grive draine", "Corneille mantelée|Grive litorne", "Corneille mantelée|Grue cendrée", "Corneille mantelée|Guillemot de Troïl", "Corneille mantelée|Géotrupe du fumier", "Corneille mantelée|Hanneton commun", "Corneille mantelée|Huîtrier pie", "Corneille mantelée|Héron cendré", "Corneille mantelée|Lézard vivipare", "Corneille mantelée|Merle noir", "Corneille mantelée|Moineau domestique", "Corneille mantelée|Mouette tridactyle", "Corneille mantelée|Mésange bleue", "Corneille mantelée|Pie-grièche grise", "Corneille mantelée|Pingouin torda", "Corneille mantelée|Pinson des arbres", "Corneille mantelée|Rainette verte", "Corneille mantelée|Râle des genêts", "Corneille mantelée|Tarier des prés", "Corneille mantelée|Tortue de Floride", "Corneille mantelée|Tourterelle des bois", "Corneille mantelée|Tétras lyre", "Corneille noire|Avocette élégante", "Corneille noire|Barge à queue noire", "Corneille noire|Bruant jaune", "Corneille noire|Busard Saint-Martin", "Corneille noire|Busard cendré", "Corneille noire|Canard colvert", "Corneille noire|Cistude d'Europe", "Corneille noire|Couleuvre helvétique", "Corneille noire|Couleuvre verte et jaune", "Corneille noire|Courlis cendré", "Corneille noire|Crapaud commun", "Corneille noire|Crapaud vert", "Corneille noire|Cygne tuberculé", "Corneille noire|Engoulevent d'Europe", "Corneille noire|Faucon crécerelle", "Corneille noire|Gorgebleue à miroir", "Corneille noire|Goéland argenté", "Corneille noire|Goéland brun", "Corneille noire|Goéland marin", "Corneille noire|Grand gravelot", "Corneille noire|Gravelot à collier interrompu", "Corneille noire|Grive draine", "Corneille noire|Grive litorne", "Corneille noire|Grue cendrée", "Corneille noire|Grèbe à cou noir", "Corneille noire|Guillemot de Troïl", "Corneille noire|Géotrupe du fumier", "Corneille noire|Hanneton commun", "Corneille noire|Huîtrier pie", "Corneille noire|Héron cendré", "Corneille noire|Lézard vivipare", "Corneille noire|Merle noir", "Corneille noire|Moineau domestique", "Corneille noire|Mouette tridactyle", "Corneille noire|Mésange bleue", "Corneille noire|Pie bavarde", "Corneille noire|Pie-grièche grise", "Corneille noire|Pingouin torda", "Corneille noire|Pinson des arbres", "Corneille noire|Rainette verte", "Corneille noire|Tarier des prés", "Corneille noire|Tortue de Floride", "Corneille noire|Tourterelle des bois", "Corneille noire|Tétras lyre", "Coronelle girondine|Lézard catalan", "Coronelle girondine|Lézard de Bedriaga", "Coronelle girondine|Lézard de Bonnal", "Coronelle girondine|Lézard des murailles", "Coronelle girondine|Lézard des souches", "Coronelle girondine|Lézard ocellé", "Coronelle girondine|Lézard sicilien", "Coronelle girondine|Lézard tyrrhénien", "Coronelle girondine|Lézard vert occidental", "Coronelle girondine|Lézard vivipare", "Coronelle lisse|Lézard catalan", "Coronelle lisse|Lézard de Bedriaga", "Coronelle lisse|Lézard de Bonnal", "Coronelle lisse|Lézard des murailles", "Coronelle lisse|Lézard des souches", "Coronelle lisse|Lézard ocellé", "Coronelle lisse|Lézard sicilien", "Coronelle lisse|Lézard tyrrhénien", "Coronelle lisse|Lézard vert occidental", "Coronelle lisse|Lézard vivipare", "Coronelle lisse|Orvet fragile", "Coucou geai|Damier de la succise", "Coucou geai|Lézard catalan", "Coucou geai|Lézard de Bedriaga", "Coucou geai|Lézard de Bonnal", "Coucou geai|Lézard des murailles", "Coucou geai|Lézard des souches", "Coucou geai|Lézard ocellé", "Coucou geai|Lézard sicilien", "Coucou geai|Lézard tyrrhénien", "Coucou geai|Lézard vert occidental", "Coucou geai|Lézard vivipare", "Coucou gris|Criquet des pâtures", "Coucou gris|Criquet ensanglanté", "Coucou gris|Criquet égyptien", "Coucou gris|Damier de la succise", "Coucou gris|Libellule déprimée", "Coucou gris|Libellule à quatre taches", "Coucou gris|Processionnaire du pin", "Coucou gris|Sauterelle cymbalière", "Couleuvre d'Esculape|Campagnol agreste", "Couleuvre d'Esculape|Campagnol amphibie", "Couleuvre d'Esculape|Campagnol des Pyrénées", "Couleuvre d'Esculape|Campagnol des champs", "Couleuvre d'Esculape|Campagnol des neiges", "Couleuvre d'Esculape|Campagnol provençal", "Couleuvre d'Esculape|Campagnol roussâtre", "Couleuvre d'Esculape|Campagnol souterrain", "Couleuvre d'Esculape|Campagnol terrestre", "Couleuvre d'Esculape|Couleuvre à échelons", "Couleuvre d'Esculape|Discoglosse sarde", "Couleuvre d'Esculape|Grenouille rieuse", "Couleuvre d'Esculape|Hanneton commun", "Couleuvre d'Esculape|Lombric commun", "Couleuvre d'Esculape|Lézard catalan", "Couleuvre d'Esculape|Lézard de Bedriaga", "Couleuvre d'Esculape|Lézard de Bonnal", "Couleuvre d'Esculape|Lézard des murailles", "Couleuvre d'Esculape|Lézard des souches", "Couleuvre d'Esculape|Lézard ocellé", "Couleuvre d'Esculape|Lézard sicilien", "Couleuvre d'Esculape|Lézard tyrrhénien", "Couleuvre d'Esculape|Lézard vert occidental", "Couleuvre d'Esculape|Lézard vivipare", "Couleuvre d'Esculape|Mulot sylvestre", "Couleuvre d'Esculape|Mulot à collier", "Couleuvre d'Esculape|Orvet fragile", "Couleuvre d'Esculape|Seps strié", "Couleuvre d'Esculape|Sonneur à ventre jaune", "Couleuvre d'Esculape|Tarente de Maurétanie", "Couleuvre d'Esculape|Triton alpestre", "Couleuvre d'Esculape|Triton ponctué", "Couleuvre de Montpellier|Campagnol agreste", "Couleuvre de Montpellier|Campagnol amphibie", "Couleuvre de Montpellier|Campagnol des Pyrénées", "Couleuvre de Montpellier|Campagnol des champs", "Couleuvre de Montpellier|Campagnol des neiges", "Couleuvre de Montpellier|Campagnol provençal", "Couleuvre de Montpellier|Campagnol roussâtre", "Couleuvre de Montpellier|Campagnol souterrain", "Couleuvre de Montpellier|Campagnol terrestre", "Couleuvre de Montpellier|Couleuvre à échelons", "Couleuvre de Montpellier|Discoglosse sarde", "Couleuvre de Montpellier|Grenouille rieuse", "Couleuvre de Montpellier|Hanneton commun", "Couleuvre de Montpellier|Lapin de garenne", "Couleuvre de Montpellier|Lombric commun", "Couleuvre de Montpellier|Lézard catalan", "Couleuvre de Montpellier|Lézard de Bedriaga", "Couleuvre de Montpellier|Lézard de Bonnal", "Couleuvre de Montpellier|Lézard des murailles", "Couleuvre de Montpellier|Lézard des souches", "Couleuvre de Montpellier|Lézard ocellé", "Couleuvre de Montpellier|Lézard sicilien", "Couleuvre de Montpellier|Lézard tyrrhénien", "Couleuvre de Montpellier|Lézard vert occidental", "Couleuvre de Montpellier|Lézard vivipare", "Couleuvre de Montpellier|Mulot sylvestre", "Couleuvre de Montpellier|Mulot à collier", "Couleuvre de Montpellier|Orvet fragile", "Couleuvre de Montpellier|Seps strié", "Couleuvre de Montpellier|Sonneur à ventre jaune", "Couleuvre de Montpellier|Tarente de Maurétanie", "Couleuvre de Montpellier|Triton alpestre", "Couleuvre de Montpellier|Triton ponctué", "Couleuvre helvétique|Couleuvre à échelons", "Couleuvre helvétique|Crapaud calamite", "Couleuvre helvétique|Crapaud commun", "Couleuvre helvétique|Crapaud vert", "Couleuvre helvétique|Crapaud vert des Baléares", "Couleuvre helvétique|Crapaud épineux", "Couleuvre helvétique|Discoglosse sarde", "Couleuvre helvétique|Grenouille agile", "Couleuvre helvétique|Grenouille des Pyrénées", "Couleuvre helvétique|Grenouille rieuse", "Couleuvre helvétique|Grenouille rousse", "Couleuvre helvétique|Grenouille verte", "Couleuvre helvétique|Hanneton commun", "Couleuvre helvétique|Lombric commun", "Couleuvre helvétique|Lézard ocellé", "Couleuvre helvétique|Lézard vert occidental", "Couleuvre helvétique|Orvet fragile", "Couleuvre helvétique|Seps strié", "Couleuvre helvétique|Sonneur à ventre jaune", "Couleuvre helvétique|Tarente de Maurétanie", "Couleuvre helvétique|Triton alpestre", "Couleuvre helvétique|Triton ponctué", "Couleuvre verte et jaune|Campagnol agreste", "Couleuvre verte et jaune|Campagnol amphibie", "Couleuvre verte et jaune|Campagnol des Pyrénées", "Couleuvre verte et jaune|Campagnol des champs", "Couleuvre verte et jaune|Campagnol des neiges", "Couleuvre verte et jaune|Campagnol provençal", "Couleuvre verte et jaune|Campagnol roussâtre", "Couleuvre verte et jaune|Campagnol souterrain", "Couleuvre verte et jaune|Campagnol terrestre", "Couleuvre verte et jaune|Couleuvre à échelons", "Couleuvre verte et jaune|Discoglosse sarde", "Couleuvre verte et jaune|Grenouille agile", "Couleuvre verte et jaune|Grenouille des Pyrénées", "Couleuvre verte et jaune|Grenouille rieuse", "Couleuvre verte et jaune|Grenouille rousse", "Couleuvre verte et jaune|Grenouille verte", "Couleuvre verte et jaune|Hanneton commun", "Couleuvre verte et jaune|Lombric commun", "Couleuvre verte et jaune|Lézard catalan", "Couleuvre verte et jaune|Lézard de Bedriaga", "Couleuvre verte et jaune|Lézard de Bonnal", "Couleuvre verte et jaune|Lézard des murailles", "Couleuvre verte et jaune|Lézard des souches", "Couleuvre verte et jaune|Lézard ocellé", "Couleuvre verte et jaune|Lézard sicilien", "Couleuvre verte et jaune|Lézard tyrrhénien", "Couleuvre verte et jaune|Lézard vert occidental", "Couleuvre verte et jaune|Lézard vivipare", "Couleuvre verte et jaune|Mulot sylvestre", "Couleuvre verte et jaune|Mulot à collier", "Couleuvre verte et jaune|Orvet fragile", "Couleuvre verte et jaune|Seps strié", "Couleuvre verte et jaune|Sonneur à ventre jaune", "Couleuvre verte et jaune|Tarente de Maurétanie", "Couleuvre verte et jaune|Triton alpestre", "Couleuvre verte et jaune|Triton ponctué", "Couleuvre vipérine|Couleuvre à échelons", "Couleuvre vipérine|Discoglosse sarde", "Couleuvre vipérine|Grenouille agile", "Couleuvre vipérine|Grenouille des Pyrénées", "Couleuvre vipérine|Grenouille rieuse", "Couleuvre vipérine|Grenouille rousse", "Couleuvre vipérine|Grenouille verte", "Couleuvre vipérine|Hanneton commun", "Couleuvre vipérine|Lombric commun", "Couleuvre vipérine|Lézard ocellé", "Couleuvre vipérine|Lézard vert occidental", "Couleuvre vipérine|Orvet fragile", "Couleuvre vipérine|Salamandre de Corse", "Couleuvre vipérine|Salamandre noire", "Couleuvre vipérine|Salamandre tachetée", "Couleuvre vipérine|Seps strié", "Couleuvre vipérine|Sonneur à ventre jaune", "Couleuvre vipérine|Tarente de Maurétanie", "Couleuvre vipérine|Triton alpestre", "Couleuvre vipérine|Triton crêté", "Couleuvre vipérine|Triton marbré", "Couleuvre vipérine|Triton palmé", "Couleuvre vipérine|Triton ponctué", "Couleuvre vipérine|Vairon", "Couleuvre à échelons|Campagnol agreste", "Couleuvre à échelons|Campagnol amphibie", "Couleuvre à échelons|Campagnol des Pyrénées", "Couleuvre à échelons|Campagnol des champs", "Couleuvre à échelons|Campagnol des neiges", "Couleuvre à échelons|Campagnol provençal", "Couleuvre à échelons|Campagnol roussâtre", "Couleuvre à échelons|Campagnol souterrain", "Couleuvre à échelons|Campagnol terrestre", "Couleuvre à échelons|Couleuvre à échelons", "Couleuvre à échelons|Criquet des pâtures", "Couleuvre à échelons|Criquet ensanglanté", "Couleuvre à échelons|Criquet égyptien", "Couleuvre à échelons|Discoglosse sarde", "Couleuvre à échelons|Grenouille rieuse", "Couleuvre à échelons|Hanneton commun", "Couleuvre à échelons|Lapin de garenne", "Couleuvre à échelons|Lombric commun", "Couleuvre à échelons|Lézard catalan", "Couleuvre à échelons|Lézard de Bedriaga", "Couleuvre à échelons|Lézard de Bonnal", "Couleuvre à échelons|Lézard des murailles", "Couleuvre à échelons|Lézard des souches", "Couleuvre à échelons|Lézard ocellé", "Couleuvre à échelons|Lézard sicilien", "Couleuvre à échelons|Lézard tyrrhénien", "Couleuvre à échelons|Lézard vert occidental", "Couleuvre à échelons|Lézard vivipare", "Couleuvre à échelons|Mulot sylvestre", "Couleuvre à échelons|Mulot à collier", "Couleuvre à échelons|Musaraigne alpine", "Couleuvre à échelons|Musaraigne carrelet", "Couleuvre à échelons|Musaraigne couronnée", "Couleuvre à échelons|Musaraigne des jardins", "Couleuvre à échelons|Musaraigne musette", "Couleuvre à échelons|Musaraigne pygmée", "Couleuvre à échelons|Orvet fragile", "Couleuvre à échelons|Sauterelle cymbalière", "Couleuvre à échelons|Seps strié", "Couleuvre à échelons|Sonneur à ventre jaune", "Couleuvre à échelons|Tarente de Maurétanie", "Couleuvre à échelons|Triton alpestre", "Couleuvre à échelons|Triton ponctué", "Courlis cendré|Crabe bleu", "Courlis cendré|Crabe marbré", "Courlis cendré|Crabe verruqueux", "Courlis cendré|Crabe vert", "Courlis cendré|Ver du fumier", "Courlis cendré|Ver luisant", "Courtilière|Cygne tuberculé", "Crabe bleu|Anémone verte", "Crabe bleu|Huître creuse", "Crabe bleu|Huître plate", "Crabe bleu|Moule commune", "Crabe bleu|Moule zébrée", "Crabe bleu|Patelle commune", "Crabe bleu|Tortue caouanne", "Crabe bleu|Tortue luth", "Crabe bleu|Ver du fumier", "Crabe bleu|Ver luisant", "Crabe marbré|Anémone verte", "Crabe marbré|Crabe bleu", "Crabe marbré|Crabe marbré", "Crabe marbré|Crabe verruqueux", "Crabe marbré|Crabe vert", "Crabe marbré|Huître creuse", "Crabe marbré|Huître plate", "Crabe marbré|Moule commune", "Crabe marbré|Moule zébrée", "Crabe marbré|Patelle commune", "Crabe marbré|Tortue caouanne", "Crabe marbré|Tortue luth", "Crabe verruqueux|Anémone verte", "Crabe verruqueux|Huître creuse", "Crabe verruqueux|Huître plate", "Crabe verruqueux|Moule commune", "Crabe verruqueux|Moule zébrée", "Crabe verruqueux|Patelle commune", "Crabe verruqueux|Tortue caouanne", "Crabe verruqueux|Tortue luth", "Crabe verruqueux|Ver du fumier", "Crabe verruqueux|Ver luisant", "Crabe vert|Anémone verte", "Crabe vert|Coque commune", "Crabe vert|Huître creuse", "Crabe vert|Huître plate", "Crabe vert|Moule commune", "Crabe vert|Moule zébrée", "Crabe vert|Patelle commune", "Crabe vert|Tortue caouanne", "Crabe vert|Tortue luth", "Crabe vert|Ver du fumier", "Crabe vert|Ver luisant", "Crabier chevelu|Grenouille agile", "Crabier chevelu|Grenouille des Pyrénées", "Crabier chevelu|Grenouille rieuse", "Crabier chevelu|Grenouille rousse", "Crabier chevelu|Grenouille verte", "Crapaud calamite|Carabe doré", "Crapaud calamite|Cloporte commun", "Crapaud calamite|Cloporte des murs", "Crapaud calamite|Cloporte rugueux", "Crapaud calamite|Damier de la succise", "Crapaud calamite|Fourmi moissonneuse", "Crapaud calamite|Fourmi rousse des bois", "Crapaud calamite|Lombric commun", "Crapaud calamite|Pisaure admirable", "Crapaud commun|Carabe doré", "Crapaud commun|Cloporte commun", "Crapaud commun|Cloporte des murs", "Crapaud commun|Cloporte rugueux", "Crapaud commun|Damier de la succise", "Crapaud commun|Gloméris", "Crapaud commun|Limace cendrée", "Crapaud commun|Limace léopard", "Crapaud commun|Lombric commun", "Crapaud commun|Pisaure admirable", "Crapaud vert des Baléares|Carabe doré", "Crapaud vert des Baléares|Cloporte commun", "Crapaud vert des Baléares|Cloporte des murs", "Crapaud vert des Baléares|Damier de la succise", "Crapaud vert des Baléares|Lombric commun", "Crapaud vert des Baléares|Pisaure admirable", "Crapaud vert|Carabe doré", "Crapaud vert|Cloporte commun", "Crapaud vert|Cloporte des murs", "Crapaud vert|Cloporte rugueux", "Crapaud vert|Damier de la succise", "Crapaud vert|Escargot de Bourgogne", "Crapaud vert|Escargot des haies", "Crapaud vert|Escargot des jardins", "Crapaud vert|Fourmi moissonneuse", "Crapaud vert|Fourmi rousse des bois", "Crapaud vert|Lombric commun", "Crapaud vert|Pisaure admirable", "Crapaud épineux|Carabe doré", "Crapaud épineux|Cloporte commun", "Crapaud épineux|Cloporte des murs", "Crapaud épineux|Cloporte rugueux", "Crapaud épineux|Damier de la succise", "Crapaud épineux|Fourmi moissonneuse", "Crapaud épineux|Fourmi rousse des bois", "Crapaud épineux|Lombric commun", "Crapaud épineux|Pisaure admirable", "Crave à bec rouge|Escargot de Bourgogne", "Crave à bec rouge|Escargot des haies", "Crave à bec rouge|Escargot des jardins", "Crave à bec rouge|Fourmi moissonneuse", "Crave à bec rouge|Fourmi rousse des bois", "Crave à bec rouge|Ver du fumier", "Crave à bec rouge|Ver luisant", "Crevette grise|Coque commune", "Crevette grise|Ver du fumier", "Crevette grise|Ver luisant", "Crocidure leucode|Ver du fumier", "Crocidure leucode|Ver luisant", "Crossope aquatique|Crevette grise", "Crossope aquatique|Escargot de Bourgogne", "Crossope aquatique|Escargot des haies", "Crossope aquatique|Escargot des jardins", "Crossope aquatique|Grenouille agile", "Crossope aquatique|Grenouille des Pyrénées", "Crossope aquatique|Grenouille rieuse", "Crossope aquatique|Grenouille rousse", "Crossope aquatique|Grenouille verte", "Crossope de Miller|Escargot de Bourgogne", "Crossope de Miller|Escargot des haies", "Crossope de Miller|Escargot des jardins", "Crossope de Miller|Grenouille agile", "Crossope de Miller|Grenouille des Pyrénées", "Crossope de Miller|Grenouille rieuse", "Crossope de Miller|Grenouille rousse", "Crossope de Miller|Grenouille verte", "Crénilabre paon|Crabe bleu", "Crénilabre paon|Crabe marbré", "Crénilabre paon|Crabe verruqueux", "Crénilabre paon|Crabe vert", "Crénilabre paon|Crevette grise", "Crénilabre paon|Moule commune", "Crénilabre paon|Moule zébrée", "Cygne tuberculé|Escargot de Bourgogne", "Cygne tuberculé|Escargot des haies", "Cygne tuberculé|Escargot des jardins", "Dauphin bleu et blanc|Congre", "Dauphin bleu et blanc|Crevette grise", "Dauphin bleu et blanc|Maquereau commun", "Dauphin bleu et blanc|Poulpe commun", "Dauphin bleu et blanc|Seiche commune", "Dauphin commun|Congre", "Dauphin commun|Maquereau commun", "Dauphin commun|Poulpe commun", "Dauphin commun|Seiche commune", "Dauphin de Risso|Congre", "Dauphin de Risso|Maquereau commun", "Dauphin de Risso|Poulpe commun", "Dauphin de Risso|Seiche commune", "Daurade royale|Moule commune", "Daurade royale|Moule zébrée", "Dectique verrucivore|Criquet des pâtures", "Dectique verrucivore|Criquet ensanglanté", "Dectique verrucivore|Criquet égyptien", "Dectique verrucivore|Sauterelle cymbalière", "Desman des Pyrénées|Crevette grise", "Discoglosse peint|Escargot de Bourgogne", "Discoglosse peint|Escargot des haies", "Discoglosse peint|Escargot des jardins", "Discoglosse peint|Ver du fumier", "Discoglosse peint|Ver luisant", "Discoglosse sarde|Cloporte commun", "Discoglosse sarde|Cloporte des murs", "Discoglosse sarde|Cloporte rugueux", "Dolomède des marais|Grenouille agile", "Dolomède des marais|Grenouille des Pyrénées", "Dolomède des marais|Grenouille rieuse", "Dolomède des marais|Grenouille rousse", "Dolomède des marais|Grenouille verte", "Effraie des clochers|Campagnol agreste", "Effraie des clochers|Campagnol amphibie", "Effraie des clochers|Campagnol des Pyrénées", "Effraie des clochers|Campagnol des champs", "Effraie des clochers|Campagnol des neiges", "Effraie des clochers|Campagnol provençal", "Effraie des clochers|Campagnol roussâtre", "Effraie des clochers|Campagnol souterrain", "Effraie des clochers|Campagnol terrestre", "Effraie des clochers|Chevêche d'Athéna", "Effraie des clochers|Crossope aquatique", "Effraie des clochers|Grand murin", "Effraie des clochers|Grand rhinolophe", "Effraie des clochers|Grenouille agile", "Effraie des clochers|Grenouille des Pyrénées", "Effraie des clochers|Grenouille rieuse", "Effraie des clochers|Grenouille rousse", "Effraie des clochers|Grenouille verte", "Effraie des clochers|Moineau domestique", "Effraie des clochers|Mulot sylvestre", "Effraie des clochers|Mulot à collier", "Effraie des clochers|Musaraigne alpine", "Effraie des clochers|Musaraigne carrelet", "Effraie des clochers|Musaraigne couronnée", "Effraie des clochers|Musaraigne des jardins", "Effraie des clochers|Musaraigne musette", "Effraie des clochers|Musaraigne pygmée", "Effraie des clochers|Oreillard montagnard", "Effraie des clochers|Oreillard roux", "Empuse pennée|Criquet des pâtures", "Empuse pennée|Criquet ensanglanté", "Empuse pennée|Criquet égyptien", "Empuse pennée|Sauterelle cymbalière", "Engoulevent d'Europe|Libellule déprimée", "Engoulevent d'Europe|Libellule à quatre taches", "Esturgeon européen|Ver du fumier", "Esturgeon européen|Ver luisant", "Euprocte de Corse|Discoglosse sarde", "Euprocte de Corse|Ver du fumier", "Euprocte de Corse|Ver luisant", "Faucon crécerellette|Bécasseau sanderling", "Faucon crécerellette|Campagnol agreste", "Faucon crécerellette|Campagnol amphibie", "Faucon crécerellette|Campagnol des Pyrénées", "Faucon crécerellette|Campagnol des champs", "Faucon crécerellette|Campagnol des neiges", "Faucon crécerellette|Campagnol provençal", "Faucon crécerellette|Campagnol roussâtre", "Faucon crécerellette|Campagnol souterrain", "Faucon crécerellette|Campagnol terrestre", "Faucon crécerellette|Coucou gris", "Faucon crécerellette|Criquet des pâtures", "Faucon crécerellette|Criquet ensanglanté", "Faucon crécerellette|Criquet égyptien", "Faucon crécerellette|Grande aigrette", "Faucon crécerellette|Hirondelle de fenêtre", "Faucon crécerellette|Hirondelle de rivage", "Faucon crécerellette|Hirondelle rustique", "Faucon crécerellette|Mulot sylvestre", "Faucon crécerellette|Mulot à collier", "Faucon crécerellette|Petit rhinolophe", "Faucon crécerellette|Sauterelle cymbalière", "Faucon crécerellette|Torcol fourmilier", "Faucon crécerellette|Étourneau sansonnet", "Faucon crécerelle|Avocette élégante", "Faucon crécerelle|Bergeronnette des ruisseaux", "Faucon crécerelle|Bécasseau sanderling", "Faucon crécerelle|Campagnol agreste", "Faucon crécerelle|Campagnol amphibie", "Faucon crécerelle|Campagnol des Pyrénées", "Faucon crécerelle|Campagnol des champs", "Faucon crécerelle|Campagnol des neiges", "Faucon crécerelle|Campagnol provençal", "Faucon crécerelle|Campagnol roussâtre", "Faucon crécerelle|Campagnol souterrain", "Faucon crécerelle|Campagnol terrestre", "Faucon crécerelle|Coucou gris", "Faucon crécerelle|Grande aigrette", "Faucon crécerelle|Hirondelle de fenêtre", "Faucon crécerelle|Hirondelle de rivage", "Faucon crécerelle|Hirondelle de rochers", "Faucon crécerelle|Hirondelle rustique", "Faucon crécerelle|Lézard catalan", "Faucon crécerelle|Lézard de Bedriaga", "Faucon crécerelle|Lézard de Bonnal", "Faucon crécerelle|Lézard des murailles", "Faucon crécerelle|Lézard des souches", "Faucon crécerelle|Lézard ocellé", "Faucon crécerelle|Lézard sicilien", "Faucon crécerelle|Lézard tyrrhénien", "Faucon crécerelle|Lézard vert occidental", "Faucon crécerelle|Lézard vivipare", "Faucon crécerelle|Moineau domestique", "Faucon crécerelle|Moineau friquet", "Faucon crécerelle|Mulot sylvestre", "Faucon crécerelle|Mulot à collier", "Faucon crécerelle|Niverolle alpine", "Faucon crécerelle|Petit rhinolophe", "Faucon crécerelle|Pie-grièche méridionale", "Faucon crécerelle|Rat des moissons", "Faucon crécerelle|Sterne pierregarin", "Faucon crécerelle|Sérotine commune", "Faucon crécerelle|Torcol fourmilier", "Faucon crécerelle|Étourneau sansonnet", "Faucon d'Éléonore|Bécasseau sanderling", "Faucon d'Éléonore|Coucou gris", "Faucon d'Éléonore|Fauvette des jardins", "Faucon d'Éléonore|Grande aigrette", "Faucon d'Éléonore|Guêpier d'Europe", "Faucon d'Éléonore|Hirondelle de fenêtre", "Faucon d'Éléonore|Hirondelle de rivage", "Faucon d'Éléonore|Hirondelle rustique", "Faucon d'Éléonore|Libellule déprimée", "Faucon d'Éléonore|Libellule à quatre taches", "Faucon d'Éléonore|Petit rhinolophe", "Faucon d'Éléonore|Pie-grièche à tête rousse", "Faucon d'Éléonore|Torcol fourmilier", "Faucon d'Éléonore|Étourneau sansonnet", "Faucon hobereau|Bruant jaune", "Faucon hobereau|Bécasseau sanderling", "Faucon hobereau|Coucou gris", "Faucon hobereau|Grande aigrette", "Faucon hobereau|Hirondelle de fenêtre", "Faucon hobereau|Hirondelle de rivage", "Faucon hobereau|Hirondelle de rochers", "Faucon hobereau|Hirondelle rustique", "Faucon hobereau|Libellule déprimée", "Faucon hobereau|Libellule à quatre taches", "Faucon hobereau|Martinet noir", "Faucon hobereau|Martinet pâle", "Faucon hobereau|Martinet à ventre blanc", "Faucon hobereau|Petit rhinolophe", "Faucon hobereau|Pipit des arbres", "Faucon hobereau|Torcol fourmilier", "Faucon hobereau|Étourneau sansonnet", "Faucon pèlerin|Buse variable", "Faucon pèlerin|Bécasseau sanderling", "Faucon pèlerin|Bécasseau variable", "Faucon pèlerin|Canard colvert", "Faucon pèlerin|Coucou gris", "Faucon pèlerin|Crave à bec rouge", "Faucon pèlerin|Foulque macroule", "Faucon pèlerin|Goéland leucophée", "Faucon pèlerin|Grande aigrette", "Faucon pèlerin|Hirondelle de fenêtre", "Faucon pèlerin|Hirondelle de rivage", "Faucon pèlerin|Hirondelle de rochers", "Faucon pèlerin|Hirondelle rustique", "Faucon pèlerin|Océanite tempête", "Faucon pèlerin|Petit rhinolophe", "Faucon pèlerin|Pigeon biset", "Faucon pèlerin|Pigeon colombin", "Faucon pèlerin|Pigeon ramier", "Faucon pèlerin|Pingouin torda", "Faucon pèlerin|Puffin des Anglais", "Faucon pèlerin|Sterne pierregarin", "Faucon pèlerin|Torcol fourmilier", "Faucon pèlerin|Tournepierre à collier", "Faucon pèlerin|Vanneau huppé", "Faucon pèlerin|Épervier d'Europe", "Faucon pèlerin|Étourneau sansonnet", "Flamant rose|Crevette grise", "Fou de Bassan|Poulpe commun", "Fouine|Campagnol provençal", "Fouine|Canard colvert", "Fouine|Chevêche d'Athéna", "Fouine|Effraie des clochers", "Fouine|Hirondelle rustique", "Fouine|Lapin de garenne", "Fouine|Loir gris", "Fouine|Lérot", "Fouine|Merle noir", "Fouine|Moineau domestique", "Fouine|Mouette tridactyle", "Fouine|Murin de Daubenton", "Fouine|Pic épeiche", "Fouine|Pinson des arbres", "Fouine|Pipistrelle commune", "Fouine|Ragondin", "Fouine|Taupe d'Europe", "Fouine|Tortue d'Hermann", "Fouine|Épervier d'Europe", "Fourmi moissonneuse|Azuré du serpolet", "Fourmi moissonneuse|Belle-Dame", "Fourmi moissonneuse|Coccinelle asiatique", "Fourmi moissonneuse|Machaon", "Fourmi moissonneuse|Thomise variable", "Fourmi rousse des bois|Azuré du serpolet", "Fourmi rousse des bois|Belle-Dame", "Fourmi rousse des bois|Coccinelle asiatique", "Fourmi rousse des bois|Machaon", "Fourmi rousse des bois|Thomise variable", "Fourmilion|Fourmi moissonneuse", "Fourmilion|Fourmi rousse des bois", "Frelon asiatique|Abeille charpentière", "Frelon asiatique|Abeille mellifère", "Frelon asiatique|Bourdon terrestre", "Frelon asiatique|Libellule déprimée", "Frelon asiatique|Libellule à quatre taches", "Frelon asiatique|Pyrale du buis", "Frelon européen|Abeille charpentière", "Frelon européen|Abeille mellifère", "Frelon européen|Libellule déprimée", "Frelon européen|Libellule à quatre taches", "Fulmar boréal|Poulpe commun", "Gardon|Ver du fumier", "Gardon|Ver luisant", "Geai des chênes|Bouvreuil pivoine", "Geai des chênes|Fauvette des jardins", "Geai des chênes|Fauvette à tête noire", "Geai des chênes|Grive musicienne", "Geai des chênes|Grosbec casse-noyaux", "Geai des chênes|Lucane cerf-volant", "Geai des chênes|Moineau friquet", "Geai des chênes|Mésange charbonnière", "Geai des chênes|Pouillot siffleur", "Geai des chênes|Rougegorge familier", "Geai des chênes|Rousserolle effarvatte", "Genette commune|Campagnol agreste", "Genette commune|Campagnol amphibie", "Genette commune|Campagnol des Pyrénées", "Genette commune|Campagnol des champs", "Genette commune|Campagnol des neiges", "Genette commune|Campagnol provençal", "Genette commune|Campagnol roussâtre", "Genette commune|Campagnol souterrain", "Genette commune|Campagnol terrestre", "Genette commune|Lézard catalan", "Genette commune|Lézard de Bedriaga", "Genette commune|Lézard de Bonnal", "Genette commune|Lézard des murailles", "Genette commune|Lézard des souches", "Genette commune|Lézard ocellé", "Genette commune|Lézard sicilien", "Genette commune|Lézard tyrrhénien", "Genette commune|Lézard vert occidental", "Genette commune|Lézard vivipare", "Genette commune|Minioptère de Schreibers", "Genette commune|Mulot sylvestre", "Genette commune|Mulot à collier", "Genette commune|Musaraigne musette", "Genette commune|Vipère de Seoane", "Girelle commune|Crevette grise", "Girelle commune|Ver du fumier", "Girelle commune|Ver luisant", "Globicéphale noir|Poulpe commun", "Gloméris|Philoscie des mousses", "Gobemouche noir|Paon-du-jour", "Gobemouche à collier|Paon-du-jour", "Gorgebleue à miroir|Ver du fumier", "Gorgebleue à miroir|Ver luisant", "Goujon commun|Ver du fumier", "Goujon commun|Ver luisant", "Goéland argenté|Avocette élégante", "Goéland argenté|Barge à queue noire", "Goéland argenté|Bernache cravant", "Goéland argenté|Bécasseau sanderling", "Goéland argenté|Bécasseau variable", "Goéland argenté|Crabe bleu", "Goéland argenté|Crabe marbré", "Goéland argenté|Crabe verruqueux", "Goéland argenté|Crabe vert", "Goéland argenté|Crapaud calamite", "Goéland argenté|Goéland leucophée", "Goéland argenté|Grand gravelot", "Goéland argenté|Gravelot à collier interrompu", "Goéland argenté|Guillemot de Troïl", "Goéland argenté|Huîtrier pie", "Goéland argenté|Mouette rieuse", "Goéland argenté|Mouette tridactyle", "Goéland argenté|Moule commune", "Goéland argenté|Moule zébrée", "Goéland argenté|Océanite tempête", "Goéland argenté|Puffin de Scopoli", "Goéland argenté|Sterne caugek", "Goéland argenté|Sterne pierregarin", "Goéland argenté|Tournepierre à collier", "Goéland argenté|Tourteau", "Goéland argenté|Ver du fumier", "Goéland argenté|Ver luisant", "Goéland brun|Avocette élégante", "Goéland brun|Barge à queue noire", "Goéland brun|Bernache cravant", "Goéland brun|Bécasseau sanderling", "Goéland brun|Bécasseau variable", "Goéland brun|Crabe bleu", "Goéland brun|Crabe marbré", "Goéland brun|Crabe verruqueux", "Goéland brun|Crabe vert", "Goéland brun|Crapaud calamite", "Goéland brun|Goéland leucophée", "Goéland brun|Grand gravelot", "Goéland brun|Gravelot à collier interrompu", "Goéland brun|Guillemot de Troïl", "Goéland brun|Huîtrier pie", "Goéland brun|Mouette rieuse", "Goéland brun|Moule commune", "Goéland brun|Océanite tempête", "Goéland brun|Puffin de Scopoli", "Goéland brun|Sterne caugek", "Goéland brun|Sterne pierregarin", "Goéland brun|Tournepierre à collier", "Goéland brun|Tourteau", "Goéland brun|Ver du fumier", "Goéland brun|Ver luisant", "Goéland d'Audouin|Avocette élégante", "Goéland d'Audouin|Barge à queue noire", "Goéland d'Audouin|Bernache cravant", "Goéland d'Audouin|Bécasseau sanderling", "Goéland d'Audouin|Bécasseau variable", "Goéland d'Audouin|Crabe bleu", "Goéland d'Audouin|Crabe marbré", "Goéland d'Audouin|Crapaud calamite", "Goéland d'Audouin|Goéland leucophée", "Goéland d'Audouin|Grand gravelot", "Goéland d'Audouin|Gravelot à collier interrompu", "Goéland d'Audouin|Guillemot de Troïl", "Goéland d'Audouin|Huîtrier pie", "Goéland d'Audouin|Mouette rieuse", "Goéland d'Audouin|Moule commune", "Goéland d'Audouin|Océanite tempête", "Goéland d'Audouin|Puffin de Scopoli", "Goéland d'Audouin|Sterne caugek", "Goéland d'Audouin|Sterne pierregarin", "Goéland d'Audouin|Tournepierre à collier", "Goéland d'Audouin|Tourteau", "Goéland leucophée|Avocette élégante", "Goéland leucophée|Barge à queue noire", "Goéland leucophée|Bernache cravant", "Goéland leucophée|Bécasseau sanderling", "Goéland leucophée|Bécasseau variable", "Goéland leucophée|Campagnol agreste", "Goéland leucophée|Campagnol amphibie", "Goéland leucophée|Campagnol des Pyrénées", "Goéland leucophée|Campagnol des champs", "Goéland leucophée|Campagnol des neiges", "Goéland leucophée|Campagnol provençal", "Goéland leucophée|Campagnol roussâtre", "Goéland leucophée|Campagnol souterrain", "Goéland leucophée|Campagnol terrestre", "Goéland leucophée|Crabe bleu", "Goéland leucophée|Crabe marbré", "Goéland leucophée|Crapaud calamite", "Goéland leucophée|Flamant rose", "Goéland leucophée|Goéland d'Audouin", "Goéland leucophée|Goéland leucophée", "Goéland leucophée|Grand gravelot", "Goéland leucophée|Gravelot à collier interrompu", "Goéland leucophée|Guillemot de Troïl", "Goéland leucophée|Huîtrier pie", "Goéland leucophée|Mouette rieuse", "Goéland leucophée|Moule commune", "Goéland leucophée|Mulot sylvestre", "Goéland leucophée|Mulot à collier", "Goéland leucophée|Océanite tempête", "Goéland leucophée|Pigeon biset", "Goéland leucophée|Pigeon colombin", "Goéland leucophée|Pigeon ramier", "Goéland leucophée|Puffin de Scopoli", "Goéland leucophée|Sterne caugek", "Goéland leucophée|Sterne pierregarin", "Goéland leucophée|Tournepierre à collier", "Goéland leucophée|Tourteau", "Goéland leucophée|Échasse blanche", "Goéland marin|Avocette élégante", "Goéland marin|Barge à queue noire", "Goéland marin|Bernache cravant", "Goéland marin|Bécasseau sanderling", "Goéland marin|Bécasseau variable", "Goéland marin|Crabe bleu", "Goéland marin|Crabe marbré", "Goéland marin|Crabe verruqueux", "Goéland marin|Crabe vert", "Goéland marin|Crapaud calamite", "Goéland marin|Fou de Bassan", "Goéland marin|Goéland argenté", "Goéland marin|Goéland brun", "Goéland marin|Goéland leucophée", "Goéland marin|Grand gravelot", "Goéland marin|Gravelot à collier interrompu", "Goéland marin|Guillemot de Troïl", "Goéland marin|Huîtrier pie", "Goéland marin|Lapin de garenne", "Goéland marin|Macareux moine", "Goéland marin|Mouette rieuse", "Goéland marin|Moule commune", "Goéland marin|Océanite tempête", "Goéland marin|Pingouin torda", "Goéland marin|Puffin de Scopoli", "Goéland marin|Puffin des Anglais", "Goéland marin|Puffin yelkouan", "Goéland marin|Sterne caugek", "Goéland marin|Sterne pierregarin", "Goéland marin|Tournepierre à collier", "Goéland marin|Tourteau", "Grand corbeau|Aigle de Bonelli", "Grand corbeau|Choucas des tours", "Grand corbeau|Crave à bec rouge", "Grand corbeau|Fou de Bassan", "Grand corbeau|Guillemot de Troïl", "Grand corbeau|Huîtrier pie", "Grand corbeau|Mouette tridactyle", "Grand corbeau|Pie-grièche à tête rousse", "Grand corbeau|Pingouin torda", "Grand cormoran|Anguille européenne", "Grand cormoran|Corégone", "Grand cormoran|Crabe bleu", "Grand cormoran|Crabe marbré", "Grand cormoran|Crabe verruqueux", "Grand cormoran|Crabe vert", "Grand cormoran|Crevette grise", "Grand cormoran|Grenouille agile", "Grand cormoran|Grenouille des Pyrénées", "Grand cormoran|Grenouille rieuse", "Grand cormoran|Grenouille rousse", "Grand cormoran|Grenouille verte", "Grand cormoran|Grémille", "Grand cormoran|Lançon", "Grand cormoran|Perche commune", "Grand cormoran|Tourteau", "Grand dauphin|Crevette grise", "Grand dauphin|Marsouin commun", "Grand dauphin|Poulpe commun", "Grand hamster|Campagnol agreste", "Grand hamster|Campagnol amphibie", "Grand hamster|Campagnol des Pyrénées", "Grand hamster|Campagnol des champs", "Grand hamster|Campagnol des neiges", "Grand hamster|Campagnol provençal", "Grand hamster|Campagnol roussâtre", "Grand hamster|Campagnol souterrain", "Grand hamster|Campagnol terrestre", "Grand hamster|Grenouille agile", "Grand hamster|Grenouille des Pyrénées", "Grand hamster|Grenouille rieuse", "Grand hamster|Grenouille rousse", "Grand hamster|Grenouille verte", "Grand murin|Criquet des pâtures", "Grand murin|Criquet ensanglanté", "Grand murin|Criquet égyptien", "Grand murin|Sauterelle cymbalière", "Grand rhinolophe|Abeille charpentière", "Grand rhinolophe|Abeille mellifère", "Grand-duc d'Europe|Aigle de Bonelli", "Grand-duc d'Europe|Autour des palombes", "Grand-duc d'Europe|Belette", "Grand-duc d'Europe|Blaireau européen", "Grand-duc d'Europe|Buse variable", "Grand-duc d'Europe|Campagnol agreste", "Grand-duc d'Europe|Campagnol amphibie", "Grand-duc d'Europe|Campagnol des Pyrénées", "Grand-duc d'Europe|Campagnol des champs", "Grand-duc d'Europe|Campagnol des neiges", "Grand-duc d'Europe|Campagnol provençal", "Grand-duc d'Europe|Campagnol roussâtre", "Grand-duc d'Europe|Campagnol souterrain", "Grand-duc d'Europe|Campagnol terrestre", "Grand-duc d'Europe|Chouette hulotte", "Grand-duc d'Europe|Crave à bec rouge", "Grand-duc d'Europe|Effraie des clochers", "Grand-duc d'Europe|Faucon pèlerin", "Grand-duc d'Europe|Fouine", "Grand-duc d'Europe|Grand hamster", "Grand-duc d'Europe|Hibou moyen-duc", "Grand-duc d'Europe|Hérisson d'Europe", "Grand-duc d'Europe|Lièvre d'Europe", "Grand-duc d'Europe|Lièvre de Corse", "Grand-duc d'Europe|Lièvre variable", "Grand-duc d'Europe|Loir gris", "Grand-duc d'Europe|Milan noir", "Grand-duc d'Europe|Mulot sylvestre", "Grand-duc d'Europe|Mulot à collier", "Grand-duc d'Europe|Rat musqué", "Grand-duc d'Europe|Surmulot", "Grenouille agile|Agrion de Mercure", "Grenouille agile|Argyronète", "Grenouille agile|Damier de la succise", "Grenouille agile|Pennipatte bleuâtre", "Grenouille agile|Petit-gris", "Grenouille des Pyrénées|Agrion de Mercure", "Grenouille des Pyrénées|Argyronète", "Grenouille des Pyrénées|Damier de la succise", "Grenouille des Pyrénées|Pennipatte bleuâtre", "Grenouille des Pyrénées|Petit-gris", "Grenouille rieuse|Agrion de Mercure", "Grenouille rieuse|Argyronète", "Grenouille rieuse|Campagnol agreste", "Grenouille rieuse|Campagnol amphibie", "Grenouille rieuse|Campagnol des Pyrénées", "Grenouille rieuse|Campagnol des champs", "Grenouille rieuse|Campagnol des neiges", "Grenouille rieuse|Campagnol provençal", "Grenouille rieuse|Campagnol roussâtre", "Grenouille rieuse|Campagnol souterrain", "Grenouille rieuse|Campagnol terrestre", "Grenouille rieuse|Damier de la succise", "Grenouille rieuse|Grenouille agile", "Grenouille rieuse|Grenouille des Pyrénées", "Grenouille rieuse|Grenouille rieuse", "Grenouille rieuse|Grenouille rousse", "Grenouille rieuse|Grenouille verte", "Grenouille rieuse|Lézard catalan", "Grenouille rieuse|Lézard de Bedriaga", "Grenouille rieuse|Lézard de Bonnal", "Grenouille rieuse|Lézard des murailles", "Grenouille rieuse|Lézard des souches", "Grenouille rieuse|Lézard ocellé", "Grenouille rieuse|Lézard sicilien", "Grenouille rieuse|Lézard tyrrhénien", "Grenouille rieuse|Lézard vert occidental", "Grenouille rieuse|Lézard vivipare", "Grenouille rieuse|Mulot sylvestre", "Grenouille rieuse|Mulot à collier", "Grenouille rieuse|Pennipatte bleuâtre", "Grenouille rieuse|Petit-gris", "Grenouille rieuse|Ver du fumier", "Grenouille rieuse|Ver luisant", "Grenouille rousse|Agrion de Mercure", "Grenouille rousse|Argyronète", "Grenouille rousse|Damier de la succise", "Grenouille rousse|Pennipatte bleuâtre", "Grenouille rousse|Petit-gris", "Grenouille verte|Agrion de Mercure", "Grenouille verte|Argyronète", "Grenouille verte|Damier de la succise", "Grenouille verte|Escargot de Bourgogne", "Grenouille verte|Escargot des haies", "Grenouille verte|Escargot des jardins", "Grenouille verte|Pennipatte bleuâtre", "Grenouille verte|Petit-gris", "Grenouille verte|Ver du fumier", "Grenouille verte|Ver luisant", "Grive litorne|Escargot de Bourgogne", "Grive litorne|Escargot des haies", "Grive litorne|Escargot des jardins", "Grive musicienne|Escargot de Bourgogne", "Grive musicienne|Escargot des haies", "Grive musicienne|Escargot des jardins", "Grive musicienne|Limace cendrée", "Grive musicienne|Limace léopard", "Grue cendrée|Escargot de Bourgogne", "Grue cendrée|Escargot des haies", "Grue cendrée|Escargot des jardins", "Grue cendrée|Ver du fumier", "Grue cendrée|Ver luisant", "Grémille|Ver du fumier", "Grémille|Ver luisant", "Guillemot de Troïl|Poulpe commun", "Guêpier d'Europe|Abeille charpentière", "Guêpier d'Europe|Abeille mellifère", "Guêpier d'Europe|Bourdon des Alpes", "Guêpier d'Europe|Frelon asiatique", "Guêpier d'Europe|Frelon européen", "Guêpier d'Europe|Libellule déprimée", "Guêpier d'Europe|Libellule à quatre taches", "Gélinotte des bois|Limace cendrée", "Gélinotte des bois|Limace léopard", "Harle bièvre|Crevette grise", "Harle bièvre|Moule commune", "Harle bièvre|Moule zébrée", "Hermine|Belette", "Hermine|Bouvreuil pivoine", "Hermine|Campagnol agreste", "Hermine|Campagnol amphibie", "Hermine|Campagnol des Pyrénées", "Hermine|Campagnol des champs", "Hermine|Campagnol des neiges", "Hermine|Campagnol provençal", "Hermine|Campagnol roussâtre", "Hermine|Campagnol souterrain", "Hermine|Campagnol terrestre", "Hermine|Desman des Pyrénées", "Hermine|Fauvette des jardins", "Hermine|Fauvette à tête noire", "Hermine|Gorgebleue à miroir", "Hermine|Grand hamster", "Hermine|Lièvre variable", "Hermine|Lézard des murailles", "Hermine|Merle noir", "Hermine|Merle à plastron", "Hermine|Mouette rieuse", "Hermine|Mulot sylvestre", "Hermine|Mulot à collier", "Hermine|Musaraigne carrelet", "Hermine|Musaraigne couronnée", "Hermine|Musaraigne pygmée", "Hermine|Niverolle alpine", "Hermine|Perdrix bartavelle", "Hermine|Pipit spioncelle", "Hermine|Pouillot véloce", "Hermine|Rat noir", "Hermine|Rousserolle effarvatte", "Hermine|Tarier des prés", "Hermine|Torcol fourmilier", "Hibou moyen-duc|Busard Saint-Martin", "Hibou moyen-duc|Campagnol agreste", "Hibou moyen-duc|Campagnol amphibie", "Hibou moyen-duc|Campagnol des Pyrénées", "Hibou moyen-duc|Campagnol des champs", "Hibou moyen-duc|Campagnol des neiges", "Hibou moyen-duc|Campagnol provençal", "Hibou moyen-duc|Campagnol roussâtre", "Hibou moyen-duc|Campagnol souterrain", "Hibou moyen-duc|Campagnol terrestre", "Hibou moyen-duc|Grande aigrette", "Hibou moyen-duc|Lérot", "Hibou moyen-duc|Merle à plastron", "Hibou moyen-duc|Mulot sylvestre", "Hibou moyen-duc|Mulot à collier", "Hibou moyen-duc|Musaraigne couronnée", "Hibou moyen-duc|Musaraigne des jardins", "Hibou moyen-duc|Musaraigne musette", "Hibou moyen-duc|Océanite tempête", "Hibou moyen-duc|Oreillard roux", "Hibou moyen-duc|Pachyure étrusque", "Hibou moyen-duc|Rat noir", "Hibou moyen-duc|Tourterelle turque", "Hirondelle de rochers|Fourmi moissonneuse", "Hirondelle de rochers|Fourmi rousse des bois", "Huppe fasciée|Limace cendrée", "Huppe fasciée|Limace léopard", "Huppe fasciée|Processionnaire du pin", "Huppe fasciée|Ver du fumier", "Huppe fasciée|Ver luisant", "Huîtrier pie|Arénicole", "Huîtrier pie|Coque commune", "Huîtrier pie|Crabe bleu", "Huîtrier pie|Crabe marbré", "Huîtrier pie|Crabe verruqueux", "Huîtrier pie|Crabe vert", "Huîtrier pie|Crevette grise", "Huîtrier pie|Huître plate", "Huîtrier pie|Moule commune", "Huîtrier pie|Moule zébrée", "Hémidactyle verruqueux|Criquet des pâtures", "Hémidactyle verruqueux|Criquet ensanglanté", "Hémidactyle verruqueux|Criquet égyptien", "Hémidactyle verruqueux|Escargot de Bourgogne", "Hémidactyle verruqueux|Escargot des haies", "Hémidactyle verruqueux|Escargot des jardins", "Hémidactyle verruqueux|Sauterelle cymbalière", "Hérisson d'Europe|Carabe doré", "Hérisson d'Europe|Cloporte commun", "Hérisson d'Europe|Crapaud calamite", "Hérisson d'Europe|Crapaud commun", "Hérisson d'Europe|Engoulevent d'Europe", "Hérisson d'Europe|Escargot de Bourgogne", "Hérisson d'Europe|Escargot des haies", "Hérisson d'Europe|Escargot des jardins", "Hérisson d'Europe|Hanneton commun", "Hérisson d'Europe|Iule à pattes blanches", "Hérisson d'Europe|Limace cendrée", "Hérisson d'Europe|Limace léopard", "Hérisson d'Europe|Tarente de Maurétanie", "Hérisson d'Europe|Triton crêté", "Héron cendré|Anguille européenne", "Héron cendré|Barge à queue noire", "Héron cendré|Campagnol agreste", "Héron cendré|Campagnol amphibie", "Héron cendré|Campagnol des Pyrénées", "Héron cendré|Campagnol des champs", "Héron cendré|Campagnol des neiges", "Héron cendré|Campagnol provençal", "Héron cendré|Campagnol roussâtre", "Héron cendré|Campagnol souterrain", "Héron cendré|Campagnol terrestre", "Héron cendré|Cistude d'Europe", "Héron cendré|Crabe bleu", "Héron cendré|Crabe marbré", "Héron cendré|Crapaud calamite", "Héron cendré|Crapaud commun", "Héron cendré|Desman des Pyrénées", "Héron cendré|Gallinule poule-d'eau", "Héron cendré|Goéland argenté", "Héron cendré|Grenouille agile", "Héron cendré|Grenouille des Pyrénées", "Héron cendré|Grenouille rieuse", "Héron cendré|Grenouille rousse", "Héron cendré|Grenouille verte", "Héron cendré|Grémille", "Héron cendré|Mulot sylvestre", "Héron cendré|Mulot à collier", "Héron cendré|Perche commune", "Héron cendré|Rainette verte", "Héron cendré|Sonneur à ventre jaune", "Héron cendré|Taupe d'Europe", "Héron cendré|Triton crêté", "Héron cendré|Écrevisse américaine", "Héron cendré|Écrevisse de Louisiane", "Héron cendré|Écrevisse signal", "Héron cendré|Écrevisse à pattes blanches", "Héron cendré|Épinochette", "Héron garde-bœufs|Anguille européenne", "Héron garde-bœufs|Barge à queue noire", "Héron garde-bœufs|Cistude d'Europe", "Héron garde-bœufs|Crabe bleu", "Héron garde-bœufs|Crabe marbré", "Héron garde-bœufs|Crapaud calamite", "Héron garde-bœufs|Crapaud commun", "Héron garde-bœufs|Criquet des pâtures", "Héron garde-bœufs|Criquet ensanglanté", "Héron garde-bœufs|Criquet égyptien", "Héron garde-bœufs|Desman des Pyrénées", "Héron garde-bœufs|Goéland argenté", "Héron garde-bœufs|Grenouille agile", "Héron garde-bœufs|Grenouille des Pyrénées", "Héron garde-bœufs|Grenouille rieuse", "Héron garde-bœufs|Grenouille rousse", "Héron garde-bœufs|Grenouille verte", "Héron garde-bœufs|Perche commune", "Héron garde-bœufs|Rainette verte", "Héron garde-bœufs|Sauterelle cymbalière", "Héron garde-bœufs|Sonneur à ventre jaune", "Héron garde-bœufs|Taupe d'Europe", "Héron garde-bœufs|Triton crêté", "Héron garde-bœufs|Écrevisse de Louisiane", "Héron garde-bœufs|Épinochette", "Héron pourpré|Anguille européenne", "Héron pourpré|Barge à queue noire", "Héron pourpré|Cistude d'Europe", "Héron pourpré|Crabe bleu", "Héron pourpré|Crabe marbré", "Héron pourpré|Crapaud calamite", "Héron pourpré|Crapaud commun", "Héron pourpré|Desman des Pyrénées", "Héron pourpré|Goéland argenté", "Héron pourpré|Grenouille verte", "Héron pourpré|Moule commune", "Héron pourpré|Perche commune", "Héron pourpré|Rainette verte", "Héron pourpré|Sonneur à ventre jaune", "Héron pourpré|Taupe d'Europe", "Héron pourpré|Triton crêté", "Héron pourpré|Écrevisse de Louisiane", "Héron pourpré|Épinochette", "Ibis falcinelle|Ver du fumier", "Ibis falcinelle|Ver luisant", "Ibis falcinelle|Écrevisse de Louisiane", "Isard|Philoscie des mousses", "Langouste rouge|Oursin noir", "Langouste rouge|Oursin violet", "Langouste rouge|Ver du fumier", "Langouste rouge|Ver luisant", "Lançon|Ver du fumier", "Lançon|Ver luisant", "Libellule déprimée|Agrion de Mercure", "Libellule déprimée|Ascalaphe soufré", "Libellule déprimée|Morio", "Libellule à quatre taches|Agrion de Mercure", "Libellule à quatre taches|Ascalaphe soufré", "Libellule à quatre taches|Morio", "Lieu jaune|Crabe bleu", "Lieu jaune|Crabe marbré", "Lieu jaune|Crabe verruqueux", "Lieu jaune|Crabe vert", "Lieu jaune|Crevette grise", "Lieu jaune|Poulpe commun", "Limace léopard|Limace cendrée", "Limace léopard|Limace léopard", "Lithobie à pinces|Cloporte commun", "Lithobie à pinces|Cloporte des murs", "Lithobie à pinces|Cloporte rugueux", "Lithobie à pinces|Limace cendrée", "Lithobie à pinces|Limace léopard", "Lithobie à pinces|Ver du fumier", "Lithobie à pinces|Ver luisant", "Lièvre variable|Philoscie des mousses", "Loche de rivière|Ver du fumier", "Loche de rivière|Ver luisant", "Loche franche|Ver du fumier", "Loche franche|Ver luisant", "Lote|Chabot", "Lote|Corégone", "Lote|Grenouille agile", "Lote|Grenouille des Pyrénées", "Lote|Grenouille rieuse", "Lote|Grenouille rousse", "Lote|Grenouille verte", "Loup gris|Blaireau européen", "Loup gris|Bouquetin ibérique", "Loup gris|Castor d'Europe", "Loup gris|Cerf élaphe", "Loup gris|Chamois", "Loup gris|Chat forestier", "Loup gris|Chevreuil", "Loup gris|Lynx boréal", "Loup gris|Martre des pins", "Loup gris|Mouflon méditerranéen", "Loup gris|Renard roux", "Loup gris|Sanglier", "Loutre d'Europe|Barbeau fluviatile", "Loutre d'Europe|Brochet", "Loutre d'Europe|Canard colvert", "Loutre d'Europe|Castor d'Europe", "Loutre d'Europe|Crabe marbré", "Loutre d'Europe|Crapaud calamite", "Loutre d'Europe|Crapaud épineux", "Loutre d'Europe|Desman des Pyrénées", "Loutre d'Europe|Goujon commun", "Loutre d'Europe|Grenouille agile", "Loutre d'Europe|Grenouille des Pyrénées", "Loutre d'Europe|Grenouille rieuse", "Loutre d'Europe|Grenouille rousse", "Loutre d'Europe|Grenouille verte", "Loutre d'Europe|Rat musqué", "Loutre d'Europe|Râle des genêts", "Loutre d'Europe|Tortue de Floride", "Loutre d'Europe|Vipère de Seoane", "Loutre d'Europe|Écrevisse américaine", "Loutre d'Europe|Écrevisse de Louisiane", "Loutre d'Europe|Écrevisse signal", "Loutre d'Europe|Écrevisse à pattes blanches", "Lycose de Narbonne|Abeille charpentière", "Lycose de Narbonne|Abeille mellifère", "Lycose de Narbonne|Cloporte commun", "Lycose de Narbonne|Cloporte des murs", "Lycose de Narbonne|Cloporte rugueux", "Lycose de Narbonne|Criquet des pâtures", "Lycose de Narbonne|Criquet ensanglanté", "Lycose de Narbonne|Criquet égyptien", "Lycose de Narbonne|Sauterelle cymbalière", "Lycose radiée|Criquet des pâtures", "Lycose radiée|Criquet ensanglanté", "Lycose radiée|Criquet égyptien", "Lycose radiée|Sauterelle cymbalière", "Lynx boréal|Blaireau européen", "Lynx boréal|Castor d'Europe", "Lynx boréal|Cerf élaphe", "Lynx boréal|Chamois", "Lynx boréal|Chevreuil", "Lynx boréal|Fouine", "Lynx boréal|Lièvre d'Europe", "Lynx boréal|Lièvre de Corse", "Lynx boréal|Lièvre variable", "Lynx boréal|Martre des pins", "Lynx boréal|Mouflon méditerranéen", "Lynx boréal|Renard roux", "Lynx boréal|Sanglier", "Lynx boréal|Tique du mouton", "Lérot|Hirondelle rustique", "Lérot|Minioptère de Schreibers", "Lérot|Molosse de Cestoni", "Lézard catalan|Agrion de Mercure", "Lézard catalan|Ascalaphe soufré", "Lézard catalan|Cloporte commun", "Lézard catalan|Cloporte des murs", "Lézard catalan|Cloporte rugueux", "Lézard catalan|Machaon", "Lézard catalan|Petit-gris", "Lézard catalan|Pisaure admirable", "Lézard catalan|Scorpion noir à queue jaune", "Lézard catalan|Seps strié", "Lézard catalan|Thomise variable", "Lézard de Bedriaga|Agrion de Mercure", "Lézard de Bedriaga|Ascalaphe soufré", "Lézard de Bedriaga|Machaon", "Lézard de Bedriaga|Petit-gris", "Lézard de Bedriaga|Pisaure admirable", "Lézard de Bedriaga|Scorpion noir à queue jaune", "Lézard de Bedriaga|Seps strié", "Lézard de Bedriaga|Thomise variable", "Lézard de Bonnal|Agrion de Mercure", "Lézard de Bonnal|Ascalaphe soufré", "Lézard de Bonnal|Fourmi moissonneuse", "Lézard de Bonnal|Fourmi rousse des bois", "Lézard de Bonnal|Machaon", "Lézard de Bonnal|Petit-gris", "Lézard de Bonnal|Pisaure admirable", "Lézard de Bonnal|Scorpion noir à queue jaune", "Lézard de Bonnal|Seps strié", "Lézard de Bonnal|Thomise variable", "Lézard des murailles|Agrion de Mercure", "Lézard des murailles|Ascalaphe soufré", "Lézard des murailles|Limace cendrée", "Lézard des murailles|Limace léopard", "Lézard des murailles|Machaon", "Lézard des murailles|Petit-gris", "Lézard des murailles|Pisaure admirable", "Lézard des murailles|Scorpion noir à queue jaune", "Lézard des murailles|Seps strié", "Lézard des murailles|Thomise variable", "Lézard des murailles|Ver du fumier", "Lézard des murailles|Ver luisant", "Lézard des souches|Agrion de Mercure", "Lézard des souches|Ascalaphe soufré", "Lézard des souches|Criquet des pâtures", "Lézard des souches|Criquet ensanglanté", "Lézard des souches|Criquet égyptien", "Lézard des souches|Machaon", "Lézard des souches|Petit-gris", "Lézard des souches|Pisaure admirable", "Lézard des souches|Sauterelle cymbalière", "Lézard des souches|Scorpion noir à queue jaune", "Lézard des souches|Seps strié", "Lézard des souches|Thomise variable", "Lézard ocellé|Agrion de Mercure", "Lézard ocellé|Ascalaphe soufré", "Lézard ocellé|Escargot de Bourgogne", "Lézard ocellé|Escargot des haies", "Lézard ocellé|Escargot des jardins", "Lézard ocellé|Machaon", "Lézard ocellé|Petit-gris", "Lézard ocellé|Pisaure admirable", "Lézard ocellé|Scorpion noir à queue jaune", "Lézard ocellé|Seps strié", "Lézard ocellé|Thomise variable", "Lézard sicilien|Agrion de Mercure", "Lézard sicilien|Ascalaphe soufré", "Lézard sicilien|Machaon", "Lézard sicilien|Petit-gris", "Lézard sicilien|Pisaure admirable", "Lézard sicilien|Scorpion noir à queue jaune", "Lézard sicilien|Seps strié", "Lézard sicilien|Thomise variable", "Lézard tyrrhénien|Agrion de Mercure", "Lézard tyrrhénien|Ascalaphe soufré", "Lézard tyrrhénien|Machaon", "Lézard tyrrhénien|Petit-gris", "Lézard tyrrhénien|Pisaure admirable", "Lézard tyrrhénien|Scorpion noir à queue jaune", "Lézard tyrrhénien|Seps strié", "Lézard tyrrhénien|Thomise variable", "Lézard vert occidental|Agrion de Mercure", "Lézard vert occidental|Ascalaphe soufré", "Lézard vert occidental|Cloporte commun", "Lézard vert occidental|Cloporte des murs", "Lézard vert occidental|Cloporte rugueux", "Lézard vert occidental|Machaon", "Lézard vert occidental|Petit-gris", "Lézard vert occidental|Pisaure admirable", "Lézard vert occidental|Scorpion noir à queue jaune", "Lézard vert occidental|Seps strié", "Lézard vert occidental|Thomise variable", "Lézard vivipare|Agrion de Mercure", "Lézard vivipare|Ascalaphe soufré", "Lézard vivipare|Fourmi moissonneuse", "Lézard vivipare|Fourmi rousse des bois", "Lézard vivipare|Machaon", "Lézard vivipare|Petit-gris", "Lézard vivipare|Pisaure admirable", "Lézard vivipare|Scorpion noir à queue jaune", "Lézard vivipare|Seps strié", "Lézard vivipare|Thomise variable", "Macareux moine|Crevette grise", "Macareux moine|Lançon", "Magicienne dentelée|Criquet des pâtures", "Magicienne dentelée|Criquet ensanglanté", "Magicienne dentelée|Criquet égyptien", "Magicienne dentelée|Sauterelle cymbalière", "Maigre|Crevette grise", "Maigre|Poulpe commun", "Mante religieuse|Cigale plébéienne", "Mante religieuse|Criquet des pâtures", "Mante religieuse|Criquet ensanglanté", "Mante religieuse|Criquet égyptien", "Mante religieuse|Morio", "Mante religieuse|Sauterelle cymbalière", "Marsouin commun|Poulpe commun", "Marsouin commun|Ver du fumier", "Marsouin commun|Ver luisant", "Martin-pêcheur d'Europe|Goujon commun", "Martin-pêcheur d'Europe|Grenouille agile", "Martin-pêcheur d'Europe|Grenouille des Pyrénées", "Martin-pêcheur d'Europe|Grenouille rieuse", "Martin-pêcheur d'Europe|Grenouille rousse", "Martin-pêcheur d'Europe|Grenouille verte", "Martin-pêcheur d'Europe|Vairon", "Martinet à ventre blanc|Abeille charpentière", "Martinet à ventre blanc|Abeille mellifère", "Martre des pins|Autour des palombes", "Martre des pins|Campagnol agreste", "Martre des pins|Campagnol amphibie", "Martre des pins|Campagnol des Pyrénées", "Martre des pins|Campagnol des champs", "Martre des pins|Campagnol des neiges", "Martre des pins|Campagnol provençal", "Martre des pins|Campagnol roussâtre", "Martre des pins|Campagnol souterrain", "Martre des pins|Campagnol terrestre", "Martre des pins|Chevêchette d'Europe", "Martre des pins|Choucas des tours", "Martre des pins|Chouette de Tengmalm", "Martre des pins|Coronelle lisse", "Martre des pins|Couleuvre d'Esculape", "Martre des pins|Crapaud épineux", "Martre des pins|Engoulevent d'Europe", "Martre des pins|Geai des chênes", "Martre des pins|Goéland leucophée", "Martre des pins|Grand tétras", "Martre des pins|Grenouille verte", "Martre des pins|Grosbec casse-noyaux", "Martre des pins|Gélinotte des bois", "Martre des pins|Hibou moyen-duc", "Martre des pins|Hérisson d'Europe", "Martre des pins|Lièvre d'Europe", "Martre des pins|Lièvre variable", "Martre des pins|Loir gris", "Martre des pins|Lézard des souches", "Martre des pins|Mulot sylvestre", "Martre des pins|Mulot à collier", "Martre des pins|Musaraigne des jardins", "Martre des pins|Petit rhinolophe", "Martre des pins|Pic noir", "Martre des pins|Pic épeiche", "Martre des pins|Pouillot siffleur", "Martre des pins|Rat noir", "Martre des pins|Rollier d'Europe", "Martre des pins|Surmulot", "Martre des pins|Torcol fourmilier", "Martre des pins|Tourterelle des bois", "Martre des pins|Tétras lyre", "Martre des pins|Écureuil roux", "Martre des pins|Épervier d'Europe", "Merle noir|Escargot de Bourgogne", "Merle noir|Escargot des haies", "Merle noir|Escargot des jardins", "Merle noir|Ver du fumier", "Merle à plastron|Escargot de Bourgogne", "Merle à plastron|Escargot des haies", "Merle à plastron|Escargot des jardins", "Merle à plastron|Ver du fumier", "Milan noir|Campagnol agreste", "Milan noir|Campagnol amphibie", "Milan noir|Campagnol des Pyrénées", "Milan noir|Campagnol des champs", "Milan noir|Campagnol des neiges", "Milan noir|Campagnol provençal", "Milan noir|Campagnol roussâtre", "Milan noir|Campagnol souterrain", "Milan noir|Campagnol terrestre", "Milan noir|Grand hamster", "Milan noir|Mulot sylvestre", "Milan noir|Mulot à collier", "Milan royal|Campagnol agreste", "Milan royal|Campagnol amphibie", "Milan royal|Campagnol des Pyrénées", "Milan royal|Campagnol des champs", "Milan royal|Campagnol des neiges", "Milan royal|Campagnol provençal", "Milan royal|Campagnol roussâtre", "Milan royal|Campagnol souterrain", "Milan royal|Campagnol terrestre", "Milan royal|Grand hamster", "Milan royal|Lapin de garenne", "Milan royal|Mulot sylvestre", "Milan royal|Mulot à collier", "Miramelle alpestre|Philoscie des mousses", "Moineau domestique|Piéride de la rave", "Moineau domestique|Pyrale du buis", "Monticole de roche|Lézard catalan", "Monticole de roche|Lézard de Bedriaga", "Monticole de roche|Lézard de Bonnal", "Monticole de roche|Lézard des murailles", "Monticole de roche|Lézard des souches", "Monticole de roche|Lézard ocellé", "Monticole de roche|Lézard sicilien", "Monticole de roche|Lézard tyrrhénien", "Monticole de roche|Lézard vert occidental", "Monticole de roche|Lézard vivipare", "Mouette rieuse|Sterne naine", "Mouette rieuse|Ver du fumier", "Mouette tridactyle|Poulpe commun", "Mouette tridactyle|Sterne naine", "Mouette tridactyle|Ver du fumier", "Mulot sylvestre|Escargot de Bourgogne", "Mulot sylvestre|Escargot des haies", "Mulot sylvestre|Escargot des jardins", "Mulot à collier|Escargot des haies", "Murin du Maghreb|Criquet des pâtures", "Murin du Maghreb|Criquet ensanglanté", "Murin du Maghreb|Criquet égyptien", "Murin du Maghreb|Grillon champêtre", "Murin du Maghreb|Grillon des bois", "Murin du Maghreb|Sauterelle cymbalière", "Murin du Maghreb|Scorpion languedocien", "Murin du Maghreb|Scorpion noir à queue jaune", "Murène|Crabe bleu", "Murène|Crabe marbré", "Murène|Crabe verruqueux", "Murène|Crabe vert", "Murène|Poulpe commun", "Musaraigne alpine|Carabe doré", "Musaraigne alpine|Cloporte commun", "Musaraigne alpine|Courtilière", "Musaraigne alpine|Escargot de Bourgogne", "Musaraigne alpine|Escargot des haies", "Musaraigne alpine|Escargot des jardins", "Musaraigne alpine|Limace léopard", "Musaraigne alpine|Pisaure admirable", "Musaraigne alpine|Thomise variable", "Musaraigne carrelet|Carabe doré", "Musaraigne carrelet|Cloporte commun", "Musaraigne carrelet|Courtilière", "Musaraigne carrelet|Escargot de Bourgogne", "Musaraigne carrelet|Escargot des haies", "Musaraigne carrelet|Escargot des jardins", "Musaraigne carrelet|Limace cendrée", "Musaraigne carrelet|Limace léopard", "Musaraigne carrelet|Pisaure admirable", "Musaraigne carrelet|Thomise variable", "Musaraigne couronnée|Carabe doré", "Musaraigne couronnée|Cloporte commun", "Musaraigne couronnée|Courtilière", "Musaraigne couronnée|Escargot de Bourgogne", "Musaraigne couronnée|Escargot des haies", "Musaraigne couronnée|Escargot des jardins", "Musaraigne couronnée|Limace léopard", "Musaraigne couronnée|Pisaure admirable", "Musaraigne couronnée|Thomise variable", "Musaraigne des jardins|Carabe doré", "Musaraigne des jardins|Cloporte commun", "Musaraigne des jardins|Courtilière", "Musaraigne des jardins|Escargot de Bourgogne", "Musaraigne des jardins|Escargot des haies", "Musaraigne des jardins|Escargot des jardins", "Musaraigne des jardins|Limace léopard", "Musaraigne des jardins|Pisaure admirable", "Musaraigne des jardins|Thomise variable", "Musaraigne des jardins|Ver du fumier", "Musaraigne des jardins|Ver luisant", "Musaraigne musette|Carabe doré", "Musaraigne musette|Cloporte commun", "Musaraigne musette|Courtilière", "Musaraigne musette|Limace léopard", "Musaraigne musette|Lézard catalan", "Musaraigne musette|Lézard de Bedriaga", "Musaraigne musette|Lézard de Bonnal", "Musaraigne musette|Lézard des murailles", "Musaraigne musette|Lézard des souches", "Musaraigne musette|Lézard ocellé", "Musaraigne musette|Lézard sicilien", "Musaraigne musette|Lézard tyrrhénien", "Musaraigne musette|Lézard vert occidental", "Musaraigne musette|Lézard vivipare", "Musaraigne musette|Pisaure admirable", "Musaraigne musette|Thomise variable", "Musaraigne pygmée|Carabe doré", "Musaraigne pygmée|Cloporte commun", "Musaraigne pygmée|Courtilière", "Musaraigne pygmée|Limace léopard", "Musaraigne pygmée|Pisaure admirable", "Musaraigne pygmée|Thomise variable", "Mérou brun|Crabe bleu", "Mérou brun|Crabe marbré", "Mérou brun|Crabe verruqueux", "Mérou brun|Crabe vert", "Mérou brun|Poulpe commun", "Mérou brun|Rouget de roche", "Mésange bleue|Paon-du-jour", "Mésange bleue|Processionnaire du pin", "Mésange bleue|Pyrale du buis", "Mésange bleue|Robert-le-diable", "Mésange boréale|Paon-du-jour", "Mésange boréale|Processionnaire du pin", "Mésange boréale|Pyrale du buis", "Mésange charbonnière|Paon-du-jour", "Mésange charbonnière|Processionnaire du pin", "Mésange charbonnière|Pyrale du buis", "Mésange huppée|Paon-du-jour", "Mésange huppée|Processionnaire du pin", "Mésange huppée|Pyrale du buis", "Mésange noire|Paon-du-jour", "Mésange noire|Processionnaire du pin", "Mésange noire|Pyrale du buis", "Mésange nonnette|Paon-du-jour", "Mésange nonnette|Processionnaire du pin", "Mésange nonnette|Pyrale du buis", "Mésange à longue queue|Paon-du-jour", "Mésange à longue queue|Processionnaire du pin", "Mésange à longue queue|Pyrale du buis", "Méta des cavernes|Limace cendrée", "Méta des cavernes|Limace léopard", "Nette rousse|Escargot de Bourgogne", "Nette rousse|Escargot des haies", "Nette rousse|Escargot des jardins", "Noctule commune|Fourmi moissonneuse", "Noctule commune|Fourmi rousse des bois", "Oblade|Poulpe commun", "Océanite tempête|Poulpe commun", "Omble de fontaine|Grenouille agile", "Omble de fontaine|Grenouille des Pyrénées", "Omble de fontaine|Grenouille rieuse", "Omble de fontaine|Grenouille rousse", "Omble de fontaine|Grenouille verte", "Ombre commun|Ver du fumier", "Ombre commun|Ver luisant", "Orvet fragile|Escargot de Bourgogne", "Orvet fragile|Escargot des haies", "Orvet fragile|Escargot des jardins", "Orvet fragile|Limace cendrée", "Orvet fragile|Limace léopard", "Ours brun|Bouquetin ibérique", "Ours brun|Lynx boréal", "Ours brun|Tique du mouton", "Outarde canepetière|Criquet des pâtures", "Outarde canepetière|Criquet ensanglanté", "Outarde canepetière|Criquet égyptien", "Outarde canepetière|Sauterelle cymbalière", "Pachyure étrusque|Escargot de Bourgogne", "Pachyure étrusque|Escargot des haies", "Pachyure étrusque|Escargot des jardins", "Pachyure étrusque|Ver du fumier", "Pachyure étrusque|Ver luisant", "Patelline des fleuves|Philoscie des mousses", "Perche commune|Ablette", "Perche commune|Brème commune", "Perche commune|Carpe commune", "Perche commune|Chabot", "Perche commune|Gardon", "Perche commune|Pseudorasbora", "Perche commune|Spirlin", "Perche commune|Triton palmé", "Perche commune|Vairon", "Perche commune|Ver du fumier", "Perche commune|Ver luisant", "Perche commune|Écrevisse à pattes blanches", "Perche soleil|Ablette", "Perche soleil|Brème commune", "Perche soleil|Carpe commune", "Perche soleil|Chabot", "Perche soleil|Escargot de Bourgogne", "Perche soleil|Escargot des haies", "Perche soleil|Escargot des jardins", "Perche soleil|Gardon", "Perche soleil|Pseudorasbora", "Perche soleil|Spirlin", "Perche soleil|Triton palmé", "Perche soleil|Vairon", "Perche soleil|Écrevisse à pattes blanches", "Perdrix grise|Ver du fumier", "Perdrix grise|Ver luisant", "Petit gravelot|Ver du fumier", "Petit gravelot|Ver luisant", "Petit-duc scops|Campagnol agreste", "Petit-duc scops|Campagnol amphibie", "Petit-duc scops|Campagnol des Pyrénées", "Petit-duc scops|Campagnol des champs", "Petit-duc scops|Campagnol des neiges", "Petit-duc scops|Campagnol provençal", "Petit-duc scops|Campagnol roussâtre", "Petit-duc scops|Campagnol souterrain", "Petit-duc scops|Campagnol terrestre", "Petit-duc scops|Criquet des pâtures", "Petit-duc scops|Criquet ensanglanté", "Petit-duc scops|Criquet égyptien", "Petit-duc scops|Mulot sylvestre", "Petit-duc scops|Mulot à collier", "Petit-duc scops|Sauterelle cymbalière", "Petite roussette|Crabe bleu", "Petite roussette|Crabe marbré", "Petite roussette|Crabe verruqueux", "Petite roussette|Crabe vert", "Petite roussette|Crevette grise", "Petite roussette|Poulpe commun", "Petite roussette|Ver du fumier", "Petite roussette|Ver luisant", "Pholque phalangide|Cloporte commun", "Pholque phalangide|Cloporte des murs", "Pholque phalangide|Cloporte rugueux", "Pholque phalangide|Tégénaire des maisons", "Phoque gris|Congre", "Phoque gris|Crevette grise", "Phoque gris|Goéland argenté", "Phoque gris|Maquereau commun", "Phoque gris|Marsouin commun", "Phoque gris|Poulpe commun", "Phoque gris|Saumon atlantique", "Phoque gris|Seiche commune", "Phoque gris|Sole commune", "Phoque veau-marin|Congre", "Phoque veau-marin|Crevette grise", "Phoque veau-marin|Maquereau commun", "Phoque veau-marin|Poulpe commun", "Phoque veau-marin|Saumon atlantique", "Phoque veau-marin|Seiche commune", "Phoque veau-marin|Sole commune", "Pic cendré|Fourmi moissonneuse", "Pic cendré|Fourmi rousse des bois", "Pic cendré|Mésange bleue", "Pic cendré|Petite biche", "Pic cendré|Typographe", "Pic mar|Mésange bleue", "Pic mar|Petite biche", "Pic mar|Typographe", "Pic noir|Fourmi moissonneuse", "Pic noir|Fourmi rousse des bois", "Pic noir|Mésange bleue", "Pic noir|Petite biche", "Pic noir|Typographe", "Pic tridactyle|Mésange bleue", "Pic tridactyle|Petite biche", "Pic tridactyle|Typographe", "Pic vert|Fourmi moissonneuse", "Pic vert|Fourmi rousse des bois", "Pic vert|Mésange bleue", "Pic vert|Petite biche", "Pic vert|Typographe", "Pic à dos blanc|Mésange bleue", "Pic à dos blanc|Petite biche", "Pic à dos blanc|Typographe", "Pic épeichette|Mésange bleue", "Pic épeichette|Petite biche", "Pic épeichette|Typographe", "Pic épeiche|Fourmi moissonneuse", "Pic épeiche|Fourmi rousse des bois", "Pic épeiche|Grimpereau des bois", "Pic épeiche|Mésange bleue", "Pic épeiche|Mésange boréale", "Pic épeiche|Mésange charbonnière", "Pic épeiche|Mésange noire", "Pic épeiche|Petite biche", "Pic épeiche|Sittelle corse", "Pic épeiche|Typographe", "Pie bavarde|Avocette élégante", "Pie bavarde|Bouvreuil pivoine", "Pie bavarde|Fauvette des jardins", "Pie bavarde|Fauvette à tête noire", "Pie bavarde|Gorgebleue à miroir", "Pie bavarde|Grive musicienne", "Pie bavarde|Géotrupe du fumier", "Pie bavarde|Lucane cerf-volant", "Pie bavarde|Moineau friquet", "Pie bavarde|Pie-grièche méridionale", "Pie bavarde|Pouillot véloce", "Pie bavarde|Rougegorge familier", "Pie bavarde|Tarier des prés", "Pie bavarde|Tortue d'Hermann", "Pie bavarde|Troglodyte mignon", "Pie bavarde|Écureuil roux", "Pie-grièche grise|Campagnol agreste", "Pie-grièche grise|Campagnol amphibie", "Pie-grièche grise|Campagnol des Pyrénées", "Pie-grièche grise|Campagnol des champs", "Pie-grièche grise|Campagnol des neiges", "Pie-grièche grise|Campagnol provençal", "Pie-grièche grise|Campagnol roussâtre", "Pie-grièche grise|Campagnol souterrain", "Pie-grièche grise|Campagnol terrestre", "Pie-grièche grise|Lézard catalan", "Pie-grièche grise|Lézard de Bedriaga", "Pie-grièche grise|Lézard de Bonnal", "Pie-grièche grise|Lézard des murailles", "Pie-grièche grise|Lézard des souches", "Pie-grièche grise|Lézard ocellé", "Pie-grièche grise|Lézard sicilien", "Pie-grièche grise|Lézard tyrrhénien", "Pie-grièche grise|Lézard vert occidental", "Pie-grièche grise|Lézard vivipare", "Pie-grièche grise|Mulot sylvestre", "Pie-grièche grise|Mulot à collier", "Pie-grièche méridionale|Lézard catalan", "Pie-grièche méridionale|Lézard de Bedriaga", "Pie-grièche méridionale|Lézard de Bonnal", "Pie-grièche méridionale|Lézard des murailles", "Pie-grièche méridionale|Lézard des souches", "Pie-grièche méridionale|Lézard ocellé", "Pie-grièche méridionale|Lézard sicilien", "Pie-grièche méridionale|Lézard tyrrhénien", "Pie-grièche méridionale|Lézard vert occidental", "Pie-grièche méridionale|Lézard vivipare", "Pie-grièche à tête rousse|Escargot de Bourgogne", "Pie-grièche à tête rousse|Escargot des haies", "Pie-grièche à tête rousse|Escargot des jardins", "Pie-grièche à tête rousse|Ver du fumier", "Pie-grièche à tête rousse|Ver luisant", "Pie-grièche écorcheur|Campagnol agreste", "Pie-grièche écorcheur|Campagnol amphibie", "Pie-grièche écorcheur|Campagnol des Pyrénées", "Pie-grièche écorcheur|Campagnol des champs", "Pie-grièche écorcheur|Campagnol des neiges", "Pie-grièche écorcheur|Campagnol provençal", "Pie-grièche écorcheur|Campagnol roussâtre", "Pie-grièche écorcheur|Campagnol souterrain", "Pie-grièche écorcheur|Campagnol terrestre", "Pie-grièche écorcheur|Grenouille agile", "Pie-grièche écorcheur|Grenouille des Pyrénées", "Pie-grièche écorcheur|Grenouille rieuse", "Pie-grièche écorcheur|Grenouille rousse", "Pie-grièche écorcheur|Grenouille verte", "Pie-grièche écorcheur|Lézard catalan", "Pie-grièche écorcheur|Lézard de Bedriaga", "Pie-grièche écorcheur|Lézard de Bonnal", "Pie-grièche écorcheur|Lézard des murailles", "Pie-grièche écorcheur|Lézard des souches", "Pie-grièche écorcheur|Lézard ocellé", "Pie-grièche écorcheur|Lézard sicilien", "Pie-grièche écorcheur|Lézard tyrrhénien", "Pie-grièche écorcheur|Lézard vert occidental", "Pie-grièche écorcheur|Lézard vivipare", "Pie-grièche écorcheur|Mulot sylvestre", "Pie-grièche écorcheur|Mulot à collier", "Pigeon biset|Ver du fumier", "Pigeon biset|Ver luisant", "Pipit des arbres|Criquet des pâtures", "Pipit des arbres|Criquet ensanglanté", "Pipit des arbres|Criquet égyptien", "Pipit des arbres|Sauterelle cymbalière", "Pipit farlouse|Escargot de Bourgogne", "Pipit farlouse|Escargot des haies", "Pipit farlouse|Escargot des jardins", "Pipit rousseline|Criquet des pâtures", "Pipit rousseline|Criquet ensanglanté", "Pipit rousseline|Criquet égyptien", "Pipit rousseline|Fourmi moissonneuse", "Pipit rousseline|Fourmi rousse des bois", "Pipit rousseline|Sauterelle cymbalière", "Pipit spioncelle|Escargot de Bourgogne", "Pipit spioncelle|Escargot des haies", "Pipit spioncelle|Escargot des jardins", "Poulpe commun|Anémone verte", "Poulpe commun|Crabe bleu", "Poulpe commun|Crabe marbré", "Poulpe commun|Crabe verruqueux", "Poulpe commun|Crabe vert", "Poulpe commun|Grande nacre", "Poulpe commun|Moule commune", "Poulpe commun|Moule zébrée", "Poulpe commun|Poulpe commun", "Poulpe commun|Tourteau", "Psammodrome algire|Criquet des pâtures", "Psammodrome algire|Criquet ensanglanté", "Psammodrome algire|Criquet égyptien", "Psammodrome algire|Fourmi moissonneuse", "Psammodrome algire|Fourmi rousse des bois", "Psammodrome algire|Sauterelle cymbalière", "Puffin de Scopoli|Crevette grise", "Puffin de Scopoli|Poulpe commun", "Puffin des Anglais|Poulpe commun", "Puffin yelkouan|Poulpe commun", "Punaise arlequin|Carte géographique", "Punaise arlequin|Coccinelle asiatique", "Punaise arlequin|Leucorrhine à gros thorax", "Putois d'Europe|Campagnol agreste", "Putois d'Europe|Campagnol amphibie", "Putois d'Europe|Campagnol des Pyrénées", "Putois d'Europe|Campagnol des champs", "Putois d'Europe|Campagnol des neiges", "Putois d'Europe|Campagnol provençal", "Putois d'Europe|Campagnol roussâtre", "Putois d'Europe|Campagnol souterrain", "Putois d'Europe|Campagnol terrestre", "Putois d'Europe|Crapaud calamite", "Putois d'Europe|Crapaud commun", "Putois d'Europe|Crapaud vert", "Putois d'Europe|Crapaud vert des Baléares", "Putois d'Europe|Crapaud épineux", "Putois d'Europe|Grand hamster", "Putois d'Europe|Grenouille agile", "Putois d'Europe|Grenouille des Pyrénées", "Putois d'Europe|Grenouille rieuse", "Putois d'Europe|Grenouille rousse", "Putois d'Europe|Grenouille verte", "Putois d'Europe|Lapin de garenne", "Putois d'Europe|Mulot sylvestre", "Putois d'Europe|Mulot à collier", "Putois d'Europe|Musaraigne couronnée", "Putois d'Europe|Râle des genêts", "Putois d'Europe|Taupe d'Europe", "Putois d'Europe|Vison d'Europe", "Pélodyte ponctué|Ver du fumier", "Pélodyte ponctué|Ver luisant", "Raie bouclée|Crabe bleu", "Raie bouclée|Crabe marbré", "Raie bouclée|Crabe verruqueux", "Raie bouclée|Crabe vert", "Raie bouclée|Crevette grise", "Raie bouclée|Poulpe commun", "Raie bouclée|Rouget de roche", "Raie bouclée|Sole commune", "Raie bouclée|Ver du fumier", "Raie bouclée|Ver luisant", "Rainette méridionale|Pisaure admirable", "Rainette sarde|Pisaure admirable", "Rainette verte|Limace cendrée", "Rainette verte|Limace léopard", "Rainette verte|Pisaure admirable", "Rascasse brune|Crabe marbré", "Rascasse brune|Crevette grise", "Rat des moissons|Avocette élégante", "Rat des moissons|Cistude d'Europe", "Rat des moissons|Crabe marbré", "Rat des moissons|Escargot de Bourgogne", "Rat des moissons|Goéland marin", "Rat des moissons|Macareux moine", "Rat des moissons|Martin-pêcheur d'Europe", "Rat des moissons|Moineau friquet", "Rat des moissons|Océanite tempête", "Rat des moissons|Pingouin torda", "Rat des moissons|Puffin de Scopoli", "Rat des moissons|Puffin des Anglais", "Rat des moissons|Puffin yelkouan", "Rat des moissons|Rougegorge familier", "Rat des moissons|Rousserolle effarvatte", "Rat des moissons|Sterne caugek", "Rat des moissons|Sterne naine", "Rat des moissons|Tarente de Maurétanie", "Rat des moissons|Tortue d'Hermann", "Rat des moissons|Échasse blanche", "Rat musqué|Anodonte des cygnes", "Rat musqué|Avocette élégante", "Rat musqué|Cistude d'Europe", "Rat musqué|Corbicule asiatique", "Rat musqué|Crabe marbré", "Rat musqué|Escargot de Bourgogne", "Rat musqué|Goéland marin", "Rat musqué|Macareux moine", "Rat musqué|Martin-pêcheur d'Europe", "Rat musqué|Moineau friquet", "Rat musqué|Moule commune", "Rat musqué|Moule zébrée", "Rat musqué|Mulette perlière", "Rat musqué|Mulette épaisse", "Rat musqué|Océanite tempête", "Rat musqué|Pingouin torda", "Rat musqué|Puffin de Scopoli", "Rat musqué|Puffin des Anglais", "Rat musqué|Puffin yelkouan", "Rat musqué|Rougegorge familier", "Rat musqué|Sterne caugek", "Rat musqué|Sterne naine", "Rat musqué|Tarente de Maurétanie", "Rat musqué|Tortue d'Hermann", "Rat musqué|Échasse blanche", "Rat noir|Avocette élégante", "Rat noir|Cistude d'Europe", "Rat noir|Crabe marbré", "Rat noir|Escargot de Bourgogne", "Rat noir|Goéland marin", "Rat noir|Macareux moine", "Rat noir|Martin-pêcheur d'Europe", "Rat noir|Moineau friquet", "Rat noir|Océanite tempête", "Rat noir|Pingouin torda", "Rat noir|Puffin de Scopoli", "Rat noir|Puffin des Anglais", "Rat noir|Puffin yelkouan", "Rat noir|Rougegorge familier", "Rat noir|Sterne caugek", "Rat noir|Sterne naine", "Rat noir|Tarente de Maurétanie", "Rat noir|Tortue d'Hermann", "Rat noir|Échasse blanche", "Raton laveur|Fuligule milouin", "Raton laveur|Grande aigrette", "Raton laveur|Mulette perlière", "Renard roux|Alouette des champs", "Renard roux|Avocette élégante", "Renard roux|Barge à queue noire", "Renard roux|Belette", "Renard roux|Blaireau européen", "Renard roux|Bouquetin ibérique", "Renard roux|Busard Saint-Martin", "Renard roux|Busard cendré", "Renard roux|Bécasseau variable", "Renard roux|Campagnol agreste", "Renard roux|Campagnol amphibie", "Renard roux|Campagnol des Pyrénées", "Renard roux|Campagnol des champs", "Renard roux|Campagnol des neiges", "Renard roux|Campagnol provençal", "Renard roux|Campagnol roussâtre", "Renard roux|Campagnol souterrain", "Renard roux|Campagnol terrestre", "Renard roux|Canard colvert", "Renard roux|Castor d'Europe", "Renard roux|Chat forestier", "Renard roux|Chevreuil", "Renard roux|Chouette hulotte", "Renard roux|Cistude d'Europe", "Renard roux|Coucou gris", "Renard roux|Couleuvre helvétique", "Renard roux|Courlis cendré", "Renard roux|Courtilière", "Renard roux|Crapaud calamite", "Renard roux|Crossope aquatique", "Renard roux|Cygne tuberculé", "Renard roux|Engoulevent d'Europe", "Renard roux|Faucon pèlerin", "Renard roux|Flamant rose", "Renard roux|Fou de Bassan", "Renard roux|Fouine", "Renard roux|Goéland argenté", "Renard roux|Goéland brun", "Renard roux|Grand gravelot", "Renard roux|Grand hamster", "Renard roux|Grand tétras", "Renard roux|Grenouille verte", "Renard roux|Gélinotte des bois", "Renard roux|Hermine", "Renard roux|Huîtrier pie", "Renard roux|Hérisson d'Europe", "Renard roux|Isard", "Renard roux|Lagopède alpin", "Renard roux|Lapin de garenne", "Renard roux|Lièvre d'Europe", "Renard roux|Lièvre variable", "Renard roux|Lombric commun", "Renard roux|Lézard des murailles", "Renard roux|Lézard des souches", "Renard roux|Macareux moine", "Renard roux|Marmotte des Alpes", "Renard roux|Martre des pins", "Renard roux|Merle noir", "Renard roux|Mouette rieuse", "Renard roux|Mulot sylvestre", "Renard roux|Mulot à collier", "Renard roux|Musaraigne alpine", "Renard roux|Musaraigne carrelet", "Renard roux|Musaraigne pygmée", "Renard roux|Muscardin", "Renard roux|Orvet fragile", "Renard roux|Perdrix bartavelle", "Renard roux|Perdrix grise", "Renard roux|Pic noir", "Renard roux|Pie-grièche méridionale", "Renard roux|Pouillot siffleur", "Renard roux|Putois d'Europe", "Renard roux|Ragondin", "Renard roux|Rat musqué", "Renard roux|Râle des genêts", "Renard roux|Souris grise", "Renard roux|Spatule blanche", "Renard roux|Sterne caugek", "Renard roux|Taupe d'Europe", "Renard roux|Tortue caouanne", "Renard roux|Tortue d'Hermann", "Renard roux|Tournepierre à collier", "Renard roux|Tétras lyre", "Renard roux|Vipère de Seoane", "Renard roux|Vison d'Europe", "Renard roux|Épervier d'Europe", "Requin pèlerin|Dauphin commun", "Requin pèlerin|Maquereau commun", "Requin pèlerin|Saint-Pierre", "Requin pèlerin|Saumon atlantique", "Requin pèlerin|Seiche commune", "Rollier d'Europe|Campagnol agreste", "Rollier d'Europe|Campagnol amphibie", "Rollier d'Europe|Campagnol des Pyrénées", "Rollier d'Europe|Campagnol des champs", "Rollier d'Europe|Campagnol des neiges", "Rollier d'Europe|Campagnol provençal", "Rollier d'Europe|Campagnol roussâtre", "Rollier d'Europe|Campagnol souterrain", "Rollier d'Europe|Campagnol terrestre", "Rollier d'Europe|Grenouille agile", "Rollier d'Europe|Grenouille des Pyrénées", "Rollier d'Europe|Grenouille rieuse", "Rollier d'Europe|Grenouille rousse", "Rollier d'Europe|Grenouille verte", "Rollier d'Europe|Lézard catalan", "Rollier d'Europe|Lézard de Bedriaga", "Rollier d'Europe|Lézard de Bonnal", "Rollier d'Europe|Lézard des murailles", "Rollier d'Europe|Lézard des souches", "Rollier d'Europe|Lézard ocellé", "Rollier d'Europe|Lézard sicilien", "Rollier d'Europe|Lézard tyrrhénien", "Rollier d'Europe|Lézard vert occidental", "Rollier d'Europe|Lézard vivipare", "Rollier d'Europe|Mulot sylvestre", "Rollier d'Europe|Mulot à collier", "Rorqual commun|Crevette grise", "Rossignol philomèle|Fourmi moissonneuse", "Rossignol philomèle|Fourmi rousse des bois", "Rougegorge familier|Escargot de Bourgogne", "Rougegorge familier|Escargot des haies", "Rougegorge familier|Escargot des jardins", "Rougegorge familier|Ver du fumier", "Rougegorge familier|Ver luisant", "Rousserolle turdoïde|Libellule déprimée", "Rousserolle turdoïde|Libellule à quatre taches", "Râle des genêts|Escargot de Bourgogne", "Râle des genêts|Escargot des haies", "Râle des genêts|Escargot des jardins", "Râle des genêts|Limace cendrée", "Râle des genêts|Limace léopard", "Saint-Pierre|Poulpe commun", "Salamandre de Corse|Cloporte commun", "Salamandre de Corse|Cloporte des murs", "Salamandre de Corse|Cloporte rugueux", "Salamandre de Corse|Limace cendrée", "Salamandre de Corse|Limace léopard", "Salamandre tachetée|Limace cendrée", "Salamandre tachetée|Limace léopard", "Sandre|Ablette", "Sandre|Gardon", "Sandre|Loche de rivière", "Sandre|Perche commune", "Sandre|Pseudorasbora", "Sandre|Rotengle", "Sandre|Vairon", "Sanglier|Carabe à reflets dorés", "Sanglier|Cygne tuberculé", "Sanglier|Discoglosse sarde", "Sanglier|Flamant rose", "Sanglier|Grand tétras", "Sanglier|Géotrupe du fumier", "Sanglier|Muscardin", "Sanglier|Tortue d'Hermann", "Sanglier|Ver du fumier", "Sanglier|Ver luisant", "Sanglier|Vipère péliade", "Sangsue médicinale|Grenouille agile", "Sangsue médicinale|Grenouille des Pyrénées", "Sangsue médicinale|Grenouille rieuse", "Sangsue médicinale|Grenouille rousse", "Sangsue médicinale|Grenouille verte", "Sangsue médicinale|Patelline des fleuves", "Sar commun|Moule commune", "Sar commun|Moule zébrée", "Sar commun|Oursin noir", "Sar commun|Oursin violet", "Sar commun|Ver du fumier", "Sar commun|Ver luisant", "Sar à tête noire|Oursin noir", "Sar à tête noire|Oursin violet", "Saumon atlantique|Crevette grise", "Saumon atlantique|Ver du fumier", "Saumon atlantique|Ver luisant", "Scolopendre ceinturée|Escargot de Bourgogne", "Scolopendre ceinturée|Escargot des haies", "Scolopendre ceinturée|Escargot des jardins", "Scolopendre ceinturée|Lézard catalan", "Scolopendre ceinturée|Lézard de Bedriaga", "Scolopendre ceinturée|Lézard de Bonnal", "Scolopendre ceinturée|Lézard des murailles", "Scolopendre ceinturée|Lézard des souches", "Scolopendre ceinturée|Lézard ocellé", "Scolopendre ceinturée|Lézard sicilien", "Scolopendre ceinturée|Lézard tyrrhénien", "Scolopendre ceinturée|Lézard vert occidental", "Scolopendre ceinturée|Lézard vivipare", "Scorpion languedocien|Coronelle girondine", "Scorpion languedocien|Criquet des pâtures", "Scorpion languedocien|Criquet ensanglanté", "Scorpion languedocien|Criquet égyptien", "Scorpion languedocien|Sauterelle cymbalière", "Scorpion noir à queue jaune|Cloporte commun", "Scorpion noir à queue jaune|Cloporte des murs", "Scorpion noir à queue jaune|Cloporte rugueux", "Scorpion noir à queue jaune|Coronelle girondine", "Scorpion noir à queue jaune|Ver du fumier", "Scorpion noir à queue jaune|Ver luisant", "Scutigère véloce|Fourmi moissonneuse", "Scutigère véloce|Fourmi rousse des bois", "Seiche commune|Crabe bleu", "Seiche commune|Crabe marbré", "Seiche commune|Crabe verruqueux", "Seiche commune|Crabe vert", "Seiche commune|Crevette grise", "Seiche commune|Moule commune", "Seiche commune|Moule zébrée", "Seps strié|Limace cendrée", "Seps strié|Limace léopard", "Serran chevrette|Poulpe commun", "Serran écriture|Poulpe commun", "Silure glane|Carpe commune", "Silure glane|Gardon", "Silure glane|Lamproie marine", "Silure glane|Loche de rivière", "Silure glane|Pigeon biset", "Silure glane|Pigeon colombin", "Silure glane|Pigeon ramier", "Silure glane|Rotengle", "Silure glane|Sandre", "Silure glane|Spirlin", "Sole commune|Moule commune", "Sole commune|Moule zébrée", "Sonneur à ventre jaune|Escargot de Bourgogne", "Sonneur à ventre jaune|Escargot des haies", "Sonneur à ventre jaune|Escargot des jardins", "Sonneur à ventre jaune|Limace cendrée", "Sonneur à ventre jaune|Limace léopard", "Sonneur à ventre jaune|Ver du fumier", "Sonneur à ventre jaune|Ver luisant", "Spatule blanche|Crevette grise", "Spatule blanche|Ver du fumier", "Spatule blanche|Ver luisant", "Spatule blanche|Écrevisse de Louisiane", "Sterne caugek|Lançon", "Sterne naine|Lançon", "Sterne pierregarin|Crevette grise", "Sterne pierregarin|Lançon", "Surmulot|Campagnol agreste", "Surmulot|Campagnol amphibie", "Surmulot|Campagnol des Pyrénées", "Surmulot|Campagnol des champs", "Surmulot|Campagnol des neiges", "Surmulot|Campagnol provençal", "Surmulot|Campagnol roussâtre", "Surmulot|Campagnol souterrain", "Surmulot|Campagnol terrestre", "Surmulot|Mulot sylvestre", "Surmulot|Mulot à collier", "Tadorne de Belon|Ver du fumier", "Tadorne de Belon|Ver luisant", "Tarente de Maurétanie|Lézard catalan", "Tarente de Maurétanie|Lézard de Bedriaga", "Tarente de Maurétanie|Lézard de Bonnal", "Tarente de Maurétanie|Lézard des murailles", "Tarente de Maurétanie|Lézard des souches", "Tarente de Maurétanie|Lézard ocellé", "Tarente de Maurétanie|Lézard sicilien", "Tarente de Maurétanie|Lézard tyrrhénien", "Tarente de Maurétanie|Lézard vert occidental", "Tarente de Maurétanie|Lézard vivipare", "Tarier des prés|Escargot de Bourgogne", "Tarier des prés|Escargot des haies", "Tarier des prés|Escargot des jardins", "Tarier des prés|Ver du fumier", "Tarier des prés|Ver luisant", "Tarier pâtre|Escargot de Bourgogne", "Tarier pâtre|Escargot des haies", "Tarier pâtre|Escargot des jardins", "Tarier pâtre|Ver du fumier", "Tarier pâtre|Ver luisant", "Taupe d'Europe|Courtilière", "Taupe d'Europe|Escargot des haies", "Taupe d'Europe|Hanneton commun", "Taupe d'Europe|Lombric commun", "Taupe d'Europe|Ver du fumier", "Thomise variable|Abeille charpentière", "Thomise variable|Abeille mellifère", "Torcol fourmilier|Fourmi moissonneuse", "Torcol fourmilier|Fourmi rousse des bois", "Tortue caouanne|Physalie", "Tortue luth|Méduse d'eau douce", "Tortue luth|Poulpe commun", "Tournepierre à collier|Ver du fumier", "Tournepierre à collier|Ver luisant", "Tourteau|Crabe bleu", "Tourteau|Crabe marbré", "Tourteau|Crabe verruqueux", "Tourteau|Crabe vert", "Triton alpestre|Cloporte des murs", "Triton alpestre|Sonneur à ventre jaune", "Triton alpestre|Ver du fumier", "Triton alpestre|Ver luisant", "Triton crêté|Cloporte des murs", "Triton crêté|Sonneur à ventre jaune", "Triton crêté|Triton ponctué", "Triton marbré|Cloporte des murs", "Triton marbré|Salamandre de Corse", "Triton marbré|Salamandre noire", "Triton marbré|Salamandre tachetée", "Triton marbré|Sonneur à ventre jaune", "Triton marbré|Triton alpestre", "Triton marbré|Triton crêté", "Triton marbré|Triton marbré", "Triton marbré|Triton palmé", "Triton marbré|Triton ponctué", "Triton palmé|Cloporte des murs", "Triton palmé|Sonneur à ventre jaune", "Triton ponctué|Cloporte des murs", "Triton ponctué|Escargot de Bourgogne", "Triton ponctué|Escargot des haies", "Triton ponctué|Escargot des jardins", "Triton ponctué|Sonneur à ventre jaune", "Triton ponctué|Ver du fumier", "Triton ponctué|Ver luisant", "Truite fario|Calotriton des Pyrénées", "Truite fario|Chabot", "Truite fario|Discoglosse sarde", "Truite fario|Euprocte de Corse", "Truite fario|Grenouille des Pyrénées", "Truite fario|Grémille", "Truite fario|Loche franche", "Truite fario|Omble chevalier", "Truite fario|Ombre commun", "Truite fario|Salamandre tachetée", "Truite fario|Spirlin", "Truite fario|Triton palmé", "Truite fario|Vairon", "Truite fario|Épinoche", "Tégénaire des maisons|Cloporte commun", "Tégénaire des maisons|Cloporte des murs", "Tégénaire des maisons|Cloporte rugueux", "Tétras lyre|Fourmi rousse des bois", "Vairon|Ver du fumier", "Vairon|Ver luisant", "Vandoise|Escargot de Bourgogne", "Vandoise|Escargot des haies", "Vandoise|Escargot des jardins", "Vandoise|Ver du fumier", "Vandoise|Ver luisant", "Vautour moine|Lapin de garenne", "Vautour moine|Lièvre d'Europe", "Vautour moine|Lièvre de Corse", "Vautour moine|Lièvre variable", "Ver luisant|Escargot de Bourgogne", "Ver luisant|Escargot des haies", "Ver luisant|Escargot des jardins", "Ver luisant|Limace cendrée", "Ver luisant|Limace léopard", "Ver luisant|Petit-gris", "Vespère de Savi|Abeille charpentière", "Vespère de Savi|Abeille mellifère", "Vieille commune|Crabe bleu", "Vieille commune|Crabe marbré", "Vieille commune|Crabe verruqueux", "Vieille commune|Crabe vert", "Vieille commune|Moule commune", "Vieille commune|Moule zébrée", "Vieille commune|Ver du fumier", "Vieille commune|Ver luisant", "Vipère aspic|Campagnol agreste", "Vipère aspic|Campagnol amphibie", "Vipère aspic|Campagnol des Pyrénées", "Vipère aspic|Campagnol des champs", "Vipère aspic|Campagnol des neiges", "Vipère aspic|Campagnol provençal", "Vipère aspic|Campagnol roussâtre", "Vipère aspic|Campagnol souterrain", "Vipère aspic|Campagnol terrestre", "Vipère aspic|Lézard catalan", "Vipère aspic|Lézard de Bedriaga", "Vipère aspic|Lézard de Bonnal", "Vipère aspic|Lézard des murailles", "Vipère aspic|Lézard des souches", "Vipère aspic|Lézard ocellé", "Vipère aspic|Lézard sicilien", "Vipère aspic|Lézard tyrrhénien", "Vipère aspic|Lézard vert occidental", "Vipère aspic|Lézard vivipare", "Vipère aspic|Mulot sylvestre", "Vipère aspic|Mulot à collier", "Vipère aspic|Musaraigne alpine", "Vipère aspic|Musaraigne carrelet", "Vipère aspic|Musaraigne couronnée", "Vipère aspic|Musaraigne des jardins", "Vipère aspic|Musaraigne musette", "Vipère aspic|Musaraigne pygmée", "Vipère d'Orsini|Campagnol des champs", "Vipère d'Orsini|Criquet des pâtures", "Vipère d'Orsini|Criquet ensanglanté", "Vipère d'Orsini|Criquet égyptien", "Vipère d'Orsini|Lézard catalan", "Vipère d'Orsini|Lézard de Bedriaga", "Vipère d'Orsini|Lézard de Bonnal", "Vipère d'Orsini|Lézard des murailles", "Vipère d'Orsini|Lézard des souches", "Vipère d'Orsini|Lézard ocellé", "Vipère d'Orsini|Lézard sicilien", "Vipère d'Orsini|Lézard tyrrhénien", "Vipère d'Orsini|Lézard vert occidental", "Vipère d'Orsini|Lézard vivipare", "Vipère d'Orsini|Sauterelle cymbalière", "Vipère de Seoane|Campagnol des champs", "Vipère de Seoane|Lézard catalan", "Vipère de Seoane|Lézard de Bedriaga", "Vipère de Seoane|Lézard de Bonnal", "Vipère de Seoane|Lézard des murailles", "Vipère de Seoane|Lézard des souches", "Vipère de Seoane|Lézard ocellé", "Vipère de Seoane|Lézard sicilien", "Vipère de Seoane|Lézard tyrrhénien", "Vipère de Seoane|Lézard vert occidental", "Vipère de Seoane|Lézard vivipare", "Vipère de Seoane|Orvet fragile", "Vipère de Seoane|Salamandre de Corse", "Vipère de Seoane|Salamandre noire", "Vipère de Seoane|Salamandre tachetée", "Vipère de Seoane|Triton alpestre", "Vipère de Seoane|Triton crêté", "Vipère de Seoane|Triton marbré", "Vipère de Seoane|Triton palmé", "Vipère de Seoane|Triton ponctué", "Vipère péliade|Campagnol agreste", "Vipère péliade|Campagnol amphibie", "Vipère péliade|Campagnol des Pyrénées", "Vipère péliade|Campagnol des champs", "Vipère péliade|Campagnol des neiges", "Vipère péliade|Campagnol provençal", "Vipère péliade|Campagnol roussâtre", "Vipère péliade|Campagnol souterrain", "Vipère péliade|Campagnol terrestre", "Vipère péliade|Engoulevent d'Europe", "Vipère péliade|Lézard catalan", "Vipère péliade|Lézard de Bedriaga", "Vipère péliade|Lézard de Bonnal", "Vipère péliade|Lézard des murailles", "Vipère péliade|Lézard des souches", "Vipère péliade|Lézard ocellé", "Vipère péliade|Lézard sicilien", "Vipère péliade|Lézard tyrrhénien", "Vipère péliade|Lézard vert occidental", "Vipère péliade|Lézard vivipare", "Vipère péliade|Mulot sylvestre", "Vipère péliade|Mulot à collier", "Vipère péliade|Musaraigne alpine", "Vipère péliade|Musaraigne carrelet", "Vipère péliade|Musaraigne couronnée", "Vipère péliade|Musaraigne des jardins", "Vipère péliade|Musaraigne musette", "Vipère péliade|Musaraigne pygmée", "Vison d'Amérique|Campagnol agreste", "Vison d'Amérique|Campagnol amphibie", "Vison d'Amérique|Campagnol des Pyrénées", "Vison d'Amérique|Campagnol des champs", "Vison d'Amérique|Campagnol des neiges", "Vison d'Amérique|Campagnol provençal", "Vison d'Amérique|Campagnol roussâtre", "Vison d'Amérique|Campagnol souterrain", "Vison d'Amérique|Campagnol terrestre", "Vison d'Amérique|Cygne tuberculé", "Vison d'Amérique|Desman des Pyrénées", "Vison d'Amérique|Fuligule milouin", "Vison d'Amérique|Grenouille agile", "Vison d'Amérique|Grenouille des Pyrénées", "Vison d'Amérique|Grenouille rieuse", "Vison d'Amérique|Grenouille rousse", "Vison d'Amérique|Grenouille verte", "Vison d'Amérique|Macareux moine", "Vison d'Amérique|Mouette tridactyle", "Vison d'Amérique|Mulot sylvestre", "Vison d'Amérique|Mulot à collier", "Vison d'Amérique|Pingouin torda", "Vison d'Amérique|Puffin des Anglais", "Vison d'Amérique|Rat musqué", "Vison d'Amérique|Vison d'Europe", "Vison d'Amérique|Écrevisse américaine", "Vison d'Amérique|Écrevisse de Louisiane", "Vison d'Amérique|Écrevisse signal", "Vison d'Amérique|Écrevisse à pattes blanches", "Vison d'Europe|Campagnol agreste", "Vison d'Europe|Campagnol amphibie", "Vison d'Europe|Campagnol des Pyrénées", "Vison d'Europe|Campagnol des champs", "Vison d'Europe|Campagnol des neiges", "Vison d'Europe|Campagnol provençal", "Vison d'Europe|Campagnol roussâtre", "Vison d'Europe|Campagnol souterrain", "Vison d'Europe|Campagnol terrestre", "Vison d'Europe|Grenouille agile", "Vison d'Europe|Grenouille des Pyrénées", "Vison d'Europe|Grenouille rieuse", "Vison d'Europe|Grenouille rousse", "Vison d'Europe|Grenouille verte", "Vison d'Europe|Macareux moine", "Vison d'Europe|Mouette tridactyle", "Vison d'Europe|Mulot sylvestre", "Vison d'Europe|Mulot à collier", "Vison d'Europe|Pingouin torda", "Vison d'Europe|Puffin des Anglais", "Vison d'Europe|Écrevisse américaine", "Vison d'Europe|Écrevisse de Louisiane", "Vison d'Europe|Écrevisse signal", "Vison d'Europe|Écrevisse à pattes blanches", "Échasse blanche|Ver du fumier", "Échasse blanche|Ver luisant", "Écrevisse américaine|Moule zébrée", "Écrevisse américaine|Pélodyte ponctué", "Écrevisse de Louisiane|Escargot de Bourgogne", "Écrevisse de Louisiane|Escargot des haies", "Écrevisse de Louisiane|Escargot des jardins", "Écrevisse de Louisiane|Moule zébrée", "Écrevisse de Louisiane|Pélodyte ponctué", "Écrevisse de Louisiane|Triton marbré", "Écrevisse de Louisiane|Écrevisse américaine", "Écrevisse de Louisiane|Écrevisse de Louisiane", "Écrevisse de Louisiane|Écrevisse signal", "Écrevisse de Louisiane|Écrevisse à pattes blanches", "Écrevisse signal|Grenouille des Pyrénées", "Écrevisse signal|Moule zébrée", "Écrevisse signal|Pélodyte ponctué", "Écrevisse signal|Écrevisse américaine", "Écrevisse signal|Écrevisse de Louisiane", "Écrevisse signal|Écrevisse signal", "Écrevisse signal|Écrevisse à pattes blanches", "Écrevisse à pattes blanches|Moule zébrée", "Écrevisse à pattes blanches|Pélodyte ponctué", "Écureuil roux|Fauvette des jardins", "Écureuil roux|Fauvette à tête noire", "Écureuil roux|Grimpereau des bois", "Écureuil roux|Grosbec casse-noyaux", "Écureuil roux|Mésange bleue", "Écureuil roux|Mésange charbonnière", "Écureuil roux|Pic épeiche", "Écureuil roux|Pinson des arbres", "Écureuil roux|Rousserolle effarvatte", "Élanion blanc|Campagnol agreste", "Élanion blanc|Campagnol amphibie", "Élanion blanc|Campagnol des Pyrénées", "Élanion blanc|Campagnol des champs", "Élanion blanc|Campagnol des neiges", "Élanion blanc|Campagnol provençal", "Élanion blanc|Campagnol roussâtre", "Élanion blanc|Campagnol souterrain", "Élanion blanc|Campagnol terrestre", "Élanion blanc|Mulot sylvestre", "Élanion blanc|Mulot à collier", "Élanion blanc|Musaraigne alpine", "Élanion blanc|Musaraigne carrelet", "Élanion blanc|Musaraigne couronnée", "Élanion blanc|Musaraigne des jardins", "Élanion blanc|Musaraigne musette", "Élanion blanc|Musaraigne pygmée", "Épervier d'Europe|Bruant jaune", "Épervier d'Europe|Coucou gris", "Épervier d'Europe|Fauvette des jardins", "Épervier d'Europe|Fauvette à tête noire", "Épervier d'Europe|Geai des chênes", "Épervier d'Europe|Grimpereau des jardins", "Épervier d'Europe|Grive draine", "Épervier d'Europe|Grive litorne", "Épervier d'Europe|Grive musicienne", "Épervier d'Europe|Hirondelle de rochers", "Épervier d'Europe|Linotte mélodieuse", "Épervier d'Europe|Merle noir", "Épervier d'Europe|Merle à plastron", "Épervier d'Europe|Moineau cisalpin", "Épervier d'Europe|Moineau domestique", "Épervier d'Europe|Moineau friquet", "Épervier d'Europe|Mésange bleue", "Épervier d'Europe|Mésange boréale", "Épervier d'Europe|Mésange charbonnière", "Épervier d'Europe|Mésange huppée", "Épervier d'Europe|Mésange noire", "Épervier d'Europe|Mésange nonnette", "Épervier d'Europe|Mésange à longue queue", "Épervier d'Europe|Pic épeiche", "Épervier d'Europe|Pie bavarde", "Épervier d'Europe|Pigeon ramier", "Épervier d'Europe|Pinson des arbres", "Épervier d'Europe|Pipit des arbres", "Épervier d'Europe|Pouillot siffleur", "Épervier d'Europe|Pouillot véloce", "Épervier d'Europe|Roitelet huppé", "Épervier d'Europe|Roitelet à triple bandeau", "Épervier d'Europe|Rougegorge familier", "Épervier d'Europe|Rousserolle effarvatte", "Épervier d'Europe|Sittelle torchepot", "Épervier d'Europe|Tichodrome échelette", "Épervier d'Europe|Étourneau sansonnet", "Épinoche|Ver du fumier", "Épinoche|Ver luisant", "Étoile de mer rouge|Coque commune", "Étoile de mer rouge|Huître creuse", "Étoile de mer rouge|Huître plate", "Étoile de mer rouge|Moule commune", "Étoile de mer rouge|Oursin noir", "Étoile de mer rouge|Oursin violet", "Étoile de mer rouge|Ver du fumier", "Étoile de mer rouge|Ver luisant", "Étourneau sansonnet|Gloméris", "Étourneau sansonnet|Hanneton commun", "Étourneau unicolore|Gloméris", "Étourneau unicolore|Hanneton commun", "Étourneau unicolore|Lézard catalan", "Étourneau unicolore|Lézard de Bedriaga", "Étourneau unicolore|Lézard de Bonnal", "Étourneau unicolore|Lézard des murailles", "Étourneau unicolore|Lézard des souches", "Étourneau unicolore|Lézard ocellé", "Étourneau unicolore|Lézard sicilien", "Étourneau unicolore|Lézard tyrrhénien", "Étourneau unicolore|Lézard vert occidental", "Étourneau unicolore|Lézard vivipare", "Œdicnème criard|Escargot de Bourgogne", "Œdicnème criard|Escargot des haies", "Œdicnème criard|Escargot des jardins"]
};
const ENQUETES_GRANDEURS = {
 "titre": "Petits et grands : rangez-les dans l'ordre",
 "enquete": "L'enquête des petits et des grands",
 "court": "ses chiffres",
 "accroche": "Qui vit le plus longtemps, qui est le plus grand ? Entre espèces proches, l'ordre réserve des surprises.",
 "apprend": "un de ses chiffres",
 "case_nom": "Ses chiffres",
 "porte_fin": "qui vit le plus longtemps, qui est le plus grand ?",
 "mois": [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12
 ],
 "commun_general": "Entre espèces proches, les chiffres surprennent souvent : ni la taille ni la famille ne disent tout.",
 "titre_longevite": "Petits et grands : qui vit le plus longtemps ?",
 "titre_taille": "Petits et grands : qui est le plus grand ?",
 "nom_longevite": "Longévité",
 "nom_taille": "Taille",
 "retenir_longevite": "peut vivre jusqu'à {x} (record connu)",
 "retenir_taille": "mesure jusqu'à {x}",
 "indice_longevite": "Je peux vivre jusqu'à {x}",
 "indice_taille": "Je mesure jusqu'à {x}",
 "duel_longevite": "Qui peut vivre le plus longtemps ?",
 "duel_taille": "Qui est le plus grand ?",
 "chiffre_longevite": "Jusqu'à quel âge {le} peut-{il} vivre ?",
 "chiffre_taille": "Quelle taille {le} peut-{il} atteindre ?",
 "ordre_longevite": "De la vie la plus courte à la plus longue",
 "ordre_taille": "Du plus petit au plus grand",
 "porte_longevite": "{Le} peut vivre jusqu'à {x}.",
 "porte_taille": "{Le} mesure jusqu'à {x}."
};
