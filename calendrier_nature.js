// ============================================================
// LE CALENDRIER DE LA NATURE — généré par Code\Outils\gen_calendrier.py (étape R515) depuis Données\calendrier_nature.xlsx.
// Ne pas modifier à la main. debut, fin : « MM-1 » (1re quinzaine) ou « MM-2 » ; début > fin : la période passe le 31 décembre.
// fait : le fait du moment (faits_questions.js), posé seulement pour son espèce.
// ============================================================

const CALENDRIER_NATURE_DONNEES = [
 {
  "id": "C01",
  "moment": "Le rut du bouquetin",
  "especes": [
   "Bouquetin des Alpes"
  ],
  "debut": "12-1",
  "fin": "01-2",
  "territoires": [
   "Alpes"
  ],
  "phrase": "En plein hiver, sur les pentes enneigées, les mâles s'affrontent cornes contre cornes.",
  "lieu": "le rut du bouquetin",
  "fait": "F1266"
 },
 {
  "id": "C02",
  "moment": "Les civelles remontent les rivières",
  "especes": [
   "Anguille européenne"
  ],
  "debut": "12-1",
  "fin": "02-2",
  "territoires": [
   "Massif armoricain",
   "Bassin aquitain"
  ],
  "phrase": "Venues de la mer des Sargasses, les jeunes anguilles transparentes entrent dans les estuaires.",
  "lieu": "les civelles remontent",
  "fait": "F1267"
 },
 {
  "id": "C03a",
  "moment": "La migration des crapauds et des grenouilles rousses",
  "especes": [
   "Grenouille rousse",
   "Crapaud commun",
   "Crapaud épineux"
  ],
  "debut": "02-2",
  "fin": "03-1",
  "territoires": [
   "Bassin parisien et Val de Loire",
   "Massif armoricain",
   "Plaines de l'Est et val de Saône",
   "Bassin aquitain"
  ],
  "phrase": "Par les nuits douces et pluvieuses, ils quittent les bois et marchent vers la mare où ils sont nés.",
  "lieu": "la migration des crapauds",
  "fait": "F0342"
 },
 {
  "id": "C03b",
  "moment": "La migration des crapauds et des grenouilles rousses",
  "especes": [
   "Grenouille rousse",
   "Crapaud commun",
   "Crapaud épineux"
  ],
  "debut": "03-1",
  "fin": "04-1",
  "territoires": [
   "Alpes",
   "Pyrénées",
   "Massif central",
   "Jura",
   "Vosges"
  ],
  "phrase": "Par les nuits douces et pluvieuses, ils quittent les bois et marchent vers la mare où ils sont nés.",
  "lieu": "la migration des crapauds",
  "fait": "F0342"
 },
 {
  "id": "C04",
  "moment": "Le retour des cigognes blanches",
  "especes": [
   "Cigogne blanche"
  ],
  "debut": "02-2",
  "fin": "03-1",
  "territoires": [
   "Plaines de l'Est et val de Saône",
   "Vosges",
   "Massif armoricain",
   "Bassin aquitain"
  ],
  "phrase": "Les cigognes reviennent de leur hivernage et retrouvent leurs grands nids, sur les toits et les cheminées.",
  "lieu": "le retour des cigognes",
  "fait": "F1268"
 },
 {
  "id": "C05",
  "moment": "Le passage des grues vers le nord",
  "especes": [
   "Grue cendrée"
  ],
  "debut": "02-2",
  "fin": "03-1",
  "territoires": [
   "Bassin aquitain",
   "Massif central",
   "Bassin parisien et Val de Loire",
   "Pyrénées"
  ],
  "phrase": "En grands V qui crient, les grues remontent vers le nord-est, vers leurs lieux de nidification.",
  "lieu": "le passage des grues",
  "fait": "F1269"
 },
 {
  "id": "C06",
  "moment": "Le retour des hirondelles",
  "especes": [
   "Hirondelle de fenêtre",
   "Hirondelle rustique"
  ],
  "debut": "03-2",
  "fin": "04-2",
  "territoires": [
   "Alpes",
   "Bassin aquitain",
   "Bassin parisien et Val de Loire",
   "Corse",
   "Jura",
   "Massif armoricain",
   "Massif central",
   "Méditerranée",
   "Plaines de l'Est et val de Saône",
   "Pyrénées",
   "Vosges"
  ],
  "phrase": "Revenues d'Afrique, elles retrouvent les granges et les façades où elles nichaient l'an passé.",
  "lieu": "le retour des hirondelles",
  "fait": "F0087"
 },
 {
  "id": "C07",
  "moment": "La parade des tétras lyre",
  "especes": [
   "Tétras lyre"
  ],
  "debut": "04-1",
  "fin": "05-2",
  "territoires": [
   "Alpes"
  ],
  "phrase": "À l'aube, les coqs gonflent le cou et déploient leur queue en forme de lyre.",
  "lieu": "la parade des tétras lyre",
  "fait": "F1271"
 },
 {
  "id": "C08",
  "moment": "Le retour des martinets",
  "especes": [
   "Martinet noir"
  ],
  "debut": "04-2",
  "fin": "05-1",
  "territoires": [
   "Alpes",
   "Bassin aquitain",
   "Bassin parisien et Val de Loire",
   "Corse",
   "Jura",
   "Massif armoricain",
   "Massif central",
   "Méditerranée",
   "Plaines de l'Est et val de Saône",
   "Pyrénées",
   "Vosges"
  ],
  "phrase": "Leurs cris aigus filent de nouveau entre les toits : les martinets rentrent d'Afrique.",
  "lieu": "le retour des martinets",
  "fait": "F1272"
 },
 {
  "id": "C09",
  "moment": "Le vol des hannetons",
  "especes": [
   "Hanneton commun"
  ],
  "debut": "04-2",
  "fin": "05-2",
  "territoires": [
   "Alpes",
   "Massif armoricain",
   "Bassin parisien et Val de Loire",
   "Pyrénées",
   "Bassin aquitain",
   "Massif central",
   "Jura",
   "Vosges",
   "Plaines de l'Est et val de Saône"
  ],
  "phrase": "Au crépuscule, les hannetons bourdonnent lourdement autour des arbres des lisières.",
  "lieu": "le vol des hannetons",
  "fait": "F1273"
 },
 {
  "id": "C10",
  "moment": "Les vers luisants s'allument",
  "especes": [
   "Ver luisant"
  ],
  "debut": "06-2",
  "fin": "07-2",
  "territoires": [
   "Alpes",
   "Massif armoricain",
   "Bassin parisien et Val de Loire",
   "Méditerranée",
   "Pyrénées",
   "Bassin aquitain",
   "Massif central",
   "Jura",
   "Vosges",
   "Plaines de l'Est et val de Saône"
  ],
  "phrase": "La nuit, dans l'herbe des talus, les femelles brillent d'une lumière jaune-vert pour attirer les mâles.",
  "lieu": "les vers luisants",
  "fait": "F0676"
 },
 {
  "id": "C11",
  "moment": "La naissance des faons",
  "especes": [
   "Chevreuil",
   "Cerf élaphe"
  ],
  "debut": "05-2",
  "fin": "06-1",
  "territoires": [
   "Alpes",
   "Massif armoricain",
   "Bassin parisien et Val de Loire",
   "Méditerranée",
   "Pyrénées",
   "Bassin aquitain",
   "Massif central",
   "Jura",
   "Vosges",
   "Plaines de l'Est et val de Saône"
  ],
  "phrase": "Les faons naissent dans les herbes hautes. Si vous en trouvez un seul, n'y touchez pas.",
  "lieu": "la naissance des faons",
  "fait": "F0737"
 },
 {
  "id": "C12a",
  "moment": "Le chant des cigales",
  "especes": [
   "Cigale grise",
   "Cigale plébéienne",
   "Cigale rouge"
  ],
  "debut": "06-2",
  "fin": "08-1",
  "territoires": [
   "Méditerranée",
   "Corse",
   "Bassin aquitain"
  ],
  "phrase": "Aux heures chaudes, les mâles chantent sans relâche, perchés dans les arbres.",
  "lieu": "le chant des cigales",
  "fait": "F1099"
 },
 {
  "id": "C13",
  "moment": "Le rut du chevreuil",
  "especes": [
   "Chevreuil"
  ],
  "debut": "07-2",
  "fin": "08-1",
  "territoires": [
   "Alpes",
   "Massif armoricain",
   "Bassin parisien et Val de Loire",
   "Méditerranée",
   "Pyrénées",
   "Bassin aquitain",
   "Massif central",
   "Jura",
   "Vosges",
   "Plaines de l'Est et val de Saône"
  ],
  "phrase": "En plein été, le brocard frotte ses bois contre les arbustes et marque son coin de bois.",
  "lieu": "le rut du chevreuil",
  "fait": "F1277"
 },
 {
  "id": "C14",
  "moment": "Le départ des martinets",
  "especes": [
   "Martinet noir"
  ],
  "debut": "07-2",
  "fin": "08-1",
  "territoires": [
   "Alpes",
   "Bassin aquitain",
   "Bassin parisien et Val de Loire",
   "Corse",
   "Jura",
   "Massif armoricain",
   "Massif central",
   "Méditerranée",
   "Plaines de l'Est et val de Saône",
   "Pyrénées",
   "Vosges"
  ],
  "phrase": "Un soir, le ciel se tait : les martinets sont déjà repartis vers l'Afrique.",
  "lieu": "le départ des martinets",
  "fait": "F1274"
 },
 {
  "id": "C15",
  "moment": "Le brame du cerf",
  "especes": [
   "Cerf élaphe"
  ],
  "debut": "09-2",
  "fin": "10-1",
  "territoires": [
   "Alpes",
   "Massif armoricain",
   "Bassin parisien et Val de Loire",
   "Pyrénées",
   "Bassin aquitain",
   "Massif central",
   "Corse",
   "Jura",
   "Vosges",
   "Plaines de l'Est et val de Saône"
  ],
  "phrase": "À la tombée de la nuit, les mâles brament pour garder leurs biches et tenir les rivaux à distance.",
  "lieu": "le brame du cerf",
  "fait": "F0779"
 },
 {
  "id": "C16",
  "moment": "Le passage des grues vers le sud",
  "especes": [
   "Grue cendrée"
  ],
  "debut": "10-2",
  "fin": "11-2",
  "territoires": [
   "Bassin parisien et Val de Loire",
   "Massif central",
   "Bassin aquitain",
   "Pyrénées"
  ],
  "phrase": "Par vagues de milliers, les grues descendent vers le sud-ouest en criant ; levez les yeux.",
  "lieu": "le passage des grues",
  "fait": "F1270"
 },
 {
  "id": "C17",
  "moment": "Le passage des palombes",
  "especes": [
   "Pigeon ramier"
  ],
  "debut": "10-2",
  "fin": "11-1",
  "territoires": [
   "Pyrénées",
   "Bassin aquitain",
   "Massif central"
  ],
  "phrase": "Des vols serrés de palombes filent vers les cols des Pyrénées, en route vers l'Espagne.",
  "lieu": "le passage des palombes",
  "fait": "F1275"
 },
 {
  "id": "C18a",
  "moment": "Le rut du chamois",
  "especes": [
   "Chamois"
  ],
  "debut": "11-1",
  "fin": "12-1",
  "territoires": [
   "Alpes",
   "Massif central",
   "Jura",
   "Vosges"
  ],
  "phrase": "Les mâles se poursuivent à toute allure dans les pentes pour chasser les rivaux de leur harde.",
  "lieu": "le rut du chamois",
  "fait": "F1276"
 },
 {
  "id": "C18b",
  "moment": "Le rut de l'isard",
  "especes": [
   "Isard"
  ],
  "debut": "11-1",
  "fin": "11-2",
  "territoires": [
   "Pyrénées"
  ],
  "phrase": "Les mâles se poursuivent à toute allure dans les pentes pour chasser les rivaux de leur harde.",
  "lieu": "le rut de l'isard",
  "fait": ""
 },
 {
  "id": "C19",
  "moment": "Le saumon remonte pour frayer",
  "especes": [
   "Saumon atlantique"
  ],
  "debut": "11-2",
  "fin": "12-2",
  "territoires": [
   "Massif armoricain",
   "Massif central",
   "Pyrénées"
  ],
  "phrase": "Après des milliers de kilomètres en mer, les saumons creusent leur nid de graviers dans leur rivière natale.",
  "lieu": "le saumon remonte pour frayer",
  "fait": "F0665"
 }
];
