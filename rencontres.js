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
     "e": "Les jeunes loutres restent ensuite près d'un an avec leur mère, qui leur apprend à pêcher.",
     "a": "Ses petits peuvent naître à n'importe quel mois de l'année.",
     "s": [
      "naissance"
     ]
    }
   ],
   "questions": [
    {
     "q": "À quoi servent les crottes que la loutre laisse sur son passage ?",
     "v": "De messages pour les autres loutres",
     "f": "De repères pour retrouver son gîte",
     "e": "Les loutres lisent dans ces crottes qui est passé par là. Leur odeur surprend : on la compare au miel ou au thé au jasmin.",
     "a": "Ses crottes servent de messages aux autres.",
     "s": [
      "epreintes"
     ]
    },
    {
     "q": "Par où la loutre entre‑t‑elle dans son terrier ?",
     "v": "Par une entrée cachée sous l'eau",
     "f": "Par un trou en haut de la berge",
     "e": "Le terrier de la loutre est creusé sous la berge : son entrée s'ouvre sous la surface.",
     "a": "On entre dans son terrier par l'eau.",
     "s": [
      "gite"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "60 à 80 cm, sans la queue",
     "c": "à peu près un bras d'adulte"
    },
    "poids": {
     "v": "5 à 12 kg",
     "c": "d'un gros chat à un petit chien"
    },
    "regime": {
     "v": "Poissons surtout",
     "c": "et aussi écrevisses et grenouilles",
     "s": [
      "peche"
     ]
    },
    "ou": {
     "v": "Rivières, lacs et étangs",
     "c": "toute l'année, surtout la nuit",
     "sc": [
      "nuit"
     ]
    }
   },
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
      "e": "La queue de la loutre est épaisse et pointue.",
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
   "duo": [
    50.0,
    15.0
   ],
   "geste": {
    "g": "traces",
    "e": "Bécasse des bois"
   },
   "paris": [
    {
     "q": "La jeune hulotte ne sait pas encore voler. Que fait‑elle ?",
     "v": "Elle quitte le nid et grimpe aux branches",
     "f": "Elle reste au nid jusqu'à savoir bien voler",
     "e": "Si la jeune hulotte tombe au sol, elle remonte à l'arbre avec ses griffes. Ses parents continuent de la nourrir.",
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
   "questions": [
    {
     "q": "Où la hulotte pond‑elle ses œufs ?",
     "v": "Dans un trou d'arbre, sans rien bâtir",
     "f": "Dans un nid de branches qu'elle bâtit",
     "e": "La hulotte ne construit jamais de nid. Le trou qu'elle choisit a parfois été creusé par un pic noir.",
     "a": "Elle ne construit jamais de nid.",
     "s": [
      "nid"
     ]
    },
    {
     "q": "Comment la hulotte surprend‑elle ses proies, la nuit ?",
     "v": "Elle vole sans aucun bruit",
     "f": "Elle plonge à toute vitesse",
     "e": "La hulotte entend aussi très bien : son ouïe très fine l'aide à repérer ses proies dans le noir.",
     "a": "Elle vole sans bruit.",
     "s": [
      "vol_silencieux"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "37 à 43 cm, du bec à la queue",
     "c": "à peu près du coude au bout des doigts"
    },
    "poids": {
     "v": "335 à 600 g",
     "c": "deux à trois pommes"
    },
    "regime": {
     "v": "Mulots, campagnols",
     "c": "et aussi des oiseaux",
     "s": [
      "mulots"
     ]
    },
    "ou": {
     "v": "Forêts, parcs, vieux arbres",
     "c": "toute l'année, la nuit"
    }
   },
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
      "e": "Les yeux du moyen-duc sont orangés.",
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
    "duo": [
     50.0,
     10.0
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
     "e": "Chaque jour, entre un quart et la moitié de son poids : petite et très active, l'hermine perd vite sa chaleur.",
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
     "e": "Ensuite seulement, les embryons commencent vraiment à se développer.",
     "a": "Ses embryons peuvent rester en pause environ neuf mois.",
     "s": [
      "pause"
     ]
    }
   ],
   "questions": [
    {
     "q": "En hiver, la neige couvre parfois le sol. Comment l'hermine chasse‑t‑elle alors ?",
     "v": "Elle suit les campagnols sous la neige",
     "f": "Elle guette les oiseaux sur la neige",
     "e": "Fine et allongée, l'hermine se glisse dans les galeries des rongeurs, jusque sous la neige. Elle reste active tout l'hiver.",
     "a": "Elle chasse les campagnols jusque sous la neige.",
     "s": [
      "neige"
     ]
    },
    {
     "q": "Où l'hermine loge‑t‑elle souvent ?",
     "v": "Dans le terrier d'une de ses proies",
     "f": "Dans un nid d'herbes, sous une haie",
     "e": "L'hermine a le corps assez fin pour entrer dans le terrier d'un campagnol : elle y chasse, puis s'y installe.",
     "a": "Elle loge souvent dans le terrier d'une de ses proies.",
     "s": [
      "logis"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "21 à 37 cm, sans la queue",
     "c": "à peu près une règle d'écolier"
    },
    "poids": {
     "v": "85 à 320 g",
     "c": "pas plus que deux pommes"
    },
    "regime": {
     "v": "Campagnols, souris",
     "s": [
      "neige"
     ]
    },
    "ou": {
     "v": "Haies et prairies",
     "c": "toute l'année, jour et nuit",
     "s": [
      "habitat"
     ]
    }
   },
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
   "px": 900,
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
      "e": "Les embryons de la belette, eux, grandissent sans pause.",
      "s": [
       "pause"
      ],
      "ph": 1
     },
     {
      "t": "Ma queue est la plus courte des deux.",
      "q": 1,
      "e": "La queue de l'hermine est plus longue.",
      "s": [
       "queue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "En France, mon pelage peut blanchir en hiver.",
      "q": 0,
      "e": "Le pelage de la belette ne blanchit que bien plus au nord.",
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
      27.0,
      58.0,
      31.5
     ],
     "gros": "Images/grand/cerf_elaphe.jpg"
    },
    {
     "t": "De grands bois, très ramifiés.",
     "ph": 1,
     "img": "Images/cerf_elaphe.jpg",
     "cadre": [
      43.0,
      0.0,
      34.0
     ],
     "gros": "Images/grand/cerf_elaphe.jpg"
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
   "duo": [
    50.0,
    0.0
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
     "e": "Au printemps et en été, les bois poussent jusqu'à 2 cm par jour, sous une peau qui les nourrit : le velours.",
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
   "questions": [
    {
     "q": "Combien de temps la biche, la femelle du cerf, porte‑t‑elle son petit ?",
     "v": "Environ huit mois",
     "f": "Environ trois mois",
     "e": "La biche du cerf ne porte qu'un seul petit à la fois. Il naît en mai ou en juin.",
     "a": "La femelle porte son petit pendant huit mois.",
     "s": [
      "gestation"
     ],
     "d": [
      "gestation",
      "faon"
     ]
    },
    {
     "q": "À sa naissance, comment est le pelage du petit du cerf ?",
     "v": "Brun, taché de blanc",
     "f": "Brun uni, sans tache",
     "e": "Le petit du cerf s'appelle un faon. Il naît en mai ou en juin, dans les herbes hautes.",
     "a": "Ses petits naissent dans les herbes hautes, tachés de blanc.",
     "s": [
      "faon"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "110 à 150 cm à l'épaule",
     "c": "la taille d'un écolier"
    },
    "poids": {
     "v": "67 à 250 kg",
     "c": "le poids d'une à trois personnes"
    },
    "regime": {
     "v": "Herbes, feuilles"
    },
    "ou": {
     "v": "Forêts et leurs abords",
     "c": "toute l'année, surtout la nuit"
    }
   },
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
      "e": "La queue du cerf est courte, sur une tache claire.",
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
     "e": "Le blaireau partage parfois aussi son terrier avec des lapins. Certains terriers ont une centaine d'entrées.",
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
     "e": "Très propre, le blaireau change aussi souvent sa litière. Ces trous servent de messages odorants pour son clan.",
     "a": "Il creuse de petits trous exprès pour y faire ses besoins.",
     "s": [
      "latrines"
     ]
    }
   ],
   "questions": [
    {
     "q": "Qu'a de particulier la mâchoire du blaireau ?",
     "v": "Elle est verrouillée dans le crâne",
     "f": "Elle se déboîte très facilement",
     "e": "Ce verrou rend la morsure du blaireau très solide : sa mâchoire peut broyer la plupart des os.",
     "a": "Sa mâchoire, verrouillée dans le crâne, ne se déboîte presque pas.",
     "s": [
      "machoire"
     ]
    },
    {
     "q": "Quand naissent les petits du blaireau ?",
     "v": "À la fin de l'hiver",
     "f": "Au début de l'été",
     "e": "Les petits du blaireau naissent en février ou en mars, au fond du terrier. Ils sont de deux à sept.",
     "a": "Ses petits naissent à la fin de l'hiver.",
     "s": [
      "petits"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "70 à 87 cm, sans la queue",
     "c": "à peu près la largeur d'une porte"
    },
    "poids": {
     "v": "8 à 17 kg",
     "c": "un à deux packs d'eau"
    },
    "regime": {
     "v": "Vers de terre, insectes",
     "c": "et aussi des fruits : il mange de tout",
     "s": [
      "vers",
      "bond"
     ]
    },
    "ou": {
     "v": "Forêts, haies et lisières",
     "c": "toute l'année, la nuit",
     "sc": [
      "nuit"
     ]
    }
   },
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
      "e": "La pupille du blaireau est ronde.",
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
      "e": "La queue du blaireau est courte.",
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
      "e": "Le blaireau pose tout le pied au sol, talon compris.",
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
     "e": "Couleur d'écorce, l'engoulevent passe pour un simple bout de bois.",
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
     "e": "Au clair de lune, l'engoulevent chasse deux fois plus d'insectes et fait le plein d'énergie avant de partir.",
     "a": "Il part en général une dizaine de jours après la pleine lune.",
     "s": [
      "lune",
      "afrique"
     ],
     "img": "Images/engoulevent_d_europe_2.jpg"
    }
   ],
   "questions": [
    {
     "q": "La femelle de l'engoulevent pond parfois une seconde fois. Qui s'occupe des premiers petits ?",
     "v": "Le mâle, tout seul",
     "f": "Les deux parents",
     "e": "Ce partage permet au couple d'engoulevents d'élever deux nichées dans la même saison.",
     "a": "Quand la femelle pond à nouveau, le mâle élève seul les premiers petits.",
     "s": [
      "relais"
     ]
    },
    {
     "q": "Autrefois, de quoi accusait‑on l'engoulevent ?",
     "v": "De téter les chèvres la nuit",
     "f": "De voler les œufs des poules",
     "e": "L'engoulevent volait près des troupeaux pour une tout autre raison : les insectes. Son surnom est resté : « tète-chèvre ».",
     "a": "On l'accusait autrefois de téter les chèvres.",
     "s": [
      "tete_chevre"
     ],
     "d": [
      "tete_chevre",
      "chasse"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "25 à 28 cm, du bec à la queue",
     "c": "un peu moins qu'une règle d'écolier"
    },
    "poids": {
     "v": "51 à 101 g",
     "c": "d'un œuf à une tablette de chocolat"
    },
    "regime": {
     "v": "Papillons de nuit, coléoptères",
     "c": "et d'autres insectes",
     "s": [
      "chasse"
     ]
    },
    "ou": {
     "v": "Landes et clairières",
     "c": "de mai à septembre, au crépuscule et la nuit",
     "sc": [
      "crepuscule",
      "afrique"
     ]
    }
   },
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
      "e": "Ce peigne est l'un des secrets de l'engoulevent.",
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
     "cadre": [
      31.0,
      0.0,
      66.6
     ],
     "gros": "Images/grand/salamandre_tachetee_2.jpg"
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
     "e": "Le dessin des taches est unique : les scientifiques photographient la salamandre et la reconnaissent d'une année à l'autre.",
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
   "questions": [
    {
     "q": "On croyait autrefois que la salamandre résistait au feu. D'où vient cette idée ?",
     "v": "Elle sortait du bois jeté au feu",
     "f": "Elle se chauffait près des braises",
     "e": "Cachée dans le bois, la salamandre s'échappait sans doute quand on le jetait dans la cheminée.",
     "a": "On la croyait capable de résister au feu.",
     "s": [
      "feu"
     ]
    },
    {
     "q": "La salamandre pond‑elle des œufs ?",
     "v": "Non : ses larves naissent déjà formées",
     "f": "Oui : de longs chapelets dans l'eau",
     "e": "La femelle de la salamandre entre dans une source ou un ruisseau, et y dépose ses larves.",
     "a": "Elle ne pond pas : ses larves naissent déjà formées.",
     "s": [
      "larve_formee"
     ],
     "d": [
      "larve_formee",
      "ruisseau"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "15 à 25 cm, queue comprise",
     "c": "d'un stylo à un pied d'adulte"
    },
    "poids": {
     "v": "environ 40 g",
     "c": "moins qu'un œuf"
    },
    "regime": {
     "v": "Limaces, vers de terre",
     "c": "et aussi insectes et araignées",
     "s": [
      "menu"
     ]
    },
    "ou": {
     "v": "Forêts humides, près des ruisseaux",
     "c": "du printemps à l'automne, les nuits de pluie",
     "s": [
      "ruisseau"
     ],
     "sc": [
      "pluie"
     ]
    }
   },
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
      "e": "La larve velue du cordulégastre se cache dans le sable.",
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
     "e": "L'entrée du cocon forme un entonnoir tourné vers l'extérieur : le papillon peut sortir, rien ne peut entrer.",
     "a": "De son cocon, on peut sortir, mais pas y entrer.",
     "s": [
      "cocon"
     ]
    }
   ],
   "questions": [
    {
     "q": "Que mange la chenille du petit paon de nuit ?",
     "v": "Des feuilles de bruyère",
     "f": "Du bois mort, très tendre",
     "e": "La chenille du petit paon de nuit vit sur la lande. Elle mange aussi des feuilles de ronce ou de prunellier.",
     "a": "Sa chenille mange de la bruyère.",
     "s": [
      "bruyere"
     ]
    },
    {
     "q": "Devenu papillon, de quoi le petit paon de nuit se nourrit‑il ?",
     "v": "Rien : il n'a pas de bouche",
     "f": "Du nectar, avec sa trompe",
     "e": "Seule la chenille du petit paon de nuit se nourrit. Le papillon vole au printemps, d'avril à juin.",
     "a": "Le papillon n'a pas de bouche.",
     "s": [
      "bouche"
     ],
     "d": [
      "bouche",
      "printemps"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "4,8 à 8 cm, ailes ouvertes",
     "c": "pas plus large qu'une carte bancaire"
    },
    "regime": {
     "v": "Feuilles de bruyère, de ronce",
     "c": "pour la chenille",
     "s": [
      "bruyere"
     ],
     "sc": [
      "bouche"
     ]
    },
    "ou": {
     "v": "Landes et coteaux secs",
     "c": "d'avril à juin",
     "s": [
      "printemps"
     ],
     "sc": [
      "printemps"
     ]
    }
   },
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
   "px": 1920,
   "gros": "Images/grand/petit_paon_de_nuit.jpg",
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
      "e": "La chenille du damier mange surtout la succise, une fleur.",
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
     "e": "Le mâle choisit des plantes flottantes de son territoire. La femelle y pondra si l'endroit lui convient.",
     "a": "Pour montrer où pondre, le mâle se pose sur l'eau.",
     "s": [
      "pondre"
     ]
    },
    {
     "q": "Que dit la présence du caloptéryx vierge au bord d'une rivière ?",
     "v": "Que l'eau y est propre",
     "f": "Que l'eau y est polluée",
     "e": "Très sensible à la pollution, le caloptéryx vierge revient dans les rivières redevenues propres.",
     "a": "Il revient dans les rivières redevenues propres.",
     "s": [
      "pollution"
     ]
    }
   ],
   "questions": [
    {
     "q": "Que laisse le caloptéryx vierge, accroché aux plantes de la berge ?",
     "v": "L'enveloppe vide de sa larve",
     "f": "Un cocon de soie bien fermé",
     "e": "La larve du caloptéryx vierge grandit un à deux ans dans l'eau. Elle en sort, quitte sa vieille peau, et s'envole.",
     "a": "Sa larve laisse son enveloppe vide sur une plante de la berge.",
     "s": [
      "exuvie"
     ],
     "d": [
      "exuvie",
      "larve"
     ]
    },
    {
     "q": "Une fois adulte, combien de temps le caloptéryx vierge vole‑t‑il ?",
     "v": "Une cinquantaine de jours",
     "f": "Deux années, parfois trois",
     "e": "On voit voler des caloptéryx vierges de mai à septembre, mais chaque adulte ne vit que quelques semaines.",
     "a": "L'adulte ne vole qu'une cinquantaine de jours.",
     "s": [
      "duree"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "4,9 à 5,4 cm de long",
     "c": "à peu près un petit doigt"
    },
    "regime": {
     "v": "Petits insectes volants",
     "s": [
      "menu"
     ]
    },
    "ou": {
     "v": "Ruisseaux ombragés, à l'eau fraîche",
     "c": "de fin avril à fin septembre, le jour",
     "s": [
      "ombre",
      "etangs"
     ],
     "sc": [
      "duree"
     ]
    }
   },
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
   "px": 1920,
   "gros": "Images/grand/calopteryx_vierge.jpg",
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
 ],
 "Massif armoricain|Baie du Mont-Saint-Michel": [
  {
   "cle": "milan",
   "espece": "Milan noir",
   "maniere": "silhouette",
   "signe": "De grandes ailes sur le fleuve",
   "picto": "aile",
   "indices": [
    {
     "t": "Un grand oiseau tout sombre, les ailes ouvertes.",
     "ph": 1,
     "img": "Images/milan_noir_2.jpg",
     "cadre": [
      28.0,
      14.0,
      37.2
     ]
    },
    {
     "t": "Au bout du corps, une queue un peu creusée en son milieu.",
     "ph": 1,
     "img": "Images/milan_noir_2.jpg",
     "cadre": [
      16.0,
      34.0,
      37.2
     ]
    }
   ],
   "croise": "Corbeau freux",
   "retenir": "Plumage brun sombre, tête grisâtre striée, queue à peine échancrée, pattes jaunes.",
   "repere": "Son allure",
   "appris": "Tout sombre, la queue un peu creusée au milieu.",
   "sujets": [
    "queue"
   ],
   "d": [
    "queue",
    "sombre"
   ],
   "decor": "Images/Paysages/paysage_riviere_plaine_1.jpg",
   "photo": "Images/milan_noir_2.jpg",
   "venue": [
    45.0,
    45.0
   ],
   "duo": [
    50.0,
    30.0
   ],
   "geste": {
    "g": "voix",
    "e": "Hirondelle de fenêtre"
   },
   "paris": [
    {
     "q": "On fauche une prairie. Que fait souvent le milan noir ?",
     "v": "Il survole l'herbe coupée",
     "f": "Il s'éloigne des machines",
     "e": "Les campagnols n'ont plus de cachette. Le milan noir en profite, comme il profite des poissons morts ou des déchets.",
     "a": "Il survole les prés qu'on fauche, pour attraper les campagnols.",
     "s": [
      "fauche"
     ]
    },
    {
     "q": "En Australie, que font certains milans noirs près d'un feu de brousse ?",
     "v": "Ils transportent des brindilles en feu",
     "f": "Ils se posent loin du feu et attendent",
     "e": "Ces milans lâchent les brindilles plus loin : le feu gagne, et les petits animaux s'enfuient. Il ne reste qu'à les attraper.",
     "a": "En Australie, certains propagent le feu pour chasser.",
     "s": [
      "feu"
     ]
    }
   ],
   "questions": [
    {
     "q": "Au printemps, que fait parfois le couple de milans noirs en plein vol ?",
     "v": "Il s'accroche par les serres",
     "f": "Il s'échange une brindille",
     "e": "Ces vols à deux sont la parade du milan noir, avant la saison du nid.",
     "a": "En parade, le couple s'accroche parfois par les serres.",
     "s": [
      "parade"
     ]
    },
    {
     "q": "Un héron vient d'attraper une proie. Que fait parfois le milan noir ?",
     "v": "Il lui vole sa proie",
     "f": "Il attend les restes",
     "e": "D'autres rapaces se font aussi prendre leur proie par le milan noir.",
     "a": "Il vole parfois leurs proies aux hérons.",
     "s": [
      "vol_proie"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "55 à 60 cm, du bec à la queue",
     "c": "à peu près une baguette de pain"
    },
    "regime": {
     "v": "Poissons morts, restes",
     "c": "et aussi des rongeurs",
     "s": [
      "menu"
     ]
    },
    "ou": {
     "v": "Vallées, bords des fleuves et des lacs",
     "c": "de mars à août, le jour",
     "sc": [
      "depart"
     ]
    }
   },
   "pistes": [
    {
     "e": "Hirondelle de fenêtre",
     "n": "Une hirondelle de fenêtre",
     "k": 1,
     "x": "L'hirondelle de fenêtre, une petite chasseuse d'insectes, a le ventre blanc."
    },
    {
     "e": "Linotte mélodieuse",
     "n": "Une linotte",
     "k": 1,
     "x": "La linotte, un petit oiseau des buissons, n'est pas unie : son plumage est strié."
    },
    {
     "e": "Corbeau freux",
     "n": "Un corbeau freux",
     "k": 2,
     "x": "Le bout de la queue du corbeau freux est arrondi. Celui du milan est creusé."
    },
    {
     "e": "Milan noir",
     "n": "Un milan noir"
    }
   ],
   "moments": [
    {
     "m": [
      3,
      3
     ],
     "t": "En {mois}, il est de retour au bord des rivières.",
     "a": "Il passe la belle saison ici, puis repart.",
     "s": [
      "depart"
     ]
    },
    {
     "m": [
      4,
      5
     ],
     "t": "En {mois}, la femelle couve deux ou trois œufs, en haut d'un arbre.",
     "a": "Il niche en haut d'un arbre.",
     "s": [
      "ponte"
     ]
    },
    {
     "m": [
      7,
      7
     ],
     "t": "En {mois}, les jeunes volent avec les adultes : on les voit parfois en groupe.",
     "a": "En juillet, les jeunes volent avec les adultes.",
     "s": [
      "jeunes"
     ]
    },
    {
     "m": [
      9,
      2
     ],
     "t": "En {mois}, il n'est plus ici : il reviendra vers le mois de mars.",
     "a": "Il passe la belle saison ici, puis repart.",
     "s": [
      "depart"
     ]
    },
    {
     "t": "Il garnit son nid de plastique, de papier et de chiffons.",
     "a": "Il garnit son nid de plastique et de chiffons.",
     "s": [
      "nid_deco"
     ]
    }
   ],
   "autre": {
    "e": "Corbeau freux",
    "un": "un corbeau freux",
    "noms": [
     "Le milan noir",
     "Le corbeau freux"
    ],
    "phrase": "Il était dans votre piste : lui aussi a le plumage tout sombre.",
    "cartes": [
     {
      "t": "Je pars avant l'hiver.",
      "q": 0,
      "e": "Le corbeau freux, lui, reste ici toute l'année.",
      "s": [
       "depart"
      ]
     },
     {
      "t": "Je croasse.",
      "q": 1,
      "e": "Le milan noir pousse un sifflement tremblé.",
      "s": [
       "voix"
      ]
     },
     {
      "t": "J'ai le bec crochu.",
      "q": 0,
      "e": "Le bec du corbeau freux est droit et pointu.",
      "s": [
       "bec"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je vole parfois leurs proies aux hérons.",
      "q": 0,
      "e": "Le milan noir vole aussi les proies d'autres rapaces.",
      "s": [
       "vol_proie"
      ]
     },
     {
      "t": "Pour bâtir mon nid, je vole les brindilles des voisins.",
      "q": 1,
      "e": "Les nids des corbeaux freux sont si serrés que c'est facile.",
      "s": [
       "brindilles"
      ]
     }
    ],
    "d": [
     "sombre"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Dans mon nid, on trouve du plastique, du papier et des chiffons.",
     "s": [
      "nid_deco"
     ]
    },
    {
     "t": "Quand un héron tient une proie, il m'arrive de la lui prendre.",
     "s": [
      "vol_proie"
     ]
    }
   ]
  },
  {
   "cle": "rainette",
   "espece": "Rainette verte",
   "maniere": "trace",
   "signe": "Une empreinte près de la mare",
   "picto": "empreinte",
   "indices": [
    {
     "t": "Dans la vase, une empreinte minuscule : des doigts fins et bien écartés.",
     "ph": 1
    },
    {
     "t": "Au bout de chaque doigt, un petit rond : une ventouse.",
     "ph": 1
    }
   ],
   "croise": "Grenouille verte",
   "retenir": "Vert vif, la peau lisse, avec une bande sombre de l'œil jusqu'au flanc.",
   "repere": "Sa trace",
   "appris": "De petites ventouses au bout de chaque doigt.",
   "sujets": [
    "doigts"
   ],
   "d": [
    "doigts"
   ],
   "decor": "Images/Paysages/paysage_mares_1.jpg",
   "venue": [
    50.0,
    48.0
   ],
   "geste": {
    "g": "voix",
    "e": "Chardonneret élégant"
   },
   "paris": [
    {
     "q": "En plein soleil, comment la rainette évite‑t‑elle de se dessécher ?",
     "v": "Elle replie ses pattes sous elle",
     "f": "Elle étale ses pattes bien à plat",
     "e": "Ainsi, la rainette perd moins d'eau. Elle ferme aussi les yeux. En Vendée, son corps a atteint près de 33 °C au soleil.",
     "a": "Au soleil, elle replie ses pattes pour garder son eau.",
     "s": [
      "soleil"
     ]
    },
    {
     "q": "Jusqu'où peut‑on entendre le chant de la rainette verte ?",
     "v": "À plus d'un kilomètre",
     "f": "À vingt mètres à peine",
     "e": "Sous sa gorge, le mâle gonfle un gros sac de peau qui amplifie son chant.",
     "a": "Son chant s'entend à plus d'un kilomètre.",
     "s": [
      "chant_loin"
     ],
     "apres": "Images/rainette_verte_2.jpg"
    }
   ],
   "questions": [
    {
     "q": "Hors de l'eau, où trouve-t‑on souvent la rainette verte ?",
     "v": "Perchée dans une haie",
     "f": "Cachée sous une pierre",
     "e": "Grâce aux ventouses de ses doigts, la rainette escalade les haies et les roseaux.",
     "a": "Elle grimpe dans les haies et les roseaux.",
     "s": [
      "grimpe"
     ],
     "d": [
      "grimpe",
      "doigts"
     ]
    },
    {
     "q": "La rainette verte est‑elle toujours verte ?",
     "v": "Non : parfois brune ou grise",
     "f": "Oui : seul son ventre est clair",
     "e": "La rainette est le plus souvent vert vif. Une bande sombre va de son œil à son flanc.",
     "a": "Sa peau est parfois brune ou grise.",
     "s": [
      "couleur_change"
     ],
     "d": [
      "couleur_change",
      "ligne"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "3 à 5 cm de long",
     "c": "tient sur une boîte d'allumettes",
     "s": [
      "taille"
     ],
     "sc": [
      "taille"
     ]
    },
    "regime": {
     "v": "Insectes volants",
     "c": "et aussi araignées et limaces",
     "s": [
      "chasse"
     ]
    },
    "ou": {
     "v": "Haies, roseaux et mares au soleil",
     "c": "de mars à octobre, surtout la nuit",
     "s": [
      "grimpe"
     ]
    }
   },
   "pistes": [
    {
     "e": "Corbeau freux",
     "n": "Un corbeau freux",
     "k": 1,
     "x": "Le corbeau freux, un grand oiseau noir de 45 cm, est trop grand pour cette empreinte."
    },
    {
     "e": "Pigeon biset",
     "n": "Un pigeon biset",
     "k": 1,
     "x": "Le pigeon biset est un oiseau : trois doigts devant, un derrière."
    },
    {
     "e": "Grenouille verte",
     "n": "Une grenouille verte",
     "k": 2,
     "x": "Les doigts de la grenouille verte finissent en pointe. Ceux de la rainette, en ventouse."
    },
    {
     "e": "Rainette verte",
     "n": "Une rainette verte"
    }
   ],
   "moments": [
    {
     "m": [
      4,
      5
     ],
     "t": "En {mois}, la femelle pond de petits paquets d'œufs dans la mare.",
     "a": "Elle pond de petits paquets d'œufs dans la mare.",
     "s": [
      "ponte"
     ]
    },
    {
     "m": [
      7,
      8
     ],
     "t": "En {mois}, ses têtards ont fini leur croissance : ils quittent la mare.",
     "a": "Ses têtards quittent la mare en été.",
     "s": [
      "tetards"
     ]
    },
    {
     "m": [
      11,
      2
     ],
     "t": "En {mois}, elle attend le printemps à l'abri, au ralenti.",
     "a": "L'hiver, elle vit au ralenti, à l'abri.",
     "s": [
      "hiver"
     ]
    },
    {
     "t": "La nuit, elle attrape surtout des insectes qui volent.",
     "a": "La nuit, elle attrape des insectes qui volent.",
     "s": [
      "chasse"
     ]
    }
   ],
   "autre": {
    "e": "Grenouille verte",
    "un": "une grenouille verte",
    "noms": [
     "La rainette",
     "La grenouille verte"
    ],
    "phrase": "Elle était dans votre piste : elle aussi laisse des doigts fins au bord des mares.",
    "cartes": [
     {
      "t": "Je grimpe dans les haies.",
      "q": 0,
      "e": "La grenouille verte reste au bord de l'eau.",
      "s": [
       "grimpe"
      ]
     },
     {
      "t": "Au moindre danger, je saute à l'eau.",
      "q": 1,
      "e": "La rainette compte plutôt sur sa couleur pour passer inaperçue.",
      "s": [
       "fuite"
      ]
     },
     {
      "t": "Une ligne claire suit le milieu de mon dos.",
      "q": 1,
      "e": "La rainette a une bande sombre sur le côté, de l'œil au flanc.",
      "s": [
       "ligne"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je mange parfois de petites grenouilles.",
      "q": 1,
      "e": "La rainette mange surtout des insectes.",
      "s": [
       "menu"
      ],
      "d": [
       "menu",
       "chasse"
      ]
     },
     {
      "t": "Je ne dépasse pas cinq centimètres.",
      "q": 0,
      "e": "La grenouille verte peut mesurer plus du double.",
      "s": [
       "taille"
      ],
      "ph": 1
     }
    ],
    "d": [
     "doigts"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "J'escalade les haies et les roseaux.",
     "s": [
      "grimpe"
     ]
    },
    {
     "t": "Je chasse la nuit, mais le jour, je prends des bains de soleil.",
     "s": [
      "soleil"
     ]
    }
   ]
  },
  {
   "cle": "zizi",
   "espece": "Bruant zizi",
   "maniere": "voix",
   "signe": "Un chant au‑dessus de la haie",
   "picto": "bruyere",
   "indices": [
    {
     "t": "Du haut d'une haie, un petit oiseau répète le même chant.",
     "ph": 1
    },
    {
     "t": "Un trille sec, toujours sur la même note.",
     "ph": 1
    }
   ],
   "croise": "Bruant jaune",
   "retenir": "Le mâle a la gorge noire et la tête rayée de jaune et de noir. La femelle est plus discrète, toute striée.",
   "repere": "Sa voix",
   "appris": "Un trille sec, sur une seule note.",
   "sujets": [
    "trille"
   ],
   "d": [
    "trille"
   ],
   "decor": "Images/Paysages/paysage_bocage_1.jpg",
   "venue": [
    38.0,
    40.0
   ],
   "duo": [
    50.0,
    20.0
   ],
   "paris": [
    {
     "q": "Où le bruant zizi passe‑t‑il l'hiver ?",
     "v": "Tout près de son nid",
     "f": "Très loin, en Afrique",
     "e": "Souvent à moins de deux kilomètres. L'été, le bruant zizi cherche souvent à manger à 250 mètres seulement de son nid.",
     "a": "L'hiver, il reste à moins de deux kilomètres de son nid.",
     "s": [
      "casanier"
     ]
    },
    {
     "q": "En Angleterre, le bruant zizi a décliné. Qu'a‑t‑il perdu ?",
     "v": "Les champs de chaume de l'hiver",
     "f": "Les grands arbres creux des bois",
     "e": "Les graines tombées à la moisson nourrissaient le bruant zizi tout l'hiver. On laboure maintenant dès l'automne.",
     "a": "L'hiver, il vit des graines restées dans les chaumes.",
     "s": [
      "chaumes"
     ]
    }
   ],
   "questions": [
    {
     "q": "Le bruant zizi mange des graines et des baies. Quoi d'autre ?",
     "v": "Des criquets et des sauterelles",
     "f": "Des escargots et des limaces",
     "e": "Avec son bec en cône, le bruant zizi décortique les graines. Les insectes complètent son menu.",
     "a": "Il mange des graines, des baies et des criquets.",
     "s": [
      "menu"
     ]
    },
    {
     "q": "L'hiver, comment le bruant zizi cherche‑t‑il ses graines ?",
     "v": "En bande, avec des pinsons",
     "f": "Seul, loin des autres oiseaux",
     "e": "D'autres bruants rejoignent ces bandes d'hiver. Au printemps, le bruant zizi retrouve la vie en couple.",
     "a": "L'hiver, il rejoint des bandes de pinsons.",
     "s": [
      "bande_hiver"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "15 à 17 cm, du bec à la queue",
     "c": "un peu plus qu'un stylo"
    },
    "poids": {
     "v": "17 à 25 g",
     "c": "deux à trois pièces de 2 euros"
    },
    "regime": {
     "v": "Graines, baies",
     "c": "et aussi sauterelles et criquets",
     "s": [
      "menu"
     ],
     "sc": [
      "menu"
     ]
    },
    "ou": {
     "v": "Haies, vergers et vignes au soleil",
     "c": "toute l'année, le jour",
     "s": [
      "haie"
     ],
     "sc": [
      "casanier"
     ]
    }
   },
   "pistes": [
    {
     "e": "Corbeau freux",
     "n": "Un corbeau freux",
     "k": 1,
     "x": "Le corbeau freux ne chante pas : il croasse."
    },
    {
     "e": "Pigeon biset",
     "n": "Un pigeon biset",
     "k": 1,
     "x": "Le pigeon biset roucoule, souvent sur une falaise ou un toit."
    },
    {
     "e": "Bruant jaune",
     "n": "Un bruant jaune",
     "k": 2,
     "x": "Le bruant jaune finit sur une longue note aiguë. Le bruant zizi garde la même note.",
     "oui": "Oui : le bruant jaune, un petit oiseau des champs, chante aussi sur les haies."
    },
    {
     "e": "Bruant zizi",
     "n": "Un bruant zizi",
     "oui": "Oui : le bruant zizi chante bien en vue, du haut d'une haie."
    }
   ],
   "moments": [
    {
     "m": [
      3,
      4
     ],
     "t": "En {mois}, le mâle chante bien en vue, du haut d'un buisson.",
     "a": "Au printemps, le mâle chante bien en vue.",
     "s": [
      "chant_saison"
     ]
    },
    {
     "m": [
      5,
      7
     ],
     "t": "En {mois}, il élève trois ou quatre petits, bien cachés.",
     "a": "Il élève trois ou quatre petits par nichée.",
     "s": [
      "nichee"
     ]
    },
    {
     "m": [
      11,
      2
     ],
     "t": "En {mois}, il cherche des graines en bande, avec des pinsons.",
     "a": "L'hiver, il rejoint des bandes de pinsons.",
     "s": [
      "bande_hiver"
     ]
    },
    {
     "t": "Il mange des graines, des baies, et aussi des criquets.",
     "a": "Il mange des graines, des baies et des criquets.",
     "s": [
      "menu"
     ]
    }
   ],
   "autre": {
    "e": "Bruant jaune",
    "un": "un bruant jaune",
    "noms": [
     "Le bruant zizi",
     "Le bruant jaune"
    ],
    "phrase": "Il était dans votre piste : lui aussi chante du haut des haies.",
    "cartes": [
     {
      "t": "Chez moi, le mâle a la gorge noire.",
      "q": 0,
      "e": "Le bruant jaune a la gorge jaune.",
      "s": [
       "gorge"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Mon croupion est roux.",
      "q": 1,
      "e": "Le croupion du bruant zizi est gris-olive.",
      "s": [
       "croupion"
      ],
      "ph": 1
     },
     {
      "t": "Je fais souvent mon nid au sol.",
      "q": 1,
      "e": "Le nid du bruant zizi se cache bas, dans un buisson.",
      "s": [
       "nid"
      ],
      "ph": 1
     },
     {
      "t": "En Nouvelle-Zélande, je chante de vieux dialectes.",
      "q": 1,
      "e": "On l'a emmené en Nouvelle-Zélande au XIXe siècle. En Angleterre, ces airs semblent perdus.",
      "s": [
       "dialecte"
      ],
      "ph": 1
     }
    ],
    "d": [
     "haie"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Mon nid d'herbe se cache bas, dans un buisson.",
     "s": [
      "nid"
     ],
     "ph": 1
    },
    {
     "t": "Chez moi, seul le mâle porte une gorge noire.",
     "s": [
      "gorge"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "saumon",
   "espece": "Saumon atlantique",
   "maniere": "detail",
   "signe": "Un éclat d'argent dans la rivière",
   "picto": "eclat",
   "indices": [
    {
     "t": "Un poisson aux flancs argentés quitte la mer et remonte la rivière.",
     "ph": 1
    },
    {
     "t": "Un détail de la photo permet de le reconnaître.",
     "ph": 1,
     "img": "Images/saumon_atlantique.jpg"
    }
   ],
   "croise": "Grande alose",
   "retenir": "Dos bleu-gris semé de petites taches noires, flancs argentés, bouche fendue jusque sous l'œil.",
   "repere": "À reconnaître",
   "appris": "De petites taches noires, semées sur le flanc.",
   "sujets": [
    "taches"
   ],
   "d": [
    "taches",
    "mer"
   ],
   "decor": "Images/Paysages/paysage_riviere_plaine_3.jpg",
   "venue": [
    62.0,
    50.0
   ],
   "protection": "Le saumon atlantique renaît dans la Sélune : ses deux barrages ont été démolis en 2022.",
   "protectionSujets": [
    "barrage"
   ],
   "paris": [
    {
     "q": "Le saumon remonte sa rivière pendant des mois. Que mange‑t‑il en route ?",
     "v": "Rien du tout, jusqu'à la ponte",
     "f": "Des insectes, dans le courant",
     "e": "Le saumon s'arrête de manger dès qu'il quitte la mer. Après la ponte, des adultes épuisés redescendent la rivière.",
     "a": "De la mer jusqu'à la ponte, il ne mange plus rien.",
     "s": [
      "jeune"
     ]
    },
    {
     "q": "De jeunes saumons mâles restent en rivière. Que font‑ils à la saison des œufs ?",
     "v": "Ils en fécondent en cachette",
     "f": "Ils gardent l'entrée du nid",
     "e": "Cachés près du nid, ces jeunes mâles sont bien plus petits que les mâles revenus de la mer.",
     "a": "De jeunes mâles fécondent des œufs sans être allés en mer.",
     "s": [
      "tacons"
     ]
    }
   ],
   "questions": [
    {
     "q": "Le saumon héberge un temps les larves d'un autre animal. Lequel ?",
     "v": "Une moule de rivière",
     "f": "Un escargot de rivière",
     "e": "La moule perlière confie ses larves au saumon : elles vivent un temps sur lui.",
     "a": "Il héberge les larves d'une moule de rivière.",
     "s": [
      "moule"
     ]
    },
    {
     "q": "Le saumon revient pondre dans la rivière où il est né. Comment la retrouve‑t‑il ?",
     "v": "Il reconnaît son odeur",
     "f": "Il suit les plus vieux",
     "e": "Le saumon grandit en mer, puis revient pondre dans sa rivière natale.",
     "a": "Il retrouve sa rivière natale à son odeur.",
     "s": [
      "odorat"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "60 à 80 cm de long",
     "c": "à peu près la hauteur d'une table"
    },
    "regime": {
     "v": "Crevettes, petits poissons",
     "c": "et aussi larves d'insectes et vers",
     "s": [
      "plancton"
     ]
    },
    "ou": {
     "v": "Rivières fraîches, puis la haute mer",
     "c": "il remonte les rivières jusqu'en octobre",
     "s": [
      "mer"
     ],
     "sc": [
      "remontee"
     ]
    }
   },
   "pistes": [
    {
     "e": "Brème commune",
     "n": "Une brème",
     "k": 1,
     "x": "La brème, un poisson des eaux calmes, ne vit pas en mer."
    },
    {
     "e": "Silure glane",
     "n": "Un silure",
     "k": 1,
     "x": "Le silure, un géant à longs barbillons, reste en eau douce."
    },
    {
     "e": "Grande alose",
     "n": "Une grande alose",
     "k": 2,
     "x": "L'alose porte une grosse tache derrière la tête. Le saumon, beaucoup de petites."
    },
    {
     "e": "Saumon atlantique",
     "n": "Un saumon"
    }
   ],
   "zone": [
    48.0,
    46.0,
    72.0,
    60.0
   ],
   "rond": [
    61.0,
    53.0
   ],
   "qd": "Saumon ou grande alose ?",
   "ratio": 1.6,
   "px": 960,
   "aides": [
    "Les flancs brillent chez les deux. Cherchez ailleurs.",
    "Regardez le haut du flanc, au milieu du corps."
   ],
   "trouve": "De petites taches noires, semées une à une. L'alose en a une grosse, près de la tête.",
   "moments": [
    {
     "m": [
      3,
      10
     ],
     "t": "En {mois}, des adultes quittent la mer et remontent la rivière.",
     "a": "De mars à octobre, il remonte la rivière.",
     "s": [
      "remontee"
     ]
    },
    {
     "m": [
      11,
      1
     ],
     "t": "En {mois}, la femelle pond dans les graviers de la rivière.",
     "a": "La femelle pond dans les graviers, de novembre à janvier.",
     "s": [
      "ponte"
     ]
    },
    {
     "t": "Il retrouve sa rivière natale à son odeur.",
     "a": "Il retrouve sa rivière natale à son odeur.",
     "s": [
      "odorat"
     ]
    }
   ],
   "autre": {
    "e": "Grande alose",
    "un": "une grande alose",
    "noms": [
     "Le saumon",
     "L'alose"
    ],
    "phrase": "Elle était dans votre piste : elle aussi quitte la mer pour pondre en rivière.",
    "cartes": [
     {
      "t": "Je saute par-dessus les petits barrages.",
      "q": 0,
      "e": "L'alose ne sait pas sauter : elle reste au pied du barrage.",
      "s": [
       "saut"
      ],
      "ph": 1
     },
     {
      "t": "Je voyage en banc.",
      "q": 1,
      "e": "Le saumon, lui, est plutôt solitaire.",
      "s": [
       "banc"
      ],
      "ph": 1
     },
     {
      "t": "Je filtre le plancton de la mer.",
      "q": 1,
      "e": "Le saumon chasse des crevettes et de petits poissons.",
      "s": [
       "plancton"
      ],
      "ph": 1
     },
     {
      "t": "La nuit, mes amours font de bruyants remous.",
      "q": 1,
      "e": "Le couple d'aloses tourne en rond à la surface, quelques secondes.",
      "s": [
       "remous"
      ],
      "ph": 1
     },
     {
      "t": "Une petite nageoire grasse se dresse sur mon dos.",
      "q": 0,
      "e": "L'alose n'a qu'une nageoire sur le dos.",
      "s": [
       "nageoire"
      ],
      "ph": 1
     }
    ],
    "d": [
     "mer"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Un petit barrage sur ma route ? Je saute.",
     "s": [
      "saut"
     ],
     "ph": 1
    },
    {
     "t": "Sur mon dos, j'ai deux nageoires : une vraie, et une petite, grasse.",
     "s": [
      "nageoire"
     ],
     "ph": 1
    }
   ]
  },
  {
   "cle": "anguille",
   "espece": "Anguille européenne",
   "maniere": "silhouette",
   "signe": "Une ombre ondule dans le courant",
   "picto": "eau",
   "indices": [
    {
     "t": "Un corps long et souple, comme celui d'un serpent.",
     "ph": 1,
     "img": "Images/anguille_europeenne_2.jpg",
     "cadre": [
      45.0,
      40.0,
      37.2
     ]
    },
    {
     "t": "Une seule nageoire borde tout le corps, du dos au bout de la queue.",
     "ph": 1,
     "img": "Images/anguille_europeenne_2.jpg",
     "cadre": [
      17.0,
      14.0,
      37.2
     ]
    }
   ],
   "croise": "Lamproie marine",
   "retenir": "Un corps de serpent très glissant, le dos brun-vert, la mâchoire du bas plus longue que celle du haut.",
   "repere": "Son allure",
   "appris": "Un corps de serpent, bordé d'une seule nageoire.",
   "sujets": [
    "serpent"
   ],
   "d": [
    "serpent",
    "nageoire"
   ],
   "decor": "Images/Paysages/paysage_estuaires_1.jpg",
   "photo": "Images/anguille_europeenne_2.jpg",
   "venue": [
    48.0,
    50.0
   ],
   "paris": [
    {
     "q": "Où l'anguille européenne va‑t‑elle se reproduire ?",
     "v": "De l'autre côté de l'océan",
     "f": "Dans la mare où elle a grandi",
     "e": "L'anguille nage 5 000 à 6 000 km, jusqu'à la mer des Sargasses, au large de l'Amérique.",
     "a": "Elle traverse l'Atlantique pour se reproduire.",
     "s": [
      "sargasses"
     ]
    },
    {
     "q": "Comment les toutes jeunes anguilles remontent‑elles l'estuaire ?",
     "v": "Elles montent avec la marée",
     "f": "Elles se cachent dans la vase",
     "e": "Quand la mer redescend, les jeunes anguilles se posent au fond et attendent la marée suivante.",
     "a": "Les jeunes remontent l'estuaire portées par la marée.",
     "s": [
      "civelles"
     ]
    }
   ],
   "questions": [
    {
     "q": "Que peut faire l'anguille, à la différence de la plupart des poissons ?",
     "v": "Ramper hors de l'eau",
     "f": "Sauter les barrages",
     "e": "La peau de l'anguille respire : elle peut ainsi quitter l'eau un moment.",
     "a": "Elle peut ramper hors de l'eau.",
     "s": [
      "ramper"
     ]
    },
    {
     "q": "Où l'anguille passe‑t‑elle la journée ?",
     "v": "Dans un trou de vase",
     "f": "Parmi les roseaux",
     "e": "L'anguille sort la nuit pour chasser des vers, des crustacés et de petits poissons.",
     "a": "Le jour, elle se cache dans un trou de vase.",
     "s": [
      "cachette"
     ],
     "d": [
      "cachette",
      "menu"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "35 à 100 cm de long",
     "c": "d'une règle d'écolier à une guitare"
    },
    "poids": {
     "v": "jusqu'à 4 kg",
     "c": "pas plus qu'un chat"
    },
    "regime": {
     "v": "Vers, crustacés",
     "c": "et aussi mollusques et petits poissons",
     "s": [
      "menu"
     ],
     "sc": [
      "menu"
     ]
    },
    "ou": {
     "v": "Rivières, étangs, marais et estuaires",
     "c": "toute l'année, surtout la nuit",
     "sc": [
      "cachette"
     ]
    }
   },
   "pistes": [
    {
     "e": "Épinoche",
     "n": "Une épinoche",
     "k": 1,
     "x": "L'épinoche, un tout petit poisson à épines, a un corps court, en fuseau."
    },
    {
     "e": "Brème commune",
     "n": "Une brème",
     "k": 1,
     "x": "La brème a un corps haut et plat."
    },
    {
     "e": "Lamproie marine",
     "n": "Une lamproie marine",
     "k": 2,
     "x": "La lamproie a deux nageoires sur le dos. L'anguille, une seule, très longue."
    },
    {
     "e": "Anguille européenne",
     "n": "Une anguille"
    }
   ],
   "moments": [
    {
     "m": [
      1,
      3
     ],
     "t": "En {mois}, de jeunes anguilles transparentes arrivent de l'océan.",
     "a": "Ses jeunes arrivent de l'océan, transparentes.",
     "s": [
      "civelles"
     ]
    },
    {
     "m": [
      10,
      11
     ],
     "t": "En {mois}, les adultes profitent des crues pour descendre vers la mer.",
     "a": "À l'automne, les adultes descendent vers la mer.",
     "s": [
      "descente"
     ]
    },
    {
     "t": "Le jour, elle se cache dans un trou de vase. Elle sort la nuit.",
     "a": "Le jour, elle se cache dans un trou de vase.",
     "s": [
      "cachette"
     ]
    }
   ],
   "autre": {
    "e": "Lamproie marine",
    "un": "une lamproie marine",
    "noms": [
     "L'anguille",
     "La lamproie"
    ],
    "phrase": "Elle était dans votre piste : elle aussi a un corps de serpent.",
    "cartes": [
     {
      "t": "Ma bouche est une ventouse ronde.",
      "q": 1,
      "e": "L'anguille a une bouche avec des mâchoires.",
      "s": [
       "ventouse"
      ],
      "ph": 1
     },
     {
      "t": "Sept petits trous s'ouvrent derrière mon œil.",
      "q": 1,
      "e": "La lamproie respire par sept trous, derrière l'œil. L'anguille n'a pas cette rangée.",
      "s": [
       "trous"
      ],
      "ph": 1
     },
     {
      "t": "Je peux ramper hors de l'eau.",
      "q": 0,
      "e": "La peau de l'anguille respire : elle peut ainsi ramper hors de l'eau.",
      "s": [
       "ramper"
      ]
     },
     {
      "t": "Je me nourris du sang des poissons.",
      "q": 1,
      "e": "L'anguille mange des vers, des crustacés et de petits poissons.",
      "s": [
       "sang"
      ],
      "d": [
       "sang",
       "menu"
      ]
     },
     {
      "t": "Ma larve grandit dans le sable de la rivière.",
      "q": 1,
      "e": "La larve de la lamproie reste enfouie dans le sable de quatre à sept ans.",
      "s": [
       "larve_sable"
      ]
     }
    ],
    "d": [
     "serpent"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Hors de l'eau, j'avance encore : je rampe.",
     "s": [
      "ramper"
     ]
    },
    {
     "t": "Un trou dans la vase me cache toute la journée.",
     "s": [
      "cachette"
     ]
    }
   ]
  },
  {
   "cle": "calamite",
   "espece": "Crapaud calamite",
   "maniere": "voix",
   "signe": "Un chœur au bord de la mare",
   "picto": "voix",
   "indices": [
    {
     "t": "Un soir doux, des chants montent d'une mare peu profonde.",
     "ph": 1
    },
    {
     "t": "Des trilles puissants et roulants, par vagues.",
     "ph": 1
    }
   ],
   "croise": "Pélodyte ponctué",
   "retenir": "Trapu, les pattes courtes, des verrues brunes et une fine ligne jaune le long du dos.",
   "repere": "Sa voix",
   "appris": "Des trilles puissants et roulants, la nuit.",
   "sujets": [
    "trille"
   ],
   "d": [
    "trille",
    "mare"
   ],
   "decor": "Images/Paysages/paysage_dunes_1.jpg",
   "teinte": "nuit",
   "venue": [
    62.0,
    35.0
   ],
   "paris": [
    {
     "q": "Un chantier laisse des flaques toutes neuves. Que fait le crapaud calamite ?",
     "v": "Il s'y installe très vite",
     "f": "Il préfère une vieille mare",
     "e": "Une flaque neuve abrite peu de prédateurs. Le calamite repart quand les plantes l'envahissent.",
     "a": "Il s'installe vite dans les flaques neuves.",
     "s": [
      "chantier"
     ]
    },
    {
     "q": "Le soleil chauffe la flaque à 30 °C. Que deviennent ses têtards ?",
     "v": "Ils grandissent plus vite",
     "f": "Ils cessent de grandir",
     "e": "Les têtards doivent quitter l'eau avant que la flaque ne sèche, parfois en trois semaines.",
     "a": "Ses têtards supportent une eau à plus de 30 °C.",
     "s": [
      "chaud"
     ],
     "d": [
      "chaud",
      "tetards"
     ]
    }
   ],
   "questions": [
    {
     "q": "Où le crapaud calamite passe‑t‑il l'hiver ?",
     "v": "Enfoui dans de la terre meuble",
     "f": "Dans la vase, au fond d'une mare",
     "e": "D'octobre à février, le calamite dort dans un petit terrier, peu profond.",
     "a": "L'hiver, il dort dans la terre meuble.",
     "s": [
      "hiver"
     ]
    },
    {
     "q": "Comment le crapaud calamite se déplace‑t‑il ?",
     "v": "En courant, sans bondir",
     "f": "En sautant, par bonds",
     "e": "Les pattes du calamite sont courtes : il court, au lieu de sauter comme une grenouille.",
     "a": "Il court au lieu de sauter.",
     "s": [
      "court"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "4 à 8 cm de long",
     "c": "tient dans le creux de la main"
    },
    "regime": {
     "v": "Fourmis, cloportes",
     "c": "et aussi vers de terre et coléoptères",
     "s": [
      "menu"
     ],
     "sc": [
      "menu"
     ]
    },
    "ou": {
     "v": "Terrains sableux, mares peu profondes",
     "c": "de mars à septembre, la nuit",
     "s": [
      "mare"
     ],
     "sc": [
      "hiver"
     ]
    }
   },
   "pistes": [
    {
     "e": "Linotte mélodieuse",
     "n": "Une linotte",
     "k": 1,
     "x": "La linotte, un petit oiseau des buissons, chante en plein jour."
    },
    {
     "e": "Bruant ortolan",
     "n": "Un bruant ortolan",
     "k": 1,
     "x": "Le bruant ortolan, un oiseau des champs, est surtout actif le jour."
    },
    {
     "e": "Pélodyte ponctué",
     "n": "Un pélodyte",
     "k": 2,
     "x": "La voix du pélodyte est discrète : deux boules qui s'entrechoquent.",
     "oui": "Oui : le pélodyte, un petit cousin des crapauds, chante la nuit dans ces mares."
    },
    {
     "e": "Crapaud calamite",
     "n": "Un crapaud calamite",
     "oui": "Oui : les mâles calamites chantent ensemble, une partie de la nuit."
    }
   ],
   "moments": [
    {
     "m": [
      4,
      5
     ],
     "t": "En {mois}, la femelle pond de longs cordons d'œufs dans une flaque.",
     "a": "Il pond de longs cordons d'œufs, dans une flaque.",
     "s": [
      "ponte"
     ]
    },
    {
     "m": [
      6,
      7
     ],
     "t": "En {mois}, ses têtards deviennent de tout petits crapauds.",
     "a": "Ses têtards se transforment au début de l'été.",
     "s": [
      "tetards"
     ]
    },
    {
     "m": [
      10,
      2
     ],
     "t": "En {mois}, il s'endort à l'abri, dans la terre meuble.",
     "a": "L'hiver, il dort dans la terre meuble.",
     "s": [
      "hiver"
     ]
    },
    {
     "t": "Il mange des fourmis, des cloportes et des vers de terre.",
     "a": "Il mange des fourmis, des cloportes et des vers.",
     "s": [
      "menu"
     ]
    }
   ],
   "autre": {
    "e": "Pélodyte ponctué",
    "un": "un pélodyte ponctué",
    "noms": [
     "Le calamite",
     "Le pélodyte"
    ],
    "phrase": "Il était dans votre piste : lui aussi chante dans les mares peu profondes.",
    "cartes": [
     {
      "t": "Ma peau sent l'ail.",
      "q": 1,
      "e": "Le pélodyte se défend ainsi, par son odeur d'ail.",
      "s": [
       "ail"
      ]
     },
     {
      "t": "Ma pupille est une fente verticale.",
      "q": 1,
      "e": "La pupille du calamite est horizontale.",
      "s": [
       "pupille"
      ],
      "ph": 1
     },
     {
      "t": "Je cours au lieu de sauter.",
      "q": 0,
      "e": "Le pélodyte, lui, a de longues pattes de sauteur.",
      "s": [
       "court"
      ]
     },
     {
      "t": "Je chante souvent sous l'eau.",
      "q": 1,
      "e": "Sous l'eau, la voix du pélodyte reste discrète. Celle du calamite porte très loin.",
      "s": [
       "sous_eau"
      ]
     },
     {
      "t": "Devant un danger, je me gonfle.",
      "q": 0,
      "e": "Le calamite lève aussi l'arrière du corps, pour impressionner.",
      "s": [
       "gonfle"
      ]
     },
     {
      "t": "Une fine ligne jaune suit mon dos.",
      "q": 0,
      "e": "Le dos du pélodyte est moucheté de vert.",
      "s": [
       "ligne"
      ],
      "p": 1,
      "ph": 1
     }
    ],
    "d": [
     "mare"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Mes pattes sont courtes : je cours, sans jamais bondir.",
     "s": [
      "court"
     ],
     "ph": 1
    },
    {
     "t": "Pour impressionner, je me gonfle et je lève l'arrière du corps.",
     "s": [
      "gonfle"
     ]
    }
   ]
  },
  {
   "cle": "hirondelle",
   "espece": "Hirondelle de fenêtre",
   "maniere": "trace",
   "signe": "Un cercle de terre sur un mur",
   "picto": "terre",
   "indices": [
    {
     "t": "Contre le mur d'une maison, la trace d'un ancien nid.",
     "ph": 1
    },
    {
     "t": "Le nid était fait de boue : des centaines de petites boulettes.",
     "ph": 1
    }
   ],
   "croise": "Moineau friquet",
   "retenir": "Dessus noir à reflets bleus, ventre et bas du dos tout blancs, queue courte et fourchue.",
   "repere": "Sa trace",
   "appris": "Un nid de boue, collé sous un toit.",
   "sujets": [
    "boue"
   ],
   "d": [
    "boue",
    "mur"
   ],
   "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
   "photo": "Images/hirondelle_de_fenetre_2.jpg",
   "venue": [
    42.0,
    52.0
   ],
   "geste": {
    "g": "voix",
    "e": "Rainette verte"
   },
   "paris": [
    {
     "q": "Un couple d'hirondelles doit vite finir son nid. Que font les voisines ?",
     "v": "Elles viennent l'aider",
     "f": "Elles prennent sa place",
     "e": "On l'a vu : des moineaux convoitaient un nid. À plusieurs, les hirondelles l'ont fini en quelques heures, au lieu de deux jours.",
     "a": "Quand un nid presse, les voisines viennent aider.",
     "s": [
      "entraide"
     ]
    },
    {
     "q": "Qui s'empare souvent du nid de l'hirondelle de fenêtre ?",
     "v": "Le moineau domestique",
     "f": "L'étourneau sansonnet",
     "e": "Le moineau chasse parfois ses occupants. Dans certaines colonies, jusqu'à six nids sur dix sont pris.",
     "a": "Le moineau domestique prend souvent son nid.",
     "s": [
      "voleur"
     ]
    }
   ],
   "questions": [
    {
     "q": "Où l'hirondelle de fenêtre chasse‑t‑elle le plus souvent ?",
     "v": "Haut dans le ciel",
     "f": "Tout près du sol",
     "e": "L'hirondelle de fenêtre attrape mouches et pucerons en vol, à une vingtaine de mètres de haut.",
     "a": "Elle chasse à une vingtaine de mètres de haut.",
     "s": [
      "hauteur"
     ],
     "d": [
      "hauteur",
      "mouches"
     ]
    },
    {
     "q": "Après une première nichée, que fait souvent l'hirondelle de fenêtre ?",
     "v": "Elle en élève une seconde",
     "f": "Elle repart vers le sud",
     "e": "Les petits de l'hirondelle de fenêtre grandissent dans le nid de boue, de juin à août.",
     "a": "Elle élève souvent deux nichées par an.",
     "s": [
      "nichees"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "13 à 15 cm, du bec à la queue",
     "c": "à peu près un stylo"
    },
    "poids": {
     "v": "15 à 21 g",
     "c": "trois à quatre morceaux de sucre"
    },
    "regime": {
     "v": "Petits insectes volants",
     "c": "mouches, pucerons",
     "s": [
      "graines",
      "mouches"
     ],
     "sc": [
      "mouches"
     ]
    },
    "ou": {
     "v": "Campagne, haies et jardins",
     "c": "du printemps à l'automne, le jour",
     "sc": [
      "arrivee",
      "depart"
     ]
    }
   },
   "pistes": [
    {
     "e": "Verdier d'Europe",
     "n": "Un verdier d'Europe",
     "k": 1,
     "x": "Le verdier, un oiseau vert olive, fait son nid dans un arbre ou un buisson."
    },
    {
     "e": "Linotte mélodieuse",
     "n": "Une linotte",
     "k": 1,
     "x": "La linotte, un petit oiseau brun, cache son nid dans un buisson."
    },
    {
     "e": "Moineau friquet",
     "n": "Un moineau friquet",
     "k": 2,
     "x": "Le moineau friquet niche dans un trou de mur. L'hirondelle, elle, bâtit avec de la boue."
    },
    {
     "e": "Hirondelle de fenêtre",
     "n": "Une hirondelle de fenêtre"
    }
   ],
   "moments": [
    {
     "m": [
      4,
      5
     ],
     "t": "En {mois}, elle revient de son long voyage.",
     "a": "Elle revient en avril ou en mai.",
     "s": [
      "arrivee"
     ]
    },
    {
     "m": [
      6,
      8
     ],
     "t": "En {mois}, elle élève ses petits : souvent deux nichées dans l'été.",
     "a": "Elle élève souvent deux nichées par an.",
     "s": [
      "nichees"
     ]
    },
    {
     "m": [
      9,
      10
     ],
     "t": "En {mois}, elle se prépare à partir.",
     "a": "Elle part en septembre ou en octobre.",
     "s": [
      "depart"
     ]
    },
    {
     "m": [
      11,
      3
     ],
     "t": "En {mois}, elle est loin d'ici : elle reviendra au printemps.",
     "a": "Elle part en septembre ou en octobre.",
     "s": [
      "depart"
     ]
    },
    {
     "t": "Elle chasse haut dans le ciel, à une vingtaine de mètres.",
     "a": "Elle chasse à une vingtaine de mètres de haut.",
     "s": [
      "hauteur"
     ]
    }
   ],
   "autre": {
    "e": "Moineau friquet",
    "un": "un moineau friquet",
    "noms": [
     "L'hirondelle",
     "Le moineau friquet"
    ],
    "phrase": "Il était dans votre piste : lui aussi peut nicher dans un mur.",
    "cartes": [
     {
      "t": "Je mange surtout des graines.",
      "q": 1,
      "e": "L'hirondelle ne mange que des insectes.",
      "s": [
       "graines"
      ]
     },
     {
      "t": "Mes pattes sont couvertes de plumes blanches.",
      "q": 0,
      "e": "Les pattes du moineau friquet sont nues et brunes.",
      "s": [
       "pattes"
      ],
      "ph": 1
     },
     {
      "t": "J'attrape des mouches en plein vol.",
      "q": 0,
      "e": "Le moineau friquet préfère les graines.",
      "s": [
       "mouches"
      ]
     },
     {
      "t": "Une tache noire marque ma joue blanche.",
      "q": 1,
      "e": "L'hirondelle a la tête noire, à reflets bleus.",
      "s": [
       "joue"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Je passe l'hiver ici.",
      "q": 1,
      "e": "L'hirondelle part vers le sud en automne.",
      "s": [
       "depart"
      ]
     }
    ],
    "d": [
     "mur"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Des plumes blanches couvrent mes pattes.",
     "s": [
      "pattes"
     ],
     "ph": 1
    },
    {
     "t": "Mouches et pucerons : je les attrape en vol.",
     "s": [
      "mouches"
     ]
    }
   ]
  },
  {
   "cle": "epeire",
   "espece": "Épeire des fissures",
   "maniere": "detail",
   "signe": "La nuit tombe sur le vieux mur",
   "picto": "soir",
   "indices": [
    {
     "t": "Le jour, un vieux mur cache un chasseur d'insectes. Il sort la nuit.",
     "ph": 1
    },
    {
     "t": "Il porte sur le dos le dessin d'une feuille.",
     "ph": 1,
     "img": "Images/epeire_des_fissures_2.jpg"
    }
   ],
   "croise": "Alyte accoucheur",
   "retenir": "Une araignée au corps large et très plat, brune, avec un dessin en forme de feuille.",
   "repere": "À reconnaître",
   "appris": "Le dessin d'une feuille, sur l'arrière du corps.",
   "sujets": [
    "feuille"
   ],
   "d": [
    "feuille",
    "cachette"
   ],
   "decor": "Images/Paysages/paysage_foret_plaine_1.jpg",
   "teinte": "soir",
   "venue": [
    45.0,
    50.0
   ],
   "paris": [
    {
     "q": "Que fait l'épeire des fissures presque chaque soir ?",
     "v": "Elle tisse une toile neuve",
     "f": "Elle répare sa vieille toile",
     "e": "La nuit, l'épeire attend au centre. Le jour, la toile reste souvent vide : elle se cache tout près.",
     "a": "Elle tisse une toile neuve chaque soir.",
     "s": [
      "toile"
     ]
    },
    {
     "q": "Que devient l'épeire des fissures en hiver ?",
     "v": "Elle dort sous une écorce",
     "f": "Elle part loin vers le sud",
     "e": "On voit des femelles toute l'année. Certaines vivraient plus de deux ans.",
     "a": "L'hiver, la femelle reste engourdie sous une écorce.",
     "s": [
      "hiver"
     ]
    }
   ],
   "questions": [
    {
     "q": "Comment reconnaît‑on le mâle de l'épeire des fissures ?",
     "v": "Il est bien plus petit que la femelle",
     "f": "Il est bien plus clair que la femelle",
     "e": "Les mâles de l'épeire se voient surtout en été. Les femelles, elles, se voient toute l'année.",
     "a": "Le mâle est nettement plus petit que la femelle.",
     "s": [
      "males"
     ],
     "d": [
      "males",
      "hiver"
     ]
    },
    {
     "q": "Que prend surtout l'épeire des fissures dans sa toile ?",
     "v": "Des papillons de nuit",
     "f": "Des fourmis du mur",
     "e": "La toile ronde de l'épeire arrête les insectes qui volent près du mur, la nuit.",
     "a": "Sa toile prend surtout les papillons de nuit.",
     "s": [
      "papillons"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "8 à 16 mm, sans les pattes",
     "c": "le corps tient sur un ongle"
    },
    "regime": {
     "v": "Insectes volants",
     "c": "surtout des papillons de nuit",
     "s": [
      "papillons"
     ],
     "sc": [
      "papillons"
     ]
    },
    "ou": {
     "v": "Forêts, rochers et jardins",
     "c": "toute l'année, la nuit",
     "sc": [
      "hiver",
      "cachette"
     ]
    }
   },
   "pistes": [
    {
     "e": "Pigeon biset",
     "n": "Un pigeon biset",
     "k": 1,
     "x": "Le pigeon biset mange des graines, et vit surtout le jour."
    },
    {
     "e": "Hirondelle de fenêtre",
     "n": "Une hirondelle de fenêtre",
     "k": 1,
     "x": "L'hirondelle de fenêtre chasse les insectes en plein jour."
    },
    {
     "e": "Alyte accoucheur",
     "n": "Un alyte, petit crapaud",
     "k": 2,
     "x": "L'alyte, un petit crapaud, a quatre pattes et de simples taches."
    },
    {
     "e": "Épeire des fissures",
     "n": "Une araignée, l'épeire des fissures"
    }
   ],
   "zone": [
    28.0,
    34.0,
    51.0,
    68.0
   ],
   "rond": [
    40.0,
    50.0
   ],
   "qd": "Où est dessinée la feuille ?",
   "ratio": 1.5,
   "px": 960,
   "aides": [
    "Ce n'est pas là. Cherchez la partie la plus large du corps.",
    "Regardez à l'arrière du corps, derrière les pattes."
   ],
   "trouve": "Une feuille aux bords clairs, dessinée sur l'arrière du corps. L'alyte n'en a pas.",
   "moments": [
    {
     "m": [
      6,
      8
     ],
     "t": "En {mois}, on voit aussi les mâles, nettement plus petits que les femelles.",
     "a": "Les mâles se voient surtout en été.",
     "s": [
      "males"
     ]
    },
    {
     "m": [
      12,
      2
     ],
     "t": "En {mois}, la femelle passe l'hiver cachée sous une écorce.",
     "a": "L'hiver, la femelle reste cachée sous une écorce.",
     "s": [
      "hiver"
     ]
    },
    {
     "t": "Un fil relie sa cachette à sa toile. Quand il bouge, elle accourt.",
     "a": "Un fil relie sa cachette à sa toile.",
     "s": [
      "fil"
     ]
    }
   ],
   "autre": {
    "e": "Alyte accoucheur",
    "un": "un alyte accoucheur",
    "noms": [
     "L'épeire",
     "L'alyte"
    ],
    "phrase": "Il était dans votre piste : ce petit crapaud se cache aussi dans les vieux murs.",
    "cartes": [
     {
      "t": "Chez moi, le père porte les œufs sur ses pattes.",
      "q": 1,
      "e": "L'alyte doit à ce geste son nom d'accoucheur.",
      "s": [
       "oeufs"
      ],
      "ph": 1
     },
     {
      "t": "Mon chant ressemble à celui d'un petit hibou.",
      "q": 1,
      "e": "L'épeire, elle, ne chante pas.",
      "s": [
       "chant"
      ],
      "ph": 1
     },
     {
      "t": "J'attrape des papillons de nuit.",
      "q": 0,
      "e": "Les papillons de nuit se prennent dans la toile de l'épeire.",
      "s": [
       "papillons"
      ],
      "ph": 1
     },
     {
      "t": "Mon corps est très aplati.",
      "q": 0,
      "e": "L'alyte, lui, est petit et trapu.",
      "s": [
       "aplati"
      ],
      "p": 1,
      "ph": 1
     },
     {
      "t": "Mes petits passent parfois l'hiver dans l'eau.",
      "q": 1,
      "e": "Les têtards de l'alyte passent parfois l'hiver dans l'eau.",
      "s": [
       "tetards"
      ],
      "ph": 1
     }
    ],
    "d": [
     "cachette"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Mon corps plat se glisse dans la moindre fente.",
     "s": [
      "aplati"
     ],
     "ph": 1
    },
    {
     "t": "Les papillons de nuit se prennent dans ma toile.",
     "s": [
      "papillons"
     ]
    }
   ]
  },
  {
   "cle": "verdier",
   "espece": "Verdier d'Europe",
   "maniere": "silhouette",
   "signe": "Quelqu'un picore dans les herbes",
   "picto": "herbes",
   "indices": [
    {
     "t": "Un petit oiseau, un trait jaune vif sur l'aile.",
     "ph": 1,
     "img": "Images/verdier_d_europe.jpg",
     "cadre": [
      30.0,
      40.0,
      37.2
     ]
    },
    {
     "t": "Le plumage est vert olive, tête comprise.",
     "ph": 1,
     "img": "Images/verdier_d_europe.jpg",
     "cadre": [
      14.0,
      8.0,
      37.2
     ]
    }
   ],
   "croise": "Chardonneret élégant",
   "retenir": "Vert olive, un trait jaune vif sur l'aile, du jaune sur les côtés de la queue, un gros bec clair.",
   "repere": "Son allure",
   "appris": "Vert olive, un trait jaune vif sur l'aile.",
   "sujets": [
    "vert"
   ],
   "d": [
    "vert",
    "aile_jaune"
   ],
   "decor": "Images/Paysages/paysage_bocage_1.jpg",
   "photo": "Images/verdier_d_europe.jpg",
   "venue": [
    40.0,
    50.0
   ],
   "duo": [
    50.0,
    20.0
   ],
   "paris": [
    {
     "q": "Au printemps, comment le verdier mâle chante‑t‑il pour sa parade ?",
     "v": "En volant lentement",
     "f": "Caché dans l'herbe",
     "e": "Le verdier vole en battant lentement des ailes, comme un papillon, sans cesser de chanter.",
     "a": "Au printemps, le mâle chante en volant lentement, comme un papillon.",
     "s": [
      "vol_chant"
     ]
    },
    {
     "q": "Le verdier cueille une mûre. Qu'en mange‑t‑il ?",
     "v": "Seulement les graines",
     "f": "Seulement la pulpe",
     "e": "Le verdier presse le fruit dans son bec, jette la pulpe et ne garde que les graines.",
     "a": "Dans une mûre, il ne mange que les graines.",
     "s": [
      "mures"
     ]
    }
   ],
   "questions": [
    {
     "q": "En automne, quelles graines le verdier recherche‑t‑il ?",
     "v": "Celles de l'if et de l'aubépine",
     "f": "Celles du chêne et du noisetier",
     "e": "Le gros bec du verdier lui sert à décortiquer les graines.",
     "a": "En automne, il mange les graines de l'if et de l'aubépine.",
     "s": [
      "graines_automne"
     ],
     "d": [
      "graines_automne",
      "mures",
      "bec"
     ]
    },
    {
     "q": "L'hiver, le verdier vit en bande. Avec qui se mêle‑t‑il parfois ?",
     "v": "Des pinsons du Nord",
     "f": "Des mésanges bleues",
     "e": "Ces bandes d'hiver rassemblent des mangeurs de graines. Le verdier y côtoie aussi le bruant jaune.",
     "a": "L'hiver, il vit en bande avec d'autres mangeurs de graines.",
     "s": [
      "bandes"
     ]
    }
   ],
   "pres": {
    "taille": {
     "v": "14 à 16 cm, du bec à la queue",
     "c": "à peu près un téléphone portable"
    },
    "poids": {
     "v": "25 à 35 g",
     "c": "trois à quatre pièces de 2 euros"
    },
    "regime": {
     "v": "Graines, bourgeons",
     "c": "et de petits fruits",
     "s": [
      "bec"
     ],
     "sc": [
      "mures"
     ]
    },
    "ou": {
     "v": "Lisières, vergers, parcs et jardins",
     "c": "toute l'année, le jour",
     "s": [
      "jardins"
     ]
    }
   },
   "pistes": [
    {
     "e": "Linotte mélodieuse",
     "n": "Une linotte",
     "k": 1,
     "x": "La linotte, un petit oiseau brun, n'a pas de jaune sur l'aile."
    },
    {
     "e": "Moineau friquet",
     "n": "Un moineau friquet",
     "k": 1,
     "x": "L'aile du moineau friquet est brune, sans jaune."
    },
    {
     "e": "Chardonneret élégant",
     "n": "Un chardonneret",
     "k": 2,
     "x": "Le chardonneret adulte a la face rouge. Celle du verdier est vert olive."
    },
    {
     "e": "Verdier d'Europe",
     "n": "Un verdier d'Europe"
    }
   ],
   "moments": [
    {
     "m": [
      4,
      6
     ],
     "t": "En {mois}, la femelle couve quatre à six œufs, dans un arbre ou un buisson.",
     "a": "Il niche dans un arbre ou un buisson.",
     "s": [
      "nid"
     ]
    },
    {
     "m": [
      12,
      2
     ],
     "t": "En {mois}, il vit en bande, parfois avec des pinsons du Nord.",
     "a": "L'hiver, il vit en bande avec d'autres mangeurs de graines.",
     "s": [
      "bandes"
     ]
    },
    {
     "m": [
      9,
      11
     ],
     "t": "En {mois}, il cherche les graines de l'if et de l'aubépine.",
     "a": "En automne, il mange les graines de l'if et de l'aubépine.",
     "s": [
      "graines_automne"
     ]
    },
    {
     "t": "Il ne craint pas notre présence : on le voit dans les parcs et les jardins.",
     "a": "Il vit aussi dans les parcs et les jardins.",
     "s": [
      "jardins"
     ]
    }
   ],
   "autre": {
    "e": "Chardonneret élégant",
    "un": "un chardonneret",
    "noms": [
     "Le verdier",
     "Le chardonneret"
    ],
    "phrase": "Il était dans votre piste : lui aussi a du jaune sur l'aile.",
    "cartes": [
     {
      "t": "Mon bec clair est gros et épais.",
      "q": 0,
      "e": "Le bec du chardonneret est pointu.",
      "s": [
       "bec"
      ],
      "ph": 1
     },
     {
      "t": "Souvent, mon nid se balance tout au bout d'une branche.",
      "q": 1,
      "e": "La femelle du chardonneret bâtit ce nid seule, en une semaine environ.",
      "s": [
       "nid_branche"
      ],
      "ph": 1
     },
     {
      "t": "Mon cri est un « djjjiiii » vibrant.",
      "q": 0,
      "e": "Le chardonneret, lui, gazouille.",
      "s": [
       "cri"
      ],
      "ph": 1
     },
     {
      "t": "Je sais sortir les graines des têtes de cardère.",
      "q": 1,
      "e": "Le chardonneret est le seul de nos oiseaux à sortir ces graines.",
      "s": [
       "cardere"
      ],
      "ph": 1
     },
     {
      "t": "Les côtés de ma queue sont jaunes.",
      "q": 0,
      "e": "Le chardonneret n'a de jaune que sur l'aile.",
      "s": [
       "queue_jaune"
      ],
      "p": 1,
      "ph": 1
     }
    ],
    "d": [
     "aile_jaune"
    ],
    "dbis": []
   },
   "halte": [
    {
     "t": "Du jaune borde ma queue, des deux côtés.",
     "s": [
      "queue_jaune"
     ],
     "ph": 1
    },
    {
     "t": "Je lance un « djjjiiii » vibrant, encore et encore.",
     "s": [
      "cri"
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
// R595 : les mêmes dessins sans leurs mentions de taille, pour les deux empreintes à choisir
const RENCONTRE_TRACES_NUES = {
 "Empreintes/hermine.svg": "Empreintes/sans_mots/hermine.svg"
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
 ],
 "Massif armoricain|Baie du Mont-Saint-Michel": [
  {
   "a": "Milan noir",
   "b": "Les prairies humides",
   "nature_b": "element",
   "role": "Garde-manger",
   "question": "Où le milan noir trouve‑t‑il des campagnols, au temps des foins ?",
   "phrase": "Il survole les prairies fauchées, pour les campagnols.",
   "pieges": [
    "La roselière",
    "La falaise"
   ]
  },
  {
   "a": "Ablette",
   "b": "Sandre",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "Le sandre mange les petites ablettes.",
   "pieges": [
    "L'ablette nettoie les nageoires du sandre.",
    "Le sandre garde les œufs de l'ablette."
   ]
  },
  {
   "a": "Grenouille agile",
   "b": "Grenouille rousse",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Elles pondent parfois dans les mêmes mares.",
   "pieges": [
    "L'une pond dans le terrier de l'autre.",
    "La rousse porte les œufs de l'agile."
   ]
  },
  {
   "a": "Linotte mélodieuse",
   "b": "Les haies d'épineux",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où la linotte mélodieuse installe‑t‑elle son nid ?",
   "phrase": "La linotte cache son nid dans les buissons épineux.",
   "pieges": [
    "La roselière",
    "Les grèves de sable"
   ]
  },
  {
   "a": "Rainette verte",
   "b": "La roselière",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où la rainette verte peut‑elle grimper, tout près des mares ?",
   "phrase": "Elle grimpe dans les roseaux et les haies.",
   "pieges": [
    "La falaise",
    "Les champs cultivés"
   ]
  },
  {
   "a": "Pigeon biset",
   "b": "La falaise",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où le pigeon biset sauvage niche‑t‑il ?",
   "phrase": "Le pigeon biset sauvage niche dans les falaises.",
   "pieges": [
    "Les prairies humides",
    "La roselière"
   ]
  },
  {
   "a": "Bruant zizi",
   "b": "Bruant jaune",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Le zizi niche dans un buisson, le jaune souvent au sol.",
   "pieges": [
    "Le zizi est la femelle du bruant jaune.",
    "Le jaune pond dans le nid du zizi."
   ]
  },
  {
   "a": "Saumon atlantique",
   "b": "Lamproie marine",
   "role": "Passager",
   "question": "Quel est leur lien ?",
   "phrase": "En mer, la lamproie se fixe sur le saumon.",
   "pieges": [
    "Le saumon transporte les œufs de la lamproie.",
    "Le saumon et la lamproie ont des petits ensemble."
   ]
  },
  {
   "a": "Silure glane",
   "b": "Lamproie marine",
   "role": "Nouveau venu",
   "question": "Quel est leur lien ?",
   "phrase": "Le silure, poisson introduit, mange la lamproie.",
   "pieges": [
    "Le silure protège les œufs de la lamproie.",
    "La lamproie pond dans le terrier du silure."
   ]
  },
  {
   "a": "Anguille européenne",
   "b": "Saumon atlantique",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "L'anguille pond en mer, le saumon pond en rivière.",
   "pieges": [
    "L'anguille et le saumon pondent au même endroit.",
    "L'anguille se fixe sur le saumon, en mer."
   ]
  },
  {
   "a": "Crapaud calamite",
   "b": "Pélodyte ponctué",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Les têtards du pélodyte mangent les œufs du calamite.",
   "pieges": [
    "Le calamite porte les œufs du pélodyte.",
    "Le pélodyte creuse le terrier du calamite."
   ]
  },
  {
   "a": "Hirondelle de fenêtre",
   "b": "Les toits des maisons",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où l'hirondelle de fenêtre colle‑t‑elle son nid ?",
   "phrase": "Elle colle son nid de boue sous les toits.",
   "pieges": [
    "La roselière",
    "Les gros arbres"
   ]
  },
  {
   "a": "Épeire des fissures",
   "b": "Les gros arbres",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où l'épeire des fissures passe‑t‑elle l'hiver ?",
   "phrase": "Elle passe l'hiver sous l'écorce des arbres.",
   "pieges": [
    "Les champs cultivés",
    "Les prairies humides"
   ]
  },
  {
   "a": "Alyte accoucheur",
   "b": "Les vieux murs",
   "nature_b": "element",
   "role": "Sa maison",
   "question": "Où l'alyte accoucheur se cache‑t‑il le jour ?",
   "phrase": "L'alyte se cache dans les fissures des vieux murs.",
   "pieges": [
    "Les plantes flottantes de l'étang",
    "Les vasières"
   ]
  },
  {
   "a": "Verdier d'Europe",
   "b": "Chardonneret élégant",
   "role": "Passager",
   "question": "Quel est leur lien ?",
   "phrase": "Ils se transmettent une maladie aux mangeoires.",
   "pieges": [
    "Ils élèvent leurs petits dans le même nid.",
    "Ils chassent ensemble les insectes en vol."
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
   "x": "Elle pêche surtout des poissons. Elle mange aussi des écrevisses et des grenouilles.",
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
    "decor": "Images/Paysages/decor_eau.jpg",
    "a": 1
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
   "x": "Le castor entre aussi chez lui par l'eau, mais il ne mange que des plantes.",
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
    62.5,
    32.0,
    37.2
   ],
   "img": "Images/loutre_d_europe.jpg",
   "x": "Sa queue est longue. Celle du castor est plate, celle du blaireau est courte.",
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
   "x": "Son chant grave ondule. Le moyen-duc lance des « hou » espacés.",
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
    "teinte": "nuit",
    "a": 1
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
   "x": "En Finlande, la hulotte grise résiste mieux à la neige. Quand les hivers sont plus doux, la brune augmente.",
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
   "x": "La jeune hulotte grimpe avec ses griffes, bien avant de savoir voler. Ses parents continuent de la nourrir.",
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
   "x": "L'hiver, le pelage de l'hermine peut blanchir. Seul le bout de sa queue reste noir.",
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
   "px": 900,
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
   "x": "Elle le chasse souvent. Petite et très active, elle doit beaucoup manger.",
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
    "decor": "Images/Paysages/decor_bruyere.jpg",
    "a": 1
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
   "x": "Son brame intimide ses rivaux et impressionne les biches. Le chevreuil, lui, aboie.",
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
    "decor": "Images/Paysages/decor_bois.jpg",
    "a": 1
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
   "px": 1920,
   "gros": "Images/grand/cerf_elaphe.jpg",
   "x": "Les bois du cerf tombent chaque année, puis repoussent jusqu'à 2 cm par jour.",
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
    26.5,
    22.0,
    19.0
   ],
   "gros": "Images/grand/blaireau_europeen.jpg",
   "img": "Images/blaireau_europeen.jpg",
   "x": "Sa tête blanche porte deux bandes noires.",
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
   "decor": "Images/Paysages/decor_lieu.jpg",
   "a": 1,
   "x": "Le blaireau vit au ralenti pendant l'hiver, mais il n'hiberne pas.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "x": "Le jour, le blaireau se repose dans son terrier. Il sort surtout la nuit.",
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
   "x": "Il ronronne. La hulotte hulule, l'alouette lulu chante une douce mélodie.",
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
    "teinte": "soir",
    "a": 1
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
   "decor": "Images/Paysages/decor_bruyere.jpg",
   "apres": "Images/engoulevent_d_europe.jpg",
   "x": "Couleur d'écorce et couché dans le sens de la branche, l'engoulevent passe pour un bout de bois.",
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
    "decor": "Images/Paysages/decor_bruyere.jpg",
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
   "x": "L'engoulevent revient au printemps, pour nicher sur la lande. Il passe l'hiver en Afrique.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "x": "La salamandre sort surtout les nuits de pluie. Elle mange des limaces et des vers de terre.",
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
    "teinte": "nuit",
    "a": 1
   }
  },
  {
   "id": "salamandre-touche",
   "e": "Salamandre tachetée",
   "t": "touche",
   "q": "La salamandre se défend avec un poison. D'où sort‑il surtout ? Touchez l'endroit.",
   "f": "toucher",
   "decor": "photo",
   "ph": 1,
   "img": "Images/salamandre_tachetee.jpg",
   "zone": [
    45.0,
    28.0,
    60.0,
    47.0
   ],
   "rond": [
    52.0,
    37.0,
    11.0
   ],
   "ratio": 1.543,
   "aide": "Cherchez tout près de l'œil.",
   "aussi": {
    "zone": [
     0.0,
     38.0,
     44.5,
     58.0
    ],
    "t": "Oui, là aussi ! Mais les plus grosses glandes sont ailleurs."
   },
   "px": 1920,
   "gros": "Images/grand/salamandre_tachetee.jpg",
   "x": "Le poison vient de deux grosses glandes, derrière les yeux. D'autres suivent le dos.",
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
   "x": "Le dessin de chaque salamandre est unique. Les scientifiques la prennent en photo et la reconnaissent d'une année sur l'autre.",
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
    12.0,
    15.8,
    30.3
   ],
   "gros": "Images/grand/petit_paon_de_nuit.jpg",
   "img": "Images/petit_paon_de_nuit.jpg",
   "x": "Ce faux œil est dessiné sur son aile.",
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
   "x": "Adulte, il n'a pas de bouche. Seule sa chenille mange, surtout de la bruyère.",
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
    "decor": "Images/Paysages/decor_bruyere.jpg",
    "a": 1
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
   "a": 1,
   "x": "Le caloptéryx vierge préfère l'ombre. Le caloptéryx éclatant, lui, aime les rivières ensoleillées.",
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
   "x": "Le caloptéryx éclatant grandit aussi dans l'eau, mais il aime les rivières ensoleillées.",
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
   "x": "Le caloptéryx vierge vole de mai à septembre, une cinquantaine de jours seulement. L'hiver, les larves grandissent dans l'eau.",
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
   "x": "Le renard cherche aussi des vers, mais il vit seul. Le castor vit en famille et mange des plantes.",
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
   "x": "L'alouette lulu et la bécasse nichent aussi au sol, mais elles y préparent un nid.",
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
   "decor": "Images/Paysages/decor_eau.jpg",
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
    "decor": "Images/Paysages/decor_eau.jpg"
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
   "a": 1,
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "a": 1,
   "x": "La hulotte chasse surtout de petits rongeurs : des mulots et des campagnols.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "x": "L'hermine préfère le bocage, les prairies et les lisières. Elle va rarement en forêt.",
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
   "apres": "Images/cerf_elaphe_3.jpg",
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
   "x": "L'engoulevent a de grands yeux, pour voir la nuit.",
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
   "x": "L'hiver, la salamandre se met à l'abri sous le bois mort, jusqu'aux beaux jours.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "x": "Le petit paon de nuit passe l'hiver dans son cocon, et en sort au printemps.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "a": 1,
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "a": 1,
   "x": "Le caloptéryx vierge est très sensible à la pollution. Le voir voler est bon signe pour la rivière.",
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
    "decor": "Images/Paysages/decor_lieu.jpg",
    "a": 1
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
   "a": 1,
   "x": "Le caloptéryx chasse de petits insectes volants. Sa larve, dans l'eau, mange d'autres larves d'insectes.",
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
 ],
 "Massif armoricain|Baie du Mont-Saint-Michel": [
  {
   "id": "milan-table",
   "e": "Milan noir",
   "t": "table",
   "q": "Au bord de l'eau, qui se nourrit de poissons morts ?",
   "f": "portraits",
   "r": [
    "Milan noir",
    "Hirondelle de fenêtre",
    "Bruant zizi"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "ph": 1,
   "x": "Il ramasse ce qu'il trouve : poissons morts, cadavres, déchets. Il attrape aussi des rongeurs.",
   "s": [
    "menu"
   ],
   "retour": {
    "q": "Des poissons morts flottent sur le fleuve. Qu'en fait le milan noir ?",
    "f": "phrases",
    "r": [
     "Il les ramasse pour les manger",
     "Il les évite et cherche plus loin",
     "Il les cache pour l'hiver"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "milan-vf",
   "e": "Milan noir",
   "t": "vf",
   "q": "En Australie, des milans noirs transportent des brindilles enflammées.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_campagne_plaine_1.jpg",
   "a": 1,
   "x": "Ces milans étendent le feu pour faire sortir de petits animaux de leur cachette. D'autres rapaces du pays le feraient aussi.",
   "s": [
    "feu"
   ],
   "retour": {
    "q": "En Australie, pourquoi un milan noir étend‑il un feu de brousse ?",
    "f": "phrases",
    "r": [
     "Pour attraper les animaux en fuite",
     "Pour éloigner les autres rapaces",
     "Pour dégager l'herbe sous son nid"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_1.jpg",
    "a": 1
   }
  },
  {
   "id": "milan-saison",
   "e": "Milan noir",
   "t": "saison",
   "q": "En quelle saison le milan noir pond‑il ses œufs ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "La ponte a lieu vers la mi-avril. Les œufs sont couvés environ un mois.",
   "s": [
    "ponte"
   ],
   "retour": {
    "q": "En avril, où faut‑il chercher le nid du milan noir ?",
    "f": "phrases",
    "r": [
     "Haut dans un arbre",
     "Au sol, dans les roseaux",
     "Dans un trou de falaise"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_1.jpg"
   }
  },
  {
   "id": "milan-qui",
   "e": "Milan noir",
   "t": "qui",
   "q": "« Je garnis mon nid de chiffons. Je pars avant l'hiver. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Milan noir",
    "Corbeau freux",
    "Pigeon biset"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "Le corbeau freux, lui, reste ici toute l'année. Et le milan noir siffle, il ne croasse pas.",
   "s": [
    "nid_deco",
    "depart"
   ],
   "retour": {
    "q": "« Je vole leurs proies aux hérons. Je siffle en tremblant. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Milan noir",
     "Corbeau freux",
     "Pigeon biset"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/lieu_ma_msm.jpg"
   }
  },
  {
   "id": "rainette-oeil",
   "e": "Rainette verte",
   "t": "oeil",
   "q": "À quoi sert cette grosse bulle, sous la gorge de la rainette ?",
   "f": "photo",
   "r": [
    "À porter son chant très loin",
    "À flotter au milieu de la mare",
    "À garder de l'eau en réserve"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mares_2.jpg",
   "ph": 1,
   "cadre": [
    2.0,
    27.0,
    41.0
   ],
   "img": "Images/rainette_verte_2.jpg",
   "x": "Cette bulle est un sac de peau, que seul le mâle gonfle. Il rend sa voix bien plus forte.",
   "s": [
    "chant_loin"
   ],
   "retour": {
    "q": "La rainette est minuscule, et sa voix énorme. Comment fait le mâle ?",
    "f": "phrases",
    "r": [
     "Il gonfle un sac sous sa gorge",
     "Il chante dans un tronc creux",
     "Il chante posé sur un nénuphar"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mares_2.jpg",
    "ph": 1
   }
  },
  {
   "id": "rainette-saison",
   "e": "Rainette verte",
   "t": "saison",
   "q": "En quelle saison la rainette verte pond‑elle ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "La rainette pond en avril et en mai, dans une mare. Ses têtards y grandissent pendant deux à quatre mois.",
   "s": [
    "ponte",
    "tetards"
   ],
   "retour": {
    "q": "Comment sont les œufs de la rainette verte ?",
    "f": "phrases",
    "r": [
     "En petits paquets dans l'eau",
     "En longs cordons dans l'eau",
     "Collés un par un aux feuilles"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mares_1.jpg",
    "a": 1
   }
  },
  {
   "id": "rainette-table",
   "e": "Rainette verte",
   "t": "table",
   "q": "La nuit, que chasse surtout la rainette verte ?",
   "f": "phrases",
   "r": [
    "Des insectes qui volent",
    "De petits poissons",
    "Des œufs de grenouille"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mares_2.jpg",
   "teinte": "nuit",
   "a": 1,
   "x": "La rainette mange aussi des araignées et des limaces.",
   "s": [
    "chasse"
   ],
   "retour": {
    "q": "Une rainette verte est posée sur une feuille, la nuit. Que guette‑t‑elle ?",
    "f": "phrases",
    "r": [
     "Un insecte de passage",
     "Un têtard dans la mare",
     "Un fruit bien mûr"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_marais_1.jpg",
    "teinte": "nuit",
    "a": 1
   }
  },
  {
   "id": "rainette-jour",
   "e": "Rainette verte",
   "t": "jour",
   "q": "Midi, plein soleil. Où peut‑on voir une rainette verte ?",
   "f": "phrases",
   "r": [
    "Au soleil, sur une feuille",
    "Tout au fond de la mare",
    "Enfouie dans la vase"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mares_1.jpg",
   "x": "La rainette aime les bains de soleil. Pour ne pas se dessécher, elle replie ses pattes et ferme les yeux.",
   "s": [
    "soleil"
   ],
   "retour": {
    "q": "Une rainette verte se chauffe sur une feuille. Quel est le risque pour elle ?",
    "f": "phrases",
    "r": [
     "Perdre toute son eau",
     "Perdre sa couleur",
     "Attirer les moustiques"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mares_1.jpg",
    "a": 1
   }
  },
  {
   "id": "zizi-voix",
   "e": "Bruant zizi",
   "t": "voix",
   "q": "Du haut d'une haie, qui chante ainsi ?",
   "f": "cri",
   "r": [
    "Bruant zizi",
    "Bruant jaune",
    "Linotte mélodieuse"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "ph": 1,
   "cri": "Sons/bruant_zizi.mp3",
   "x": "Une seule note, répétée très vite. Le bruant jaune termine par une longue note aiguë.",
   "s": [
    "trille"
   ],
   "retour": {
    "q": "Comment est le chant du bruant zizi ?",
    "f": "phrases",
    "r": [
     "Une note répétée très vite",
     "Une longue phrase flûtée",
     "Deux notes graves et lentes"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_bocage_1.jpg",
    "a": 1
   }
  },
  {
   "id": "zizi-table",
   "e": "Bruant zizi",
   "t": "table",
   "q": "En hiver, où le bruant zizi trouve‑t‑il beaucoup de graines ?",
   "f": "phrases",
   "r": [
    "Dans les champs moissonnés",
    "Sous l'écorce des vieux arbres",
    "Dans les pommes de pin"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "a": 1,
   "x": "Le bruant zizi picore les graines tombées. Si l'on laboure trop tôt, elles disparaissent sous la terre.",
   "s": [
    "chaumes"
   ],
   "retour": {
    "q": "On laboure tous les champs dès l'automne. Qu'arrive‑t‑il au bruant zizi ?",
    "f": "phrases",
    "r": [
     "Il manque de graines l'hiver",
     "Il perd la place de son nid",
     "Il ne trouve plus de vers de terre"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "zizi-oeil",
   "e": "Bruant zizi",
   "t": "oeil",
   "q": "Ce bruant zizi n'a pas la gorge noire. Pourquoi ?",
   "f": "photo",
   "r": [
    "C'est une femelle",
    "C'est un mâle un peu trop maigre",
    "C'est un très vieux mâle"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_bocage_2.jpg",
   "ph": 1,
   "cadre": [
    3.0,
    3.0,
    45.0
   ],
   "img": "Images/bruant_zizi_2.jpg",
   "x": "La femelle est finement striée, sans masque noir : elle se confond avec la haie.",
   "s": [
    "femelle"
   ],
   "retour": {
    "q": "À quoi reconnaît‑on la femelle du bruant zizi ?",
    "f": "phrases",
    "r": [
     "À sa poitrine striée",
     "À sa gorge toute noire",
     "À sa tête rouge vif"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_bocage_2.jpg",
    "ph": 1
   }
  },
  {
   "id": "zizi-vf",
   "e": "Bruant zizi",
   "t": "vf",
   "q": "L'hiver, le bruant zizi garde ses graines pour lui et chasse les pinsons.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/paysage_bocage_2.jpg",
   "a": 1,
   "x": "Au contraire, le bruant zizi se mêle aux bandes de pinsons et d'autres bruants pour chercher des graines.",
   "s": [
    "bande_hiver"
   ],
   "retour": {
    "q": "En janvier, avec qui peut‑on voir le bruant zizi ?",
    "f": "phrases",
    "r": [
     "Avec des pinsons, en bande",
     "Avec des hirondelles, en vol",
     "Toujours seul, loin des autres"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "saumon-table",
   "e": "Saumon atlantique",
   "t": "table",
   "q": "En mer, la lamproie marine se colle à un poisson pour se nourrir. Lequel ?",
   "f": "portraits",
   "r": [
    "Saumon atlantique",
    "Brème commune",
    "Silure glane"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "ph": 1,
   "x": "La lamproie s'accroche avec sa bouche en ventouse. Elle choisit aussi des aloses, et même des requins.",
   "s": [
    "lamproie"
   ],
   "retour": {
    "q": "En mer, qu'est-ce qui peut s'accrocher au flanc d'un saumon ?",
    "f": "phrases",
    "r": [
     "Une lamproie, pour son sang",
     "Une anguille, pour voyager",
     "Un silure, pour le dévorer"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mer_1.jpg",
    "a": 1
   },
   "lien": "Lamproie marine"
  },
  {
   "id": "saumon-vf",
   "e": "Saumon atlantique",
   "t": "vf",
   "q": "Le saumon retrouve la rivière de sa naissance grâce à sa vue.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/paysage_riviere_plaine_2.jpg",
   "a": 1,
   "x": "Le nez du saumon le guide : il reconnaît l'odeur de sa rivière, et y revient pondre.",
   "s": [
    "odorat"
   ],
   "retour": {
    "q": "Comment le saumon retrouve‑t‑il la rivière où il est né ?",
    "f": "phrases",
    "r": [
     "À son odeur",
     "À sa température",
     "À son bruit"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "saumon-oeil",
   "e": "Saumon atlantique",
   "t": "oeil",
   "q": "Ce jeune saumon vit entre les galets. À quoi lui sert ce dessin sombre ?",
   "f": "photo",
   "r": [
    "À passer inaperçu",
    "À effrayer les hérons",
    "À séduire les femelles"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_riviere_plaine_1.jpg",
   "ph": 1,
   "cadre": [
    50.0,
    5.0,
    46.0
   ],
   "img": "Images/saumon_atlantique_2.jpg",
   "x": "Taches et barres sombres confondent le jeune saumon avec le fond. L'adulte, lui, devient argenté.",
   "s": [
    "camouflage"
   ],
   "retour": {
    "q": "Où se cachent les jeunes saumons ?",
    "f": "phrases",
    "r": [
     "Entre les galets du fond",
     "Dans la vase des étangs",
     "Sous les bateaux du port"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_1.jpg"
   }
  },
  {
   "id": "saumon-pluie",
   "e": "Saumon atlantique",
   "t": "pluie",
   "q": "C'est novembre, l'eau est froide. Que cherche la femelle du saumon ?",
   "f": "phrases",
   "r": [
    "Des graviers, pour y pondre",
    "De la vase, pour s'y enfouir",
    "Un banc, pour repartir en mer"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_riviere_plaine_3.jpg",
   "a": 1,
   "x": "La femelle pond de novembre à janvier, dans une rivière fraîche, au fond couvert de graviers.",
   "s": [
    "ponte"
   ],
   "retour": {
    "q": "Où la femelle du saumon pond‑elle ses œufs ?",
    "f": "phrases",
    "r": [
     "Dans les graviers de la rivière",
     "Sur les plantes au bord des étangs",
     "Au milieu de la mer"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_3.jpg",
    "a": 1
   }
  },
  {
   "id": "anguille-vf",
   "e": "Anguille européenne",
   "t": "vf",
   "q": "Personne n'a encore vu une anguille européenne pondre.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mer_1.jpg",
   "a": 1,
   "x": "On n'a jamais trouvé les œufs de l'anguille en mer non plus. Sa reproduction garde son mystère.",
   "s": [
    "mystere"
   ],
   "retour": {
    "q": "Que sait‑on de la ponte de l'anguille européenne ?",
    "f": "phrases",
    "r": [
     "Personne ne l'a jamais vue",
     "Elle a lieu près des côtes",
     "Elle dure tout l'été"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mer_1.jpg",
    "a": 1
   }
  },
  {
   "id": "anguille-table",
   "e": "Anguille européenne",
   "t": "table",
   "q": "Que mange l'anguille pendant son long voyage vers l'océan ?",
   "f": "phrases",
   "r": [
    "Rien, elle vit sur ses réserves",
    "Des petits poissons, chaque nuit",
    "Des algues, tout au long du trajet"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_estuaires_1.jpg",
   "a": 1,
   "x": "Avant le départ, l'anguille a fait des réserves de graisse. Son ventre ne digère même plus.",
   "s": [
    "reserves"
   ],
   "retour": {
    "q": "L'anguille part pour l'océan. Pourquoi a‑t‑elle grossi avant ?",
    "f": "phrases",
    "r": [
     "Elle ne mangera plus en route",
     "Elle doit flotter en surface",
     "Elle doit résister au froid"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_estuaires_2.jpg",
    "a": 1
   }
  },
  {
   "id": "anguille-pluie",
   "e": "Anguille européenne",
   "t": "pluie",
   "q": "Un barrage bloque la rivière. On pose une rampe de brosses mouillées. Et l'anguille ?",
   "f": "phrases",
   "r": [
    "Elle grimpe entre les brosses",
    "Elle saute par-dessus la rampe",
    "Elle attend une crue pour passer"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_riviere_plaine_2.jpg",
   "a": 1,
   "x": "La jeune anguille rampe entre les brosses humides, et la rivière lui est rouverte.",
   "s": [
    "brosses"
   ],
   "retour": {
    "q": "Pourquoi pose-t‑on une rampe de brosses mouillées contre un barrage, pour l'anguille ?",
    "f": "phrases",
    "r": [
     "Pour qu'elle puisse grimper",
     "Pour lui nettoyer la peau",
     "Pour la garder en aval"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_riviere_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "anguille-jour",
   "e": "Anguille européenne",
   "t": "jour",
   "q": "En hiver, de jeunes anguilles entrent dans l'estuaire. À quoi ressemblent‑elles ?",
   "f": "phrases",
   "r": [
    "À de petits fils transparents",
    "À de petits têtards tout ronds",
    "À de gros vers tout noirs"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_estuaires_2.jpg",
   "teinte": "nuit",
   "ph": 1,
   "x": "Ces jeunes anguilles s'appellent des civelles : longues de six à sept centimètres, elles arrivent de l'océan.",
   "s": [
    "civelles"
   ],
   "retour": {
    "q": "De quelle couleur est une très jeune anguille, à son arrivée de l'océan ?",
    "f": "phrases",
    "r": [
     "Elle est transparente",
     "Elle est toute noire",
     "Elle est rayée de jaune"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_estuaires_1.jpg",
    "ph": 1
   }
  },
  {
   "id": "calamite-oeil",
   "e": "Crapaud calamite",
   "t": "oeil",
   "q": "Pourquoi la gorge de ce crapaud calamite est‑elle si gonflée ?",
   "f": "photo",
   "r": [
    "Il est en train de chanter",
    "Il vient d'avaler une proie",
    "Il respire sous l'eau"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mares_2.jpg",
   "teinte": "nuit",
   "ph": 1,
   "cadre": [
    4.0,
    6.0,
    42.0
   ],
   "img": "Images/crapaud_calamite_2.jpg",
   "x": "Ce crapaud est un mâle : son sac de peau, bleu violacé, porte sa voix dans la nuit.",
   "s": [
    "gorge"
   ],
   "retour": {
    "q": "Quand le mâle du crapaud calamite chante, que voit‑on ?",
    "f": "phrases",
    "r": [
     "Sa gorge, bleu violacé, qui gonfle",
     "Sa gorge, jaune vif, qui gonfle",
     "Sa gorge, toute blanche, qui gonfle"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mares_2.jpg",
    "teinte": "nuit",
    "ph": 1
   }
  },
  {
   "id": "calamite-table",
   "e": "Crapaud calamite",
   "t": "table",
   "q": "Des têtards mangent les œufs du crapaud calamite. Lesquels surtout ?",
   "f": "phrases",
   "r": [
    "Ceux du pélodyte",
    "Ceux de la rainette",
    "Ceux de l'alyte"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_mares_1.jpg",
   "a": 1,
   "x": "Le pélodyte pond dans les mêmes flaques, et ses têtards sont gros.",
   "s": [
    "oeufs_manges"
   ],
   "retour": {
    "q": "Pourquoi les œufs du crapaud calamite sont‑ils en danger près du pélodyte ?",
    "f": "phrases",
    "r": [
     "Les têtards du pélodyte les mangent",
     "Les pélodytes adultes les écrasent",
     "Le venin du pélodyte les empoisonne"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_mares_2.jpg",
    "a": 1
   },
   "lien": "Pélodyte ponctué"
  },
  {
   "id": "calamite-vf",
   "e": "Crapaud calamite",
   "t": "vf",
   "q": "Un chœur de crapauds calamites peut s'entendre à près de deux kilomètres.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_dunes_1.jpg",
   "teinte": "nuit",
   "a": 1,
   "x": "Par nuit calme, les trilles des crapauds calamites portent très loin. Les femelles arrivent, attirées par le chant.",
   "s": [
    "portee"
   ],
   "retour": {
    "q": "À quoi sert le chœur nocturne des crapauds calamites ?",
    "f": "phrases",
    "r": [
     "À attirer les femelles",
     "À faire fuir les hérons",
     "À annoncer la pluie"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_dunes_2.jpg",
    "teinte": "nuit",
    "a": 1
   }
  },
  {
   "id": "calamite-pluie",
   "e": "Crapaud calamite",
   "t": "pluie",
   "q": "Des flaques peu profondes restent dans le sable. Qui en profite pour pondre ?",
   "f": "portraits",
   "r": [
    "Crapaud calamite",
    "Anguille européenne",
    "Épinoche"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "Il pond en longs cordons, là où aucun poisson ne mange ses œufs.",
   "s": [
    "ponte",
    "sans_poisson"
   ],
   "retour": {
    "q": "Pourquoi le crapaud calamite pond‑il dans des flaques plutôt que dans un étang ?",
    "f": "phrases",
    "r": [
     "Il n'y a pas de poissons",
     "L'eau y est plus froide",
     "L'eau y est plus profonde"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_dunes_1.jpg",
    "a": 1
   }
  },
  {
   "id": "hirondelle-touche",
   "e": "Hirondelle de fenêtre",
   "t": "touche",
   "q": "Touchez la tache blanche qui trahit l'hirondelle de fenêtre, vue de dos.",
   "f": "toucher",
   "decor": "photo",
   "ph": 1,
   "img": "Images/hirondelle_de_fenetre.jpg",
   "zone": [
    29.0,
    39.0,
    38.5,
    57.0
   ],
   "rond": [
    33.8,
    48.5,
    8.0
   ],
   "ratio": 1.5,
   "aide": "Cherchez entre le dos et la queue.",
   "px": 960,
   "x": "Ce blanc, juste avant la queue, se voit de loin. L'hirondelle rustique ne l'a pas.",
   "s": [
    "croupion"
   ],
   "retour": {
    "q": "Des hirondelles volent. Comment reconnaître celle de fenêtre, vue de dos ?",
    "f": "phrases",
    "r": [
     "À sa tache blanche avant la queue",
     "À ses longs filets au bout de la queue",
     "À son dos brun, sans aucun reflet"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_1.jpg",
    "ph": 1
   }
  },
  {
   "id": "hirondelle-vf",
   "e": "Hirondelle de fenêtre",
   "t": "vf",
   "q": "Des moineaux s'installent souvent dans les nids de l'hirondelle de fenêtre.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
   "a": 1,
   "x": "Les moineaux chassent même parfois ses occupants. Dans certaines colonies, plus de la moitié des nids changent ainsi de main.",
   "s": [
    "voleur"
   ],
   "retour": {
    "q": "Un moineau domestique sort d'un nid d'hirondelle de fenêtre. Que fait‑il là ?",
    "f": "phrases",
    "r": [
     "Il a pris le nid pour lui",
     "Il apporte à manger aux petits",
     "Il vient réparer le nid abîmé"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "hirondelle-saison",
   "e": "Hirondelle de fenêtre",
   "t": "saison",
   "q": "En quelle saison l'hirondelle de fenêtre revient‑elle chez nous ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "L'hirondelle part vers le sud au début de l'automne, et revient en avril ou en mai.",
   "s": [
    "arrivee"
   ],
   "retour": {
    "q": "En décembre, le nid sous le toit est vide. Où est l'hirondelle de fenêtre ?",
    "f": "phrases",
    "r": [
     "Partie vers le sud",
     "Endormie dans un grenier",
     "Cachée dans les roseaux"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_1.jpg",
    "a": 1
   }
  },
  {
   "id": "hirondelle-jour",
   "e": "Hirondelle de fenêtre",
   "t": "jour",
   "q": "Combien de fois le couple d'hirondelles rapporte‑t‑il de la boue pour un nid ?",
   "f": "phrases",
   "r": [
    "Environ mille fois",
    "Environ cent fois",
    "Environ dix fois"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_estuaires_2.jpg",
   "a": 1,
   "x": "Le couple ramasse la boue au bord des flaques, dans son bec. Le chantier peut durer deux semaines.",
   "s": [
    "becquees"
   ],
   "retour": {
    "q": "Que viennent chercher des hirondelles de fenêtre au bord d'une flaque ?",
    "f": "phrases",
    "r": [
     "De la boue pour leur nid",
     "Des graines tombées au sol",
     "Des têtards pour leurs petits"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_1.jpg"
   }
  },
  {
   "id": "epeire-jour",
   "e": "Épeire des fissures",
   "t": "jour",
   "q": "L'épeire des fissures est cachée loin de sa toile. Comment sent‑elle une proie ?",
   "f": "phrases",
   "r": [
    "Un fil la relie à la toile",
    "Elle voit très bien de loin",
    "Elle sent son odeur"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "teinte": "nuit",
   "a": 1,
   "x": "Quand un insecte se débat, le fil bouge. L'épeire sort alors de sa fente.",
   "s": [
    "fil"
   ],
   "retour": {
    "q": "À quoi sert le fil tendu entre la toile et la cachette de l'épeire des fissures ?",
    "f": "phrases",
    "r": [
     "À la prévenir d'une prise",
     "À faire sécher sa toile",
     "À guider ses petits"
    ],
    "ok": 0,
    "decor": "Images/Paysages/lieu_ma_msm.jpg",
    "teinte": "nuit",
    "a": 1
   }
  },
  {
   "id": "epeire-vf",
   "e": "Épeire des fissures",
   "t": "vf",
   "q": "L'hiver, il ne reste aucune épeire des fissures adulte.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "a": 1,
   "x": "Des femelles passent l'hiver engourdies, sous les écorces. Certaines vivraient plus de deux ans.",
   "s": [
    "hiver"
   ],
   "retour": {
    "q": "En janvier, où peut‑on trouver une épeire des fissures ?",
    "f": "phrases",
    "r": [
     "Engourdie sous une écorce",
     "Au centre d'une toile neuve",
     "Au fond d'une mare"
    ],
    "ok": 0,
    "decor": "Images/Paysages/lieu_ma_msm.jpg",
    "a": 1
   }
  },
  {
   "id": "epeire-pluie",
   "e": "Épeire des fissures",
   "t": "pluie",
   "q": "Une épeire des fissures marche sur votre main. Que risquez-vous au pire ?",
   "f": "phrases",
   "r": [
    "Une morsure sans danger",
    "Une piqûre très grave",
    "Une brûlure qui dure"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
   "a": 1,
   "x": "L'épeire peut mordre, mais c'est sans danger pour nous. Le mieux est de la laisser tranquille.",
   "s": [
    "danger"
   ],
   "retour": {
    "q": "L'épeire des fissures est‑elle dangereuse pour nous ?",
    "f": "phrases",
    "r": [
     "Non, même si elle peut mordre",
     "Oui, son venin est mortel",
     "Oui, ses poils brûlent la peau"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_campagne_plaine_2.jpg",
    "a": 1
   }
  },
  {
   "id": "epeire-qui",
   "e": "Épeire des fissures",
   "t": "qui",
   "q": "« Le jour, une fente me cache. Chaque soir, je tisse. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Épeire des fissures",
    "Alyte accoucheur",
    "Pélodyte ponctué"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "ph": 1,
   "x": "L'alyte se cache aussi dans les murs, mais il ne tisse rien.",
   "s": [
    "toile",
    "cachette"
   ],
   "retour": {
    "q": "« Ma toile est ronde. Les papillons de nuit s'y prennent. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Épeire des fissures",
     "Alyte accoucheur",
     "Rainette verte"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/lieu_ma_msm.jpg",
    "ph": 1
   }
  },
  {
   "id": "verdier-saison",
   "e": "Verdier d'Europe",
   "t": "saison",
   "q": "En quelle saison le verdier d'Europe pond‑il ses premiers œufs ?",
   "f": "saisons",
   "r": [
    "Printemps",
    "Été",
    "Automne",
    "Hiver"
   ],
   "ok": 0,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "x": "La première ponte a lieu en avril. La femelle couve quatre à six œufs, dans un arbre ou un buisson.",
   "s": [
    "nid"
   ],
   "retour": {
    "q": "En mai, où faut‑il chercher le nid du verdier d'Europe ?",
    "f": "phrases",
    "r": [
     "Dans un arbre ou un buisson",
     "Au sol, parmi les herbes hautes",
     "Dans le trou d'un vieux mur"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_bocage_1.jpg"
   }
  },
  {
   "id": "verdier-vf",
   "e": "Verdier d'Europe",
   "t": "vf",
   "q": "Avec une mûre, le verdier d'Europe ne garde que les graines.",
   "f": "vf",
   "r": [
    "Vrai",
    "Faux"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_bocage_1.jpg",
   "a": 1,
   "x": "Le verdier presse le fruit dans son bec et jette la pulpe. En automne, il cherche aussi les graines d'aubépine et d'if.",
   "s": [
    "mures"
   ],
   "retour": {
    "q": "Un verdier d'Europe tient une mûre dans son bec. Que va‑t‑il en faire ?",
    "f": "phrases",
    "r": [
     "Jeter la pulpe, garder les graines",
     "Avaler le fruit entier, d'un coup",
     "Cacher le fruit pour l'hiver prochain"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_bocage_2.jpg",
    "a": 1
   }
  },
  {
   "id": "verdier-qui",
   "e": "Verdier d'Europe",
   "t": "qui",
   "q": "« Mon cri est un djjjiiii vibrant. Je reste ici tout l'hiver. » Qui suis-je ?",
   "f": "portraits",
   "r": [
    "Verdier d'Europe",
    "Hirondelle de fenêtre",
    "Bruant zizi"
   ],
   "ok": 0,
   "noms": 1,
   "decor": "Images/Paysages/lieu_ma_msm.jpg",
   "ph": 1,
   "x": "Il reste ici toute l'année. On le reconnaît à son cri vibrant, répété.",
   "s": [
    "cri",
    "mures"
   ],
   "retour": {
    "q": "« Je jette la pulpe des mûres. Je reste ici tout l'hiver. » Qui suis-je ?",
    "f": "portraits",
    "r": [
     "Verdier d'Europe",
     "Hirondelle de fenêtre",
     "Bruant zizi"
    ],
    "ok": 0,
    "noms": 1,
    "decor": "Images/Paysages/lieu_ma_msm.jpg",
    "ph": 1
   }
  },
  {
   "id": "verdier-oeil",
   "e": "Verdier d'Europe",
   "t": "oeil",
   "q": "Ce bec épais est un outil. À quoi sert‑il au verdier d'Europe ?",
   "f": "photo",
   "r": [
    "À décortiquer les graines",
    "À percer l'écorce des arbres",
    "À attraper des mouches en vol"
   ],
   "ok": 0,
   "decor": "Images/Paysages/paysage_bocage_2.jpg",
   "ph": 1,
   "cadre": [
    14.0,
    8.0,
    37.2
   ],
   "img": "Images/verdier_d_europe.jpg",
   "x": "Le bec en cône du verdier ouvre l'enveloppe des graines. Il mange aussi des bourgeons et de petits fruits.",
   "s": [
    "bec"
   ],
   "retour": {
    "q": "Que mange surtout le verdier d'Europe, avec son gros bec ?",
    "f": "phrases",
    "r": [
     "Des graines et des bourgeons",
     "Des mouches et des moucherons",
     "Des vers de terre et des limaces"
    ],
    "ok": 0,
    "decor": "Images/Paysages/paysage_bocage_2.jpg",
    "ph": 1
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
    43.0,
    38.0
   ],
   "gros": "Images/grand/vipere_peliade.jpg",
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
  ],
  "pictos": [
   "lande",
   "haie"
  ]
 },
 "Gravelot à collier interrompu": {
  "g": "m",
  "groupe": "plage",
  "notes": [
   "Je cours sur le sable, puis je m'arrête net.",
   "Mes œufs reposent sur le sable, dans une petite cuvette.",
   "Si vous venez trop près, je fais semblant d'avoir une aile cassée.",
   "Un trait noir part de mes épaules, et s'arrête avant ma gorge."
  ],
  "titres": [
   "Sur le sable",
   "Mon nid",
   "Ma ruse",
   "Mon trait noir",
   "Le détail"
  ],
  "annonce": {
   "img": "Images/Paysages/paysage_dunes_1.jpg",
   "x": 80.0,
   "y": 70.0,
   "k": 1.3
  },
  "moments": [
   "En haut de la plage",
   "Près des algues"
  ],
  "vues": [
   {
    "img": "Images/Paysages/paysage_dunes_2.jpg",
    "x": 30.0,
    "y": 80.0,
    "k": 1.4
   },
   {
    "img": "Images/Paysages/paysage_estuaires_2.jpg",
    "x": 70.0,
    "y": 85.0,
    "k": 1.6
   }
  ],
  "detail": {
   "img": "Images/gravelot_a_collier_interrompu.jpg",
   "q": "Mon trait noir ne fait pas le tour. Qui suis-je ?",
   "alt": "Un trait noir sur le côté du cou, qui ne se rejoint pas devant",
   "cadre": [
    27.0,
    17.0,
    37.2
   ],
   "ratio": 1.4056
  },
  "proches": [
   {
    "e": "Grand gravelot",
    "x": "Un collier noir complet, et des pattes orange."
   },
   {
    "e": "Petit gravelot",
    "x": "Un cercle jaune entoure son œil."
   },
   {
    "e": "Bécasseau sanderling",
    "x": "Il court avec les vagues, sans trait noir au cou."
   },
   {
    "e": "Tournepierre à collier",
    "x": "Plus gros, il retourne les galets et les algues."
   }
  ],
  "vient": "Au printemps, il pose ses œufs à même le sable, en haut de la plage.",
  "pourquoi": {
   "q": "Pourquoi est‑il si rare ?",
   "r": [
    "On marche sur ses œufs sans les voir",
    "Ses œufs se voient de bien trop loin",
    "On le chasse encore"
   ],
   "x": [
    "",
    "Au contraire : ses œufs ont la couleur du sable.",
    "Non : c'est un oiseau protégé, on ne le chasse pas."
   ],
   "e": "Ses œufs ont la couleur du sable : on les écrase sans le savoir. Il s'installe là parce que le sable y est nu, et que la mer dépose à manger juste à côté."
  },
  "aide": [
   "Au printemps et en été, évitez le haut de la plage, et gardez votre chien en laisse.",
   "Des enclos autour des nids, jusqu'à l'éclosion des œufs."
  ],
  "pictos": [
   "eau",
   "feuille"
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
