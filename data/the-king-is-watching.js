const RECORDS = {
  "characters": {
    "title": "Частота выбора королей",
    "note": "Доли рассчитаны для выборки из 128 игроков. Здесь показаны только первые пять позиций.",
    "base": 128,
    "col": "Игроки",
    "rows": [
      [
        "Baldwin",
        39
      ],
      [
        "King_Alucard",
        18
      ],
      [
        "King_Leo_the_Wise",
        13
      ],
      [
        "King_Taizong",
        13
      ],
      [
        "King_Xerxes",
        11
      ]
    ]
  },
  "items": {
    "title": "Артефакты в обсуждениях",
    "note": "Эти два артефакта чаще всего упоминали положительно. В сводке нет точных чисел, поэтому доли и сравнение между ними не приводятся.",
    "rows": [
      [
        "Stone_Gaze"
      ],
      [
        "Comfy_Bed"
      ]
    ]
  }
};
const BOOK = {
  "Baldwin": {
    "name": "King Baldwin",
    "ru": "Болдуин",
    "desc": "Каждая единица боевого духа увеличивает урон всех войск на 1%.",
    "extra": "Increases damage dealt by all units by 1% per morale.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/Baldwin"
  },
  "King_Alucard": {
    "name": "King Alucard",
    "ru": "Алукард",
    "desc": "Воскрешает павших в выбранной области. Остальные тела превращает в вино.",
    "extra": "Resurrect up to 2 dead bodies (+1 per upgrade) in an area to fight for you",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/Category:Kings#:~:text=King%20Alucard",
    "general": true,
    "source": "https://primagames.com/tips/all-kings-and-their-abilities-in-the-king-is-watching"
  },
  "King_Leo_the_Wise": {
    "name": "King Leo the Wise",
    "ru": "Лео Мудрый",
    "desc": "Боевой дух ускоряет производство в зданиях и повышает урон войск.",
    "extra": "Increases damage dealt by all units by 0.5% and buildings' productivity by 0.25% per Morale.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/King_Leo_the_Wise"
  },
  "King_Taizong": {
    "name": "King Taizong of Tang",
    "ru": "Тай-цзун",
    "desc": "Боевой дух увеличивает урон боевых зданий и защитников стен.",
    "extra": "Increases damage dealt by attacking buildings and wall defenders by 2% per Morale.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/King_Taizong"
  },
  "King_Xerxes": {
    "name": "King Xerxes",
    "ru": "Ксеркс",
    "desc": "Боевой дух повышает урон войск и скорость их найма.",
    "extra": "Damage dealt by troops is increased by 0.25%, and troops' production speed is increased by 1% per morale.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/King_Xerxes"
  },
  "Stone_Gaze": {
    "name": "Stone Gaze",
    "ru": "Каменный взгляд",
    "desc": "Центральная клетка замка работает постоянно.",
    "extra": "Central cell in the castle now works even when you are not watching.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/Stone_Gaze"
  },
  "Comfy_Bed": {
    "name": "Comfy Bed",
    "ru": "Уютная кровать",
    "desc": "Казармы каждого типа вмещают на одного бойца больше.",
    "extra": "Increases all troop buildings' unit capacity by 1.",
    "wiki": "https://thekingiswatching.wiki.gg/wiki/Comfy_Bed"
  }
};
