// ============================================================
// LES RENCONTRES — généré par Code\Outils\gen_rencontres.py (étapes R531 et R532) depuis Données\rencontres.xlsx. Ne pas modifier à la main.
// Une partie, un animal (85_rencontre.js). pistes : k = l'indice qui l'écarte ; la bonne n'en a pas.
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
   "doute": {
    "e": "Castor d'Europe",
    "t": "Le castor vit au bord des mêmes rivières. Une griffe dédoublée lui sert de peigne."
   },
   "retenir": "Corps long et fuselé, gorge plus claire, longue queue épaisse et pointue.",
   "pari": {
    "q": "Qu'est-ce qui la garde au chaud dans l'eau ?",
    "v": "Des poils accrochés entre eux, comme une fermeture éclair",
    "f": [
     "Une épaisse couche de graisse, sous la peau"
    ],
    "e": "L'eau n'atteint pas sa peau : elle a environ 70 000 poils sur la surface d'un ongle."
   },
   "souvenir": {
    "q": "Comment la loutre reste‑t‑elle au chaud dans l'eau ?",
    "v": "Ses poils accrochés arrêtent l'eau",
    "f": [
     "Une épaisse couche de graisse",
     "Elle ne nage qu'en été"
    ],
    "e": "Ils s'accrochent comme une fermeture éclair : sa peau reste sèche.",
    "de": "pari"
   },
   "appris": {
    "piste": "Ses cinq doigts sont reliés par une palmure.",
    "pari": "Ses poils s'accrochent comme une fermeture éclair.",
    "cartes": "Son gîte s'appelle la catiche."
   },
   "protection": "Ici, elle a survécu quand elle disparaissait ailleurs.",
   "geste": {
    "g": "traces",
    "e": "Blaireau européen"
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
     "x": "Cinq doigts aussi, mais des griffes et pas de palmure."
    },
    {
     "e": "Castor d'Europe",
     "n": "Un castor",
     "k": 2,
     "x": "Le castor mange de l'écorce. Qui pêche, ici ?",
     "g": "Non, gardez-le : lui aussi a les pieds palmés."
    },
    {
     "e": "Loutre d'Europe",
     "n": "Une loutre",
     "g": "Non, gardez-la : elle a les pieds palmés."
    }
   ],
   "moments": [
    {
     "m": [
      1,
      12
     ],
     "t": "Ses petits naissent en toute saison : en ce moment aussi, une catiche peut abriter des loutrons. Leur mère leur apprend à pêcher pendant près d'un an.",
     "a": "Ses petits naissent en toute saison."
    }
   ],
   "autre": {
    "e": "Castor d'Europe",
    "noms": [
     "La loutre",
     "Le castor"
    ],
    "cartes": [
     [
      "Un gîte appelé catiche",
      0,
      "Le castor, lui, vit dans une hutte ou un terrier."
     ],
     [
      "Une queue plate et écailleuse",
      1,
      "Celle de la loutre est épaisse et pointue."
     ],
     [
      "De l'écorce au menu",
      1,
      "La loutre mange surtout des poissons, des écrevisses et des grenouilles."
     ]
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
     "t": "Au pied d'un arbre creux, une pelote de poils et de petits os."
    },
    {
     "t": "Un hululement grave et modulé."
    }
   ],
   "doute": {
    "e": "Hibou moyen-duc",
    "t": "Le hibou moyen-duc chasse la nuit dans les mêmes bois. Dérangé, il s'étire contre un tronc comme une branche cassée."
   },
   "retenir": "Grosse tête ronde, sans aigrettes, et de grands yeux noirs.",
   "pari": {
    "q": "Que fait le jeune avant de savoir voler ?",
    "v": "Il quitte le nid et grimpe dans les branches",
    "f": [
     "Il reste au nid jusqu'à voler parfaitement"
    ],
    "e": "S'il tombe au sol, il remonte à l'arbre avec ses griffes. Ses parents continuent de le nourrir.",
    "img": "Images/chouette_hulotte_2.jpg"
   },
   "souvenir": {
    "q": "Que fait le jeune de la hulotte avant de savoir voler ?",
    "v": "Il grimpe dans les branches",
    "f": [
     "Il reste au fond du nid",
     "Il suit sa mère au sol"
    ],
    "e": "S'il tombe, il remonte à l'arbre avec ses griffes.",
    "de": "pari"
   },
   "appris": {
    "piste": "Elle rejette en pelotes les poils et les os de ses repas.",
    "pari": "Le jeune grimpe aux arbres avant de savoir voler.",
    "cartes": "Ses grands yeux sont noirs, et sa tête toute ronde."
   },
   "geste": {
    "g": "voix",
    "e": "Hibou moyen-duc"
   },
   "pistes": [
    {
     "e": "Engoulevent d'Europe",
     "n": "Un engoulevent",
     "k": 1,
     "x": "L'engoulevent ne mange que des insectes."
    },
    {
     "e": "Bécasse des bois",
     "n": "Une bécasse",
     "k": 1,
     "x": "La bécasse cherche des vers et des insectes dans le sol."
    },
    {
     "e": "Hibou moyen-duc",
     "n": "Un hibou moyen-duc",
     "k": 2,
     "x": "Ses « hou » sont graves et espacés. Cette voix-ci ondule.",
     "g": "Non, gardez-le : il chasse les campagnols et les mulots."
    },
    {
     "e": "Chouette hulotte",
     "n": "Une chouette hulotte",
     "g": "Non, gardez-la : elle chasse les campagnols et les mulots."
    }
   ],
   "moments": [
    {
     "m": [
      10,
      2
     ],
     "t": "Elle chante beaucoup en ce moment. C'est en automne et en hiver qu'on l'entend le plus.",
     "a": "C'est en automne et en hiver qu'on l'entend le plus."
    },
    {
     "m": [
      3,
      3
     ],
     "t": "Elle niche, dans un trou d'arbre parfois creusé par un pic noir. Elle y élève trois à cinq petits.",
     "a": "Elle niche dans un trou d'arbre.",
     "img": "Images/chouette_hulotte_3.jpg"
    },
    {
     "t": "Elle ne construit jamais de nid. Un trou d'arbre lui suffit, parfois creusé par un pic noir.",
     "a": "Elle ne construit jamais de nid.",
     "img": "Images/chouette_hulotte_3.jpg"
    }
   ],
   "autre": {
    "e": "Hibou moyen-duc",
    "noms": [
     "La hulotte",
     "Le moyen-duc"
    ],
    "cartes": [
     [
      "De grands yeux noirs",
      0,
      "Ceux du moyen-duc sont orangés."
     ],
     [
      "Deux longues aigrettes sur la tête",
      1,
      "La hulotte a la tête toute ronde."
     ],
     [
      "Un ancien nid de corneille",
      1,
      "La hulotte, elle, préfère un trou d'arbre."
     ]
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
   "doute": {
    "e": "Belette",
    "t": "La belette vit au même endroit. Elle circule volontiers le long des haies et des murets."
   },
   "retenir": "Corps long et fin, dessus brun, dessous blanc, bout de la queue noir.",
   "pari": {
    "q": "Combien doit-elle manger chaque jour ?",
    "v": "Entre un quart et la moitié de son poids",
    "f": [
     "Presque rien : un campagnol par semaine"
    ],
    "e": "Petite et très active, elle perd vite sa chaleur.",
    "img": "Images/hermine_3.jpg"
   },
   "souvenir": {
    "q": "Qu'est-ce qui distingue l'hermine de la belette ?",
    "v": "Le bout de la queue noir",
    "f": [
     "Le ventre blanc",
     "Le corps long et fin"
    ],
    "e": "Le reste, elles l'ont toutes les deux.",
    "de": "piste"
   },
   "appris": {
    "piste": "Le bout de sa queue est noir.",
    "pari": "Elle mange chaque jour entre un quart et la moitié de son poids.",
    "cartes": "La belette est encore plus petite qu'elle."
   },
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
     "x": "Ce campagnol a le ventre gris."
    },
    {
     "e": "Belette",
     "n": "Une belette",
     "k": 2,
     "x": "Cherchez encore ce qui les sépare.",
     "g": "Non, gardez-la : elle est brune dessus, blanche dessous."
    },
    {
     "e": "Hermine",
     "n": "Une hermine",
     "g": "Non, gardez-la : elle est brune dessus, blanche dessous."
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
     "img": "Images/hermine_2.jpg"
    },
    {
     "m": [
      4,
      5
     ],
     "t": "Ses petits naissent en ce moment, de quatre à neuf. Avant cela, l'embryon est resté en pause environ neuf mois.",
     "a": "Ses embryons restent en pause environ neuf mois."
    },
    {
     "m": [
      6,
      6
     ],
     "t": "C'est la saison des amours. Mais l'embryon reste en pause environ neuf mois : les petits naîtront au printemps prochain.",
     "a": "Ses embryons restent en pause environ neuf mois."
    },
    {
     "t": "Elle s'accouple au printemps ou en été, mais l'embryon reste en pause environ neuf mois. Ses petits naissent au printemps suivant.",
     "a": "Ses embryons restent en pause environ neuf mois."
    }
   ],
   "autre": {
    "e": "Belette",
    "noms": [
     "L'hermine",
     "La belette"
    ],
    "cartes": [
     [
      "Le plus petit carnivore du monde",
      1,
      "La belette est encore plus petite que l'hermine."
     ],
     [
      "Neuf mois de pause avant les petits",
      0,
      "Rien de tel chez la belette."
     ]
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
     "t": "La brume cache l'animal. Dans la boue, deux sabots côte à côte.",
     "img": "Empreintes/cerf_elaphe.svg"
    },
    {
     "t": "La brume se lève : de grands bois, très ramifiés.",
     "img": "Silhouettes/cerf_elaphe.svg"
    }
   ],
   "doute": {
    "e": "Sanglier",
    "t": "Le sanglier sort surtout la nuit, lui aussi. Il se roule dans la boue pour se rafraîchir."
   },
   "retenir": "Le mâle porte de grands bois ramifiés. La femelle, la biche, n'en a pas.",
   "pari": {
    "q": "Que deviennent ses bois au fil des années ?",
    "v": "Ils tombent chaque année, puis repoussent très vite",
    "f": [
     "Ils ne tombent jamais et gagnent 2 cm par an"
    ],
    "e": "Au printemps et en été, ils poussent jusqu'à 2 cm par jour, sous une peau qui les nourrit : le velours."
   },
   "souvenir": {
    "q": "Combien les bois du cerf peuvent-ils pousser en un jour ?",
    "v": "Environ 2 centimètres",
    "f": [
     "Environ 2 millimètres",
     "Environ 20 centimètres"
    ],
    "e": "C'est au printemps et en été. Ils tombent et repoussent chaque année.",
    "de": "pari"
   },
   "appris": {
    "piste": "Ses grands bois sont très ramifiés.",
    "pari": "Ses bois tombent, puis repoussent jusqu'à 2 cm par jour.",
    "cartes": "Lui brame ; le chevreuil aboie."
   },
   "geste": {
    "g": "traces",
    "e": "Renard roux"
   },
   "pistes": [
    {
     "e": "Lièvre d'Europe",
     "n": "Un lièvre",
     "k": 1,
     "x": "Le lièvre laisse des doigts, pas des sabots."
    },
    {
     "e": "Chevreuil",
     "n": "Un chevreuil",
     "k": 2,
     "x": "Les bois du chevreuil sont courts et droits.",
     "g": "Non, gardez-le : il marche aussi sur deux sabots."
    },
    {
     "e": "Sanglier",
     "n": "Un sanglier",
     "k": 2,
     "x": "Le sanglier n'a pas de bois.",
     "g": "Non, gardez-le : lui aussi laisse deux sabots."
    },
    {
     "e": "Cerf élaphe",
     "n": "Un cerf",
     "g": "Non, gardez-le : il marche sur deux sabots."
    }
   ],
   "moments": [
    {
     "m": [
      9,
      10
     ],
     "t": "De la mi-septembre à la mi-octobre, c'est le brame. Le cerf descend son larynx jusqu'en bas du cou : sa voix devient plus grave.",
     "a": "Pour bramer, il descend son larynx jusqu'en bas du cou."
    },
    {
     "m": [
      11,
      4
     ],
     "t": "Les biches portent leur petit en ce moment, pendant huit mois. Il naîtra en mai ou en juin.",
     "a": "La femelle porte son petit pendant huit mois.",
     "img": "Images/cerf_elaphe_2.jpg"
    },
    {
     "m": [
      5,
      6
     ],
     "t": "Les faons naissent dans les herbes hautes, le pelage taché de blanc. Si vous en trouvez un seul, n'y touchez pas.",
     "a": "Ses petits naissent dans les herbes hautes, tachés de blanc.",
     "img": "Images/cerf_elaphe_3.jpg"
    },
    {
     "t": "La biche porte son petit pendant huit mois. Elle n'a qu'un faon, au pelage taché de blanc.",
     "a": "La femelle porte son petit pendant huit mois.",
     "img": "Images/cerf_elaphe_3.jpg"
    }
   ],
   "autre": {
    "e": "Chevreuil",
    "noms": [
     "Le cerf",
     "Le chevreuil"
    ],
    "cartes": [
     [
      "Un brame, à l'automne",
      0,
      "Le chevreuil, lui, aboie."
     ],
     [
      "Des bois courts et droits",
      1,
      "Ceux du cerf sont grands et ramifiés."
     ],
     [
      "Pas de queue visible",
      1,
      "Celle du cerf est courte, sur une tache claire."
     ]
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
   "doute": {
    "e": "Putois d'Europe",
    "t": "Le putois chasse surtout la nuit. En automne, il se fait des réserves de grenouilles et de crapauds."
   },
   "retenir": "Tête blanche à deux bandes noires, dos gris, ventre et pattes noirs.",
   "pari": {
    "q": "Que fait-il de son grand terrier ?",
    "v": "Il le partage parfois avec des renards ou des lapins",
    "f": [
     "Il l'abandonne chaque hiver pour en creuser un neuf"
    ],
    "e": "Il y a de la place : certains terriers ont une centaine d'entrées."
   },
   "souvenir": {
    "q": "Que fait parfois le blaireau de son grand terrier ?",
    "v": "Il le partage avec des renards ou des lapins",
    "f": [
     "Il le bouche pour l'hiver",
     "Il le quitte chaque été"
    ],
    "e": "Il y a de la place : certains ont une centaine d'entrées.",
    "de": "pari"
   },
   "appris": {
    "piste": "Il creuse un seul terrier, immense, à plusieurs entrées.",
    "pari": "Il partage parfois son terrier avec des renards ou des lapins."
   },
   "geste": {
    "g": "traces",
    "e": "Renard roux"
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
     "x": "Le putois vit seul. Qui a besoin d'un terrier aussi grand ?",
     "g": "Non, gardez-le : lui aussi marque cinq doigts et des griffes."
    },
    {
     "e": "Blaireau européen",
     "n": "Un blaireau",
     "g": "Non, gardez-le : il marque cinq doigts et des griffes."
    }
   ],
   "moments": [
    {
     "m": [
      12,
      1
     ],
     "t": "Il ralentit beaucoup, sans hiberner. Il reste avec son clan, dans son terrier : la taissonnière.",
     "a": "L'hiver, il ralentit, mais il n'hiberne pas."
    },
    {
     "m": [
      2,
      3
     ],
     "t": "Ses petits naissent en ce moment, au fond du terrier. Ce sont les blaireautins, de deux à sept.",
     "a": "Ses petits naissent à la fin de l'hiver.",
     "img": "Images/blaireau_europeen_2.jpg"
    },
    {
     "t": "Il vit en clan, dans son terrier : la taissonnière. Ses petits, de deux à sept, s'appellent des blaireautins.",
     "a": "Il vit en clan, dans son terrier.",
     "img": "Images/blaireau_europeen_2.jpg"
    }
   ]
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
   "doute": {
    "e": "Alouette lulu",
    "t": "L'alouette lulu chante de jour comme de nuit. Elle peut nicher dès le mois de mars."
   },
   "retenir": "Plumage gris-brun marbré, longues ailes pointues, pattes très courtes.",
   "pari": {
    "q": "Le jour, comment se pose‑t‑il souvent sur une branche ?",
    "v": "Allongé, dans le sens de la branche",
    "f": [
     "Suspendu dessous, la tête en bas"
    ],
    "e": "Couleur d'écorce, il passe pour un simple bout de bois."
   },
   "souvenir": {
    "q": "Le jour, comment l'engoulevent se cache‑t‑il ?",
    "v": "Allongé sur une branche, couleur d'écorce",
    "f": [
     "Au fond d'un trou d'arbre",
     "Dans l'herbe haute, debout"
    ],
    "e": "On le prend pour un simple bout de bois.",
    "de": "pari"
   },
   "appris": {
    "piste": "La nuit, il fait claquer ses ailes.",
    "pari": "Allongé sur sa branche, il passe pour un bout de bois."
   },
   "photo": "Images/engoulevent_d_europe_2.jpg",
   "protection": "Ici, il niche au sol, dans la lande. Le pâturage et la fauche la gardent ouverte.",
   "geste": {
    "g": "voix",
    "e": "Alouette lulu"
   },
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
     "x": "L'alouette lulu chante une douce mélodie qui descend.",
     "g": "Non, gardez-la : elle chante de jour comme de nuit."
    },
    {
     "e": "Engoulevent d'Europe",
     "n": "Un engoulevent",
     "g": "Non, gardez-le : il sort au crépuscule."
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
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      5,
      5
     ],
     "t": "Il est revenu d'Afrique, où il a passé l'hiver. Bientôt, un ou deux œufs seront posés à même le sol.",
     "a": "Il passe l'hiver en Afrique.",
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      6,
      7
     ],
     "t": "Il niche en ce moment : un ou deux œufs, posés à même le sol. S'il y a une deuxième ponte, le mâle s'occupe seul des premiers petits.",
     "a": "Il pond à même le sol, sans faire de nid.",
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "m": [
      9,
      9
     ],
     "t": "Il va bientôt partir pour l'Afrique, en général une dizaine de jours après la pleine lune.",
     "a": "Il part en général une dizaine de jours après la pleine lune.",
     "img": "Images/engoulevent_d_europe.jpg"
    },
    {
     "t": "Il ne fait aucun nid : un ou deux œufs, à même le sol. S'il y a une deuxième ponte, le mâle s'occupe seul des premiers petits.",
     "a": "Il pond à même le sol, sans faire de nid.",
     "img": "Images/engoulevent_d_europe.jpg"
    }
   ]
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
   "doute": {
    "e": "Cordulégastre annelé",
    "t": "Le cordulégastre annelé est une libellule. Sa larve s'enfouit au fond des mêmes ruisseaux."
   },
   "retenir": "Noire et luisante, à grosses marques jaunes ; un corps trapu, des pattes courtes.",
   "pari": {
    "q": "Que deviennent ses marques jaunes d'une année à l'autre ?",
    "v": "Rien : leur dessin est unique et sert à la reconnaître",
    "f": [
     "Elles changent de place quand elle grandit"
    ],
    "e": "Les scientifiques la photographient, puis comparent les dessins d'une année à l'autre."
   },
   "souvenir": {
    "q": "Comment reconnaît‑on une salamandre d'une année à l'autre ?",
    "v": "Au dessin de ses marques jaunes",
    "f": [
     "À la longueur de sa queue",
     "À la couleur de ses yeux"
    ],
    "e": "Il est unique et ne change pas de place.",
    "de": "pari"
   },
   "appris": {
    "piste": "Ses larves ont quatre pattes et des branchies en plumeau.",
    "pari": "Le dessin de ses marques jaunes est unique."
   },
   "pistes": [
    {
     "e": "Lézard vivipare",
     "n": "Un lézard vivipare",
     "k": 1,
     "x": "Il n'a pas de larve : ses petits naissent déjà formés."
    },
    {
     "e": "Tristan",
     "n": "Un papillon, le tristan",
     "k": 1,
     "x": "Sa larve est une chenille, qui mange des herbes."
    },
    {
     "e": "Cordulégastre annelé",
     "n": "Une libellule, le cordulégastre",
     "k": 2,
     "x": "C'est un insecte : sa larve a six pattes.",
     "g": "Non, gardez-la : sa larve vit dans les ruisseaux."
    },
    {
     "e": "Salamandre tachetée",
     "n": "Une salamandre",
     "g": "Non, gardez-la : ses larves grandissent dans l'eau."
    }
   ],
   "moments": [
    {
     "m": [
      12,
      2
     ],
     "t": "Elle s'abrite sous le bois mort ou sous une pierre, et ralentit jusqu'aux beaux jours.",
     "a": "L'hiver, elle s'abrite sous le bois mort et ralentit."
    },
    {
     "t": "Elle ne pond pas : elle dépose dans l'eau des larves déjà formées, jusqu'à 70.",
     "a": "Elle ne pond pas : ses larves naissent déjà formées."
    }
   ]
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
   "doute": {
    "e": "Damier de la succise",
    "t": "Le damier de la succise vole dans les mêmes landes. Ses chenilles vivent en groupe, dans une toile de soie."
   },
   "retenir": "Un gros faux œil sur chaque aile, et la pointe des ailes avant rosée.",
   "pari": {
    "q": "Quand le mâle et la femelle volent-ils ?",
    "v": "Lui en plein jour, elle seulement la nuit",
    "f": [
     "Tous les deux la nuit, jamais le jour"
    ],
    "e": "Le jour, la femelle reste posée dans la végétation basse et attire les mâles."
   },
   "souvenir": {
    "q": "À quoi servent les antennes du petit paon de nuit mâle ?",
    "v": "À sentir une femelle de très loin",
    "f": [
     "À trouver des fleurs dans le noir",
     "À voler sans bruit"
    ],
    "e": "Larges comme des plumes, elles captent son odeur.",
    "de": "piste"
   },
   "appris": {
    "piste": "Le mâle sent une femelle à près d'un kilomètre.",
    "pari": "Le mâle vole en plein jour, la femelle seulement la nuit."
   },
   "protection": "Ici, sa chenille mange la bruyère. Le pâturage et la fauche gardent la lande ouverte.",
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
     "x": "Malgré son nom, c'est une cousine des libellules."
    },
    {
     "e": "Damier de la succise",
     "n": "Un damier de la succise",
     "k": 2,
     "x": "Cherchez encore ce qui les sépare.",
     "g": "Non, gardez-le : il vole au printemps, dans les landes."
    },
    {
     "e": "Petit paon de nuit",
     "n": "Un petit paon de nuit",
     "g": "Non, gardez-le : il vole au printemps, dans les landes."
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
     "a": "Le papillon n'a pas de bouche."
    },
    {
     "m": [
      12,
      2
     ],
     "t": "Il passe l'hiver dans un cocon en entonnoir. Le papillon pourra en sortir ; un prédateur ne peut pas y entrer.",
     "a": "De son cocon, on peut sortir, mais pas y entrer."
    },
    {
     "t": "Sa chenille mange de la bruyère ou de la ronce, puis file un cocon en entonnoir : on peut en sortir, pas y entrer.",
     "a": "De son cocon, on peut sortir, mais pas y entrer.",
     "img": "Images/petit_paon_de_nuit_2.jpg"
    }
   ]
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
   "doute": {
    "e": "Caloptéryx éclatant",
    "t": "Le caloptéryx éclatant est son cousin. Pour pondre, la femelle peut descendre entièrement sous l'eau."
   },
   "retenir": "Le mâle a les ailes entièrement bleu‑noir ; la femelle, des ailes brunes avec un point blanc au bout.",
   "pari": {
    "q": "Comment le mâle montre‑t‑il un bon endroit où pondre ?",
    "v": "Il se pose quelques secondes sur l'eau",
    "f": [
     "Il y apporte un petit insecte en cadeau"
    ],
    "e": "Il choisit des plantes flottantes de son territoire. La femelle y pondra si l'endroit lui convient."
   },
   "souvenir": {
    "q": "Comment reconnaît‑on un caloptéryx vierge mâle ?",
    "v": "Ses ailes sont sombres jusqu'au bout",
    "f": [
     "Une bande sombre barre ses ailes",
     "Ses ailes sont transparentes"
    ],
    "e": "La bande sombre, c'est l'éclatant.",
    "de": "piste"
   },
   "appris": {
    "piste": "Les ailes du mâle sont sombres jusqu'au bout.",
    "pari": "Pour montrer où pondre, le mâle se pose sur l'eau.",
    "cartes": "Il préfère les ruisseaux à l'ombre."
   },
   "protection": "Ici, le voir voler est bon signe : il est très sensible à la pollution de l'eau.",
   "pistes": [
    {
     "e": "Petite nymphe au corps de feu",
     "n": "Une petite nymphe au corps de feu",
     "k": 1,
     "x": "Son corps est rouge, marqué de noir."
    },
    {
     "e": "Cordulie à corps fin",
     "n": "Une cordulie à corps fin",
     "k": 1,
     "x": "Elle brille aussi, mais garde les ailes écartées, à plat."
    },
    {
     "e": "Caloptéryx éclatant",
     "n": "Un caloptéryx éclatant",
     "k": 2,
     "x": "Cherchez encore ce qui les sépare.",
     "g": "Non, gardez-le : il brille et replie ses ailes, lui aussi."
    },
    {
     "e": "Caloptéryx vierge",
     "n": "Un caloptéryx vierge",
     "g": "Non, gardez-le : il brille et replie ses ailes."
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
     "img": "Images/calopteryx_vierge_2.jpg"
    },
    {
     "m": [
      11,
      3
     ],
     "t": "Aucun ne vole en ce moment. Mais les larves sont là, dans l'eau : elles y vivent un à deux ans.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve."
    },
    {
     "t": "Sa larve vit un à deux ans dans l'eau. L'adulte, lui, ne vole qu'une cinquantaine de jours.",
     "a": "Il passe un à deux ans dans l'eau, à l'état de larve.",
     "img": "Images/calopteryx_vierge_2.jpg"
    }
   ],
   "autre": {
    "e": "Caloptéryx éclatant",
    "noms": [
     "Le vierge",
     "L'éclatant"
    ],
    "cartes": [
     [
      "Il préfère l'ombre",
      0,
      "L'éclatant aime les rivières ensoleillées."
     ],
     [
      "Une femelle aux ailes vert pâle",
      1,
      "La femelle du vierge a les ailes brunes."
     ]
    ]
   }
  }
 ]
};
