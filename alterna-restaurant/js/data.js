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
   "Одна порция, поэтому a."
  ],
  "cay": [
   "bir çay",
   "чай",
   "Одна порция, поэтому a."
  ],
  "kahve": [
   "bir Türk kahvesi",
   "кофе по-турецки",
   "Одна порция, поэтому a."
  ],
  "suyu": [
   "bir meyve suyu",
   "сок",
   "Одна порция, поэтому a."
  ],
  "su": [
   "bir su",
   "воду",
   "Одна порция, поэтому a."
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
     "Так просят счет, а вечер только начался."
    ],
    [
     "Hoş bulduk! Evet, üstü kalsın.",
     "Это значит: сдачи не надо."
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
     "Суп едят, хотя в Турции про него говорят içmek. Спросили про напитки."
    ],
    [
     "Burası boş mu?",
     "Так спрашивают, свободно ли место."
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
     "Получилось, что ты заказываешь одного официанта."
    ],
    [
     "Evet, bir bahşiş alayım.",
     "Bahşiş значит чаевые. Их оставляют."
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
     "Это ответ для брони столика."
    ],
    [
     "Evet, menüyü alabilir miyim?",
     "Так просят меню."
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
     "Acısız значит без острого."
    ],
    [
     "İki kişiyiz.",
     "Нас двое. Так говорят на входе."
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
     "Так просят совет по меню."
    ],
    [
     "Hoş bulduk!",
     "Так отвечают на приветствие."
    ]
   ]
  }
 ]
};
