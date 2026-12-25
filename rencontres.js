// ============================================================
// LES RENCONTRES — généré par Code\Outils\gen_rencontres.py (étapes R531 à R534) depuis Données\rencontres.xlsx. Ne pas modifier à la main.
// Une partie, un animal (85_rencontre.js). pistes : k = l'indice qui l'écarte ; s : les sujets, jamais dits deux fois dans une partie.
// ============================================================
const RENCONTRES = {
 "Massif armoricain|Monts d'Arrée": [
  {
   "cle": "loutre",
   "espece": "Loutre d'Europe",
   "maniere": "trace",
   "signe": "Une empreinte dans la vase",
   "indices": [
    {
     "t": "Cinq doigts en éventail, reliés par une peau fine : une palmure.",
     "img": "Empreintes/loutre_d_europe.svg"
    },
    {
     "t": "À côté, une petite crotte. Elle sent un peu le poisson."
    }
   ],
   "croise": "Castor d'Europe",
   "retenir": "Corps long et fuselé, gorge plus claire, longue queue épaisse et pointue.",
   "repere": "Sa trace",
   "appris": "Cinq doigts reliés par une palmure.",
   "sujets": [
    "doigts"
   ],
   "protection": "Elle a survécu quand elle disparaissait ailleurs.",
   "protectionSujets": [],
   "geste": {
    "g": "voix",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Qu'est-ce qui garde la loutre au chaud dans l'eau ?",
     "v": "Des poils accrochés entre eux, comme une fermeture éclair",
     "f": "Une épaisse couche de graisse, sous la peau",
     "e": "L'eau n'atteint pas sa peau : elle a environ 70 000 poils sur la surface d'un ongle.",
     "a": "Ses poils s'accrochent comme une fermeture éclair.",
     "s": [
      "poils"
     ]
    },
    {
     "q": "Quand les petits de la loutre peuvent‑ils naître ?",
     "v": "À n'importe quel mois de l'année",
     "f": "Seulement au printemps",
     "e": "Ils restent ensuite près d'un an avec leur mère, qui leur apprend à pêcher.",
     "a": "Ses petits peuvent naître à n'importe quel mois de l'année.",
     "s": [
      "naissance"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Renard roux",
     "n": "Un renard",
     "k": 1,
     "x": "Le renard laisse quatre doigts, pas cinq."
    },
    {
     "e": "Blaireau européen",
     "n": "Un blaireau",
     "k": 1,
     "x": "Le blaireau a cinq doigts aussi, mais des griffes et pas de palmure."
    },
    {
     "e": "Castor d'Europe",
     "n": "Un castor",
     "k": 2,
     "x": "Le castor mange de l'écorce. La loutre, elle, pêche des poissons."
    },
    {
     "e": "Loutre d'Europe",
     "n": "Une loutre"
    }
   ],
   "moments": [
    {
     "m": [
      1,
      12
     ],
     "t": "En {mois} aussi, des petits peuvent naître dans son terrier, au bord de l'eau.",
     "a": "Ses petits naissent en toute saison.",
     "s": [
      "naissance"
     ]
    },
    {
     "t": "On entre dans son terrier par l'eau, sous la berge.",
     "a": "On entre dans son terrier par l'eau.",
     "s": [
      "gite"
     ]
    }
   ],
   "autre": {
    "e": "Castor d'Europe",
    "un": "un castor",
    "noms": [
     "La loutre",
     "Le castor"
    ],
    "phrase": "Il était dans votre piste : lui aussi laisse des doigts palmés.",
    "cartes": [
     {
      "t": "Une vie en solitaire",
      "q": 0,
      "e": "Le castor, lui, vit en famille.",
      "s": [
       "seul"
      ]
     },
     {
      "t": "Une queue plate et écailleuse",
      "q": 1,
      "e": "Celle de la loutre est épaisse et pointue.",
      "s": [
       "queue"
      ]
     },
     {
      "t": "De l'écorce au menu",
      "q": 1,
      "e": "La loutre mange surtout des poissons, des écrevisses et des grenouilles.",
      "s": [
       "ecorce"
      ]
     },
     {
      "t": "Une poursuite de poissons, sous l'eau",
      "q": 0,
      "e": "Le castor, lui, ne mange que des plantes.",
      "s": [
       "peche"
      ]
     }
    ]
   }
  },
  {
   "cle": "hulotte",
   "espece": "Chouette hulotte",
   "maniere": "voix",
   "signe": "Une voix dans la nuit",
   "indices": [
    {
     "t": "Dans la nuit, des « hou » graves portent loin."
    },
    {
     "t": "Un hululement grave et modulé."
    }
   ],
   "croise": "Hibou moyen-duc",
   "retenir": "Grosse tête toute ronde, et de grands yeux noirs.",
   "repere": "Sa voix",
   "appris": "Un hululement grave, qui ondule.",
   "sujets": [
    "pelote"
   ],
   "avecVoix": "Au pied d'un arbre creux, une pelote de poils et de petits os.",
   "geste": {
    "g": "traces",
    "e": "Bécasse des bois"
   },
   "paris": [
    {
     "q": "La jeune hulotte ne sait pas encore voler. Que fait-elle ?",
     "v": "Elle quitte le nid et grimpe dans les branches",
     "f": "Elle reste au nid jusqu'à savoir bien voler",
     "e": "Si elle tombe au sol, elle remonte à l'arbre avec ses griffes. Ses parents continuent de la nourrir.",
     "a": "Le jeune grimpe aux arbres avant de savoir voler.",
     "s": [
      "jeune"
     ],
     "apres": "Images/chouette_hulotte_2.jpg"
    },
    {
     "q": "Il existe des hulottes grises et des brunes. Lesquelles supportent mieux la neige ?",
     "v": "Les grises",
     "f": "Les brunes",
     "e": "En Finlande, les hivers deviennent plus doux, et les brunes augmentent.",
     "a": "Les grises supportent mieux la neige que les brunes.",
     "s": [
      "couleur"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Engoulevent d'Europe",
     "n": "Un engoulevent",
     "k": 1,
     "x": "L'engoulevent ne hulule pas : il ronronne."
    },
    {
     "e": "Bécasse des bois",
     "n": "Une bécasse",
     "k": 1,
     "x": "La bécasse ne hulule pas : elle grogne, puis pousse un cri aigu."
    },
    {
     "e": "Hibou moyen-duc",
     "n": "Un hibou moyen-duc",
     "k": 2,
     "x": "Le moyen-duc lance des « hou » graves et espacés. La voix de la hulotte ondule.",
     "oui": "Oui : le moyen-duc lance des « hou » dans la nuit."
    },
    {
     "e": "Chouette hulotte",
     "n": "Une chouette hulotte",
     "oui": "Oui : la hulotte hulule la nuit."
    }
   ],
   "moments": [
    {
     "m": [
      10,
      2
     ],
     "t": "En {mois}, elle chante beaucoup : c'est en automne et en hiver qu'on l'entend le plus.",
     "a": "C'est en automne et en hiver qu'on l'entend le plus.",
     "s": [
      "chant"
     ]
    },
    {
     "m": [
      3,
      3
     ],
     "t": "En {mois}, elle niche dans un trou d'arbre, parfois creusé par un pic noir.",
     "a": "Elle niche dans un trou d'arbre.",
     "s": [
      "nid"
     ]
    },
    {
     "t": "Elle ne construit jamais de nid : un trou d'arbre lui suffit.",
     "a": "Elle ne construit jamais de nid.",
     "s": [
      "nid"
     ]
    }
   ],
   "autre": {
    "e": "Hibou moyen-duc",
    "un": "un hibou moyen-duc",
    "noms": [
     "La hulotte",
     "Le moyen-duc"
    ],
    "phrase": "Il était dans votre piste : lui aussi hulule la nuit.",
    "cartes": [
     {
      "t": "De grands yeux noirs",
      "q": 0,
      "e": "Ceux du moyen-duc sont orangés.",
      "s": [
       "yeux"
      ]
     },
     {
      "t": "Deux longues touffes de plumes sur la tête",
      "q": 1,
      "e": "La hulotte a la tête toute ronde.",
      "s": [
       "aigrettes"
      ]
     },
     {
      "t": "Un ancien nid de corneille",
      "q": 1,
      "e": "La hulotte, elle, préfère un trou d'arbre.",
      "s": [
       "nid"
      ]
     },
     {
      "t": "Parfois dans les parcs et les jardins",
      "q": 0,
      "e": "Le moyen-duc préfère les lisières et les petits bois.",
      "s": [
       "parcs"
      ]
     }
    ]
   }
  },
  {
   "cle": "hermine",
   "espece": "Hermine",
   "maniere": "detail",
   "signe": "Un mouvement dans les herbes",
   "indices": [
    {
     "t": "Un corps long et fin, brun dessus, blanc dessous."
    },
    {
     "t": "Un seul détail de la photo le dit.",
     "img": "Images/hermine.jpg"
    }
   ],
   "croise": "Belette",
   "retenir": "Corps long et fin, dessus brun, dessous blanc, bout de la queue noir.",
   "repere": "À reconnaître",
   "appris": "Le bout noir de sa queue.",
   "sujets": [
    "queue_noire"
   ],
   "geste": {
    "g": "traces",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "L'hermine est-elle une grosse mangeuse ?",
     "v": "Oui, jusqu'à la moitié de son poids par jour",
     "f": "Non, un campagnol lui suffit pour la semaine",
     "e": "Chaque jour, entre un quart et la moitié de son poids : petite et très active, elle perd vite sa chaleur.",
     "a": "Elle mange chaque jour entre un quart et la moitié de son poids.",
     "s": [
      "faim"
     ],
     "img": "Images/hermine_3.jpg"
    },
    {
     "q": "Avant de se développer, les embryons de l'hermine restent en pause. Combien de temps ?",
     "v": "Environ neuf mois",
     "f": "Environ neuf jours",
     "e": "Ensuite seulement, ils commencent vraiment à se développer.",
     "a": "Ses embryons peuvent rester en pause environ neuf mois.",
     "s": [
      "pause"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Putois d'Europe",
     "n": "Un putois",
     "k": 1,
     "x": "Le putois a le ventre presque noir."
    },
    {
     "e": "Campagnol amphibie",
     "n": "Un campagnol amphibie",
     "k": 1,
     "x": "Le campagnol amphibie a le ventre gris."
    },
    {
     "e": "Belette",
     "n": "Une belette",
     "k": 2,
     "x": "La belette n'a pas de noir au bout de la queue. L'hermine, si."
    },
    {
     "e": "Hermine",
     "n": "Une hermine"
    }
   ],
   "zone": [
    74.0,
    66.0,
    100.0,
    100.0
   ],
   "rond": [
    88.0,
    81.0
   ],
   "qd": "Belette ou hermine ?",
   "ratio": 1.461,
   "aides": [
    "La belette a le même. Cherchez ailleurs.",
    "Regardez tout au bout du corps."
   ],
   "trouve": "Le bout de la queue est noir. La belette n'a pas ce pinceau.",
   "moments": [
    {
     "m": [
      12,
      2
     ],
     "t": "En {mois}, son pelage peut devenir tout blanc.",
     "a": "L'hiver, son pelage peut devenir tout blanc.",
     "s": [
      "blanc"
     ]
    },
    {
     "m": [
      4,
      5
     ],
     "t": "En {mois}, ses petits naissent : ils sont de quatre à neuf.",
     "a": "Ses petits naissent au printemps.",
     "s": [
      "naissance"
     ]
    },
    {
     "m": [
      6,
      6
     ],
     "t": "En {mois}, c'est la saison des amours.",
     "a": "Elle s'accouple à la fin du printemps.",
     "s": [
      "amours"
     ]
    },
    {
     "t": "Elle loge souvent dans le terrier d'une de ses proies.",
     "a": "Elle loge souvent dans le terrier d'une de ses proies.",
     "s": [
      "logis"
     ]
    }
   ],
   "autre": {
    "e": "Belette",
    "un": "une belette",
    "noms": [
     "L'hermine",
     "La belette"
    ],
    "phrase": "Elle était dans votre piste : même corps fin, brun dessus, blanc dessous.",
    "cartes": [
     {
      "t": "Le plus petit carnivore du monde",
      "q": 1,
      "e": "La belette est encore plus petite que l'hermine.",
      "s": [
       "taille"
      ]
     },
     {
      "t": "Neuf mois de pause avant les petits",
      "q": 0,
      "e": "Rien de tel chez la belette.",
      "s": [
       "pause"
      ]
     },
     {
      "t": "Une queue courte",
      "q": 1,
      "e": "Celle de l'hermine est plus longue.",
      "s": [
       "queue"
      ]
     },
     {
      "t": "Un pelage qui peut blanchir en hiver",
      "q": 0,
      "e": "La belette ne blanchit que dans les régions les plus au nord.",
      "s": [
       "blanc"
      ]
     }
    ]
   }
  },
  {
   "cle": "cerf",
   "espece": "Cerf élaphe",
   "maniere": "silhouette",
   "signe": "Une grande bête dans la lande",
   "indices": [
    {
     "t": "Une bête haute sur pattes.",
     "img": "Images/cerf_elaphe.jpg",
     "cadre": [
      25.0,
      62.5,
      54.0
     ]
    },
    {
     "t": "De grands bois, très ramifiés.",
     "img": "Images/cerf_elaphe.jpg",
     "cadre": [
      32.0,
      0.0,
      57.0
     ]
    }
   ],
   "croise": "Sanglier",
   "retenir": "Le mâle porte de grands bois ramifiés. La femelle, la biche, n'en a pas.",
   "repere": "Son allure",
   "appris": "Haut sur pattes, de grands bois ramifiés.",
   "sujets": [
    "bois_forme"
   ],
   "geste": {
    "g": "traces",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Que deviennent les bois du cerf au fil des années ?",
     "v": "Ils tombent chaque année, puis repoussent très vite",
     "f": "Ils ne tombent jamais, et grandissent chaque année",
     "e": "Au printemps et en été, ils poussent jusqu'à 2 cm par jour, sous une peau qui les nourrit : le velours.",
     "a": "Ses bois tombent, puis repoussent jusqu'à 2 cm par jour.",
     "s": [
      "repousse"
     ]
    },
    {
     "q": "À l'automne, le cerf brame. Comment rend-il sa voix plus grave ?",
     "v": "Il descend l'organe de sa voix jusqu'en bas du cou",
     "f": "Il remonte l'organe de sa voix tout près de la bouche",
     "e": "Cet organe, c'est le larynx. Une voix grave fait paraître le cerf plus grand : elle intimide ses rivaux et impressionne les biches.",
     "a": "Pour bramer, il descend l'organe de sa voix jusqu'en bas du cou.",
     "s": [
      "larynx"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Lièvre d'Europe",
     "n": "Un lièvre",
     "k": 1,
     "x": "Le lièvre est bien plus petit, avec de longues oreilles."
    },
    {
     "e": "Chevreuil",
     "n": "Un chevreuil",
     "k": 2,
     "x": "Les bois du chevreuil sont courts et droits. Ceux du cerf, grands et ramifiés."
    },
    {
     "e": "Sanglier",
     "n": "Un sanglier",
     "k": 1,
     "x": "Le sanglier est trapu, bas sur pattes."
    },
    {
     "e": "Cerf élaphe",
     "n": "Un cerf"
    }
   ],
   "moments": [
    {
     "m": [
      9,
      10
     ],
     "t": "En {mois}, c'est le brame : sa voix grave intimide ses rivaux.",
     "a": "À l'automne, il brame pour intimider ses rivaux.",
     "s": [
      "brame",
      "larynx"
     ]
    },
    {
     "m": [
      11,
      4
     ],
     "t": "En {mois}, la femelle, la biche, porte son petit : il naîtra en mai ou en juin.",
     "a": "La femelle porte son petit pendant huit mois.",
     "s": [
      "gestation"
     ]
    },
    {
     "m": [
      5,
      6
     ],
     "t": "En {mois}, les faons naissent dans les herbes hautes, le pelage taché de blanc.",
     "a": "Ses petits naissent dans les herbes hautes, tachés de blanc.",
     "s": [
      "faon"
     ]
    },
    {
     "t": "La femelle, la biche, porte son petit pendant huit mois.",
     "a": "La femelle porte son petit pendant huit mois.",
     "s": [
      "gestation"
     ]
    }
   ],
   "autre": {
    "e": "Chevreuil",
    "un": "un chevreuil",
    "noms": [
     "Le cerf",
     "Le chevreuil"
    ],
    "phrase": "Il était dans votre piste : lui aussi est haut sur pattes.",
    "cartes": [
     {
      "t": "Un grand cri à l'automne, le brame",
      "q": 0,
      "e": "Le chevreuil, lui, aboie.",
      "s": [
       "brame"
      ]
     },
     {
      "t": "Pas de queue visible",
      "q": 1,
      "e": "Celle du cerf est courte, sur une tache claire.",
      "s": [
       "queue"
      ]
     },
     {
      "t": "Une vie en troupeau",
      "q": 0,
      "e": "Le chevreuil vit plutôt en petite famille.",
      "s": [
       "troupeau"
      ]
     }
    ]
   }
  },
  {
   "cle": "blaireau",
   "espece": "Blaireau européen",
   "maniere": "trace",
   "signe": "De la terre fraîche dans le bois",
   "indices": [
    {
     "t": "Sur la terre fraîche, une empreinte : cinq doigts et des griffes.",
     "img": "Empreintes/blaireau_europeen.svg"
    },
    {
     "t": "Tout autour, des trous et de gros tas de terre : un seul terrier, immense."
    }
   ],
   "croise": "Putois d'Europe",
   "retenir": "Tête blanche à deux bandes noires, dos gris, ventre et pattes noirs.",
   "repere": "Sa trace",
   "appris": "Cinq doigts et des griffes, près d'un immense terrier.",
   "sujets": [
    "terrier"
   ],
   "geste": {
    "g": "voix",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Le terrier du blaireau peut être immense. Qu'en fait-il ?",
     "v": "Il le partage parfois avec des renards ou des lapins",
     "f": "Il l'abandonne chaque hiver pour en creuser un neuf",
     "e": "Il y a de la place : certains terriers ont une centaine d'entrées.",
     "a": "Il partage parfois son terrier avec des renards ou des lapins.",
     "s": [
      "partage"
     ]
    },
    {
     "q": "Où le blaireau fait-il ses besoins ?",
     "v": "Dans de petits trous qu'il creuse exprès",
     "f": "Tout au fond de son terrier",
     "e": "Très propre, il change aussi souvent sa litière. Ces trous servent de messages odorants pour son clan.",
     "a": "Il creuse de petits trous exprès pour y faire ses besoins.",
     "s": [
      "latrines"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Renard roux",
     "n": "Un renard",
     "k": 1,
     "x": "Le renard laisse quatre doigts, pas cinq."
    },
    {
     "e": "Sanglier",
     "n": "Un sanglier",
     "k": 1,
     "x": "Le sanglier laisse deux sabots."
    },
    {
     "e": "Putois d'Europe",
     "n": "Un putois",
     "k": 2,
     "x": "Le putois vit seul. Le blaireau, en clan, creuse un terrier immense."
    },
    {
     "e": "Blaireau européen",
     "n": "Un blaireau"
    }
   ],
   "moments": [
    {
     "m": [
      12,
      1
     ],
     "t": "En {mois}, il ralentit beaucoup, sans hiberner.",
     "a": "L'hiver, il ralentit, mais il n'hiberne pas.",
     "s": [
      "hiver"
     ]
    },
    {
     "m": [
      2,
      3
     ],
     "t": "En {mois}, ses petits naissent, au fond du terrier.",
     "a": "Ses petits naissent à la fin de l'hiver.",
     "s": [
      "petits"
     ]
    },
    {
     "t": "Il vit en clan, avec toute sa famille.",
     "a": "Il vit en clan, avec toute sa famille.",
     "s": [
      "clan"
     ]
    }
   ],
   "autre": {
    "e": "Renard roux",
    "un": "un renard",
    "noms": [
     "Le blaireau",
     "Le renard"
    ],
    "phrase": "Il était dans votre piste : tous deux partagent parfois le même terrier.",
    "cartes": [
     {
      "t": "Une pupille en fente",
      "q": 1,
      "e": "Celle du blaireau est ronde.",
      "s": [
       "pupille"
      ]
     },
     {
      "t": "Un bond sur les campagnols",
      "q": 1,
      "e": "Le blaireau, lui, fouille le sol à l'odorat.",
      "s": [
       "bond"
      ]
     },
     {
      "t": "Une queue touffue",
      "q": 1,
      "e": "Celle du blaireau est courte.",
      "s": [
       "queue"
      ]
     },
     {
      "t": "Une vie en clan",
      "q": 0,
      "e": "Le renard vit plutôt seul.",
      "s": [
       "clan"
      ]
     },
     {
      "t": "Tout l'hiver au ralenti",
      "q": 0,
      "e": "Le renard, lui, reste actif.",
      "s": [
       "hiver"
      ]
     },
     {
      "t": "Une marche à plat sur toute la plante des pieds",
      "q": 0,
      "e": "C'est la façon de marcher du blaireau.",
      "s": [
       "plante"
      ]
     }
    ],
    "s": [
     "partage"
    ],
    "bis": "Il était dans votre piste : tous deux sortent la nuit, dans les mêmes bois."
   }
  },
  {
   "cle": "engoulevent",
   "espece": "Engoulevent d'Europe",
   "maniere": "voix",
   "signe": "Des ailes qui claquent, le soir",
   "indices": [
    {
     "t": "Un soir de juin, sur la lande. La nuit tombe, un oiseau se met à chanter."
    },
    {
     "t": "Un cri bref, puis des ailes qui claquent."
    }
   ],
   "croise": "Alouette lulu",
   "retenir": "Plumage gris-brun marbré, longues ailes pointues, pattes très courtes.",
   "repere": "Sa voix",
   "appris": "Un cri bref, puis des ailes qui claquent.",
   "sujets": [
    "claque"
   ],
   "photo": "Images/engoulevent_d_europe_2.jpg",
   "protection": "Il niche au sol, dans la lande. Le pâturage et la fauche la gardent ouverte.",
   "protectionSujets": [
    "ponte"
   ],
   "paris": [
    {
     "q": "L'engoulevent dort le jour. Comment passe‑t‑il inaperçu ?",
     "v": "Allongé le long d'une branche",
     "f": "Caché dans un trou d'arbre",
     "e": "Couleur d'écorce, il passe pour un simple bout de bois.",
     "a": "Allongé sur sa branche, il passe pour un bout de bois.",
     "s": [
      "branche"
     ],
     "img": "Images/engoulevent_d_europe_2.jpg",
     "apres": "Images/engoulevent_d_europe.jpg"
    },
    {
     "q": "À l'automne, l'engoulevent part pour l'Afrique. Quand se met-il en route ?",
     "v": "Une dizaine de jours après la pleine lune",
     "f": "À n'importe quel moment, sans lien avec la lune",
     "e": "Au clair de lune, il chasse deux fois plus d'insectes et fait le plein d'énergie avant de partir.",
     "a": "Il part en général une dizaine de jours après la pleine lune.",
     "s": [
      "lune",
      "afrique"
     ],
     "img": "Images/engoulevent_d_europe_2.jpg"
    }
   ],
   "pistes": [
    {
     "e": "Fauvette pitchou",
     "n": "Une fauvette pitchou",
     "k": 1,
     "x": "La fauvette pitchou vit surtout le jour."
    },
    {
     "e": "Bouvreuil pivoine",
     "n": "Un bouvreuil",
     "k": 1,
     "x": "Le bouvreuil vit surtout le jour, plutôt dans les bois."
    },
    {
     "e": "Alouette lulu",
     "n": "Une alouette lulu",
     "k": 2,
     "x": "L'alouette lulu chante une douce mélodie. L'engoulevent fait claquer ses ailes.",
     "oui": "Oui : l'alouette lulu chante de jour comme de nuit."
    },
    {
     "e": "Engoulevent d'Europe",
     "n": "Un engoulevent",
     "oui": "Oui : l'engoulevent s'active au crépuscule."
    }
   ],
   "moments": [
    {
     "m": [
      10,
      3
     ],
     "t": "En {mois}, il est en Afrique : il reviendra sur la lande au printemps.",
     "a": "Il passe l'hiver en Afrique.",
     "s": [
      "afrique"
     ]
    },
    {
     "m": [
      5,
      5
     ],
     "t": "En {mois}, il est revenu d'Afrique, où il a passé l'hiver.",
     "a": "Il passe l'hiver en Afrique.",
     "s": [
      "afrique"
     ]
    },
    {
     "m": [
      6,
      7
     ],
     "t": "En {mois}, il niche : un ou deux œufs, posés à même le sol.",
     "a": "Il pond à même le sol, sans faire de nid.",
     "s": [
      "ponte"
     ]
    },
    {
     "m": [
      9,
      9
     ],
     "t": "En {mois}, il s'apprête à partir pour l'Afrique.",
     "a": "Il passe l'hiver en Afrique.",
     "s": [
      "afrique"
     ]
    },
    {
     "t": "À la nuit tombée, il chasse des papillons et des libellules.",
     "a": "Il chasse des papillons et des libellules.",
     "s": [
      "chasse",
      "graines"
     ]
    }
   ],
   "autre": {
    "e": "Alouette lulu",
    "un": "une alouette lulu",
    "noms": [
     "L'engoulevent",
     "L'alouette lulu"
    ],
    "phrase": "Elle était dans votre piste : elle aussi vit dans la lande et peut chanter la nuit.",
    "cartes": [
     {
      "t": "Des sourcils blancs, joints sur la nuque",
      "q": 1,
      "e": "L'engoulevent a le plumage tout marbré.",
      "s": [
       "sourcils"
      ]
     },
     {
      "t": "Des graines au menu",
      "q": 1,
      "e": "L'engoulevent ne mange que des insectes.",
      "s": [
       "graines"
      ]
     },
     {
      "t": "Un nid d'herbes sèches",
      "q": 1,
      "e": "L'engoulevent pond à même le sol.",
      "s": [
       "ponte"
      ]
     },
     {
      "t": "Un bec minuscule, une bouche immense",
      "q": 0,
      "e": "Le bec de l'alouette lulu est droit et pointu.",
      "s": [
       "bouche"
      ]
     },
     {
      "t": "Une griffe en forme de peigne",
      "q": 0,
      "e": "C'est l'un des secrets de l'engoulevent.",
      "s": [
       "peigne"
      ]
     },
     {
      "t": "L'hiver en Afrique",
      "q": 0,
      "e": "L'alouette lulu se voit ici toute l'année.",
      "s": [
       "afrique"
      ]
     }
    ]
   }
  },
  {
   "cle": "salamandre",
   "espece": "Salamandre tachetée",
   "maniere": "trace",
   "signe": "Une larve dans l'eau claire",
   "indices": [
    {
     "t": "Dans l'eau claire du ruisseau, une larve."
    },
    {
     "t": "Quatre pattes, et des branchies en plumeau pour respirer sous l'eau.",
     "img": "Images/salamandre_tachetee_2.jpg"
    }
   ],
   "croise": "Cordulégastre annelé",
   "retenir": "Noire et luisante, à grosses marques jaunes ; un corps trapu, des pattes courtes.",
   "repere": "À reconnaître",
   "appris": "Ses larves : quatre pattes et des branchies en plumeau.",
   "sujets": [
    "larve_pattes"
   ],
   "paris": [
    {
     "q": "Que deviennent les taches jaunes de la salamandre d'une année à l'autre ?",
     "v": "Elles gardent leur dessin, unique pour chacune",
     "f": "Elles changent de place quand elle grandit",
     "e": "Les scientifiques la photographient, puis comparent les dessins d'une année à l'autre.",
     "a": "Le dessin de ses taches jaunes est unique.",
     "s": [
      "dessin"
     ]
    },
    {
     "q": "Les couleurs vives de la salamandre annoncent‑elles un vrai danger ?",
     "v": "Oui : elle peut lancer son poison en fines gouttes",
     "f": "Non : c'est un bluff, elle n'a pas de poison",
     "e": "Le poison sort de glandes placées derrière ses yeux et le long de son dos.",
     "a": "En grand danger, elle peut lancer son poison en fines gouttes.",
     "s": [
      "poison"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Lézard vivipare",
     "n": "Un lézard vivipare",
     "k": 1,
     "x": "Le lézard vivipare n'a pas de larve : ses petits naissent déjà formés."
    },
    {
     "e": "Tristan",
     "n": "Un papillon, le tristan",
     "k": 1,
     "x": "La larve du tristan est une chenille, qui mange des herbes."
    },
    {
     "e": "Cordulégastre annelé",
     "n": "Une libellule, le cordulégastre",
     "k": 2,
     "x": "La larve du cordulégastre, un insecte, a six pattes. Celle de la salamandre, quatre."
    },
    {
     "e": "Salamandre tachetée",
     "n": "Une salamandre"
    }
   ],
   "moments": [
    {
     "m": [
      12,
      2
     ],
     "t": "En {mois}, elle s'abrite sous le bois mort et ralentit jusqu'aux beaux jours.",
     "a": "L'hiver, elle s'abrite sous le bois mort et ralentit.",
     "s": [
      "hiver"
     ]
    },
    {
     "t": "Elle ne pond pas : ses larves naissent déjà formées, dans l'eau.",
     "a": "Elle ne pond pas : ses larves naissent déjà formées.",
     "s": [
      "larve_formee"
     ]
    }
   ],
   "autre": {
    "e": "Cordulégastre annelé",
    "un": "un cordulégastre",
    "noms": [
     "La salamandre",
     "Le cordulégastre"
    ],
    "phrase": "Il était dans votre piste : leurs larves grandissent dans les mêmes ruisseaux.",
    "cartes": [
     {
      "t": "Un corps noir cerclé d'anneaux jaunes",
      "q": 1,
      "e": "La salamandre, elle, a des taches ou des bandes jaunes.",
      "s": [
       "anneaux"
      ]
     },
     {
      "t": "Une larve enfouie dans le sable",
      "q": 1,
      "e": "C'est la larve velue du cordulégastre.",
      "s": [
       "sable"
      ]
     },
     {
      "t": "Une peau nue et lisse",
      "q": 0,
      "e": "Le cordulégastre a une carapace.",
      "s": [
       "peau"
      ]
     },
     {
      "t": "Des limaces et des vers de terre au menu",
      "q": 0,
      "e": "Le cordulégastre mange des mouches, des papillons et des bourdons.",
      "s": [
       "menu"
      ]
     },
     {
      "t": "Des sorties les nuits de pluie",
      "q": 0,
      "e": "Le cordulégastre vole surtout le jour.",
      "s": [
       "pluie"
      ]
     }
    ]
   }
  },
  {
   "cle": "paon",
   "espece": "Petit paon de nuit",
   "maniere": "detail",
   "signe": "De grandes ailes dans la bruyère",
   "indices": [
    {
     "t": "Au printemps, un papillon se pose dans la lande."
    },
    {
     "t": "L'un des deux sent une femelle à près d'un kilomètre. Un détail de la photo le dit.",
     "img": "Images/petit_paon_de_nuit.jpg"
    }
   ],
   "croise": "Damier de la succise",
   "retenir": "Un gros faux œil sur chaque aile, et la pointe des ailes avant rosée.",
   "repere": "À reconnaître",
   "appris": "Des antennes larges comme des plumes.",
   "sujets": [
    "odeur"
   ],
   "protection": "Sa chenille mange la bruyère. Le pâturage et la fauche gardent la lande ouverte.",
   "protectionSujets": [
    "bruyere"
   ],
   "paris": [
    {
     "q": "Quand le mâle et la femelle du petit paon de nuit volent‑ils ?",
     "v": "Lui en plein jour, elle seulement la nuit",
     "f": "Lui et elle seulement la nuit",
     "e": "Le jour, la femelle reste posée dans la végétation basse et attire les mâles.",
     "a": "Le mâle vole en plein jour, la femelle seulement la nuit.",
     "s": [
      "vol"
     ]
    },
    {
     "q": "Comment le cocon du petit paon de nuit le protège‑t‑il ?",
     "v": "On peut en sortir, mais pas y entrer",
     "f": "Il est fermé de toutes parts, sans sortie",
     "e": "Son entrée forme un entonnoir tourné vers l'extérieur.",
     "a": "De son cocon, on peut sortir, mais pas y entrer.",
     "s": [
      "cocon"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Tristan",
     "n": "Un tristan",
     "k": 1,
     "x": "Le tristan vole en été."
    },
    {
     "e": "Petite nymphe au corps de feu",
     "n": "Une petite nymphe au corps de feu",
     "k": 1,
     "x": "La petite nymphe est une cousine des libellules, pas un papillon."
    },
    {
     "e": "Damier de la succise",
     "n": "Un damier de la succise",
     "k": 2,
     "x": "Le damier a des antennes fines, renflées au bout. Celles du petit paon sont larges."
    },
    {
     "e": "Petit paon de nuit",
     "n": "Un petit paon de nuit"
    }
   ],
   "zone": [
    44.0,
    3.0,
    71.0,
    25.0
   ],
   "rond": [
    57.0,
    14.0
   ],
   "qd": "Petit paon de nuit ou damier ?",
   "ratio": 1.507,
   "aides": [
    "Ces ronds sont de faux yeux. Cherchez vers la tête.",
    "Regardez tout en haut du corps, au‑dessus des ailes."
   ],
   "trouve": "Des antennes larges comme des plumes. Celles du damier sont fines, renflées au bout.",
   "moments": [
    {
     "m": [
      4,
      6
     ],
     "t": "En {mois}, le papillon vole sans jamais manger : il n'a pas de bouche.",
     "a": "Le papillon n'a pas de bouche.",
     "s": [
      "bouche"
     ]
    },
    {
     "m": [
      12,
      2
     ],
     "t": "En {mois}, il attend le printemps dans son cocon.",
     "a": "Il passe l'hiver dans un cocon.",
     "s": [
      "cocon_hiver"
     ]
    },
    {
     "t": "Le papillon n'a pas de bouche : seule sa chenille mange.",
     "a": "Le papillon n'a pas de bouche.",
     "s": [
      "bouche"
     ]
    }
   ],
   "autre": {
    "e": "Damier de la succise",
    "un": "un damier de la succise",
    "noms": [
     "Le petit paon",
     "Le damier"
    ],
    "phrase": "Il était dans votre piste : lui aussi vole au printemps, dans la lande.",
    "cartes": [
     {
      "t": "Des chenilles groupées sous une toile de soie",
      "q": 1,
      "e": "Les chenilles du damier vivent en groupe.",
      "s": [
       "toile"
      ]
     },
     {
      "t": "Une trompe pour boire le nectar",
      "q": 1,
      "e": "Le petit paon de nuit n'a pas de bouche.",
      "s": [
       "bouche"
      ]
     },
     {
      "t": "Une chenille noire et épineuse",
      "q": 1,
      "e": "Celle du petit paon est verte, à anneaux noirs.",
      "s": [
       "chenille"
      ]
     },
     {
      "t": "Une chenille qui mange de la bruyère",
      "q": 0,
      "e": "Celle du damier mange surtout la succise, une fleur.",
      "s": [
       "bruyere"
      ]
     },
     {
      "t": "Un gros faux œil sur chaque aile",
      "q": 0,
      "e": "Les ailes du damier sont à carreaux orange et bruns.",
      "s": [
       "oeil"
      ]
     },
     {
      "t": "Une femelle qui ne vole que la nuit",
      "q": 0,
      "e": "Le damier vole au soleil.",
      "s": [
       "vol"
      ]
     }
    ]
   }
  },
  {
   "cle": "calopteryx",
   "espece": "Caloptéryx vierge",
   "maniere": "detail",
   "signe": "Un éclat bleu-vert sur le ruisseau",
   "indices": [
    {
     "t": "Un corps qui brille comme du métal, des ailes repliées au repos."
    },
    {
     "t": "Un seul détail de la photo le dit.",
     "img": "Images/calopteryx_vierge.jpg"
    }
   ],
   "croise": "Caloptéryx éclatant",
   "retenir": "Le mâle a les ailes entièrement bleu‑noir ; la femelle, des ailes brunes avec un point blanc au bout.",
   "repere": "À reconnaître",
   "appris": "Des ailes sombres jusqu'au bout.",
   "sujets": [
    "ailes_sombres"
   ],
   "protection": "Le voir voler est bon signe : il est très sensible à la pollution de l'eau.",
   "protectionSujets": [
    "pollution"
   ],
   "paris": [
    {
     "q": "Comment le mâle caloptéryx montre‑t‑il à la femelle où pondre ?",
     "v": "Il se pose quelques secondes sur l'eau",
     "f": "Il y apporte un petit insecte en cadeau",
     "e": "Il choisit des plantes flottantes de son territoire. La femelle y pondra si l'endroit lui convient.",
     "a": "Pour montrer où pondre, le mâle se pose sur l'eau.",
     "s": [
      "pondre"
     ]
    },
    {
     "q": "Que dit la présence du caloptéryx vierge au bord d'une rivière ?",
     "v": "Que l'eau y est en bon état : il craint la pollution",
     "f": "Que l'eau y est polluée : il s'en accommode",
     "e": "Très sensible à la pollution, il revient dans les rivières redevenues propres.",
     "a": "Il revient dans les rivières redevenues propres.",
     "s": [
      "pollution"
     ]
    }
   ],
   "pistes": [
    {
     "e": "Petite nymphe au corps de feu",
     "n": "Une petite nymphe au corps de feu",
     "k": 1,
     "x": "La petite nymphe a le corps rouge, marqué de noir."
    },
    {
     "e": "Cordulie à corps fin",
     "n": "Une cordulie à corps fin",
     "k": 1,
     "x": "La cordulie brille aussi, mais garde les ailes écartées, à plat."
    },
    {
     "e": "Caloptéryx éclatant",
     "n": "Un caloptéryx éclatant",
     "k": 2,
     "x": "L'éclatant a une bande sombre sur une aile claire. Le vierge, l'aile toute sombre."
    },
    {
     "e": "Caloptéryx vierge",
     "n": "Un caloptéryx vierge"
    }
   ],
   "zone": [
    28.0,
    17.0,
    80.0,
    67.0
   ],
   "rond": [
    60.0,
    42.0
   ],
   "qd": "Caloptéryx vierge ou éclatant ?",
   "ratio": 1.5,
   "aides": [
    "Le corps brille chez les deux. Cherchez ailleurs.",
    "Regardez l'aile, de la base jusqu'au bout."
   ],
   "trouve": "L'aile est sombre jusqu'au bout, sans partie claire.",
   "moments": [
    {
     "m": [
      5,
      9
     ],
     "t": "En {mois}, il vole, pour une cinquantaine de jours seulement.",
     "a": "L'adulte ne vole qu'une cinquantaine de jours.",
     "s": [
      "duree"
     ]
    },
    {
     "m": [
      11,
      3
     ],
     "t": "En {mois}, aucun ne vole : les larves grandissent dans l'eau.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "s": [
      "larve"
     ]
    },
    {
     "t": "Avant de voler, il passe un à deux ans dans l'eau, à l'état de larve.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "s": [
      "larve"
     ]
    }
   ],
   "autre": {
    "e": "Caloptéryx éclatant",
    "un": "un caloptéryx éclatant",
    "noms": [
     "Le vierge",
     "L'éclatant"
    ],
    "phrase": "Il était dans votre piste : son corps brille aussi comme du métal.",
    "cartes": [
     {
      "t": "Il préfère l'ombre",
      "q": 0,
      "e": "L'éclatant aime les rivières ensoleillées.",
      "s": [
       "ombre"
      ]
     },
     {
      "t": "Une femelle aux ailes vert pâle",
      "q": 1,
      "e": "La femelle du vierge a les ailes brunes.",
      "s": [
       "femelle"
      ]
     },
     {
      "t": "Parfois au bord des étangs",
      "q": 1,
      "e": "Le vierge aime les ruisseaux aux eaux fraîches et courantes.",
      "s": [
       "etangs"
      ]
     }
    ]
   }
  }
 ]
};
// Les dessins d'empreinte : largeur du trait de mesure (en % du dessin) et ce qu'il vaut
const RENCONTRE_ECHELLES = {
 "Empreintes/loutre_d_europe.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/chouette_hulotte.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/becasse_des_bois.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/hermine.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/renard_roux.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/cerf_elaphe.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/blaireau_europeen.svg": [
  36.8,
  "5 cm"
 ]
};
// Les liens de la finale en plus de ceux du lieu (86_finale_tissee.js)
const RENCONTRE_LIENS = {
 "Massif armoricain|Monts d'Arrée": [
  {
   "a": "Loutre d'Europe",
   "b": "Truite fario",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La loutre mange souvent la truite.",
   "pieges": [
    "La truite mange les petits de la loutre.",
    "La loutre suit la truite pour trouver des écrevisses."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Mulot sylvestre",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte mange beaucoup de mulots.",
   "pieges": [
    "Le mulot loge dans le même trou d'arbre que la hulotte.",
    "La hulotte et le mulot mangent les mêmes graines."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Belette",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte chasse parfois la belette.",
   "pieges": [
    "La belette et la hulotte partagent le même trou d'arbre.",
    "La belette ramasse les pelotes de la hulotte."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Rat des moissons",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte chasse parfois le rat des moissons.",
   "pieges": [
    "Le rat des moissons niche dans l'arbre de la hulotte.",
    "La hulotte et le rat des moissons mangent les mêmes graines."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Murin de Daubenton",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte chasse parfois le murin.",
   "pieges": [
    "Le murin guide la hulotte dans le noir.",
    "La hulotte et le murin élèvent leurs petits ensemble."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Crossope aquatique",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte chasse parfois la crossope.",
   "pieges": [
    "La crossope nettoie le nid de la hulotte.",
    "La crossope suit la hulotte pour trouver des insectes."
   ]
  },
  {
   "a": "Hibou moyen-duc",
   "b": "Campagnol agreste",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le moyen-duc mange surtout les petits campagnols.",
   "pieges": [
    "Le moyen-duc et le campagnol mangent les mêmes herbes.",
    "Le campagnol loge dans l'ancien nid du moyen-duc."
   ]
  },
  {
   "a": "Hibou moyen-duc",
   "b": "Campagnol souterrain",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le moyen-duc mange surtout les petits campagnols.",
   "pieges": [
    "Le moyen-duc et le campagnol mangent les mêmes herbes.",
    "Le campagnol loge dans l'ancien nid du moyen-duc."
   ]
  },
  {
   "a": "Murin de Daubenton",
   "b": "Les vieux ponts",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où le murin de Daubenton élève‑t‑il ses petits ?",
   "phrase": "Il élève ses petits dans les fissures des vieux ponts.",
   "pieges": [
    "La roselière",
    "La lande"
   ]
  },
  {
   "a": "Hermine",
   "b": "Lapin de garenne",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'hermine mange souvent le lapin de garenne.",
   "pieges": [
    "L'hermine et le lapin se réchauffent dans le même nid.",
    "L'hermine et le lapin mangent la même herbe."
   ]
  },
  {
   "a": "Hermine",
   "b": "Belette",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'hermine chasse parfois la belette.",
   "pieges": [
    "La belette est la femelle de l'hermine.",
    "L'hermine élève les petits de la belette."
   ]
  },
  {
   "a": "Hermine",
   "b": "Bouvreuil pivoine",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'hermine chasse parfois le bouvreuil.",
   "pieges": [
    "Le bouvreuil prévient l'hermine du danger.",
    "L'hermine et le bouvreuil mangent les mêmes graines."
   ]
  },
  {
   "a": "Putois d'Europe",
   "b": "Lapin de garenne",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le putois mange souvent le lapin de garenne.",
   "pieges": [
    "Le lapin creuse un terrier pour le putois.",
    "Le putois et le lapin mangent la même herbe."
   ]
  },
  {
   "a": "Cerf élaphe",
   "b": "Chevreuil",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Ils vivent dans les mêmes forêts.",
   "pieges": [
    "Ils forment un couple, le mâle et la femelle.",
    "Ils s'évitent : l'un vit en forêt, l'autre en montagne."
   ]
  },
  {
   "a": "Blaireau européen",
   "b": "Renard roux",
   "role": "Compagnons",
   "question": "Quel est leur lien ?",
   "phrase": "Ils partagent parfois le même grand terrier.",
   "pieges": [
    "Ils chassent ensemble, en petits groupes.",
    "Ils élèvent leurs petits en commun."
   ]
  },
  {
   "a": "Engoulevent d'Europe",
   "b": "La lande",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où l'engoulevent d'Europe pond-il ses œufs ?",
   "phrase": "Il pond ses œufs au sol, dans la lande.",
   "pieges": [
    "Les gros arbres",
    "La roselière"
   ]
  },
  {
   "a": "Engoulevent d'Europe",
   "b": "Libellule déprimée",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'engoulevent mange des libellules comme celle-ci.",
   "pieges": [
    "L'engoulevent et cette libellule mangent le même nectar.",
    "Cette libellule pond ses œufs dans le nid de l'engoulevent."
   ]
  },
  {
   "a": "Engoulevent d'Europe",
   "b": "Libellule à quatre taches",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'engoulevent mange des libellules comme celle-ci.",
   "pieges": [
    "L'engoulevent et cette libellule mangent le même nectar.",
    "Cette libellule pond ses œufs dans le nid de l'engoulevent."
   ]
  },
  {
   "a": "Pipit des arbres",
   "b": "Criquet ensanglanté",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le pipit mange des criquets comme celui-ci.",
   "pieges": [
    "Ce criquet pond ses œufs dans le nid du pipit.",
    "Le pipit et ce criquet mangent les mêmes herbes."
   ]
  },
  {
   "a": "Pipit des arbres",
   "b": "Criquet des pâtures",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le pipit mange des criquets comme celui-ci.",
   "pieges": [
    "Ce criquet pond ses œufs dans le nid du pipit.",
    "Le pipit et ce criquet mangent les mêmes herbes."
   ]
  },
  {
   "a": "Salamandre tachetée",
   "b": "Les petits ruisseaux",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où la salamandre tachetée dépose‑t‑elle ses larves ?",
   "phrase": "Elle dépose ses larves dans les petits ruisseaux frais.",
   "pieges": [
    "Les arbres morts",
    "La roselière"
   ]
  },
  {
   "a": "Petit paon de nuit",
   "b": "La lande",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où la chenille du petit paon de nuit trouve‑t‑elle de la bruyère à manger ?",
   "phrase": "Sa chenille mange la bruyère de la lande.",
   "pieges": [
    "La roselière",
    "Les prairies humides"
   ]
  },
  {
   "a": "Damier de la succise",
   "b": "Les prairies humides",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où vit la chenille du damier de la succise ?",
   "phrase": "Sa chenille vit sur une fleur des prairies humides.",
   "pieges": [
    "Les gros arbres",
    "La roselière"
   ]
  },
  {
   "a": "Caloptéryx vierge",
   "b": "Caloptéryx éclatant",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Le vierge préfère l'ombre, l'éclatant les rivières ensoleillées.",
   "pieges": [
    "Le vierge vole la nuit, l'éclatant le jour.",
    "Le vierge préfère les étangs, l'éclatant les torrents."
   ]
  },
  {
   "a": "Anax empereur",
   "b": "Libellule déprimée",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'anax mange des libellules comme celle-ci.",
   "pieges": [
    "Cette libellule est le petit de l'anax.",
    "L'anax et cette libellule mangent le même nectar."
   ]
  },
  {
   "a": "Anax empereur",
   "b": "Libellule à quatre taches",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'anax mange des libellules comme celle-ci.",
   "pieges": [
    "Cette libellule est le petit de l'anax.",
    "L'anax et cette libellule mangent le même nectar."
   ]
  }
 ]
};
