/* Транскрипция кириллицей. Одно слово читается одинаково на всей странице: правьте произношение здесь. */
(() => {
  const W = `a а|abend абент|aber абер|achtzehn ахтцейн|appetit апетит|auch аух|auf ауф|auflauf ауфлауф
bar бар|begann беган|bestellen бештелен|bestellungen бештелунген|bezahlen бецален|bier бир|bitte битте|brötchen брётхен|burger бёргер
café кафе|cappuccino капучино|danke данке|darf дарф|das дас|dazu дацу|den ден|der дер|deutsch дойч|die ди|dieser дизер
ein айн|eine айне|einen айнен|eis айс|empfehlen эмпфелен|entschuldigen энтшульдиген|erfolg эрфольк|es эс|essen эссен|etwas этвас|euro ойро
flasche флаше|frei фрай|freitag фрайтак|freundlich фройнтлихь|frisch фриш|fünfzig фюнфцихь|für фюр|genau генау|gepressten гепрестен|gerichte герихьте|gerne герне|geschmeckt гешмект|getrennt гетрент|gewählt гевельт|gut гут|guten гутен
haben хабен|hat хат|hatte хатте|hier хир|hinsetzen хинзетцен|hunger хунгер|hätte хетте|hühnerfleisch хюнерфлайш
ich ихь|ihnen инен|in ин|ist ист|ja я|jetzt йетцт|kaffee каффе|kann кан|karte карте|kellner кельнер|kellnerin кельнерин|kleiner кляйнер|kneipe кнайпе|kuchen кухен|käse кезе|können кённен
lammfleisch ламфлайш|lecker лекер|leckeres лекерес|limonade лимонаде|macht махт|mich михь|mineralwasser минеральвассер|mit мит|montag монтак|mozzarella моцарела|möchte мёхьте|möchten мёхьтен
nahm нам|nehme неме|neunzehn нойнцейн|noch нох|nudelgericht нудельгерихьт|oder одер|ofenkartoffel офенкартоффель|ohne оне|orangensaft оранжензафт
personen перзонен|platz платц|pommes поммес|probieren пробирен|probleme проблеме|rechnung рехьнунг|reservieren резервирен|reserviert резервирт|restaurant ресторан|rindersteak риндерстейк|rindfleisch ринтфлайш
saft зафт|salat залат|samstag замстак|schluck шлук|schmecken шмекен|schon шон|schweinefleisch швайнефлайш|sechs зекс|sechsunddreißig зексунтдрайсихь|sehen зеен|sehr зер|sein зайн|servieren зервирен|sie зи|so зо|speisekarte шпайзекарте|stimmt штимт|stück штюк|suppe зуппе
tee те|tisch тиш|tomate томате|trinken тринкен|trinkgeld тринкгельт|uhr ур|um ум|und унт|vegetarische вегетарише|vier фир|vierzig фирцихь
warten вартен|was вас|weil вайль|wichtig вихьтихь|wir вир|wollte вольте|wäre вере|zahle цале|zahlen цален|zusammen цузамен|zwanzig цванцихь|zwei цвай`;
  const D = Object.fromEntries(W.split(/[|\n]/).map((x) => x.split(" ")));
  const N = { "36,50 Euro": "зексунтдрайсихь ойро фюнфцихь", 18: "ахтцейн", 19: "нойнцейн", 20: "цванцихь", 2: "цвай", 4: "фир", 6: "зекс" };
  /* немецкий текст без тегов → "[ди рехьнунг, битте]" */
  window.stellasLaut = (de) => {
    const t = de.replace(/<[^>]+>/g, "").replace(/&nbsp;|\u00a0/g, " ").replace("36,50 Euro", N["36,50 Euro"]).replace(/\d+/g, (n) => N[n] || n)
      .replace(/[A-Za-zÄÖÜäöüßé]+/g, (w) => D[w.toLowerCase()] || w);
    return `[${t.replace(/[.!]+$/, "").replace(/[.!]/g, ",").toLowerCase()}]`;
  };
})();
