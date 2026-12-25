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
     "t": "Cinq doigts en éventail, reliés par une palmure.",
     "img": "Empreintes/loutre_d_europe.svg"
    },
    {
     "t": "À côté, une petite crotte. Elle sent un peu le poisson."
    }
   ],
   "croise": "Castor d'Europe",
   "retenir": "Corps long et fuselé, gorge plus claire, longue queue épaisse et pointue.",
   "appris": "Ses cinq doigts sont reliés par une palmure.",
   "sujets": [
    "doigts"
   ],
   "protection": "Ici, elle a survécu quand elle disparaissait ailleurs.",
   "protectionSujets": [],
   "paris": [
    {
     "q": "Qu'est-ce qui la garde au chaud dans l'eau ?",
     "v": "Des poils accrochés entre eux, comme une fermeture éclair",
     "f": "Une épaisse couche de graisse, sous la peau",
     "e": "L'eau n'atteint pas sa peau : elle a environ 70 000 poils sur la surface d'un ongle.",
     "a": "Ses poils s'accrochent comme une fermeture éclair.",
     "s": [
      "poils"
     ]
    },
    {
     "q": "Quand ses petits peuvent‑ils naître ?",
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
     "x": "Le castor mange de l'écorce. Qui pêche, ici ?"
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
     "t": "Ses petits naissent en toute saison : en ce moment aussi, une catiche peut abriter des loutrons. Leur mère leur apprend à pêcher pendant près d'un an.",
     "a": "Ses petits naissent en toute saison.",
     "s": [
      "naissance"
     ]
    },
    {
     "t": "Elle vit seule et sort surtout la nuit. Son gîte, la catiche, est caché sous la berge : on y entre par l'eau.",
     "a": "On entre dans son gîte par l'eau.",
     "s": [
      "gite"
     ]
    }
   ],
   "autre": {
    "e": "Castor d'Europe",
    "noms": [
     "La loutre",
     "Le castor"
    ],
    "phrase": "On les confond souvent : loutre ou castor ?",
    "cartes": [
     {
      "t": "Un gîte appelé catiche",
      "q": 0,
      "e": "Le castor, lui, vit dans une hutte ou un terrier.",
      "s": [
       "gite"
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
   "retenir": "Grosse tête ronde, sans aigrettes, et de grands yeux noirs.",
   "appris": "Elle rejette en pelotes les poils et les os de ses repas.",
   "sujets": [
    "pelote"
   ],
   "avecVoix": "Au pied d'un arbre creux, une pelote de poils et de petits os.",
   "paris": [
    {
     "q": "Que fait le jeune avant de savoir voler ?",
     "v": "Il quitte le nid et grimpe dans les branches",
     "f": "Il reste au nid jusqu'à voler parfaitement",
     "e": "S'il tombe au sol, il remonte à l'arbre avec ses griffes. Ses parents continuent de le nourrir.",
     "a": "Le jeune grimpe aux arbres avant de savoir voler.",
     "s": [
      "jeune"
     ],
     "img": "Images/chouette_hulotte_2.jpg"
    },
    {
     "q": "Il en existe des grises et des brunes. Lesquelles supportent mieux la neige ?",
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
     "x": "Le moyen-duc lance des « hou » graves et espacés. La voix de la hulotte ondule."
    },
    {
     "e": "Chouette hulotte",
     "n": "Une chouette hulotte"
    }
   ],
   "moments": [
    {
     "m": [
      10,
      2
     ],
     "t": "Elle chante beaucoup en ce moment. C'est en automne et en hiver qu'on l'entend le plus.",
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
     "t": "Elle niche, dans un trou d'arbre parfois creusé par un pic noir. Elle y élève trois à cinq petits.",
     "a": "Elle niche dans un trou d'arbre.",
     "s": [
      "nid"
     ],
     "img": "Images/chouette_hulotte_3.jpg"
    },
    {
     "t": "Elle ne construit jamais de nid. Un trou d'arbre lui suffit, parfois creusé par un pic noir.",
     "a": "Elle ne construit jamais de nid.",
     "s": [
      "nid"
     ],
     "img": "Images/chouette_hulotte_3.jpg"
    }
   ],
   "autre": {
    "e": "Hibou moyen-duc",
    "noms": [
     "La hulotte",
     "Le moyen-duc"
    ],
    "phrase": "On les confond souvent : hulotte ou moyen-duc ?",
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
      "t": "Deux longues aigrettes sur la tête",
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
     }
    ]
   }
  },
  {
   "cle": "hermine",
   "espece": "Hermine",
   "maniere": "detail",
   "signe": "Quelque chose a filé",
   "indices": [
    {
     "t": "Un corps long et fin, brun dessus, blanc dessous."
    },
    {
     "t": "Belette ou hermine ? Touchez le détail qui tranche.",
     "img": "Images/hermine.jpg"
    }
   ],
   "croise": "Belette",
   "retenir": "Corps long et fin, dessus brun, dessous blanc, bout de la queue noir.",
   "appris": "Le bout de sa queue est noir.",
   "sujets": [
    "queue_noire"
   ],
   "paris": [
    {
     "q": "Combien doit-elle manger chaque jour ?",
     "v": "Entre un quart et la moitié de son poids",
     "f": "Presque rien : un campagnol par semaine",
     "e": "Petite et très active, elle perd vite sa chaleur.",
     "a": "Elle mange chaque jour entre un quart et la moitié de son poids.",
     "s": [
      "faim"
     ],
     "img": "Images/hermine_3.jpg"
    },
    {
     "q": "Combien de temps ses embryons peuvent‑ils rester en pause ?",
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
     "x": "La belette n'a pas de noir au bout de la queue."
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
     "t": "En hiver, son pelage peut devenir tout blanc. Le bout de la queue, lui, reste noir.",
     "a": "L'hiver, son pelage peut devenir tout blanc.",
     "s": [
      "blanc"
     ],
     "img": "Images/hermine_2.jpg"
    },
    {
     "m": [
      4,
      5
     ],
     "t": "Ses petits naissent en ce moment, de quatre à neuf. Avant cela, l'embryon est resté en pause environ neuf mois.",
     "a": "Ses embryons restent en pause environ neuf mois.",
     "s": [
      "pause"
     ]
    },
    {
     "m": [
      6,
      6
     ],
     "t": "C'est la saison des amours. Mais l'embryon reste en pause environ neuf mois : les petits naîtront au printemps prochain.",
     "a": "Ses embryons restent en pause environ neuf mois.",
     "s": [
      "pause"
     ]
    },
    {
     "t": "Elle s'accouple au printemps ou en été, mais l'embryon reste en pause environ neuf mois. Ses petits naissent au printemps suivant.",
     "a": "Ses embryons restent en pause environ neuf mois.",
     "s": [
      "pause"
     ]
    },
    {
     "t": "Elle vit seule. Pour logis, elle prend souvent le terrier d'une de ses proies.",
     "a": "Elle loge souvent dans le terrier d'une de ses proies.",
     "s": [
      "logis"
     ]
    }
   ],
   "autre": {
    "e": "Belette",
    "noms": [
     "L'hermine",
     "La belette"
    ],
    "phrase": "On les confond souvent : hermine ou belette ?",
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
   "signe": "Une ombre dans la brume",
   "indices": [
    {
     "t": "Dans la brume, une bête haute sur pattes.",
     "img": "Silhouettes/cerf_elaphe.svg"
    },
    {
     "t": "La brume se lève : de grands bois, très ramifiés."
    }
   ],
   "croise": "Sanglier",
   "retenir": "Le mâle porte de grands bois ramifiés. La femelle, la biche, n'en a pas.",
   "appris": "Ses grands bois sont très ramifiés.",
   "sujets": [
    "bois_forme"
   ],
   "geste": {
    "g": "traces",
    "e": "Renard roux"
   },
   "paris": [
    {
     "q": "Que deviennent ses bois au fil des années ?",
     "v": "Ils tombent chaque année, puis repoussent très vite",
     "f": "Ils ne tombent jamais et gagnent 2 cm par an",
     "e": "Au printemps et en été, ils poussent jusqu'à 2 cm par jour, sous une peau qui les nourrit : le velours.",
     "a": "Ses bois tombent, puis repoussent jusqu'à 2 cm par jour.",
     "s": [
      "repousse"
     ]
    },
    {
     "q": "Comment rend-il son brame plus grave ?",
     "v": "Il descend son larynx jusqu'en bas du cou",
     "f": "Il remonte son larynx tout près de la bouche",
     "e": "Une voix grave le fait paraître plus grand : elle intimide ses rivaux et impressionne les biches.",
     "a": "Pour bramer, il descend son larynx jusqu'en bas du cou.",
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
     "x": "Les bois du chevreuil sont courts et droits."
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
     "t": "De la mi-septembre à la mi-octobre, c'est le brame. Le cerf descend son larynx jusqu'en bas du cou : sa voix devient plus grave.",
     "a": "Pour bramer, il descend son larynx jusqu'en bas du cou.",
     "s": [
      "larynx"
     ]
    },
    {
     "m": [
      11,
      4
     ],
     "t": "Les biches portent leur petit en ce moment, pendant huit mois. Il naîtra en mai ou en juin.",
     "a": "La femelle porte son petit pendant huit mois.",
     "s": [
      "gestation"
     ],
     "img": "Images/cerf_elaphe_2.jpg"
    },
    {
     "m": [
      5,
      6
     ],
     "t": "Les faons naissent dans les herbes hautes, le pelage taché de blanc. Si vous en trouvez un seul, n'y touchez pas.",
     "a": "Ses petits naissent dans les herbes hautes, tachés de blanc.",
     "s": [
      "faon"
     ],
     "img": "Images/cerf_elaphe_3.jpg"
    },
    {
     "t": "La biche porte son petit pendant huit mois. Elle n'a qu'un faon, au pelage taché de blanc.",
     "a": "La femelle porte son petit pendant huit mois.",
     "s": [
      "gestation"
     ],
     "img": "Images/cerf_elaphe_3.jpg"
    }
   ],
   "autre": {
    "e": "Chevreuil",
    "noms": [
     "Le cerf",
     "Le chevreuil"
    ],
    "phrase": "On les confond souvent : cerf ou chevreuil ?",
    "cartes": [
     {
      "t": "Un brame, à l'automne",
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
   "signe": "De la terre fraîche",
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
   "appris": "Il creuse un seul terrier, immense, à plusieurs entrées.",
   "sujets": [
    "terrier"
   ],
   "paris": [
    {
     "q": "Que fait-il de son grand terrier ?",
     "v": "Il le partage parfois avec des renards ou des lapins",
     "f": "Il l'abandonne chaque hiver pour en creuser un neuf",
     "e": "Il y a de la place : certains terriers ont une centaine d'entrées.",
     "a": "Il partage parfois son terrier avec des renards ou des lapins.",
     "s": [
      "partage"
     ]
    },
    {
     "q": "Où fait-il ses besoins ?",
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
     "x": "Le putois vit seul. Qui a besoin d'un terrier aussi grand ?"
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
     "t": "Il ralentit beaucoup, sans hiberner. Il reste avec son clan, dans son terrier : la taissonnière.",
     "a": "L'hiver, il ralentit, mais il n'hiberne pas.",
     "s": [
      "clan",
      "hiver"
     ]
    },
    {
     "m": [
      2,
      3
     ],
     "t": "Ses petits naissent en ce moment, au fond du terrier. Ce sont les blaireautins, de deux à sept.",
     "a": "Ses petits naissent à la fin de l'hiver.",
     "s": [
      "petits"
     ],
     "img": "Images/blaireau_europeen_2.jpg"
    },
    {
     "t": "Il vit en clan, dans son terrier : la taissonnière. Ses petits, de deux à sept, s'appellent des blaireautins.",
     "a": "Il vit en clan, dans son terrier.",
     "s": [
      "clan"
     ],
     "img": "Images/blaireau_europeen_2.jpg"
    }
   ],
   "autre": {
    "e": "Renard roux",
    "noms": [
     "Le blaireau",
     "Le renard"
    ],
    "phrase": "Ils partagent parfois le même terrier. Blaireau ou renard ?",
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
    "bis": "Ils sortent tous les deux la nuit, dans les mêmes bois. Blaireau ou renard ?"
   }
  },
  {
   "cle": "engoulevent",
   "espece": "Engoulevent d'Europe",
   "maniere": "voix",
   "signe": "Des ailes qui claquent",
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
   "appris": "La nuit, il fait claquer ses ailes.",
   "sujets": [
    "claque"
   ],
   "photo": "Images/engoulevent_d_europe_2.jpg",
   "protection": "Ici, il niche au sol, dans la lande. Le pâturage et la fauche la gardent ouverte.",
   "protectionSujets": [
    "ponte"
   ],
   "paris": [
    {
     "q": "Le jour, comment se pose‑t‑il souvent sur une branche ?",
     "v": "Allongé, dans le sens de la branche",
     "f": "Suspendu dessous, la tête en bas",
     "e": "Couleur d'écorce, il passe pour un simple bout de bois.",
     "a": "Allongé sur sa branche, il passe pour un bout de bois.",
     "s": [
      "branche"
     ]
    },
    {
     "q": "Quand part-il en migration, à l'automne ?",
     "v": "Une dizaine de jours après la pleine lune",
     "f": "À n'importe quel moment, sans lien avec la lune",
     "e": "Au clair de lune, il chasse deux fois plus d'insectes et fait le plein d'énergie avant de partir.",
     "a": "Il part en général une dizaine de jours après la pleine lune.",
     "s": [
      "lune"
     ]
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
     "x": "L'alouette lulu chante une douce mélodie. L'engoulevent fait claquer ses ailes."
    },
    {
     "e": "Engoulevent d'Europe",
     "n": "Un engoulevent"
    }
   ],
   "moments": [
    {
     "m": [
      10,
      3
     ],
     "t": "En ce moment, il est en Afrique, où il passe l'hiver. Il reviendra sur la lande au printemps.",
     "a": "Il passe l'hiver en Afrique.",
     "s": [
      "afrique"
     ],
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      5,
      5
     ],
     "t": "Il est revenu d'Afrique, où il a passé l'hiver. Bientôt, un ou deux œufs seront posés à même le sol.",
     "a": "Il passe l'hiver en Afrique.",
     "s": [
      "afrique",
      "ponte"
     ],
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      6,
      7
     ],
     "t": "Il niche en ce moment : un ou deux œufs, posés à même le sol. S'il y a une deuxième ponte, le mâle s'occupe seul des premiers petits.",
     "a": "Il pond à même le sol, sans faire de nid.",
     "s": [
      "ponte"
     ],
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      9,
      9
     ],
     "t": "Il va bientôt partir pour l'Afrique, en général une dizaine de jours après la pleine lune.",
     "a": "Il part en général une dizaine de jours après la pleine lune.",
     "s": [
      "lune"
     ],
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "t": "Il ne fait aucun nid : un ou deux œufs, à même le sol. S'il y a une deuxième ponte, le mâle s'occupe seul des premiers petits.",
     "a": "Il pond à même le sol, sans faire de nid.",
     "s": [
      "ponte"
     ],
     "img": "Images/engoulevent_d_europe.jpg"
    }
   ],
   "autre": {
    "e": "Alouette lulu",
    "noms": [
     "L'engoulevent",
     "L'alouette lulu"
    ],
    "phrase": "Tous deux nichent au sol, dans la lande. Engoulevent ou alouette lulu ?",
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
     "t": "Quatre pattes, et des branchies en plumeau.",
     "img": "Images/salamandre_tachetee_2.jpg"
    }
   ],
   "croise": "Cordulégastre annelé",
   "retenir": "Noire et luisante, à grosses marques jaunes ; un corps trapu, des pattes courtes.",
   "appris": "Ses larves ont quatre pattes et des branchies en plumeau.",
   "sujets": [
    "larve_pattes"
   ],
   "paris": [
    {
     "q": "Que deviennent ses marques jaunes d'une année à l'autre ?",
     "v": "Rien : leur dessin est unique et sert à la reconnaître",
     "f": "Elles changent de place quand elle grandit",
     "e": "Les scientifiques la photographient, puis comparent les dessins d'une année à l'autre.",
     "a": "Le dessin de ses marques jaunes est unique.",
     "s": [
      "dessin"
     ]
    },
    {
     "q": "Ses couleurs vives annoncent‑elles un vrai danger ?",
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
     "x": "Le cordulégastre est un insecte : sa larve a six pattes."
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
     "t": "Elle s'abrite sous le bois mort ou sous une pierre, et ralentit jusqu'aux beaux jours.",
     "a": "L'hiver, elle s'abrite sous le bois mort et ralentit.",
     "s": [
      "hiver"
     ]
    },
    {
     "t": "Elle ne pond pas : elle dépose dans l'eau des larves déjà formées, jusqu'à 70.",
     "a": "Elle ne pond pas : ses larves naissent déjà formées.",
     "s": [
      "larve_formee"
     ]
    }
   ],
   "autre": {
    "e": "Cordulégastre annelé",
    "noms": [
     "La salamandre",
     "Le cordulégastre"
    ],
    "phrase": "Leurs larves grandissent dans les mêmes ruisseaux. Salamandre ou cordulégastre ?",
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
   "signe": "De grandes ailes posées",
   "indices": [
    {
     "t": "Au printemps, un papillon se pose dans la lande."
    },
    {
     "t": "Ce mâle sent une femelle à près d'un kilomètre. Touchez ce qui le lui permet.",
     "img": "Images/petit_paon_de_nuit.jpg"
    }
   ],
   "croise": "Damier de la succise",
   "retenir": "Un gros faux œil sur chaque aile, et la pointe des ailes avant rosée.",
   "appris": "Le mâle sent une femelle à près d'un kilomètre.",
   "sujets": [
    "odeur"
   ],
   "protection": "Ici, sa chenille mange la bruyère. Le pâturage et la fauche gardent la lande ouverte.",
   "protectionSujets": [
    "bruyere"
   ],
   "paris": [
    {
     "q": "Quand le mâle et la femelle volent‑ils ?",
     "v": "Lui en plein jour, elle seulement la nuit",
     "f": "Tous les deux la nuit, jamais le jour",
     "e": "Le jour, la femelle reste posée dans la végétation basse et attire les mâles.",
     "a": "Le mâle vole en plein jour, la femelle seulement la nuit.",
     "s": [
      "vol"
     ]
    },
    {
     "q": "Comment son cocon le protège‑t‑il des prédateurs ?",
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
     "x": "Le damier a des antennes fines, en massue."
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
   "aides": [
    "Ces ronds sont de faux yeux. Cherchez vers la tête.",
    "Regardez tout en haut du corps, au‑dessus des ailes."
   ],
   "trouve": "Des antennes larges comme des plumes. Celles du damier sont fines, en massue.",
   "moments": [
    {
     "m": [
      4,
      6
     ],
     "t": "Le papillon vole en ce moment, et il n'a pas de bouche. Sa chenille, elle, mangera de la bruyère ou de la ronce.",
     "a": "Le papillon n'a pas de bouche.",
     "s": [
      "bouche",
      "bruyere"
     ]
    },
    {
     "m": [
      12,
      2
     ],
     "t": "Il passe l'hiver dans un cocon en entonnoir. Le papillon pourra en sortir ; un prédateur ne peut pas y entrer.",
     "a": "De son cocon, on peut sortir, mais pas y entrer.",
     "s": [
      "cocon"
     ]
    },
    {
     "t": "Sa chenille mange de la bruyère ou de la ronce, puis file un cocon en entonnoir : on peut en sortir, pas y entrer.",
     "a": "De son cocon, on peut sortir, mais pas y entrer.",
     "s": [
      "cocon",
      "bruyere"
     ],
     "img": "Images/petit_paon_de_nuit_2.jpg"
    },
    {
     "t": "Le papillon n'a pas de bouche. C'est sa chenille qui mange : de la bruyère, de la ronce ou du prunellier.",
     "a": "Le papillon n'a pas de bouche.",
     "s": [
      "bouche",
      "bruyere"
     ],
     "img": "Images/petit_paon_de_nuit_2.jpg"
    }
   ],
   "autre": {
    "e": "Damier de la succise",
    "noms": [
     "Le petit paon",
     "Le damier"
    ],
    "phrase": "Ils volent au printemps, dans les mêmes landes. Petit paon ou damier ?",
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
   "signe": "Un éclat bleu-vert",
   "indices": [
    {
     "t": "Un corps qui brille comme du métal, des ailes repliées au repos."
    },
    {
     "t": "L'éclatant a une bande sombre sur une aile claire. Touchez la différence.",
     "img": "Images/calopteryx_vierge.jpg"
    }
   ],
   "croise": "Caloptéryx éclatant",
   "retenir": "Le mâle a les ailes entièrement bleu‑noir ; la femelle, des ailes brunes avec un point blanc au bout.",
   "appris": "Les ailes du mâle sont sombres jusqu'au bout.",
   "sujets": [
    "ailes_sombres"
   ],
   "protection": "Ici, le voir voler est bon signe : il est très sensible à la pollution de l'eau.",
   "protectionSujets": [
    "pollution"
   ],
   "paris": [
    {
     "q": "Comment le mâle montre‑t‑il un bon endroit où pondre ?",
     "v": "Il se pose quelques secondes sur l'eau",
     "f": "Il y apporte un petit insecte en cadeau",
     "e": "Il choisit des plantes flottantes de son territoire. La femelle y pondra si l'endroit lui convient.",
     "a": "Pour montrer où pondre, le mâle se pose sur l'eau.",
     "s": [
      "pondre"
     ]
    },
    {
     "q": "Que dit sa présence au bord d'une rivière ?",
     "v": "Que l'eau y est en bon état",
     "f": "Que l'eau y est polluée : il s'en accommode",
     "e": "Très sensible à la pollution, il revient dans les rivières assainies.",
     "a": "Il revient dans les rivières assainies.",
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
     "x": "L'éclatant a une bande sombre sur une aile claire."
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
     "t": "Il vole en ce moment, pour une cinquantaine de jours seulement. Avant cela, sa larve a vécu un à deux ans dans l'eau.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "s": [
      "larve"
     ],
     "img": "Images/calopteryx_vierge_2.jpg"
    },
    {
     "m": [
      11,
      3
     ],
     "t": "Aucun ne vole en ce moment. Mais les larves sont là, dans l'eau : elles y vivent un à deux ans.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "s": [
      "larve"
     ]
    },
    {
     "t": "Sa larve vit un à deux ans dans l'eau. L'adulte, lui, ne vole qu'une cinquantaine de jours.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "s": [
      "larve"
     ],
     "img": "Images/calopteryx_vierge_2.jpg"
    }
   ],
   "autre": {
    "e": "Caloptéryx éclatant",
    "noms": [
     "Le vierge",
     "L'éclatant"
    ],
    "phrase": "On les confond souvent : vierge ou éclatant ?",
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
 "Empreintes/cerf_elaphe.svg": [
  36.8,
  "5 cm"
 ],
 "Empreintes/renard_roux.svg": [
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
    "La truite prévient la loutre quand un danger approche.",
    "La loutre surveille les œufs de la truite."
   ]
  },
  {
   "a": "Chouette hulotte",
   "b": "Mulot sylvestre",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "La hulotte mange beaucoup de mulots.",
   "pieges": [
    "Le mulot dort au chaud dans le nid de la hulotte.",
    "La hulotte et le mulot mangent les mêmes graines."
   ]
  },
  {
   "a": "Hermine",
   "b": "Lapin de garenne",
   "role": "Garde-manger",
   "question": "Quel est leur lien ?",
   "phrase": "L'hermine mange souvent le lapin de garenne.",
   "pieges": [
    "L'hermine et le lapin broutent la même herbe.",
    "L'hermine garde les petits du lapin."
   ]
  },
  {
   "a": "Cerf élaphe",
   "b": "Chevreuil",
   "role": "Voisins",
   "question": "Quel est leur lien ?",
   "phrase": "Ils vivent dans les mêmes forêts.",
   "pieges": [
    "Le chevreuil est le petit du cerf.",
    "Le chevreuil vit en forêt, le cerf dans les marais salants."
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
    "Les vasières",
    "Les vieux murs"
   ]
  }
 ]
};
