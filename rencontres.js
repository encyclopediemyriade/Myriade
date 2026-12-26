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
   "picto": "empreinte",
   "indices": [
    {
     "t": "Cinq doigts en éventail, reliés par une peau fine : une palmure.",
     "ph": 1,
     "img": "Empreintes/loutre_d_europe.svg",
     "sansEchelle": 1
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
   "d": [
    "doigts",
    "peche"
   ],
   "decor": "Images/Paysages/decor_vase.jpg",
   "protection": "La loutre y a survécu quand elle disparaissait d'autres régions.",
   "protectionSujets": [],
   "geste": {
    "g": "voix",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Qu'est-ce qui garde la loutre au chaud dans l'eau ?",
     "v": "Une fourrure qui ne laisse pas passer l'eau",
     "f": "Une épaisse couche de graisse sous la peau",
     "e": "Ses poils s'accrochent comme une fermeture éclair : l'eau n'atteint pas sa peau. Environ 70 000 poils sur la surface d'un ongle.",
     "a": "Ses poils s'accrochent comme une fermeture éclair.",
     "s": [
      "poils"
     ]
    },
    {
     "q": "Quand les petits de la loutre peuvent‑ils naître ?",
     "v": "À n'importe quel mois",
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
     "x": "Le castor, un gros rongeur, mange de l'écorce. La loutre, elle, pêche des poissons."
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
      "t": "Je vis en solitaire.",
      "q": 0,
      "e": "Le castor, lui, vit en famille.",
      "s": [
       "seul"
      ]
     },
     {
      "t": "Ma queue est plate et couverte d'écailles.",
      "q": 1,
      "e": "Celle de la loutre est épaisse et pointue.",
      "s": [
       "queue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je mange de l'écorce.",
      "q": 1,
      "e": "La loutre mange surtout des poissons, des écrevisses et des grenouilles.",
      "s": [
       "ecorce"
      ],
      "d": [
       "ecorce",
       "peche"
      ]
     },
     {
      "t": "Je poursuis les poissons sous l'eau.",
      "q": 0,
      "e": "Le castor, lui, ne mange que des plantes.",
      "s": [
       "peche"
      ]
     }
    ],
    "d": [
     "doigts"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Chez moi, des petits peuvent naître en toute saison.",
     "s": [
      "naissance"
     ]
    },
    {
     "t": "On entre dans mon terrier par l'eau.",
     "s": [
      "gite"
     ]
    }
   ]
  },
  {
   "cle": "hulotte",
   "espece": "Chouette hulotte",
   "maniere": "voix",
   "signe": "Une voix dans la nuit",
   "picto": "voix",
   "indices": [
    {
     "t": "Dans la nuit, des « hou » graves portent loin.",
     "ph": 1
    },
    {
     "t": "Un hululement grave et modulé.",
     "ph": 1
    }
   ],
   "croise": "Hibou moyen-duc",
   "retenir": "Grosse tête toute ronde, et de grands yeux noirs.",
   "repere": "Sa voix",
   "appris": "Un hululement grave, qui ondule.",
   "sujets": [
    "voix",
    "pelote"
   ],
   "d": [
    "voix",
    "pelote"
   ],
   "avecVoix": "Au pied d'un arbre creux, une pelote de poils et de petits os.",
   "decor": "Images/Paysages/decor_voix.jpg",
   "teinte": "nuit",
   "geste": {
    "g": "traces",
    "e": "Bécasse des bois"
   },
   "paris": [
    {
     "q": "La jeune hulotte ne sait pas encore voler. Que fait‑elle ?",
     "v": "Elle quitte le nid et grimpe aux branches",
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
     "x": "L'engoulevent, un oiseau du crépuscule, ne hulule pas : il ronronne."
    },
    {
     "e": "Bécasse des bois",
     "n": "Une bécasse",
     "k": 1,
     "x": "La bécasse, un oiseau des bois, ne hulule pas : elle grogne, puis pousse un cri aigu."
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
      "chant_saison"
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
      "t": "J'ai de grands yeux noirs.",
      "q": 0,
      "e": "Ceux du moyen-duc sont orangés.",
      "s": [
       "yeux"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Deux longues touffes de plumes se dressent sur ma tête.",
      "q": 1,
      "e": "La hulotte a la tête toute ronde.",
      "s": [
       "aigrettes"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je m'installe dans un ancien nid de corneille.",
      "q": 1,
      "e": "La hulotte, elle, préfère un trou d'arbre.",
      "s": [
       "nid"
      ],
      "ph": 1
     },
     {
      "t": "L'hiver, je dors souvent en groupe, dans les mêmes arbres.",
      "q": 1,
      "e": "La hulotte, elle, vit en couple.",
      "s": [
       "dortoir"
      ],
      "d": [
       "dortoir",
       "couple"
      ],
      "ph": 1
     }
    ],
    "d": [
     "voix"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "L'automne et l'hiver, la nuit résonne de mon chant.",
     "s": [
      "chant_saison"
     ],
     "ph": 1
    },
    {
     "t": "Un trou d'arbre me suffit : je ne construis jamais de nid.",
     "s": [
      "nid"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "hermine",
   "espece": "Hermine",
   "maniere": "detail",
   "signe": "Un mouvement dans les herbes",
   "picto": "herbes",
   "indices": [
    {
     "t": "Un corps long et fin, brun dessus, blanc dessous.",
     "ph": 1
    },
    {
     "t": "Un seul détail de la photo le dit.",
     "ph": 1,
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
   "d": [
    "queue_noire",
    "robe"
   ],
   "decor": "Images/Paysages/decor_herbes.jpg",
   "venue": [
    35.0,
    50.0
   ],
   "geste": {
    "g": "traces",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Combien l'hermine mange‑t‑elle chaque jour ?",
     "v": "Jusqu'à la moitié de son poids",
     "f": "À peine un dixième de son poids",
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
     "x": "Le putois, un petit carnivore au masque blanc, a le ventre presque noir."
    },
    {
     "e": "Campagnol amphibie",
     "n": "Un campagnol amphibie",
     "k": 1,
     "x": "Le campagnol amphibie, un rongeur des berges, a le ventre gris."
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
      "t": "Aucun carnivore au monde n'est plus petit que moi.",
      "q": 1,
      "e": "La belette est encore plus petite que l'hermine.",
      "s": [
       "taille"
      ],
      "ph": 1
     },
     {
      "t": "Mes embryons restent en pause environ neuf mois.",
      "q": 0,
      "e": "Rien de tel chez la belette.",
      "s": [
       "pause"
      ],
      "ph": 1
     },
     {
      "t": "Ma queue est la plus courte des deux.",
      "q": 1,
      "e": "Celle de l'hermine est plus longue.",
      "s": [
       "queue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "En France, mon pelage peut blanchir en hiver.",
      "q": 0,
      "e": "Celui de la belette ne blanchit que bien plus au nord.",
      "s": [
       "blanc"
      ],
      "ph": 1
     }
    ],
    "d": [
     "robe"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "L'hiver, ma fourrure devient parfois toute blanche.",
     "s": [
      "blanc"
     ],
     "ph": 1
    },
    {
     "t": "Je loge souvent dans le terrier d'une de mes proies.",
     "s": [
      "logis"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "cerf",
   "espece": "Cerf élaphe",
   "maniere": "silhouette",
   "signe": "Une grande bête dans la lande",
   "picto": "bruyere",
   "indices": [
    {
     "t": "Une bête haute sur pattes.",
     "ph": 1,
     "img": "Images/cerf_elaphe.jpg",
     "cadre": [
      25.0,
      62.5,
      54.0
     ]
    },
    {
     "t": "De grands bois, très ramifiés.",
     "ph": 1,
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
   "d": [
    "bois_forme",
    "allure"
   ],
   "decor": "Images/Paysages/decor_lande.jpg",
   "venue": [
    60.0,
    50.0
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
     "q": "Pour bramer, le cerf déplace son larynx, la boîte de sa voix. Vers où ?",
     "v": "Tout en bas de son cou",
     "f": "Tout en haut de sa gorge",
     "e": "Sa voix devient plus grave : le cerf paraît plus grand, intimide ses rivaux et impressionne les biches.",
     "a": "Pour bramer, il descend la boîte de sa voix en bas du cou.",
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
      "t": "À l'automne, je pousse un grand cri : le brame.",
      "q": 0,
      "e": "Le chevreuil, lui, aboie.",
      "s": [
       "brame"
      ],
      "ph": 1
     },
     {
      "t": "Ma queue ne se voit pas.",
      "q": 1,
      "e": "Celle du cerf est courte, sur une tache claire.",
      "s": [
       "queue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je vis en troupeau.",
      "q": 0,
      "e": "Le chevreuil vit plutôt en petite famille.",
      "s": [
       "troupeau"
      ],
      "ph": 1
     }
    ],
    "d": [
     "allure"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Ma vie se passe en troupeau.",
     "s": [
      "troupeau"
     ],
     "ph": 1
    },
    {
     "t": "À l'automne, ma voix grave tient mes rivaux à distance.",
     "s": [
      "brame",
      "larynx"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "blaireau",
   "espece": "Blaireau européen",
   "maniere": "trace",
   "signe": "De la terre fraîche dans le bois",
   "picto": "terre",
   "indices": [
    {
     "t": "Sur la terre fraîche, une empreinte : cinq doigts et des griffes.",
     "ph": 1,
     "img": "Empreintes/blaireau_europeen.svg",
     "sansEchelle": 1
    },
    {
     "t": "Tout autour, des trous et de gros tas de terre : un seul terrier, immense.",
     "ph": 1
    }
   ],
   "croise": "Putois d'Europe",
   "retenir": "Tête blanche à deux bandes noires, dos gris, ventre et pattes noirs.",
   "repere": "Sa trace",
   "appris": "Cinq doigts et des griffes, près d'un immense terrier.",
   "sujets": [
    "terrier"
   ],
   "d": [
    "terrier",
    "griffes"
   ],
   "decor": "Images/Paysages/decor_bois.jpg",
   "venue": [
    60.0,
    50.0
   ],
   "geste": {
    "g": "voix",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Un renard s'installe dans le terrier du blaireau. Que se passe‑t‑il ?",
     "v": "Ils y vivent parfois ensemble",
     "f": "Le blaireau le chasse dehors",
     "e": "Il le partage parfois aussi avec des lapins. Certains terriers ont une centaine d'entrées.",
     "a": "Il partage parfois son terrier avec des renards ou des lapins.",
     "s": [
      "partage"
     ],
     "d": [
      "partage",
      "terrier"
     ]
    },
    {
     "q": "Où le blaireau fait‑il ses besoins ?",
     "v": "Dans de petits trous creusés exprès",
     "f": "Dans une salle au fond du terrier",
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
     "x": "Le putois, un petit carnivore, vit seul. Le blaireau, en clan, creuse un terrier immense."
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
      "t": "Mes pupilles sont en fente.",
      "q": 1,
      "e": "Celle du blaireau est ronde.",
      "s": [
       "pupille"
      ],
      "ph": 1
     },
     {
      "t": "Je bondis sur les campagnols.",
      "q": 1,
      "e": "Le blaireau, lui, fouille le sol à l'odorat.",
      "s": [
       "bond"
      ],
      "d": [
       "bond",
       "fouille"
      ]
     },
     {
      "t": "Ma queue est touffue.",
      "q": 1,
      "e": "Celle du blaireau est courte.",
      "s": [
       "queue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je vis en clan.",
      "q": 0,
      "e": "Le renard vit plutôt seul.",
      "s": [
       "clan"
      ]
     },
     {
      "t": "Je passe l'hiver au ralenti.",
      "q": 0,
      "e": "Le renard, lui, reste actif.",
      "s": [
       "hiver"
      ]
     },
     {
      "t": "Je marche à plat, sur toute la plante des pieds.",
      "q": 0,
      "e": "C'est la façon de marcher du blaireau.",
      "s": [
       "plante"
      ],
      "ph": 1
     }
    ],
    "d": [
     "partage"
    ],
    "dbis": [
     "nuit"
    ],
    "s": [
     "partage"
    ],
    "bis": "Il était dans votre piste : tous deux sortent la nuit, dans les mêmes bois."
   },
   "halte": [
    {
     "t": "Quand je marche, toute la plante de mes pieds touche le sol.",
     "s": [
      "plante"
     ],
     "ph": 1
    },
    {
     "t": "Toute ma famille vit avec moi : nous formons un clan.",
     "s": [
      "clan"
     ]
    }
   ]
  },
  {
   "cle": "engoulevent",
   "espece": "Engoulevent d'Europe",
   "maniere": "voix",
   "signe": "Des ailes qui claquent, le soir",
   "picto": "soir",
   "indices": [
    {
     "t": "Un soir de juin, sur la lande. La nuit tombe, un oiseau se met à chanter.",
     "ph": 1
    },
    {
     "t": "Un cri bref, puis des ailes qui claquent.",
     "ph": 1
    }
   ],
   "croise": "Alouette lulu",
   "retenir": "Plumage gris-brun marbré, longues ailes pointues, pattes très courtes.",
   "repere": "Sa voix",
   "appris": "Un cri bref, puis des ailes qui claquent.",
   "sujets": [
    "claque"
   ],
   "d": [
    "claque",
    "crepuscule"
   ],
   "decor": "Images/Paysages/decor_soir.jpg",
   "teinte": "soir",
   "photo": "Images/engoulevent_d_europe_2.jpg",
   "photoHaute": "Images/engoulevent_d_europe_2_haut.jpg",
   "protection": "L'engoulevent niche au sol, dans la lande. Le pâturage et la fauche la gardent ouverte.",
   "protectionSujets": [
    "ponte"
   ],
   "paris": [
    {
     "q": "L'engoulevent dort le jour. Comment passe‑t‑il inaperçu ?",
     "v": "Allongé le long d'une branche",
     "f": "Caché au creux d'un vieil arbre",
     "e": "Couleur d'écorce, il passe pour un simple bout de bois.",
     "a": "Allongé sur sa branche, il passe pour un bout de bois.",
     "s": [
      "branche"
     ],
     "img": "Images/engoulevent_d_europe_2.jpg",
     "apres": "Images/engoulevent_d_europe.jpg"
    },
    {
     "q": "À l'automne, l'engoulevent part pour l'Afrique. Quand se met‑il en route ?",
     "v": "Une dizaine de jours après la pleine lune",
     "f": "Une dizaine de jours avant la pleine lune",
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
     "x": "La fauvette pitchou, un petit oiseau des ajoncs, vit surtout le jour."
    },
    {
     "e": "Bouvreuil pivoine",
     "n": "Un bouvreuil",
     "k": 1,
     "x": "Le bouvreuil, un petit oiseau trapu, vit surtout le jour, plutôt dans les bois."
    },
    {
     "e": "Alouette lulu",
     "n": "Une alouette lulu",
     "k": 2,
     "x": "L'alouette lulu chante une douce mélodie. L'engoulevent fait claquer ses ailes.",
     "oui": "Oui : l'alouette lulu, un petit oiseau des landes, chante de jour comme de nuit."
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
      "t": "Mes sourcils blancs se rejoignent sur ma nuque.",
      "q": 1,
      "e": "L'engoulevent a le plumage tout marbré.",
      "s": [
       "sourcils"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je mange des graines.",
      "q": 1,
      "e": "L'engoulevent ne mange que des insectes.",
      "s": [
       "graines"
      ],
      "d": [
       "graines",
       "chasse"
      ],
      "ph": 1
     },
     {
      "t": "Je fais mon nid avec des herbes sèches.",
      "q": 1,
      "e": "L'engoulevent pond à même le sol.",
      "s": [
       "ponte"
      ],
      "ph": 1
     },
     {
      "t": "Mon bec est minuscule, ma bouche immense.",
      "q": 0,
      "e": "Le bec de l'alouette lulu est droit et pointu.",
      "s": [
       "bouche"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "L'une de mes griffes a la forme d'un peigne.",
      "q": 0,
      "e": "C'est l'un des secrets de l'engoulevent.",
      "s": [
       "peigne"
      ],
      "ph": 1
     },
     {
      "t": "Je passe l'hiver en Afrique.",
      "q": 0,
      "e": "L'alouette lulu se voit ici toute l'année.",
      "s": [
       "afrique"
      ],
      "ph": 1
     }
    ],
    "d": [
     "crepuscule"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "L'une de mes griffes est un vrai petit peigne.",
     "s": [
      "peigne"
     ],
     "ph": 1
    },
    {
     "t": "Je passe la mauvaise saison en Afrique.",
     "s": [
      "afrique"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "salamandre",
   "espece": "Salamandre tachetée",
   "maniere": "trace",
   "signe": "Une larve dans l'eau claire",
   "picto": "eau",
   "indices": [
    {
     "t": "Dans l'eau claire du ruisseau, une larve.",
     "ph": 1
    },
    {
     "t": "Quatre pattes, et des branchies en plumeau pour respirer sous l'eau.",
     "ph": 1,
     "img": "Images/salamandre_tachetee_2.jpg",
     "entier": [
      0.0,
      15.6,
      100.0
     ]
    }
   ],
   "croise": "Cordulégastre annelé",
   "retenir": "Noire et luisante, à grosses marques jaunes ; un corps trapu, des pattes courtes.",
   "repere": "À reconnaître",
   "appris": "Ses larves : quatre pattes et des branchies en plumeau.",
   "sujets": [
    "larve_pattes"
   ],
   "d": [
    "larve_pattes",
    "ruisseau"
   ],
   "decor": "Images/Paysages/decor_eau.jpg",
   "paris": [
    {
     "q": "Que deviennent les taches jaunes de la salamandre d'une année à l'autre ?",
     "v": "Elles restent à la même place",
     "f": "Elles changent un peu de place",
     "e": "Leur dessin est unique : les scientifiques la photographient et la reconnaissent d'une année à l'autre.",
     "a": "Le dessin de ses taches jaunes est unique.",
     "s": [
      "dessin"
     ]
    },
    {
     "q": "En grand danger, que peut faire la salamandre de son poison ?",
     "v": "Le lancer en fines gouttes",
     "f": "Le cracher par la bouche",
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
     "x": "Le lézard vivipare, un petit reptile, n'a pas de larve : ses petits naissent déjà formés."
    },
    {
     "e": "Tristan",
     "n": "Un papillon, le tristan",
     "k": 1,
     "x": "Le tristan est un papillon : sa larve est une chenille, qui mange des herbes."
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
      "t": "Des anneaux jaunes cerclent mon corps noir.",
      "q": 1,
      "e": "La salamandre, elle, a des taches ou des bandes jaunes.",
      "s": [
       "anneaux"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Ma larve vit enfouie dans le sable.",
      "q": 1,
      "e": "C'est la larve velue du cordulégastre.",
      "s": [
       "sable"
      ],
      "ph": 1
     },
     {
      "t": "Ma peau est nue et lisse.",
      "q": 0,
      "e": "Le cordulégastre a une carapace.",
      "s": [
       "peau"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je mange des limaces et des vers de terre.",
      "q": 0,
      "e": "Le cordulégastre mange des mouches, des papillons et des bourdons.",
      "s": [
       "menu"
      ],
      "ph": 1
     },
     {
      "t": "Je sors les nuits de pluie.",
      "q": 0,
      "e": "Le cordulégastre vole surtout le jour.",
      "s": [
       "pluie"
      ],
      "ph": 1
     }
    ],
    "d": [
     "ruisseau"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Quand il pleut la nuit, je sors.",
     "s": [
      "pluie"
     ],
     "ph": 1
    },
    {
     "t": "Ni poils, ni plumes : ma peau est nue.",
     "s": [
      "peau"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "paon",
   "espece": "Petit paon de nuit",
   "maniere": "detail",
   "signe": "De grandes ailes dans la bruyère",
   "picto": "aile",
   "indices": [
    {
     "t": "Au printemps, un papillon se pose dans la lande.",
     "ph": 1
    },
    {
     "t": "L'un des deux sent une femelle à près d'un kilomètre. Un détail de la photo le dit.",
     "ph": 1,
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
   "d": [
    "odeur",
    "printemps"
   ],
   "decor": "Images/Paysages/decor_bruyere.jpg",
   "protection": "La chenille du petit paon mange la bruyère. Le pâturage et la fauche gardent la lande ouverte.",
   "protectionSujets": [
    "bruyere"
   ],
   "paris": [
    {
     "q": "Quand le mâle et la femelle du petit paon de nuit volent‑ils ?",
     "v": "Lui en plein jour, elle seulement la nuit",
     "f": "Elle en plein jour, lui seulement la nuit",
     "e": "Le jour, la femelle reste posée dans la végétation basse et attire les mâles.",
     "a": "Le mâle vole en plein jour, la femelle seulement la nuit.",
     "s": [
      "vol"
     ]
    },
    {
     "q": "Le cocon du petit paon de nuit a une ouverture. Pourquoi aucun ennemi n'y entre‑t‑il ?",
     "v": "Elle ne s'ouvre que vers le dehors",
     "f": "Elle est bouchée par de la soie",
     "e": "Son entrée forme un entonnoir tourné vers l'extérieur : le papillon peut sortir, rien ne peut entrer.",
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
     "x": "Le tristan, un papillon brun, vole en été."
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
     "x": "Le damier, un papillon de jour, a des antennes fines. Celles du petit paon sont larges."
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
      "t": "Mes chenilles vivent en groupe, sous une toile de soie.",
      "q": 1,
      "e": "Les chenilles du damier vivent en groupe.",
      "s": [
       "toile"
      ],
      "ph": 1
     },
     {
      "t": "J'ai une trompe pour boire le nectar.",
      "q": 1,
      "e": "Le petit paon de nuit n'a pas de bouche.",
      "s": [
       "bouche"
      ],
      "ph": 1
     },
     {
      "t": "Ma chenille mange de la bruyère.",
      "q": 0,
      "e": "Celle du damier mange surtout la succise, une fleur.",
      "s": [
       "bruyere"
      ],
      "ph": 1
     },
     {
      "t": "Chacune de mes ailes porte un gros faux œil.",
      "q": 0,
      "e": "Les ailes du damier sont à carreaux orange et bruns.",
      "s": [
       "oeil"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Chez moi, la femelle ne vole que la nuit.",
      "q": 0,
      "e": "Le damier vole au soleil.",
      "s": [
       "vol"
      ],
      "ph": 1
     }
    ],
    "d": [
     "printemps"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "J'ai des ailes, mais pas de bouche : je ne mange plus.",
     "s": [
      "bouche"
     ],
     "ph": 1
    },
    {
     "t": "Ma chenille se nourrit de bruyère.",
     "s": [
      "bruyere"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "calopteryx",
   "espece": "Caloptéryx vierge",
   "maniere": "detail",
   "signe": "Un éclat bleu-vert sur le ruisseau",
   "picto": "eclat",
   "indices": [
    {
     "t": "Un corps qui brille comme du métal, des ailes repliées au repos.",
     "ph": 1
    },
    {
     "t": "Un seul détail de la photo le dit.",
     "ph": 1,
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
   "d": [
    "ailes_sombres",
    "metal"
   ],
   "decor": "Images/Paysages/decor_eclat.jpg",
   "venue": [
    30.0,
    50.0
   ],
   "protection": "Voir voler le caloptéryx vierge est bon signe : il est très sensible à la pollution de l'eau.",
   "protectionSujets": [
    "pollution"
   ],
   "paris": [
    {
     "q": "Le mâle caloptéryx choisit où la femelle pourra pondre. Comment le lui montre‑t‑il ?",
     "v": "Il se pose un instant sur l'eau",
     "f": "Il lui offre un insecte en cadeau",
     "e": "Il choisit des plantes flottantes de son territoire. La femelle y pondra si l'endroit lui convient.",
     "a": "Pour montrer où pondre, le mâle se pose sur l'eau.",
     "s": [
      "pondre"
     ]
    },
    {
     "q": "Que dit la présence du caloptéryx vierge au bord d'une rivière ?",
     "v": "Que l'eau y est propre",
     "f": "Que l'eau y est polluée",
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
     "x": "La petite nymphe, une fine demoiselle, a le corps rouge, marqué de noir."
    },
    {
     "e": "Cordulie à corps fin",
     "n": "Une cordulie à corps fin",
     "k": 1,
     "x": "La cordulie, une libellule, brille aussi, mais garde les ailes écartées, à plat."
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
      "t": "Je préfère l'ombre.",
      "q": 0,
      "e": "L'éclatant aime les rivières ensoleillées.",
      "s": [
       "ombre"
      ],
      "ph": 1
     },
     {
      "t": "Chez moi, la femelle a les ailes vert pâle.",
      "q": 1,
      "e": "La femelle du vierge a les ailes brunes.",
      "s": [
       "femelle"
      ],
      "ph": 1
     },
     {
      "t": "Je vis parfois au bord des étangs.",
      "q": 1,
      "e": "Le vierge aime les ruisseaux aux eaux fraîches et courantes.",
      "s": [
       "etangs"
      ],
      "ph": 1
     }
    ],
    "d": [
     "metal"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Avant d'avoir des ailes, je vis un à deux ans dans l'eau.",
     "s": [
      "larve"
     ],
     "ph": 1
    },
    {
     "t": "Mes ailes ne me portent qu'une cinquantaine de jours.",
     "s": [
      "duree"
     ],
     "ph": 1
    }
   ]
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
   "question": "Où l'engoulevent d'Europe pond‑il ses œufs ?",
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
// Les questions du quizz du lieu (87_quizz_lieu.js) : t = thème, f = forme, ok = place de la bonne réponse (le jeu mélange), retour = posée autrement
const RENCONTRE_QUIZZ = {
 "Massif armoricain|Monts d'Arrée": [
  {
   "id": "loutre-table",
   "e": "Loutre d'Europe",
   "t": "table",
   "q": "La truite fario a un chasseur qui la poursuit sous l'eau. Lequel ?",
   "f": "portraits",
   "r": [
    "Loutre d'Europe",
    "Blaireau européen",
    "Hermine"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "La loutre pêche surtout des poissons. Elle mange aussi des écrevisses et des grenouilles.",
   "s": [
    "peche"
   ],
   "retour": {
    "q": "Que fait la loutre quand elle a faim ?",
    "f": "phrases",
    "r": [
     "Elle plonge et poursuit des poissons",
     "Elle guette un poisson sur la berge, sans bouger",
     "Elle ronge l'écorce des arbres de la rive"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_eau.jpg"
   },
   "lien": "Truite fario"
  },
  {
   "id": "loutre-qui",
   "e": "Loutre d'Europe",
   "t": "qui",
   "q": "« On entre dans mon terrier par l'eau. La nuit, je pêche. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Loutre d'Europe",
    "Castor d'Europe",
    "Putois d'Europe"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "teinte": "nuit",
   "x": "C'est la loutre. Le castor entre aussi chez lui par l'eau, mais il ne mange que des plantes.",
   "s": [
    "gite",
    "peche"
   ],
   "retour": {
    "q": "« Je vis en solitaire. Je poursuis mes proies sous l'eau. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Loutre d'Europe",
     "Castor d'Europe",
     "Putois d'Europe"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "loutre-oeil",
   "e": "Loutre d'Europe",
   "t": "oeil",
   "q": "À qui est cette queue ?",
   "f": "photo",
   "r": [
    "Loutre d'Europe",
    "Castor d'Europe",
    "Blaireau européen"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "cadre": [
    62.0,
    62.0,
    36.0
   ],
   "img": "Images/loutre_d_europe.jpg",
   "x": "C'est la queue de la loutre. Celle du castor est plate, celle du blaireau est courte.",
   "s": [
    "queue"
   ],
   "retour": {
    "q": "Comment est la queue de la loutre ?",
    "f": "phrases",
    "r": [
     "Longue, épaisse et pointue",
     "Plate et couverte d'écailles",
     "Courte et touffue"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_eau.jpg",
    "ph": 1
   }
  },
  {
   "id": "hulotte-voix",
   "e": "Chouette hulotte",
   "t": "voix",
   "q": "Qui chante ainsi dans la nuit ?",
   "f": "cri",
   "r": [
    "Chouette hulotte",
    "Hibou moyen-duc",
    "Engoulevent d'Europe"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "teinte": "nuit",
   "ph": 1,
   "cri": "Sons/chouette_hulotte.mp3",
   "x": "C'est la hulotte : son chant grave ondule. Le moyen-duc lance des « hou » espacés.",
   "s": [
    "voix"
   ],
   "retour": {
    "q": "Comment est le chant de la hulotte ?",
    "f": "phrases",
    "r": [
     "Un hululement grave qui ondule",
     "Des « hou » graves, bien espacés",
     "Un ronron qui ne s'arrête jamais"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "teinte": "nuit"
   }
  },
  {
   "id": "hulotte-pluie",
   "e": "Chouette hulotte",
   "t": "pluie",
   "q": "Il neige tout l'hiver. Quelle hulotte supporte le mieux ce temps ?",
   "f": "phrases",
   "r": [
    "La hulotte au plumage gris",
    "La hulotte au plumage brun"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_neige.jpg",
   "ph": 1,
   "x": "C'est ce qu'on observe en Finlande : la grise résiste mieux à la neige. Quand les hivers sont plus doux, la brune augmente.",
   "s": [
    "couleur"
   ],
   "retour": {
    "q": "En Finlande, il neige de moins en moins. Quelles hulottes y sont de plus en plus nombreuses ?",
    "f": "phrases",
    "r": [
     "Celles au plumage brun",
     "Celles au plumage gris"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "hulotte-vf",
   "e": "Chouette hulotte",
   "t": "vf",
   "q": "Une jeune hulotte tombée au sol sait remonter seule dans son arbre.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_bois.jpg",
   "apres": "Images/chouette_hulotte_2.jpg",
   "x": "Elle grimpe avec ses griffes, bien avant de savoir voler. Ses parents continuent de la nourrir.",
   "s": [
    "jeune"
   ],
   "retour": {
    "q": "Une jeune hulotte est tombée au sol. Elle ne vole pas encore. Que fait‑elle ?",
    "f": "phrases",
    "r": [
     "Elle remonte avec ses griffes",
     "Elle attend ses parents au sol",
     "Elle se cache sous les feuilles"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "hermine-saison",
   "e": "Hermine",
   "t": "saison",
   "q": "En quelle saison l'hermine peut‑elle devenir toute blanche ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 3,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "apres": "Images/hermine_2.jpg",
   "x": "L'hiver, son pelage peut blanchir. Seul le bout de sa queue reste noir.",
   "s": [
    "blanc"
   ],
   "retour": {
    "q": "Une hermine toute blanche traverse la lande. Que lui est‑il arrivé ?",
    "f": "phrases",
    "r": [
     "Elle a pris son pelage d'hiver",
     "Elle a pris son pelage d'été",
     "Elle a vieilli : son poil a blanchi"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "ph": 1
   }
  },
  {
   "id": "hermine-touche",
   "e": "Hermine",
   "t": "touche",
   "q": "Hermine ou belette ? Touchez le détail qui le dit.",
   "f": "toucher",
   "decor": "photo",
   "ph": 1,
   "img": "Images/hermine.jpg",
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
   "ratio": 1.461,
   "aide": "La belette est pareille à cet endroit. Essayez ailleurs.",
   "x": "Le bout noir de la queue : c'est une hermine. Celle de la belette n'a pas de noir.",
   "s": [
    "queue_noire"
   ],
   "retour": {
    "q": "Quel détail distingue l'hermine de la belette ?",
    "f": "phrases",
    "r": [
     "Le bout noir de sa queue",
     "Le blanc de son ventre",
     "Le brun de son dos"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg",
    "ph": 1
   }
  },
  {
   "id": "hermine-table",
   "e": "Hermine",
   "t": "table",
   "q": "Qui mange souvent du lapin de garenne ?",
   "f": "portraits",
   "r": [
    "Hermine",
    "Loutre d'Europe",
    "Chouette hulotte"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "L'hermine le chasse souvent. Petite et très active, elle doit beaucoup manger.",
   "s": [
    "lapin"
   ],
   "retour": {
    "q": "Que chasse souvent l'hermine, bien qu'elle soit petite ?",
    "f": "phrases",
    "r": [
     "Des lapins de garenne",
     "Des hérissons",
     "Des jeunes chevreuils"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg"
   },
   "lien": "Lapin de garenne"
  },
  {
   "id": "cerf-voix",
   "e": "Cerf élaphe",
   "t": "voix",
   "q": "À l'automne, ce cri porte loin. Qui le pousse ?",
   "f": "cri",
   "r": [
    "Cerf élaphe",
    "Chevreuil",
    "Sanglier"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "cri": "Sons/cerf_elaphe.mp3",
   "x": "C'est le brame du cerf : il intimide ses rivaux et impressionne les biches. Le chevreuil, lui, aboie.",
   "s": [
    "brame"
   ],
   "retour": {
    "q": "Pourquoi le cerf brame‑t‑il ?",
    "f": "phrases",
    "r": [
     "Pour tenir ses rivaux à distance",
     "Pour prévenir le troupeau d'un danger",
     "Pour rappeler son petit près de lui"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg"
   }
  },
  {
   "id": "cerf-touche",
   "e": "Cerf élaphe",
   "t": "touche",
   "q": "Touchez ce que le cerf perd chaque année.",
   "f": "toucher",
   "decor": "photo",
   "ph": 1,
   "img": "Images/cerf_elaphe.jpg",
   "zone": [
    38.0,
    0.0,
    82.0,
    36.0
   ],
   "rond": [
    48.0,
    18.0
   ],
   "ratio": 1.333,
   "aide": "Cela, il le garde toute sa vie. Essayez ailleurs.",
   "x": "Ses bois tombent chaque année, puis repoussent jusqu'à 2 cm par jour.",
   "s": [
    "repousse"
   ],
   "retour": {
    "q": "Au printemps, les bois du cerf sont courts et couverts de velours. Pourquoi ?",
    "f": "phrases",
    "r": [
     "Ils sont en train de repousser",
     "Ils sont sur le point de tomber",
     "Ils ont rétréci pendant l'hiver"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "cerf-vf",
   "e": "Cerf élaphe",
   "t": "vf",
   "q": "La biche, la femelle du cerf, porte de petits bois.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_bois.jpg",
   "ph": 1,
   "apres": "Images/cerf_elaphe_2.jpg",
   "x": "Seul le mâle porte des bois. Ils tombent chaque année, puis repoussent.",
   "s": [
    "biche"
   ],
   "retour": {
    "q": "Un cerf et une biche se suivent. Comment reconnaître la biche ?",
    "f": "phrases",
    "r": [
     "Elle n'a pas de bois",
     "Elle a des bois plus courts",
     "Elle a des bois sans branches"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "blaireau-oeil",
   "e": "Blaireau européen",
   "t": "oeil",
   "q": "À qui sont ces bandes ?",
   "f": "photo",
   "r": [
    "Blaireau européen",
    "Putois d'Europe",
    "Hibou moyen-duc"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "cadre": [
    24.0,
    29.0,
    24.0
   ],
   "img": "Images/blaireau_europeen.jpg",
   "x": "Une tête blanche à deux bandes noires : c'est le blaireau.",
   "s": [
    "bandes"
   ],
   "retour": {
    "q": "À quoi reconnaît‑on la tête du blaireau ?",
    "f": "phrases",
    "r": [
     "Elle est blanche, à deux bandes noires",
     "Elle est noire, à deux taches blanches",
     "Elle est grise, au museau tout blanc"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "blaireau-vf",
   "e": "Blaireau européen",
   "t": "vf",
   "q": "L'hiver, le blaireau hiberne au fond de son terrier.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_bois.jpg",
   "x": "Il vit au ralenti pendant l'hiver, mais il n'hiberne pas.",
   "s": [
    "hiver"
   ],
   "retour": {
    "q": "Que fait le blaireau quand vient l'hiver ?",
    "f": "phrases",
    "r": [
     "Il vit au ralenti, sans hiberner",
     "Il hiberne jusqu'au printemps",
     "Il reste aussi actif qu'en été"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg"
   }
  },
  {
   "id": "blaireau-jour",
   "e": "Blaireau européen",
   "t": "jour",
   "q": "Il est midi, le soleil brille. Où est le blaireau ?",
   "f": "phrases",
   "r": [
    "Sous terre, dans son terrier",
    "Sur la lande, à chercher des vers",
    "Dans un fourré, roulé en boule"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_soleil.jpg",
   "x": "Le jour, il se repose dans son terrier. Il sort surtout la nuit.",
   "s": [
    "nuit"
   ],
   "retour": {
    "q": "Quand a-t‑on le plus de chances de croiser un blaireau ?",
    "f": "phrases",
    "r": [
     "Après la tombée de la nuit",
     "Au milieu de la matinée",
     "En plein après-midi"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg"
   }
  },
  {
   "id": "engoulevent-voix",
   "e": "Engoulevent d'Europe",
   "t": "voix",
   "q": "Ce bruit monte de la lande, au crépuscule. Qui le fait ?",
   "f": "cri",
   "r": [
    "Engoulevent d'Europe",
    "Chouette hulotte",
    "Alouette lulu"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "teinte": "soir",
   "ph": 1,
   "cri": "Sons/engoulevent_d_europe.mp3",
   "x": "C'est l'engoulevent : il ronronne. La hulotte hulule, l'alouette lulu chante une douce mélodie.",
   "s": [
    "ronron"
   ],
   "retour": {
    "q": "Quelle voix a l'engoulevent ?",
    "f": "phrases",
    "r": [
     "Il ronronne",
     "Il hulule",
     "Il siffle une mélodie"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg",
    "teinte": "soir"
   }
  },
  {
   "id": "engoulevent-jour",
   "e": "Engoulevent d'Europe",
   "t": "jour",
   "q": "Le jour, comment l'engoulevent se pose‑t‑il sur sa branche ?",
   "f": "phrases",
   "r": [
    "Dans le sens de la longueur",
    "En travers, comme un merle",
    "Debout contre le tronc"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_soleil.jpg",
   "apres": "Images/engoulevent_d_europe.jpg",
   "x": "Couleur d'écorce et couché dans le sens de la branche, il passe pour un bout de bois.",
   "s": [
    "branche"
   ],
   "retour": {
    "q": "En plein jour, pour quoi peut‑on prendre un engoulevent posé ?",
    "f": "phrases",
    "r": [
     "Pour un bout de bois",
     "Pour un nid abandonné",
     "Pour une touffe de bruyère"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_soleil.jpg",
    "ph": 1
   }
  },
  {
   "id": "engoulevent-saison",
   "e": "Engoulevent d'Europe",
   "t": "saison",
   "q": "En quelle saison l'engoulevent revient‑il d'Afrique ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Il revient au printemps, pour nicher sur la lande. Il passe l'hiver en Afrique.",
   "s": [
    "afrique"
   ],
   "retour": {
    "q": "En janvier, on ne voit aucun engoulevent sur la lande. Où sont‑ils ?",
    "f": "phrases",
    "r": [
     "En Afrique, jusqu'au printemps",
     "Dans des trous d'arbre, endormis",
     "Au bord de la mer, sur les falaises"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "salamandre-pluie",
   "e": "Salamandre tachetée",
   "t": "pluie",
   "q": "Quel temps la salamandre attend‑elle pour sortir ?",
   "f": "phrases",
   "r": [
    "Une nuit de pluie",
    "Un après-midi de soleil",
    "Une matinée de gel"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_bois.jpg",
   "x": "Elle sort surtout les nuits de pluie. Elle mange des limaces et des vers de terre.",
   "s": [
    "pluie"
   ],
   "retour": {
    "q": "La nuit tombe, il commence à pleuvoir. Que fait la salamandre ?",
    "f": "phrases",
    "r": [
     "Elle sort de son abri",
     "Elle rentre à l'abri",
     "Elle grimpe dans un arbre"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "teinte": "nuit"
   }
  },
  {
   "id": "salamandre-touche",
   "e": "Salamandre tachetée",
   "t": "touche",
   "q": "Un poison sort tout près de l'œil de la salamandre. Touchez l'endroit.",
   "f": "toucher",
   "decor": "photo",
   "ph": 1,
   "img": "Images/salamandre_tachetee.jpg",
   "zone": [
    46.0,
    24.0,
    63.5,
    50.0
   ],
   "rond": [
    58.0,
    38.0
   ],
   "ratio": 1.543,
   "aide": "Ce n'est pas ici. Cherchez entre l'œil et le dos.",
   "x": "Le poison vient de deux grosses glandes, derrière ses yeux. D'autres suivent son dos.",
   "s": [
    "poison"
   ],
   "retour": {
    "q": "Où sont les glandes à poison de la salamandre ?",
    "f": "phrases",
    "r": [
     "Derrière les yeux et le long du dos",
     "Sous le ventre et sous les pattes",
     "Dans la bouche et sur la langue"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "salamandre-vf",
   "e": "Salamandre tachetée",
   "t": "vf",
   "q": "Aucune salamandre n'a exactement les mêmes taches qu'une autre.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_bois.jpg",
   "ph": 1,
   "x": "Son dessin est unique. Les scientifiques la prennent en photo et la reconnaissent d'une année sur l'autre.",
   "s": [
    "dessin"
   ],
   "retour": {
    "q": "Comment les scientifiques reconnaissent‑ils une salamandre d'une année sur l'autre ?",
    "f": "phrases",
    "r": [
     "Au dessin de ses taches",
     "À la longueur de sa queue",
     "À la couleur de ses yeux"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bois.jpg",
    "ph": 1
   }
  },
  {
   "id": "paon-oeil",
   "e": "Petit paon de nuit",
   "t": "oeil",
   "q": "Ce n'est pas un vrai œil : c'est un dessin. Qui le porte ?",
   "f": "photo",
   "r": [
    "Petit paon de nuit",
    "Damier de la succise",
    "Caloptéryx éclatant"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "cadre": [
    16.0,
    29.0,
    22.0
   ],
   "img": "Images/petit_paon_de_nuit.jpg",
   "x": "C'est un faux œil, dessiné sur l'aile du petit paon de nuit.",
   "s": [
    "oeil"
   ],
   "retour": {
    "q": "Combien de faux yeux le petit paon de nuit porte‑t‑il ?",
    "f": "phrases",
    "r": [
     "Quatre : un sur chaque aile",
     "Deux : un sur chaque aile avant",
     "Deux : un sur chaque aile arrière"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg",
    "ph": 1
   }
  },
  {
   "id": "paon-jour",
   "e": "Petit paon de nuit",
   "t": "jour",
   "q": "En plein jour, un petit paon de nuit vole au‑dessus de la bruyère. Qui est-ce ?",
   "f": "phrases",
   "r": [
    "Un mâle",
    "Une femelle"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_bruyere.jpg",
   "x": "Le mâle vole le jour, à la recherche des femelles. Elles restent posées et ne volent que la nuit.",
   "s": [
    "vol"
   ],
   "retour": {
    "q": "Que fait la femelle du petit paon de nuit pendant la journée ?",
    "f": "phrases",
    "r": [
     "Elle reste posée et attire les mâles",
     "Elle vole à la recherche des mâles",
     "Elle s'enferme dans son cocon"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg"
   }
  },
  {
   "id": "paon-table",
   "e": "Petit paon de nuit",
   "t": "table",
   "q": "Un de ces animaux ne mange plus rien une fois adulte. Lequel ?",
   "f": "portraits",
   "r": [
    "Petit paon de nuit",
    "Caloptéryx vierge",
    "Salamandre tachetée"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "Le petit paon de nuit n'a pas de bouche. Seule sa chenille mange, surtout de la bruyère.",
   "s": [
    "bouche"
   ],
   "retour": {
    "q": "Que mange le petit paon de nuit une fois devenu papillon ?",
    "f": "phrases",
    "r": [
     "Rien du tout",
     "Le nectar des fleurs",
     "Les feuilles de bruyère"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_bruyere.jpg"
   }
  },
  {
   "id": "calopteryx-pluie",
   "e": "Caloptéryx vierge",
   "t": "pluie",
   "q": "Où le caloptéryx vierge préfère‑t‑il vivre ?",
   "f": "phrases",
   "r": [
    "Au bord d'un ruisseau ombragé",
    "Au bord d'une rivière ensoleillée",
    "Au bord d'un étang tranquille"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_eau.jpg",
   "x": "Il préfère l'ombre. Le caloptéryx éclatant, lui, aime les rivières ensoleillées.",
   "s": [
    "ombre"
   ],
   "retour": {
    "q": "Deux caloptéryx volent ici. Lequel préfère les ruisseaux ombragés ?",
    "f": "phrases",
    "r": [
     "Le vierge, à l'aile toute sombre",
     "L'éclatant, à l'aile claire marquée d'une bande"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_eau.jpg",
    "ph": 1
   },
   "lien": "Caloptéryx éclatant"
  },
  {
   "id": "calopteryx-qui",
   "e": "Caloptéryx vierge",
   "t": "qui",
   "q": "« Je grandis dans l'eau. Une fois dans les airs, je préfère l'ombre. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Caloptéryx vierge",
    "Caloptéryx éclatant",
    "Salamandre tachetée"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "C'est le caloptéryx vierge. L'éclatant grandit aussi dans l'eau, mais il aime les rivières ensoleillées.",
   "s": [
    "larve",
    "ombre"
   ],
   "retour": {
    "q": "« Je grandis un an ou deux sous l'eau, puis je vole une cinquantaine de jours. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Caloptéryx vierge",
     "Cordulégastre annelé",
     "Petit paon de nuit"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "ph": 1
   }
  },
  {
   "id": "calopteryx-saison",
   "e": "Caloptéryx vierge",
   "t": "saison",
   "q": "En quelle saison voit‑on le plus de caloptéryx vierges voler ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Il vole de mai à septembre, une cinquantaine de jours seulement. L'hiver, les larves grandissent dans l'eau.",
   "s": [
    "duree"
   ],
   "retour": {
    "q": "En plein hiver, où sont les caloptéryx vierges ?",
    "f": "phrases",
    "r": [
     "Dans l'eau, à l'état de larve",
     "Sous l'écorce, les ailes repliées",
     "Dans la mousse, à l'état d'œuf"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "blaireau-qui",
   "e": "Blaireau européen",
   "t": "qui",
   "q": "« Je partage un terrier avec mon clan. La nuit, je cherche des vers. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Blaireau européen",
    "Renard roux",
    "Castor d'Europe"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "teinte": "nuit",
   "x": "C'est le blaireau. Le renard cherche aussi des vers, mais il vit seul. Le castor vit en famille et mange des plantes.",
   "s": [
    "clan",
    "vers"
   ],
   "retour": {
    "q": "« L'hiver, je vis au ralenti. Le reste de l'année, je mange de tout. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Blaireau européen",
     "Renard roux",
     "Salamandre tachetée"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "ph": 1
   }
  },
  {
   "id": "engoulevent-qui",
   "e": "Engoulevent d'Europe",
   "t": "qui",
   "q": "« Mes œufs sont à même le sol, sans nid. L'hiver, je pars en Afrique. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Engoulevent d'Europe",
    "Alouette lulu",
    "Bécasse des bois"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "C'est l'engoulevent. L'alouette lulu et la bécasse nichent aussi au sol, mais elles y préparent un nid.",
   "s": [
    "ponte",
    "afrique"
   ],
   "retour": {
    "q": "« Au crépuscule, je chasse les insectes en vol. À l'automne, je pars vers le sud. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Engoulevent d'Europe",
     "Chouette hulotte",
     "Bécasse des bois"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "teinte": "soir",
    "ph": 1
   }
  },
  {
   "id": "loutre-jour",
   "e": "Loutre d'Europe",
   "t": "jour",
   "q": "Quand la loutre est‑elle la plus active ?",
   "f": "phrases",
   "r": [
    "En pleine nuit",
    "En plein midi",
    "En fin de matinée"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "La loutre sort surtout la nuit : c'est pourquoi on la voit si rarement.",
   "s": [
    "nuit"
   ],
   "retour": {
    "q": "Pourquoi voit‑on si rarement la loutre ?",
    "f": "phrases",
    "r": [
     "Elle sort surtout la nuit",
     "Elle vit surtout sous terre",
     "Elle dort tout l'hiver"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "loutre-pluie",
   "e": "Loutre d'Europe",
   "t": "pluie",
   "q": "Il gèle depuis des jours. Que fait la loutre ?",
   "f": "phrases",
   "r": [
    "Elle reste active",
    "Elle hiberne au terrier",
    "Elle vit au ralenti"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "La loutre n'hiberne pas : elle reste active tout l'hiver.",
   "s": [
    "hiver"
   ],
   "retour": {
    "q": "La loutre hiberne‑t‑elle ?",
    "f": "phrases",
    "r": [
     "Non, elle reste active",
     "Oui, pendant tout l'hiver",
     "Oui, dès qu'il gèle"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "hulotte-table",
   "e": "Chouette hulotte",
   "t": "table",
   "q": "Que chasse surtout la hulotte ?",
   "f": "phrases",
   "r": [
    "Des mulots et des campagnols",
    "Des vers de terre et des limaces",
    "Des graines et des baies"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Elle chasse surtout de petits rongeurs : des mulots et des campagnols.",
   "s": [
    "mulots"
   ],
   "retour": {
    "q": "La hulotte mange‑t‑elle des graines ?",
    "f": "phrases",
    "r": [
     "Non, elle chasse des rongeurs",
     "Oui, surtout pendant l'hiver",
     "Oui, toute l'année"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "hermine-vf",
   "e": "Hermine",
   "t": "vf",
   "q": "L'hermine vit surtout au cœur des forêts.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Elle préfère le bocage, les prairies et les lisières. Elle va rarement en forêt.",
   "s": [
    "habitat"
   ],
   "retour": {
    "q": "Où a-t‑on le plus de chances de croiser une hermine ?",
    "f": "phrases",
    "r": [
     "Au bord d'une prairie",
     "Au cœur d'une forêt",
     "Au sommet d'un arbre"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "cerf-saison",
   "e": "Cerf élaphe",
   "t": "saison",
   "q": "En quelle saison naissent les petits du cerf ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Les faons naissent en mai ou en juin, dans les herbes hautes, le pelage taché de blanc.",
   "s": [
    "faon"
   ],
   "retour": {
    "q": "Un faon du cerf vient de naître. Comment est son pelage ?",
    "f": "phrases",
    "r": [
     "Taché de blanc",
     "Tout roux, sans tache",
     "Gris, comme en hiver"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "ph": 1
   }
  },
  {
   "id": "engoulevent-vf",
   "e": "Engoulevent d'Europe",
   "t": "vf",
   "q": "L'engoulevent a de tout petits yeux.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "ph": 1,
   "x": "Il a de grands yeux, pour voir la nuit.",
   "s": [
    "yeux"
   ],
   "retour": {
    "q": "À quoi servent les grands yeux de l'engoulevent ?",
    "f": "phrases",
    "r": [
     "À voir la nuit",
     "À effrayer ses ennemis",
     "À repérer les graines"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg",
    "ph": 1
   }
  },
  {
   "id": "salamandre-saison",
   "e": "Salamandre tachetée",
   "t": "saison",
   "q": "En quelle saison la salamandre reste‑t‑elle à l'abri, au ralenti ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 3,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "L'hiver, elle se met à l'abri sous le bois mort, jusqu'aux beaux jours.",
   "s": [
    "hiver"
   ],
   "retour": {
    "q": "Où la salamandre passe‑t‑elle l'hiver ?",
    "f": "phrases",
    "r": [
     "Sous le bois mort",
     "Au fond du ruisseau",
     "Dans un trou d'arbre"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "paon-saison",
   "e": "Petit paon de nuit",
   "t": "saison",
   "q": "En quelle saison le petit paon de nuit reste‑t‑il dans son cocon ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 3,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Il passe l'hiver dans son cocon, et en sort au printemps.",
   "s": [
    "cocon_hiver"
   ],
   "retour": {
    "q": "Où le petit paon de nuit passe‑t‑il l'hiver ?",
    "f": "phrases",
    "r": [
     "Dans son cocon",
     "Sous une écorce",
     "Sous les feuilles mortes"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "paon-vf",
   "e": "Petit paon de nuit",
   "t": "vf",
   "q": "Un ennemi peut se glisser dans le cocon du petit paon de nuit.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "L'entrée du cocon est un entonnoir : le papillon en sort, mais rien ne peut y entrer.",
   "s": [
    "cocon"
   ],
   "retour": {
    "q": "Qu'a de particulier l'entrée du cocon du petit paon de nuit ?",
    "f": "phrases",
    "r": [
     "On en sort, on n'y entre pas",
     "Elle se referme chaque nuit",
     "Elle est tournée vers le sol"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "calopteryx-vf",
   "e": "Caloptéryx vierge",
   "t": "vf",
   "q": "Le caloptéryx vierge supporte bien une eau polluée.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Il est très sensible à la pollution. Le voir voler est bon signe pour la rivière.",
   "s": [
    "pollution"
   ],
   "retour": {
    "q": "On revoit des caloptéryx vierges sur une rivière. Qu'est-ce que cela annonce ?",
    "f": "phrases",
    "r": [
     "L'eau est redevenue propre",
     "L'eau s'est réchauffée",
     "Les poissons ont disparu"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  },
  {
   "id": "calopteryx-table",
   "e": "Caloptéryx vierge",
   "t": "table",
   "q": "Que mange le caloptéryx vierge adulte ?",
   "f": "phrases",
   "r": [
    "De petits insectes",
    "Le nectar des fleurs",
    "Des feuilles de roseau"
   ],
   "ok": 0,
   "decor": "Images/Paysages/decor_lieu.jpg",
   "x": "Il chasse de petits insectes volants. Sa larve, dans l'eau, mange d'autres larves d'insectes.",
   "s": [
    "menu"
   ],
   "retour": {
    "q": "Que mange la larve du caloptéryx vierge, sous l'eau ?",
    "f": "phrases",
    "r": [
     "Des larves d'insectes",
     "Des algues",
     "Des œufs de poisson"
    ],
    "ok": 0,
    "decor": "Images/Paysages/decor_lieu.jpg"
   }
  }
 ]
};
// L'espèce rare du lieu (88_rare_nommee.js) : la bonne réponse est toujours la première, le jeu mélange
const RENCONTRE_RARES = {
 "Vipère péliade": {
  "g": "f",
  "groupe": "soleil",
  "notes": [
   "Je me chauffais là, au soleil.",
   "Je dors de novembre à février.",
   "Mes petits naissent déjà formés, de quatre à dix à la fois.",
   "Un zigzag sombre court sur mon dos, et je vis jusqu'au cercle polaire."
  ],
  "titres": [
   "Au soleil",
   "Mon hiver",
   "Mes petits",
   "Mon dos",
   "Le détail"
  ],
  "annonce": {
   "img": "Images/Paysages/element_lande.jpg",
   "x": 60.0,
   "y": 100.0,
   "k": 1.25
  },
  "moments": [
   "Dans la lande",
   "À bonne distance"
  ],
  "vues": [
   {
    "img": "Images/Paysages/paysage_lande_bruyere_1.jpg",
    "x": 50.0,
    "y": 100.0,
    "k": 1.0
   },
   {
    "img": "Images/Paysages/element_lande.jpg",
    "x": 100.0,
    "y": 92.0,
    "k": 1.9
   }
  ],
  "detail": {
   "img": "Images/vipere_peliade.jpg",
   "q": "Mes écailles, dans vos jumelles. Qui suis-je ?",
   "alt": "Des écailles brunes, marquées d'une fine arête",
   "cadre": [
    14.0,
    59.0,
    38.0
   ],
   "ratio": 1.5023
  },
  "proches": [
   {
    "e": "Vipère aspic",
    "x": "Des barres en travers du dos, pas un zigzag."
   },
   {
    "e": "Coronelle lisse",
    "x": "Ses écailles sont lisses, sans arête."
   },
   {
    "e": "Couleuvre helvétique",
    "x": "Un collier clair entoure son cou."
   },
   {
    "e": "Couleuvre vipérine",
    "x": "Un zigzag aussi, mais ses petits sortent d'œufs."
   }
  ],
  "vient": "En France, elle vit surtout au nord-ouest et dans le Massif central.",
  "pourquoi": {
   "q": "Pourquoi est‑elle si rare ?",
   "r": [
    "Elle perd peu à peu ses landes",
    "Elle ne supporte pas le froid",
    "Elle ne trouve plus à manger"
   ],
   "x": [
    "",
    "Elle vit jusqu'au cercle polaire.",
    "Campagnols, lézards, grenouilles : elle a de quoi manger."
   ],
   "e": "Landes et tourbières reculent : l'agriculture les coupe en morceaux."
  },
  "aide": [
   "Des landes et des tourbières entretenues.",
   "Des haies et des lisières gardées."
  ]
 }
};
// Le site remarquable, « Pourquoi ici ? » (89_site_pourquoi.js), par territoire : la bonne réponse est la première ; part : les places des animaux qui s'envolent
const SITES_POURQUOI = {
 "Massif armoricain": {
  "site": "Cap Fréhel",
  "nom": "le cap Fréhel",
  "pos": [
   45.0,
   50.0
  ],
  "arrivee": "Au printemps, cette falaise se couvre d'oiseaux de mer.",
  "q": "Pourquoi les oiseaux de mer nichent‑ils ici ?",
  "r": [
   "Une falaise à pic et du poisson",
   "Une falaise à pic et du soleil",
   "Une lande calme et du poisson"
  ],
  "raisons": [
   "",
   "Le soleil ne nourrit pas les petits.",
   "Sur une lande, un renard atteint les nids."
  ],
  "reponse": "Une falaise à pic, juste au‑dessus du poisson. L'un sans l'autre ne suffit pas.",
  "protege": "Une lande restaurée depuis 2017, et plus de voitures jusqu'au phare.",
  "animaux": [
   {
    "e": "Guillemot de Troïl",
    "img": "Images/guillemot_de_troil_2.jpg",
    "pos": [
     14.0,
     50.0
    ],
    "rond": [
     15.0,
     23.0,
     22.0
    ],
    "place": [
     35.0,
     41.0
    ],
    "phrase": "Il pose son œuf sur la roche nue, et plonge pour pêcher.",
    "trouve": "des corniches",
    "s": "Il pose son œuf sur la roche nue, au‑dessus du vide.",
    "q": "Pourquoi l'œuf ne roule‑t‑il pas ?",
    "r": [
     "Il a la forme d'une poire",
     "Il est collé à la roche",
     "Son poids le tient en place"
    ],
    "x": "Pointu d'un côté, l'œuf reste stable, même sur une corniche étroite.",
    "champ": [
     0.0,
     58.0
    ]
   },
   {
    "e": "Mouette tridactyle",
    "img": "Images/mouette_tridactyle_2.jpg",
    "pos": [
     96.0,
     40.0
    ],
    "rond": [
     71.0,
     21.0,
     23.0
    ],
    "place": [
     46.0,
     41.0
    ],
    "phrase": "Elle colle son nid sur les corniches.",
    "trouve": "une paroi à pic",
    "s": "Elle colle son nid sur un rebord minuscule.",
    "q": "Qu'y gagne‑t‑elle ?",
    "r": [
     "Ses ennemis ne l'atteignent pas",
     "Elle surveille mieux la mer",
     "Elle a du soleil tout le jour"
    ],
    "x": "Peu de prédateurs arrivent jusqu'à une corniche aussi étroite.",
    "champ": [
     41.7,
     100.0
    ]
   },
   {
    "e": "Pingouin torda",
    "img": "Images/pingouin_torda.jpg",
    "pos": [
     50.0,
     8.0
    ],
    "rond": [
     33.0,
     9.0,
     35.0
    ],
    "place": [
     57.0,
     41.0
    ],
    "phrase": "Ses ailes courtes lui servent de rames sous l'eau.",
    "trouve": "du poisson, juste en bas",
    "s": "Ses ailes sont bien courtes.",
    "q": "Où sont‑elles les plus utiles ?",
    "r": [
     "Sous l'eau",
     "Dans le vent",
     "Sur la roche"
    ],
    "x": "Ses ailes courtes lui servent de rames, pour suivre les poissons.",
    "champ": [
     27.0,
     87.0
    ]
   },
   {
    "e": "Fauvette pitchou",
    "img": "Images/fauvette_pitchou.jpg",
    "pos": [
     66.0,
     42.0
    ],
    "rond": [
     48.0,
     20.0,
     33.0
    ],
    "place": [
     44.0,
     22.0
    ],
    "phrase": "Elle vit toute l'année en haut, dans les ajoncs.",
    "trouve": "des landes à ajoncs"
   }
  ],
  "etsi": [
   {
    "t": "la falaise était en pente douce ?",
    "part": [
     0,
     1,
     2
    ],
    "titre": "Les oiseaux de mer s'en vont.",
    "x": "Un renard monterait jusqu'aux nids. La fauvette, elle, n'a rien remarqué."
   },
   {
    "t": "le poisson disparaissait ?",
    "part": [
     0,
     1,
     2
    ],
    "titre": "Plus un seul oiseau de mer.",
    "x": "La falaise ne suffit pas : que donner aux petits ? La fauvette reste, elle mange des insectes."
   },
   {
    "t": "on marchait partout, là-haut ?",
    "part": [
     3
    ],
    "titre": "C'est vraiment arrivé.",
    "x": "La lande de la pointe a été piétinée. Sans ajoncs ni bruyère, la fauvette n'a plus où nicher. On restaure la lande depuis 2017, et les voitures ne montent plus jusqu'au phare.",
    "arrive": 1
   }
  ]
 }
};
