const RECORDS = {
  "characters": {
    "title": "Гладиаторы после релиза",
    "note": "В какой доле гильдий встречался класс хотя бы один раз. Всего 15 гильдий.",
    "base": 15,
    "col": "Гильдии",
    "rows": [
      [
        "Archer",
        11
      ],
      [
        "Berserker",
        9
      ],
      [
        "Priestess",
        9
      ],
      [
        "Shaman",
        8
      ],
      [
        "Dark_Mage",
        8
      ]
    ]
  },
  "items": {
    "title": "Предметы в обсуждениях",
    "note": "Лидер по числу упоминаний в обсуждениях Steam. Учитывается один голос на автора. Всего 21 автор.",
    "base": 21,
    "col": "Авторы",
    "rows": [
      [
        "Book",
        11
      ]
    ]
  }
};
const BOOK = {
  "Archer": {
    "name": "Archer",
    "ru": "Лучница",
    "desc": "Стреляет по одной цели и умеет уклоняться. Ей нужен чистый коридор до вражеского стрелка или мага.",
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Archer"
  },
  "Berserker": {
    "name": "Berserker",
    "ru": "Берсерк",
    "desc": "Боец с длинным топором. На подходящей дистанции бьёт топором, вблизи может ударить кулаком. Умеет блокировать удары оружием.",
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Berserker"
  },
  "Shaman": {
    "name": "Shaman",
    "ru": "Шаман",
    "desc": "Ставит два вида тотемов. Один стреляет огненными шарами, второй лечит союзников.",
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Shaman"
  },
  "Dark_Mage": {
    "name": "Dark Mage",
    "ru": "Тёмный маг",
    "desc": "Заклинание Dark Void наносит урон группе и стягивает противников друг к другу. Маг может оставаться за спиной танка.",
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Dark_Mage"
  },
  "Priestess": {
    "name": "Priestess",
    "ru": "Жрица",
    "desc": "Лечит союзников. Благословение повышает основной параметр бойца.",
    "extra": "Priestess now has ability to cast Blessed buff.",
    "sourceLabel": "Патч пролога",
    "general": true,
    "extraLink": "https://steamcommunity.com/app/1043260/discussions/0/4345492131566900265/#:~:text=Casts%20heals",
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Gladiators#:~:text=Priestess",
    "source": "https://steamcommunity.com/app/1332470/allnews/"
  },
  "Book": {
    "name": "Book of Invincible Shield",
    "ru": "Книга неуязвимости",
    "desc": "Временный щит поглощает весь входящий урон. Срок действия зависит от качества книги.",
    "extra": "Gains a magical shield that lasts for 4/6/8s and absorbs all dmg during its duration",
    "source": "https://steamcommunity.com/sharedfiles/filedetails/?id=3276437022",
    "general": true,
    "wiki": "https://gladiator-guild-manager.fandom.com/wiki/Items#:~:text=Book%20of%20Invincible%20Shield"
  }
};
