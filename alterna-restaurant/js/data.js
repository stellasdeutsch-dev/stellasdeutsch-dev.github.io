/* Тексты для сборки брони, заказа и диалога */
window.GUIDE = {
 "lang": "tr",
 "days": [
  [
   "cu",
   "Cuma",
   "пятницу"
  ],
  [
   "ct",
   "Cumartesi",
   "субботу"
  ],
  [
   "pa",
   "Pazar",
   "воскресенье"
  ]
 ],
 "hours": [
  [
   "6",
   "18:00",
   "altı",
   "18:00"
  ],
  [
   "7",
   "19:00",
   "yedi",
   "19:00"
  ],
  [
   "8",
   "20:00",
   "sekiz",
   "20:00"
  ]
 ],
 "nums": [
  [
   "2",
   "iki",
   "двоих",
   "2 kişi"
  ],
  [
   "4",
   "dört",
   "четверых",
   "4 kişi"
  ],
  [
   "6",
   "altı",
   "шестерых",
   "6 kişi"
  ]
 ],
 "bookT": "{d} akşamı saat {h} için {n} kişilik bir masa ayırtmak istiyorum.",
 "bookRu": "Я хочу забронировать столик на {d} в {h} на {n}.",
 "orderRu": "Мне {f} и {d}, пожалуйста.",
 "food": {
  "doner": [
   "bir döner",
   "донер",
   [
    "döner",
    "döneri"
   ]
  ],
  "hamburger": [
   "bir hamburger",
   "гамбургер",
   [
    "hamburger",
    "hamburgeri"
   ]
  ],
  "corba": [
   "bir çorba",
   "суп",
   [
    "çorba",
    "çorbayı"
   ]
  ],
  "salata": [
   "bir salata",
   "салат",
   [
    "salata",
    "salatayı"
   ]
  ],
  "tavuk": [
   "bir tavuk şiş",
   "шашлык из курицы",
   [
    "tavuk şiş",
    "tavuk şişi"
   ]
  ],
  "biftek": [
   "bir biftek",
   "стейк",
   [
    "biftek",
    "bifteği"
   ]
  ],
  "kuzu": [
   "bir kuzu pirzola",
   "бараньи ребрышки",
   [
    "kuzu pirzola",
    "kuzu pirzolayı"
   ]
  ],
  "makarna": [
   "bir makarna",
   "макароны",
   [
    "makarna",
    "makarnayı"
   ]
  ],
  "guvec": [
   "bir güveç",
   "рагу в горшочке",
   [
    "güveç",
    "güveci"
   ]
  ],
  "patates": [
   "bir patates kızartması",
   "картофель фри",
   [
    "patates kızartması",
    "patates kızartmasını"
   ]
  ],
  "kumpir": [
   "bir kumpir",
   "печеный картофель",
   [
    "kumpir",
    "kumpiri"
   ]
  ],
  "pasta": [
   "bir pasta",
   "торт",
   [
    "pasta",
    "pastayı"
   ]
  ],
  "dondurma": [
   "bir dondurma",
   "мороженое",
   [
    "dondurma",
    "dondurmayı"
   ]
  ]
 },
 "drink": {
  "ayran": [
   "bir ayran",
   "айран",
   "одна порция, любая. Поэтому a."
  ],
  "cay": [
   "bir çay",
   "чай",
   "одна порция, любая. Поэтому a."
  ],
  "kahve": [
   "bir Türk kahvesi",
   "кофе по-турецки",
   "одна порция, любая. Поэтому a."
  ],
  "suyu": [
   "bir meyve suyu",
   "сок",
   "одна порция, любая. Поэтому a."
  ],
  "su": [
   "bir su",
   "воду",
   "одна порция, любая. Поэтому a."
  ]
 },
 "talk": [
  {
   "k": "Hoş geldiniz! Rezervasyonunuz var mı?",
   "ru": "Добро пожаловать! У вас есть бронь?",
   "a": "Hoş bulduk! Evet, dört kişilik bir masa.",
   "no": [
    [
     "Hoş bulduk! Evet, hesabı alabilir miyiz?",
     "Ты еще не сел, а уже просишь счет."
    ],
    [
     "Hoş bulduk! Evet, üstü kalsın.",
     "Сдачи не надо? Ты еще ничего не заказал."
    ]
   ]
  },
  {
   "k": "Ne içersiniz?",
   "ru": "Что будете пить?",
   "a": "Bir ayran, lütfen.",
   "no": [
    [
     "Bir çorba, lütfen.",
     "Про суп турки правда говорят içmek, пить. Но спросили про напитки."
    ],
    [
     "Burası boş mu?",
     "Ты спросил у официанта, свободно ли место. Ты на нем сидишь."
    ]
   ]
  },
  {
   "k": "Siparişinizi alabilir miyim?",
   "ru": "Можно принять ваш заказ?",
   "a": "Evet, bir döner alayım.",
   "no": [
    [
     "Evet, bir garson alayım.",
     "Ты заказал одного официанта. Он польщен, но нет."
    ],
    [
     "Evet, bir bahşiş alayım.",
     "Bahşiş значит чаевые. Их оставляют, порциями не берут."
    ]
   ]
  },
  {
   "k": "Yemekleri beğendiniz mi?",
   "ru": "Вам понравилась еда?",
   "a": "Evet, çok lezzetliydi. Elinize sağlık!",
   "no": [
    [
     "Evet, cuma akşamı.",
     "Тебя спросили про еду, а ты бронируешь пятницу."
    ],
    [
     "Evet, menüyü alabilir miyim?",
     "Меню уже было. Спрашивают, вкусно ли."
    ]
   ]
  },
  {
   "k": "Birlikte mi ödeyeceksiniz, ayrı mı?",
   "ru": "Платите вместе или раздельно?",
   "a": "Ayrı ayrı, lütfen.",
   "no": [
    [
     "Acısız, lütfen.",
     "Acısız значит без острого. Счет бывает острым, но просят о другом."
    ],
    [
     "İki kişiyiz.",
     "Вас двое, это видно. Вопрос, кто платит."
    ]
   ]
  },
  {
   "k": "Yedi yüz yirmi lira.",
   "ru": "С вас 720 лир.",
   "a": "Buyurun, sekiz yüz. Üstü kalsın.",
   "no": [
    [
     "Ne önerirsiniz?",
     "Совет по меню надо было просить час назад."
    ],
    [
     "Hoş bulduk!",
     "Так здороваются на входе. А ты уходишь."
    ]
   ]
  }
 ]
};
