"use strict";
const englishText = {
  "Что выбирают игроки — статистика пяти игр": "Player picks across five games",
  "Выберите игру и категорию. Нажмите на название в рейтинге, чтобы увидеть описание и сверить его с вики.":
    "Choose a game and category. Select a name in the ranking to read its description and check the wiki.",
  "К содержанию": "Skip to content",
  Отчёты: "Reports",
  Обзор: "Overview",
  "Скопировать ссылку на текущий вид": "Copy a link to this view",
  Ссылка: "Share",
  "Ссылка скопирована": "Link copied",
  "Что выбирают игроки": "What players pick",
  "У игр разные выборки. Сверьте, где учтён выбор из предложений, где упоминания и где состав колоды.":
    "The samples differ across games. Check whether each chart counts choices, mentions or deck contents.",
  "Проверка данных →": "Data checks →",
  "Категория в Guildrun": "Guildrun category",
  Герои: "Heroes",
  Предметы: "Items",
  Реликвии: "Relics",
  Улучшения: "Upgrades",
  "12 468 забегов CritCap · Все сложности":
    "12,468 CritCap runs · All difficulties",
  "Вся таблица": "Full table",
  "Категория в 9 Kings": "9 Kings category",
  Карты: "Cards",
  Короли: "Kings",
  Указы: "Decrees",
  "497 сообщений · Разметка Steam": "497 posts · Steam tags",
  "139 сообщений с королём · Steam": "139 posts naming a king · Steam",
  Алчность: "Greed",
  Прогресс: "Progress",
  Камень: "Stone",
  "52 сообщения с указами · Steam": "52 posts mentioning decrees · Steam",
  "Категория в Slay the Spire": "Slay the Spire category",
  Зелья: "Potions",
  "320 карт · Предложения в наградах": "320 cards · Reward offers",
  Дефрагментация: "Defragment",
  Апофеоз: "Apotheosis",
  Электродинамика: "Electrodynamics",
  "6 600 115 забегов · Без стартовых реликвий":
    "6,600,115 runs · Excludes starting relics",
  "Скорбь Ньяу": "Neow’s Lament",
  "Золотой идол": "Golden Idol",
  "Сохранённое насекомое": "Preserved Insect",
  "6 600 115 забегов · Получали": "6,600,115 runs · Acquired",
  "Зелье таланта": "Power Potion",
  "Зелье защиты": "Block Potion",
  "Огненное зелье": "Fire Potion",
  "Категория в Slay the Spire 2": "Slay the Spire 2 category",
  "577 карт · Оценка без магазина": "577 cards · Estimated outside shops",
  "Большой взрыв": "Big Bang",
  Адреналин: "Adrenaline",
  "Облик мистика": "Mythic Form",
  "3 907 391 участий · Все партии": "3,907,391 player entries · All runs",
  Латоносец: "The Ironclad",
  Безмолвная: "The Silent",
  Призывающая: "The Necrobinder",
  "3 565 327 участий · Без стартовых реликвий":
    "3,565,327 player entries · Excludes starting relics",
  Фонарь: "Lantern",
  "Сумка готовности": "Bag of Preparation",
  Якорь: "Anchor",
  "Применили хотя бы раз · Среди получавших":
    "Used at least once · Among recipients",
  "Фруктовый сок": "Fruit Juice",
  "Камень в форме зелья": "Potion-Shaped Rock",
  "Закупоренная песня": "Bottled Song",
  "Категория в Die in the Dungeon": "Die in the Dungeon category",
  Кубики: "Dice",
  "41 снимок после релиза · Прирост в колоде":
    "41 post-launch screenshots · Above starting count",
  Блок: "Block",
  Зеркало: "Mirror",
  "Смертельная атака": "Lethal Attack",
  "41 снимок после релиза · Видимые реликвии":
    "41 post-launch screenshots · Visible relics",
  "Строительные кубики": "Building Blocks",
  "Звёздное йо-йо": "Star Yo-yo",
  "Лицензия наёмника": "Mercenary License",
  "Steam · Прошли игру за героя": "Steam · Cleared a run as this hero",
  Синдер: "Cinder",
  Лисвер: "Lisver",
  Манго: "Mango",
  "Как читать доли": "How to read the percentages",
  "В Guildrun считается доля забегов, в 9 Kings — доля сообщений о сборках. В обеих частях Slay the Spire частота выбора карты считается от числа её показов. В Die in the Dungeon состав колод восстановлен по снимкам игроков.":
    "Guildrun counts runs and 9 Kings counts posts about builds. Both Slay the Spire games measure how often players took a card when offered. Die in the Dungeon decks were reconstructed from screenshots.",
  "Сравнивайте доли внутри одной категории. Длина полосы показана относительно лидера.":
    "Compare percentages within a category. Bar length is relative to the leader.",
  "Наверх ↑": "Back to top ↑",
  "Guildrun — что выбирают игроки": "Guildrun — Player picks",
  "Как часто герои, предметы и реликвии встречались в загруженных забегах. Число предложений каждого варианта неизвестно.":
    "How often heroes, items and relics appeared in uploaded runs. Offer counts are unknown.",
  "Демо 0.5.14": "Demo 0.5.14",
  "27 декабря 2026": "December 27, 2026",
  "Включите JavaScript, чтобы открыть интерактивные таблицы.":
    "Enable JavaScript to view the interactive tables.",
  Источник: "Source",
  Сложность: "Difficulty",
  Все: "All",
  "Ниже SSS": "Below SSS",
  "Частота в загруженных забегах. В CritCap 69% забегов относятся к Red Rift. Показов героев в магазине нет.":
    "Frequency in uploaded runs. Red Rift accounts for 69% of CritCap runs. The logs omit heroes offered in shops.",
  Категории: "Categories",
  Поиск: "Search",
  "Имя, предмет или эффект": "Name, item or effect",
  Группа: "Group",
  Забеги: "Runs",
  "От 1 забега": "1+ runs",
  "От 30 забегов": "30+ runs",
  "От 100 забегов": "100+ runs",
  "От 300 забегов": "300+ runs",
  Сортировка: "Sort by",
  "Скачать CSV": "Download CSV",
  "Нажмите на название в таблице, чтобы увидеть описание и ссылку на вики.":
    "Select a name to see its description and wiki link.",
  "Какие выборки можно сравнить": "Which samples can I compare?",
  "опубликовала места 25 героев по суммарному числу боёв за демо по всем режимам и сложностям. На вкладке «Герои» выберите сортировку «Место Leyline». Значения в этой колонке фиксированы. Участник длинного забега попадает в счётчик боёв многократно.":
    "ranked 25 heroes by their total battles across demo modes and difficulties. On the Heroes tab, sort by Leyline rank. Filters leave these ranks unchanged. A long run counts the same hero in many battles.",
  "Leyline · 20 ноября 2026": "Leyline · November 20, 2026",
  "от 30 ноября 2026. 12 468 загруженных забегов, из них 8 544 в Red Rift. Взяты все строки от одного наблюдения, без оценок S–D. В карточках сайта могут быть другие даты и пороги. Названия, классы и редкость сверяются со":
    "from November 30, 2026 covers 12,468 uploads, including 8,544 Red Rift runs. All rows with at least one observation are included. S–D grades are omitted. Dates and thresholds on the source site can differ. Names, classes and rarities were checked against the",
  ". Для улучшений сверены классы и возможные герои по":
    ". Upgrade classes and eligible heroes were checked against the",
  ". Редкость дополнена по каталогам Guildrun Wiki.":
    ". Guildrun Wiki supplied missing rarities.",
  "Dood · выгрузка CritCap": "Dood · CritCap export",
  "справочником Dood": "Dood database",
  "базе Redrift": "Redrift database",
  ". 10 713 забегов, из них 9 492 в Red Rift. Для героев показан процент забегов с прохождением второго акта. Для прочих строк доля побед посчитана по записям с установленным результатом (поле decided). В CSV указан этот знаменатель. Трекеры могут по-разному учитывать промежуточные состояния команды.":
    ". Of 10,713 runs, 9,492 were in Red Rift. Hero percentages measure how often players cleared Act 2. Other win rates use runs with a known outcome (decided). The CSV includes this denominator. Trackers may record mid-run team changes differently.",
  "Redrift · 26 декабря 2026": "Redrift · December 26, 2026",
  "Участники загружают данные добровольно, один человек может дать много забегов. Выборки могут пересекаться. Доли разных вариантов не должны складываться в 100%. Поздние награды доступны только тем, кто до них дожил. Высокий процент побед сам по себе не доказывает силу или привлекательность эффекта.":
    "Players upload voluntarily. One player can contribute many runs and samples may overlap. Percentages can sum to more than 100%. Only survivors see late rewards. A high win rate alone cannot establish strength or popularity.",
  "Как найти расхождение популярности и силы":
    "How to spot a gap between popularity and strength",
  "Выбери «Специализации» и героя. Зафиксируй сложность и сравни долю каждой из трёх специализаций с результатом забегов. Затем смени сложность. Например, у Rowan в CritCap для всех сложностей чаще всего встречается The Friend, хотя с ней самый низкий процент побед из трёх. В Red Rift эта же специализация лидирует по обоим показателям.":
    "Select a hero under Specializations. Compare how often each option appears with its win rate, then change difficulty. For Rowan, The Friend appears most often across all CritCap difficulties despite having the lowest win rate of the three options. In Red Rift it leads on both measures.",
  "Метки созданы по ключевым словам в описаниях специализаций":
    "Tags come from keywords in specialization descriptions on",
  "и в": "and the",
  "для предметов, реликвий и улучшений. Метка «Постоянный эффект» ищет permanent, permanently или this game. Механики могут пересекаться. Если в справочнике нет текста или автор использовал другое слово, метка может отсутствовать.":
    "for items, relics and upgrades. The Permanent effect tag matches permanent, permanently or this game. Tags may overlap or be missing if the source uses different wording.",
  "справочнике Dood": "Dood database",
  "По предметам и реликвиям сначала выбери одну редкость. Смотри на число наблюдений и на момент появления. По одному забегу нельзя судить об устойчивости результата. Названия в таблице оставлены на английском для поиска в справочниках.":
    "For items and relics, select one rarity first. Consider the number of observations and when the item appears. One run tells you little about consistency. English names help you find the matching database entries.",
  "Открыть источник таблицы": "Open table source",
  "Исходные данные": "Raw data",
  "Откуда взяты описания": "Description sources",
  "В карточках приведены эффекты из русских каталогов":
    "Effect text comes from the catalogs at",
  и: "and",
  ". Специализации привязаны к герою и ID, предметы и реликвии — к названию. У развилок сохранён исходный текст журнала. Для нерасшифрованной реликвии Redrift показан ID.":
    ". Specializations are matched by hero and ID. Items and relics are matched by name. Crossroads preserve the original log entry. The unidentified Redrift relic is shown by ID.",
  "Guildrun Wiki · игровые данные": "Guildrun Wiki · Game data",
  "9 Kings — что выбирают игроки": "9 Kings — Player picks",
  "Как часто игроки упоминают карты и королей в сборках. Скриншоты, результаты спидранов и ответы на Reddit собраны отдельно.":
    "How often players mention cards and kings in their builds. Screenshots, speedruns and Reddit responses are counted separately.",
  "Сборки и партии": "Builds and runs",
  "Это разметка обсуждения Steam. После релиза 1.0 в выборке всего 14 сообщений с картами. Сравните два способа подсчёта.":
    "Tags from a Steam thread. Only 14 posts mention cards after version 1.0. Compare the two counting methods.",
  "Источники и правила подсчёта": "Sources and counting rules",
  Закрыть: "Close",
  "Названия на русском помогают при поиске. Эффекты карт, указов и перков приведены по":
    "Card, decree and perk effects come from",
  ", условия достижений — по Steam. Современный текст может отличаться от версии на дату сборки. Для старых названий указан контекст.":
    ". Achievement conditions come from Steam. Current effects can differ from those in older builds. Historical names include context.",
  "Slay the Spire — что выбирают игроки": "Slay the Spire — Player picks",
  "Какие карты выбирали из предложенных наград и какие реликвии и зелья получали за 6 600 115 забегов. Данные собраны до патча 2.2.":
    "Cards selected from rewards and relics and potions acquired in 6,600,115 runs before patch 2.2.",
  "Архив Mega Crit · 2020": "Mega Crit archive · 2020",
  "29 декабря 2026": "December 29, 2026",
  "Выбор карт проверен по архиву 2020 года. У героев и карт событий свои выборки.":
    "Card choices were verified against the 2020 archive. Characters and event cards use separate samples.",
  "Архив Mega Crit обработан dood.gg. Период записей с 2 сентября по 15 декабря 2020 года. Из 7 051 917 записей в выборке осталось 6 600 115 забегов, в том числе 601 760 побед. A20 входит в A10+.":
    "dood.gg processed Mega Crit logs from September 2 to December 15, 2020. Of 7,051,917 records, 6,600,115 runs qualified, including 601,760 wins. A10+ includes A20.",
  "У каждого героя действует порог в 10 показов. Данные по общим картам суммируются по доступным героям. В разбивке по актам учтены и единичные показы. Разбивка доступна для общей выборки. Проценты побед при получении реликвий и зелий взвешены по числу забегов.":
    "The threshold is 10 offers per character. Shared cards combine eligible characters. The act breakdown covers all difficulties together and includes single offers. Relic and potion win rates are weighted by run count.",
  "Выбор в наградах измерим у карт с зарегистрированными предложениями. Стартовые, создаваемые и служебные карты без предложений в рейтинг не входят. Зелья и многие реликвии можно получить без выбора между альтернативами.":
    "Card pick rates use recorded reward offers. Starter, generated and internal cards with no offers are excluded. Players can acquire potions and many relics without choosing between alternatives.",
  "Для героев и карт событий использована отдельная выборка из пяти файлов Mega Crit за 1 ноября 2020 года. Из 5 671 уникального забега взяты 5 517 одной версии, включая 512 побед. Встречи с событием сопоставлены с ответами и полученными картами. Повторные копии не увеличивают число выборов.":
    "Character and event card figures use five Mega Crit files from November 1, 2020. Of 5,671 unique runs, 5,517 used the same version, including 512 wins. Each event was matched to a decision and any cards received. Multiple copies count once.",
  "Для сравнения доступны 565 уникальных забегов стримеров на A20 за 2022–2024 годы и 6 916 побед на A20 с достижением как минимум 55-го этажа. Обе группы смещены в сторону опытных игроков.":
    "Separate comparisons cover 565 unique A20 streamer runs from 2022–2024 and 6,916 A20 wins reaching at least floor 55. Both groups favor experienced players.",
  "Опрос сообщества в 2025 году охватывает 579 участников. В отдельном исследовании учтены забеги, которые закончились на этажах 50–51. Эти источники не дают долю всех стартов за каждого героя.":
    "The 2025 community survey had 579 participants. A separate study covers runs ending on floors 50–51. Neither sample measures character share across all starts.",
  "Архив ↗": "Archive ↗",
  "Данные по актам ↗": "Act breakdown ↗",
  "Объём выборки ↗": "Sample size ↗",
  "Срез Mega Crit ↗": "Mega Crit subset ↗",
  "Забеги стримеров ↗": "Streamer runs ↗",
  "Победы A20 ↗": "A20 wins ↗",
  "Журнал 1 ↗": "Log 1 ↗",
  "Журнал 2 ↗": "Log 2 ↗",
  "Журнал 3 ↗": "Log 3 ↗",
  "Журнал 4 ↗": "Log 4 ↗",
  "Журнал 5 ↗": "Log 5 ↗",
  "Опрос ↗": "Survey ↗",
  "Исследование, рис. 4 ↗": "Study, figure 4 ↗",
  "Справочник ↗": "Reference ↗",
  "Для эффектов использован русский справочник SlaySpireDB. Значения могли измениться после 2020 года. В каждой строке можно открыть справочник и проверить источник показателя.":
    "Effect descriptions use the Slay the Spire Wiki and SlaySpireDB. Values may have changed since 2020. Open a row to check its references and data source.",
  "Slay the Spire 2 — что выбирают игроки": "Slay the Spire 2 — Player picks",
  "Как часто игроки выбирают карты, покупают предметы и принимают решения у костра и в событиях. Магазины и награды можно посмотреть отдельно.":
    "How often players pick cards, buy items and make decisions at rest sites and events. View shops and rewards separately.",
  "Spire Codex · все патчи": "Spire Codex · All patches",
  "Выбор вне магазина рассчитан косвенно. Показатели объединяют разные патчи, а 87 карт относятся к тестовой версии.":
    "Non-shop pick rates are estimates. The sample combines patches and includes 87 beta-only cards.",
  "В Spire Codex собраны одиночные и совместные забеги на разных уровнях вознесения. Один игрок в одной партии даёт одну запись. В статистике героев есть и брошенные партии. Для предметов исключены ранние выходы до пятого этажа включительно.":
    "Spire Codex covers solo and multiplayer runs across Ascension levels. Each player in a run contributes one entry. Character statistics include abandoned runs. Item statistics exclude runs abandoned on or before floor 5.",
  "Для карт вне магазина из всех показов и выборов вычтены показы и покупки на торговых этажах. Результат приблизительный. Журналы старых версий могут пропускать покупки. Разбивка по актам и героям в исходных данных включает магазины.":
    "Non-shop estimates subtract shop offers and purchases from overall offers and picks. Older logs may omit purchases. Source breakdowns by act and character include shops.",
  "В выборе реликвий учитываются предложения нескольких вариантов вне магазина, из которых игрок взял не все. Выбор у Древних показан отдельно. При подсчёте получений восковые копии исключены.":
    "Relic choices count non-shop offers with several options where players left something behind. Ancient choices are separate. Acquisition counts exclude wax copies.",
  "Восемь карт можно связать с конкретным ответом в событии. В знаменатель входят все ответы в нём, хотя часть опций зависит от запаса золота или состава колоды. Ещё восемь карт связаны с реликвиями Древних. Выбор реликвии не гарантирует получение или сохранение карты.":
    "Eight cards correspond to specific event options. Percentages use all responses for the event, even when gold or deck requirements limit access. Another eight cards are associated with Ancient relics. Picking the relic does not guarantee acquiring or keeping the card.",
  "В основной версии 490 наградных карт, в тестовой ещё 87. Фильтр кооператива отбирает карты, доступные только в совместной игре. Статистика забегов остаётся общей.":
    "There are 490 reward cards in the main release and another 87 in beta. The multiplayer filter selects co-op exclusive cards. Run totals still cover all modes.",
  "Применение зелья учитывается один раз за участие. Данные об улучшениях выгружены раньше других показателей. Процент побед отражает только наблюдаемую выборку.":
    "Potion use counts once per player entry. Upgrade data was collected earlier than the other metrics. Win rates describe the observed sample only.",
  "В статистике героев 3 907 391 участий. Для общих показателей предметов база составляет 3 565 327. Тестовый каталог v0.115.0 включает и основной. В рейтинг карт входят только доступные для выбора карты с измеренными показами.":
    "Character statistics cover 3,907,391 player entries. Item statistics use 3,565,327. The v0.115.0 beta catalog includes the main release. Ranked cards have recorded offers where a choice was possible.",
  "Методика ↗": "Methodology ↗",
  "Исключения карт ↗": "Card exclusions ↗",
  "Герои ↗": "Characters ↗",
  "Карты ↗": "Cards ↗",
  "Реликвии ↗": "Relics ↗",
  "Зелья ↗": "Potions ↗",
  "Магазины ↗": "Shops ↗",
  "Улучшения ↗": "Upgrades ↗",
  "События ↗": "Events ↗",
  "Костры ↗": "Rest sites ↗",
  "Пример карты ↗": "Sample card ↗",
  "Каталог ↗": "Catalog ↗",
  "Каталог β ↗": "Beta catalog ↗",
  "Версия ↗": "Version ↗",
  "Методы ↗": "Methods ↗",
  "Магазин ↗": "Shop ↗",
  "Показы ↗": "Offers ↗",
  "Отбор забегов ↗": "Run selection ↗",
  "Запросы ↗": "Queries ↗",
  "Подсчёт ↗": "Counting ↗",
  "Участники ↗": "Participants ↗",
  "Агрегация ↗": "Aggregation ↗",
  "Формат журнала ↗": "Log format ↗",
  "Тексты эффектов взяты из русской локализации Spire Codex. Значок β отмечает дополнения тестовой версии. Показатели объединяют патчи, поэтому эффект на дату забега мог отличаться.":
    "Effects use Spire Codex text. The β mark identifies beta additions. The figures span multiple patches, so effects may have differed when the runs were played.",
  "Die in the Dungeon — что выбирают игроки":
    "Die in the Dungeon — Player picks",
  "Какие кубики и реликвии видны на итоговых экранах игроков. Отдельно собраны достижения Steam и результаты спидранов.":
    "Dice and relics visible on players’ end screens. Steam achievements and speedruns are separate samples.",
  "Steam · 79 снимков": "Steam · 79 screenshots",
  "После релиза осталось 41 изображение от 27 авторов. На 34 снимках победа. Доля колод зависит от того, кто решил показать результат.":
    "The post-launch sample contains 41 images from 27 players, including 34 wins. Deck frequencies depend on who shared a result.",
  "Из 260 публикаций в галерее Steam с февраля 2025 по декабрь 2026 года в отчёт вошли 79 итоговых экранов от 46 авторов. После релиза осталось 41 изображение от 27 авторов, из них 34 победы. Ещё 38 относятся к раннему доступу. Игроки чаще показывают удачные партии.":
    "Of 260 Steam gallery posts from February 2025 to December 2026, 79 end screens from 46 authors qualified. There are 41 post-launch images from 27 authors, including 34 wins. The other 38 predate release. Players tend to share successful runs.",
  "При отборе одного снимка от автора используется последний подходящий экран. Для 16 старых записей герой определён по стартовой реликвии, для одной остался неизвестным. Копии считаются отдельно от числа колод.":
    "The one-per-author filter keeps the latest qualifying screenshot. Starting relics identified the hero in 16 older entries. One is unknown. Deck counts and individual copies are separate.",
  "Удалось определить тип для 1 150 из 1 175 мест в колодах. Для релизных снимков распознано 595 из 608. Рост количества кубиков измеряется относительно стартовой колоды героя. Эта оценка не учитывает промежуточные изменения в забеге.":
    "We identified 1,150 of 1,175 deck slots overall and 595 of 608 after launch. Gains compare the final count of each die to the hero’s starting deck. They do not track changes during the run.",
  "На 26 снимках список реликвий может продолжаться за видимой областью. Фильтр полных панелей исключает их и смещает выборку к коротким спискам. Неопознанные значки пропущены. По этим наблюдениям нельзя узнать число предложений.":
    "On 26 screenshots the relic list may continue offscreen. Requiring complete lists favors shorter ones. Unknown icons are omitted. Screenshots cannot tell us how many times an item was offered.",
  "В спидранах учтены 128 заявок Any% от 15 участников с указанным героем. Достижения Steam измеряют долю игроков, выполнивших условие хотя бы раз. Одни и те же люди могут получить достижения за нескольких героев.":
    "The speedrun sample covers 128 Any% submissions from 15 runners with a recorded hero. Steam achievements track players who met a condition at least once. One person can earn achievements with several heroes.",
  "Галерея Steam ↗": "Steam gallery ↗",
  "Достижения ↗": "Achievements ↗",
  "Стартовые колоды ↗": "Starting decks ↗",
  "Спидраны ↗": "Speedruns ↗",
  "Русские пояснения взяты из исходного отчёта. Для сверки добавлены тексты Die in the Dungeon Wiki, справочника IndieTome и условия достижений Steam. У некоторых служебных записей нет игрового описания. Ссылки на старые кубики ведут к их заменам. Для раннего доступа и новых версий состав предметов различается.":
    "Descriptions use the Die in the Dungeon Wiki, IndieTome and Steam achievement conditions. Some internal records have no in-game text. Older dice link to their replacements. Item pools differ between Early Access and later builds.",
  "Проверка данных и ограничения выборок": "Data checks and sample limitations",
  "Проверка данных": "Data checks",
  "29 декабря 2026 · Пять игр. Что удалось воспроизвести по источникам, где результат меняется от способа подсчёта и какие выводы рискованны.":
    "December 29, 2026 · Five games. Which figures match the sources, which depend on the counting method and which conclusions need caution.",
  "Только в двух Slay the Spire оно известно для обычных наградных карт. Для остальных игр таблицы помогают находить примеры механик и формулировать гипотезы. Даже высокий процент побед у предмета не доказывает его силу. До поздних наград чаще доходят сильные колоды.":
    "Only the two Slay the Spire games record this for ordinary card rewards. Use the other reports to find mechanics and form hypotheses. High item win rates can reflect stronger decks reaching late rewards more often.",
  "Для оценки выбора смотрите на число предложений.":
    "To assess player choice, check how often each option was offered.",
  "Встречаемость в забегах": "Frequency in runs",
  "В CritCap она есть в 4 203 из 12 468 забегов (33,7%). В срезе Redrift от 26 декабря — в 4 216 из 10 713 (39,4%). На 28 декабря источник вырос до 10 970 забегов. У Nyx стало 4 308 (39,3%). В обоих срезах Redrift она первая по всем сложностям вместе.":
    "She appears in 4,203 of 12,468 CritCap runs (33.7%) and 4,216 of 10,713 Redrift runs on December 26 (39.4%). By December 28 Redrift had 10,970 runs and Nyx had 4,308 (39.3%). She ranks first in both Redrift snapshots across difficulties.",
  "Nyx часто встречается в обеих выборках.":
    "Nyx appears frequently in both samples.",
  "Сверены числа забегов и проценты побед в 4 025 строках CritCap по четырём фильтрам сложности, а также все 25 мест из статьи Leyline. Архив Redrift на старую дату не восстановлен. У студии единицей подсчёта служит бой, поэтому первое место Dragomir в её таблице совместимо с лидерством Nyx по забегам.":
    "We checked run counts and win rates for 4,025 CritCap rows across four difficulty filters and all 25 Leyline ranks. The old Redrift snapshot could not be recovered. Leyline counts battles, so Dragomir can lead in battles while Nyx leads in runs.",
  "Состав выборок разный. На Red Rift в исходных данных приходится 68,5% забегов CritCap и 88,6% Redrift. Сравнивайте режимы отдельно. Сколько раз героя предложили и сколько раз от него отказались, неизвестно.":
    "Red Rift accounts for 68.5% of CritCap runs and 88.6% of Redrift runs in the original data. Compare modes separately. Hero offer and rejection counts are unknown.",
  "Таблица героев": "Hero table",
  "Гипотезы о сочетаниях": "Possible synergies",
  "В исходной разметке они встречаются вместе в 54 из 497 сообщений. После релиза 1.0 в теме лишь 14 сообщений с картами, из них одно с Lab Rat. Для суждения о текущей частоте выбора этого мало.":
    "Original tags put them together in 54 of 497 posts. Only 14 posts mention cards after release 1.0, and just one mentions Lab Rat. This is too little evidence for a current pick rate.",
  "Lab Rat и Shrine часто обсуждают вместе.":
    "Lab Rat and Shrine often come up together.",
  "На 108 страницах Steam найдены все 798 записей, использованных в разных разделах. В основной выборке 497 сообщений с картами от 461 автора. В":
    "All 798 records used in the report were located on 108 Steam pages. The main sample has 497 posts mentioning cards from 461 authors. In",
  "автор прямо упоминает Lab Rat и Shrine как альтернативу. В исходных метках обе карты пропущены. А в":
    "the author explicitly mentions Lab Rat and Shrine as an alternative. The original tags missed both. In",
  "автор называет храмом постройку с эффектом святилища.":
    "the author calls a building with the Shrine effect a temple.",
  "Lab Rat по исходной разметке": "Lab Rat in original tags",
  "По полному названию Lab Rat": "Full name Lab Rat",
  "Shrine в обоих вариантах": "Shrine by either method",
  "В режиме «По названию» учтены русское и английское названия, простые формы английского множественного числа. Ссылки и цитаты удалены. Слова «rats» и «ratos» без полного названия пропускаются. Обычные слова вроде Farm могут считаться ошибочно. Поэтому даже порядок лидеров зависит от правил. Исходная разметка сохранена для сравнения.":
    "Full-name matching checks English and Russian names and simple English plurals after stripping quotes and links. It misses shorthand like “rats” or “ratos” and can miscount everyday words like Farm. The counting method can change the leader. Original tags remain available for comparison.",
  "158 результатов спидранов совпали с реестром по герою, дате, категории и времени. Сверены проценты всех 99 достижений Steam. Мы смогли открыть пять тем Reddit. Прямые ссылки на 39 ответов не подтверждены. В галерее Steam найден 51 снимок от 51 автора. Расшифровка каждого экрана не повторялась. Не используйте их для оценки всей аудитории.":
    "All 158 speedruns matched the registry by character, date, category and time. We verified 99 Steam achievement rates. Five Reddit threads opened, but 39 individual comment links remain unconfirmed. All 51 screenshots from 51 authors were located in the Steam gallery. We did not recode every screen. Avoid generalizing to all players.",
  "Сравнить по названию": "Compare full names",
  "Пары с Lab Rat": "Lab Rat pairs",
  "Обсуждение Steam ↗": "Steam thread ↗",
  "Реестр забегов ↗": "Run registry ↗",
  "Прямой выбор · архив": "Direct choice · Archive",
  "Счётчики предложений, выборов и побед совпали у всех 320 наградных карт в четырёх срезах сложности. Сверены данные по 179 реликвиям и 42 зельям. В рейтинг вошли 175 реликвий после исключения четырёх стартовых. Для 39 известен выбор между альтернативами.":
    "Offers, picks and wins matched for 320 reward cards across four difficulty groups. We verified 179 relics and 42 potions. Excluding four starting relics leaves 175 ranked relics. Only 39 have recorded choices between alternatives.",
  "Дефрагментацию взяли 379 441 раз из 494 443 показов (76,7%).":
    "Players picked Defragment 379,441 times in 494,443 offers (76.7%).",
  "Всего в архиве 6 600 115 забегов сборки 2020-07-30. До обновления 2.2 баланс отличался от нынешнего. Доля относится к предложениям в этом архиве. Разбивка по актам включает редкие показы. Акты из разных условий нельзя складывать в новую выборку.":
    "The archive covers 6,600,115 runs from build 2020-07-30, before patch 2.2 changed the balance. Rates refer to offers in this archive. Act breakdowns include rare offers. Combining acts from different conditions would give a misleading sample.",
  "Из пяти журналов заново отобраны 5 517 забегов одной сборки. По событиям пересчитаны все четыре карты, включая ответы по каждому герою. Например, «Укус» выбрали в 132 из 416 встреч. Сверены также 6 916 побед A20 и 264 приведённые ссылки на решения стримеров в 217 разных забегах. Полноту набора из 565 забегов стримеров эта проверка не устанавливает. В двух архивных выборках есть пересечения.":
    "We selected 5,517 runs from the same build across five logs and recounted choices for all four event cards by character. Players took Bite in 132 of 416 encounters. We also verified 6,916 A20 wins and 264 links to decisions in 217 streamer runs. This does not verify completeness of the 565-run streamer sample. The two archive samples overlap.",
  "Значения для 579 участников опроса и четыре числа с рисунка 4 из исследования Tilburg University совпали. В исследовании учитываются забеги на этажах 50–51. Состав героев среди дошедших до конца отличается от состава всех стартов.":
    "The survey results for 579 respondents and four numbers from figure 4 of the Tilburg University study match. The study looks at floors 50–51. Character shares among survivors can differ from shares at the start.",
  События: "Events",
  "Данные по Дефекту ↗": "Defect data ↗",
  "Рисунок 4 ↗": "Figure 4 ↗",
  "Выбор и покупки · несколько патчей":
    "Picks and purchases · Multiple patches",
  "В Spire Codex совпали исходные числа по всем 577 наградным картам. После вычитания магазинных записей остаётся 103 004 выбора из 138 951 показа. Это расчётная оценка, поскольку старые журналы могли неполно отражать покупки. Для 87 карт доступна только тестовая версия.":
    "Counts for all 577 reward cards match Spire Codex. Subtracting shop records leaves 103,004 picks from 138,951 offers. This is an estimate because older logs may miss purchases. There are 87 beta-only cards.",
  "У «Большого взрыва» 68,2% по всем показам и 74,1% после вычитания магазина.":
    "Big Bang has a 68.2% overall pick rate and an estimated 74.1% outside shops.",
  "Сверены данные по 315 реликвиям, 67 зельям, 188 решениям в событиях и 11 действиям у костра. В рейтинге 309 реликвий. Шесть стартовых реликвий исключены, их улучшения сохранены. Из 294 реликвий с данными о выборе у 123 меньше 30 показов. В частности, у Dowsing Rod результат 100% основан на единственном показе. В таблице стоит включить порог хотя бы в 100 показов и проверить, меняется ли вывод при 1 000. Так можно заметить, насколько рейтинг зависит от редких предложений.":
    "We checked 315 relics, 67 potions, 188 event choices and 11 rest site actions. The ranking includes 309 relics, excluding six starting relics and keeping their upgrades. Of 294 relics with choice data, 123 had fewer than 30 offers. Dowsing Rod’s 100% comes from one offer. Try a minimum of 100 offers, then 1,000, to see how much rare offers affect the ranking.",
  "Для 8 из 23 карт событий измерим ответ в событии. Для 8 из 21 карты Древних измерим выбор связанной реликвии. У всех 44 проверено наличие в итоговых колодах. В партии может быть несколько игроков, патчи объединены. Не переносите эти проценты на отдельный патч или одиночный режим.":
    "We can measure the associated response for 8 of 23 event cards and the corresponding relic choice for 8 of 21 Ancient cards. All 44 have final deck data. Runs may include multiple players and patches are combined. Avoid applying these rates to one patch or solo play.",
  "Реликвии от 100 показов": "Relics with 100+ offers",
  "Небольшая выборка снимков": "Small screenshot sample",
  "После релиза на 34 из 41 снимка таких кубиков больше, чем на старте. Если оставить один снимок на каждого из 27 авторов, таких колод 22. На втором месте вместо «Зеркала» оказывается «Местность».":
    "On 34 of 41 post-launch screens, the deck has more Block dice than it started with. Keeping one screenshot per author gives 22 of 27. Terrain takes second place from Mirror.",
  "«Блок» сохраняет первое место при смене способа отбора.":
    "Block stays first under both sampling rules.",
  "Все экраны после релиза": "All post-launch screens",
  "Один экран на автора": "One screen per author",
  "Только поражения": "Losses only",
  "Пересчитаны составы по исходной разметке 79 экранов. Из них 38 относятся к раннему доступу. Все 79 публикаций найдены в галерее Steam у 46 авторов. На 41 релизном экране 34 победы, 13 из 608 мест в колодах не распознаны. Первичные снимки проверены выборочно. Удаление и превращение кубиков тоже меняют итоговое количество. Эти данные подходят для поиска примеров колод, частоту выбора из предложений по ним получить нельзя.":
    "We recounted the original tags on 79 screens, including 38 from Early Access. All 79 Steam posts came from 46 authors. Of 41 post-launch screens, 34 show wins. We could not identify 13 of 608 slots. The original images were spot-checked. Removing or transforming dice also affects final counts. Use these examples to study decks. They cannot establish pick rates.",
  "Все 128 спидранов Any% совпали с реестром по герою, дате, времени и категории. Подтверждены 59 показателей достижений. Спидраннеры преследуют отдельную цель, а достижение Steam отражает выполнение условия хотя бы один раз.":
    "All 128 Any% runs matched the registry by character, date, time and category. We confirmed 59 achievement rates. Speedrunners have a specific goal, and Steam counts a condition once a player has met it at least once.",
  "Как проверяли": "How we checked",
  "Сопоставляли идентификаторы, числители и знаменатели, проверяли исходные записи и пересчитывали доли. Совпадение с опубликованными таблицами не исключает ошибок сбора данных на стороне источника. Страница вики подтверждает описание, но не частоту использования.":
    "We matched identifiers, numerators and denominators, checked primary records and recalculated rates. Agreement with published tables cannot rule out collection errors. Wiki pages describe effects and do not establish usage rates.",
  "Скачать проверку ссылок": "Download link checks",
  "Скачать сверку чисел": "Download numerical checks",
  "Обзор пяти игр": "Overview of five games",
  "Скопируйте ссылку на этот вид отчёта": "Copy this report link",
  "Не найдено описание": "Missing description",
  "Раздел вики": "Wiki section",
  "Открыть вики": "Open wiki",
  "Другой вариант": "Alternative",
  "Источник описания": "Description source",
  Справочник: "Reference",
  "Фильтры и CSV": "Filters and CSV",
  '<div class="empty"><strong>Совпадений нет</strong><p>Измените запрос или сбросьте фильтры.</p></div>':
    '<div class="empty"><strong>No matches</strong><p>Change your search or reset the filters.</p></div>',
  Общие: "Shared",
  Бесцветные: "Colorless",
  Древние: "Ancients",
  Магазин: "Shop",
  "Забеги по героям": "Runs by character",
  "Распределение 5 517 забегов с победами и поражениями за 1 ноября 2020 года. В других режимах можно свериться с опросом и забегами до этажей 50–51.":
    "Breakdown of 5,517 wins and losses from November 1, 2020. Other views show survey responses and runs ending on floors 50–51.",
  "Выбор карт событий": "Event card choices",
  "Доля встреч с событием, в которых взяли карту. В архиве за 1 ноября 2020 года 5 517 забегов. Повторные копии считаются один раз.":
    "Encounters where players took the card. The November 1, 2020 archive has 5,517 runs. Multiple copies count once.",
  "Для 8 из 23 карт известен ответ, дающий карту. Доля считается от всех ответов в событии. Не все варианты доступны каждому игроку.":
    "For 8 of 23 cards, we know which response grants the card. Rates use all responses to that event. Some options have requirements.",
  "Карты событий у стримеров": "Streamer event cards",
  "Доля встреч с событием, в которых взяли карту. Учтены 565 забегов опытных игроков на A20 за 2022–2024 годы.":
    "Encounters where players took the card across 565 A20 runs by experienced players in 2022–2024.",
  "Карты событий в победах на A20": "Event cards in A20 wins",
  "Доля встреч с событием, в которых взяли карту. Выборка включает 6 916 побед с достижением 55-го этажа или выше.":
    "Encounters where players took the card in 6,916 A20 wins reaching floor 55 or higher.",
  "Выбор реликвий Древних": "Ancient relic picks",
  "Для 8 из 21 карты можно измерить, как часто брали связанную с ней реликвию. Выбор реликвии не гарантирует получение карты.":
    "For 8 of 21 cards we can measure the associated relic pick rate. Taking the relic does not guarantee receiving the card.",
  "Частота выбора": "Pick rate",
  "Сколько раз взяли из числа предложений.": "Picks divided by offers.",
  "В архиве действует порог в 10 показов.":
    "The archive requires at least 10 offers.",
  "Из расчёта исключены торговые этажи. Для разбивки по героям выберите «Все показы».":
    "Shop floors are excluded. For a character breakdown, choose All offers.",
  "Учитываются развилки вне магазина, когда игрок не забрал всё.":
    "Counts non-shop choices where players left something behind.",
  "Все показы карт": "All card offers",
  "Как часто брали карту при показе в наградах или магазине.":
    "How often players took a card offered in rewards or shops.",
  "Частота получения": "Acquisition rate",
  "Доля партий, где предмет получили хотя бы раз. У отдельных героев показано абсолютное число партий.":
    "Runs where the player obtained the item at least once. Character filters show absolute counts.",
  "Покупки в магазине": "Shop purchases",
  "Доля покупок среди показов товара. Частота выбора в наградах рассчитывается отдельно.":
    "Purchases as a share of shop offers. Reward picks are calculated separately.",
  "Улучшения карт": "Card upgrades",
  "Сколько раз игроки улучшали карту. Результаты боёв зависят в том числе от длины забега.":
    "How many times players upgraded this card. Run length can also affect results.",
  "Применение зелий": "Potion use",
  "Доля участий с хотя бы одним применением среди тех, в которых зелье было получено.":
    "Entries with at least one use among players who obtained this potion.",
  "Выбор у Древних": "Ancient choices",
  "Сколько раз взяли реликвию из числа предложений Древних.":
    "How often players took the relic when offered by an Ancient.",
  "Решения в событиях": "Event decisions",
  "Доля варианта среди решений в конкретном событии. Условия доступности могут различаться.":
    "Option share within the event. Availability can depend on the run.",
  "Действия у костра": "Rest site actions",
  "Доля действия среди всех зарегистрированных действий у костра.":
    "Action share across all recorded rest site actions.",
  "Выбор героя": "Character selection",
  "На каждого участника партии приходится одна запись. Учитываются и досрочно оставленные забеги.":
    "One entry per player per run, including abandoned runs.",
  "За кого играют регулярно": "Regular characters",
  "Опрос сообщества, 579 ответов. Участники могли указать нескольких героев.":
    "Community survey of 579 players. Multiple answers allowed.",
  "Кого выбирают постоянно": "Exclusive characters",
  "Доля из 579 участников опроса, которые играют только за одного героя.":
    "Share of 579 respondents who play only this character.",
  "Забеги до этажей 50–51": "Runs ending on floors 50–51",
  "Какая доля забегов, завершившихся на этих этажах, приходится на каждого героя.":
    "Character share among runs ending on those floors.",
  "Прирост кубиков": "Dice gained",
  "В какой доле колод кубиков этого типа оказалось больше, чем было у героя на старте. Учитываются только снимки после релиза.":
    "Decks with more dice of this type than the hero started with. Post-launch screenshots only.",
  "На итоговых экранах": "On end screens",
  "В какой доле снимков видна эта сущность. Несколько копий на одном экране засчитываются один раз.":
    "Screenshots showing this entry. Multiple copies on the same screen count once.",
  "Количество копий": "Copies",
  "Сумма всех распознанных копий на выбранных экранах.":
    "Total identified copies across selected screenshots.",
  "Спидраны Any%": "Any% speedruns",
  "Доля героя среди опубликованных забегов с указанным персонажем. У одного игрока может быть несколько результатов.":
    "Hero share among submitted runs with a known hero. Each player may have multiple runs.",
  "Достижения Steam": "Steam achievements",
  "Доля игроков, выполнивших условие хотя бы раз.":
    "Players who met the condition at least once.",
  "По этой категории нет статистики выбора. Откройте строку, чтобы сверить эффект.":
    "No choice data for this category. Expand a row to check its effect.",
  Показатель: "Metric",
  Вознесение: "Ascension",
  "Все уровни": "All levels",
  "Только A0": "A0 only",
  "A10 и выше": "A10 and above",
  "Только A20": "A20 only",
  Версия: "Version",
  "Вместе с β": "Include beta",
  Основная: "Main",
  "Только дополнения β": "Beta additions only",
  Кооператив: "Multiplayer",
  "Все карты": "All cards",
  "Без карт для кооператива": "Exclude co-op exclusives",
  "Только для кооператива": "Co-op exclusives only",
  "Все группы": "All groups",
  Противники: "Enemies",
  "Варианты зелий": "Potion variants",
  "Искажённые реликвии": "Corrupted relics",
  "Служебные записи": "Internal records",
  Период: "Period",
  "После релиза": "After launch",
  "Ранний доступ": "Early Access",
  "Оба периода": "Both periods",
  Авторы: "Authors",
  "Все снимки": "All screenshots",
  "По одному на автора": "One per author",
  "Панель реликвий": "Relic panel",
  "Все панели": "All panels",
  "Только без прокрутки": "Complete panels only",
  Исход: "Outcome",
  "Все исходы": "All outcomes",
  Победа: "Win",
  Поражение: "Loss",
  "Герой забега": "Character",
  "Все герои": "All characters",
  Пул: "Pool",
  "Все пулы": "All pools",
  Тип: "Type",
  "Все типы": "All types",
  Редкость: "Rarity",
  "Любая редкость": "All rarities",
  Событие: "Event",
  "Все события": "All events",
  "Минимум показов": "Minimum offers",
  "Без порога": "No minimum",
  '<label class="grow">Поиск<input id="q" type="search" placeholder="Название или эффект"></label>':
    '<label class="grow">Search<input id="q" type="search" placeholder="Name or effect"></label>',
  '<button id="reset">Сбросить</button>': '<button id="reset">Reset</button>',
  '<button id="csv">Скачать CSV</button>':
    '<button id="csv">Download CSV</button>',
  "Событие и решение": "Event and choice",
  Название: "Name",
  "Игроки Steam": "Steam players",
  Доля: "Share",
  "Только им": "Exclusive",
  Регулярно: "Regular",
  Открыли: "Unlocked",
  Взяли: "Picked",
  "Ответы за карту": "Card responses",
  "Взяли реликвию": "Relic picks",
  Купили: "Bought",
  Участия: "Entries",
  Применили: "Used",
  Действия: "Actions",
  Решения: "Decisions",
  Заявки: "Submissions",
  Снимки: "Screenshots",
  Колоды: "Decks",
  Копии: "Copies",
  Победы: "Wins",
  Встречи: "Encounters",
  "Все ответы": "All responses",
  Показы: "Offers",
  Получали: "Acquired",
  "В событии": "In event",
  Всего: "Total",
  Частота: "Frequency",
  "В колодах": "In decks",
  "Прирост, шт.": "Net gain",
  "Стартовые карты": "Starter cards",
  "С ними герой начинает забег.": "Characters begin with these cards.",
  "Создаваемые карты": "Generated cards",
  "Появляются благодаря другим картам или эффектам.":
    "Created by other cards or effects.",
  Проклятия: "Curses",
  "Попадают в колоду по особым правилам, в том числе как плата за награду.":
    "Added under special conditions, sometimes as the price of a reward.",
  Статусы: "Statuses",
  "Их добавляют эффекты боя.": "Added by combat effects.",
  Задания: "Quests",
  "Отражают ход задания.": "Track quest progress.",
  '<details class="method"><summary>Какие карты входят в рейтинг?</summary><p>В обычных наградах учтены':
    '<details class="method"><summary>Which cards are ranked?</summary><p>Regular rewards cover',
  "карт с данными о показах и выборе. Карты событий":
    "cards with recorded offers and picks. Event cards",
  "и Древних": "and Ancient cards",
  "вынесены в отдельные вкладки. При смене показателя остаются только строки с данными. Отсутствие записи не означает нулевую частоту.</p>":
    "have separate tabs. Each metric shows rows with available data. Missing data does not imply zero.</p>",
  "Улучшений у костра —": "Rest site upgrades —",
  "Нет данных о выборе.": "No choice data.",
  "Не входит в текущую выборку.": "Outside the current sample.",
  "· в финальной колоде": "· in final decks",
  '<div class="why"><strong>Вне текущего рейтинга</strong>':
    '<div class="why"><strong>Outside the current ranking</strong>',
  "<details><summary>Ещё": "<details><summary>More ·",
  "Прошли игру за героя": "Cleared a run as this hero",
  "Доля игроков Steam, прошедших игру этим героем хотя бы раз. Синдер доступна со старта.":
    "Steam players who cleared a run with this hero at least once. Cinder is available from the start.",
  "Карты в финальной колоде": "Cards in final decks",
  "Учитывается хотя бы одна копия к концу партии. Для отдельного героя показано число участий.":
    "At least one copy at the end of a run. Character filters show player entries.",
  "· справочник": "· Reference",
  "Учитываются развилки вне магазина, когда игроку предложили несколько реликвий и он взял не все. При малом числе показов доли нестабильны.":
    "Non-shop offers with multiple relics where players left at least one behind. Rates from few offers are unstable.",
  "Оценка по журналам. Из общих показов и выборов вычтены записи магазинов. Фильтр кооператива меняет набор карт, статистика забегов остаётся общей.":
    "Estimate based on logs. Shop records are subtracted from total offers and picks. The co-op filter affects the card list only. Run totals cover all modes.",
  "Выбор карт в наградах": "Card reward picks",
  "Выбор реликвий": "Relic picks",
  "Достигшие этих этажей отличаются от всех стартовавших игроков.":
    "Players who reached these floors differ from the full starting population.",
  "Покупки в старых версиях могли записываться неполно.":
    "Older versions may have incomplete purchase logs.",
  "Стартовые реликвии героев исключены. Их улучшения учитываются.":
    "Starting relics are excluded. Their upgrades still count.",
  "Итоговые экраны публикуют сами игроки. Значок на снимке не показывает, сколько раз предмет предлагали.":
    "Players share their own results. Icons cannot reveal how often an item was offered.",
  "Снимков —": "Screenshots —",
  "· авторов —": "· authors —",
  "· побед —": "· wins —",
  "Забегов в архиве для выбранной сложности —":
    "Archived runs at this difficulty —",
  "Всего участий —": "Total entries —",
  "Показать все карты в итоговых колодах ·": "Show all cards in final decks ·",
  "Меньше 30 наблюдений": "Fewer than 30 observations",
  из: "of",
  "<span>Показано": "<span>Showing",
  '</span><button id="more">Показать ещё</button><button id="all">Все строки</button>':
    '</span><button id="more">Show more</button><button id="all">All rows</button>',
  Игра: "Game",
  Раздел: "Category",
  Фильтры: "Filters",
  "Название EN": "English name",
  Описание: "Description",
  Вики: "Wiki",
  "Дополнительный справочник": "Additional reference",
  Стоимость: "Cost",
  "эн.": "Energy",
  Режим: "Mode",
  Совместный: "Multiplayer",
  Реликвия: "Relic",
  Ответ: "Response",
  "Как получить": "How to obtain",
  "Реликвия в Spire Codex": "Relic on Spire Codex",
  "Условия события": "Event conditions",
  "Выбор реликвии": "Relic choice",
  "Доля ответов": "Response rate",
  Выбор: "Picks",
  "Нет данных о выборе этой карты.": "No pick data for this card.",
  "Архив 2020 года": "2020 archive",
  "Стримеры · A20": "Streamers · A20",
  "Победы · A20": "Wins · A20",
  "<details><summary>Журналы забегов ·": "<details><summary>Run logs ·",
  Отказ: "Skipped",
  "Победы при выборе": "Wins when picked",
  "Забеги с предметом": "Runs with item",
  Акт: "Act",
  "Играют регулярно": "Play regularly",
  "Этажи 50–51": "Floors 50–51",
  "Оставили партию": "Abandoned",
  Награды: "Rewards",
  "Среди альтернатив": "Among alternatives",
  "Все показы": "All offers",
  "У Древних": "Ancients",
  "Победы с улучшением": "Wins with upgrade",
  "с магазинами": "including shops",
  "Прошли за героя": "Cleared a run",
  Спидраны: "Speedruns",
  "На тех же снимках": "On the same screens",
  "с ·": "s ·",
  "Герой неизвестен": "Unknown hero",
  "(по реликвии)": "(from relic)",
  "Панель обрезана": "Panel cropped",
  "Не распознано": "Unidentified",
  '<img loading="lazy" alt="Итоговый экран':
    '<img loading="lazy" alt="End screen',
  Специализации: "Specializations",
  "Улучшения A / S": "A / S upgrades",
  "Стартовые наборы": "Starter kits",
  "Предметы героев": "Hero items",
  Классы: "Classes",
  Составы: "Teams",
  Пары: "Pairs",
  Тройки: "Trios",
  Развилки: "Crossroads",
  "забегов</strong> ·": "runs</strong> ·",
  "выборки приходится на Red Rift": "of this sample comes from Red Rift",
  "Доля рассчитана по выбранной сложности": "Share for the selected difficulty",
  "Нажмите на имя героя, чтобы увидеть его базовые способности и перейти к специализациям. Место Leyline дано по числу боёв за всё демо и не зависит от фильтров.":
    "Select a hero for base abilities and specializations. Leyline ranks count battles across the entire demo and stay fixed when filtering.",
  "Продажа означает, что к концу забега героя уже нет ни на поле, ни в резерве.":
    "Sold means the hero was missing from both the field and the reserve at the end of the run.",
  "«У героя» — доля среди всех записей специализаций этого героя. «В забегах» — доля во всей выбранной выборке. Ограничение по числу забегов и поиск не меняют знаменатели.":
    "Hero share uses all recorded specializations of this hero. Run share uses the entire selected sample. Search and minimum run filters keep both denominators fixed.",
  "Улучшения рангов A и S сгруппированы по классам. Источник объединяет применения одного улучшения разными героями. Можно отобрать доступные герою улучшения, включая классы от специализаций. Число забегов по-прежнему общее для всех героев.":
    "Rank A and S upgrades are grouped by class across all heroes. Filter for upgrades available to a hero, including classes granted by specializations. Counts still cover all heroes.",
  "Стартовые наборы вынесены отдельно. Метка режима The Red Rift исключена. Выберите редкость, чтобы сравнить реликвии одной категории.":
    "Starter kits have their own tab. The Red Rift mode marker is excluded. Pick one rarity to compare relics within a group.",
  "Здесь только записи Starter Kit. Доля рассчитана от всех забегов выбранной сложности.":
    "Starter Kit entries only. Shares use all runs at the selected difficulty.",
  "Сравнивайте предметы одной редкости. Для просмотра частых сочетаний конкретного героя с предметами выберите Redrift → Предметы героев.":
    "Compare items of the same rarity. For common hero and item combinations choose Redrift → Hero items.",
  "До шести частых сочетаний для каждого героя по версии Redrift. Процент рассчитан от всех забегов выбранной сложности.":
    "Up to six frequent combinations per hero in Redrift. Shares use all runs at the selected difficulty.",
  "Забег с несколькими классами учитывается в каждой соответствующей строке.":
    "Runs with several classes count toward each relevant row.",
  "40 самых частых составов в таблице Redrift. Введите имя героя, чтобы оставить составы с ним.":
    "The 40 most frequent Redrift teams. Enter a hero’s name to find teams with that hero.",
  "40 частых пар в таблице Redrift. В одной команде может быть несколько таких пар.":
    "40 frequent Redrift pairs. A team can contain several pairs.",
  "40 частых троек в таблице Redrift. Тройка может входить в более крупный состав.":
    "40 frequent Redrift trios. A trio can belong to a larger team.",
  "Здесь учитывается встреча события в забеге. В этот счётчик попадают и обязательные события.":
    "Runs where the event appeared, including mandatory events.",
  "Тексты развилок из журнала. Переводы одного текста учитываются раздельно. Для удобства язык определён приблизительно по алфавиту.":
    "Original crossroads log text. Translations of the same line count separately. Language is estimated from the writing system.",
  "Стартовый набор": "Starter kit",
  "Метка режима": "Mode marker",
  "Без класса в данных": "Unknown class",
  "Все классы": "All classes",
  "Все редкости": "All rarities",
  "Все языки": "All languages",
  '<optgroup label="Доступно герою">': '<optgroup label="Available to hero">',
  "Герой ·": "Hero ·",
  Герой: "Hero",
  "В забегах": "Run share",
  "У героя": "Hero share",
  "Акт 2": "Act 2",
  "Место Leyline": "Leyline rank",
  Продан: "Sold",
  Резерв: "Reserve",
  "По популярности": "By popularity",
  "По названию": "By name",
  "Доля у героя": "Share for hero",
  '<button data-who="Rowan">Три специализации Rowan →</button><button data-key="official">Рейтинг Leyline</button>':
    '<button data-who="Rowan">Rowan’s three specializations →</button><button data-key="official">Leyline ranks</button>',
  '<button data-reset="1">Сбросить</button>':
    '<button data-reset="1">Reset</button>',
  "</b> · Эти варианты встречаются в списке улучшений героя на Redrift. Частоты рассчитаны по всем героям.":
    "</b> · These upgrades appear in this hero’s Redrift list. Rates cover all heroes.",
  "записей ·": "records ·",
  "· В данных есть не все специализации.":
    "· Some specializations are missing.",
  "Метка «": "The “",
  "» отмечает упоминание механики в описании эффекта. Подробности доступны по ссылке в строке.":
    "” tag marks a mechanic mentioned in the effect description. Open the row link for details.",
  '">Специализации': '">Specializations for',
  "Строк в таблице —": "Rows —",
  ". Выборка —": ". Sample —",
  "забегов.": "runs.",
  "Доля у героя рассчитана до применения фильтров.":
    "Hero share is calculated before filtering.",
  "Процент побед учитывает только известные исходы.":
    "Win rates include known outcomes only.",
  База: "Base",
  Категория: "Category",
  "Доля забегов, %": "Share of runs, %",
  "Записи специализаций героя": "Hero specialization records",
  "Доля у героя, %": "Hero share, %",
  "Прошли акт 2, %": "Cleared Act 2, %",
  "Победы, %": "Wins, %",
  "Известные исходы Redrift": "Known Redrift outcomes",
  "Продан, %": "Sold, %",
  "Резерв, %": "Reserve, %",
  Метки: "Tags",
  "Пары карт": "Card pairs",
  "Короли в билдах": "Kings in builds",
  Скриншоты: "Screenshots",
  "Любимые короли": "Favorite kings",
  Перки: "Perks",
  Достижения: "Achievements",
  "От студии": "Developer notes",
  "С 23.05.25 · без демо": "From May 23, 2025 · No demo",
  "С 12.11.26 · релиз 1.0": "From Nov 12, 2026 · 1.0",
  "С 29.07.26 · патч №29": "From Jul 29, 2026 · Patch 29",
  "Только 2026 год": "2026 only",
  "Весь период с демо": "All dates including demo",
  "Только демо": "Demo only",
  "Карты, которые называют в сборках": "Cards mentioned in builds",
  "За 100% взяты сообщения с хотя бы одной распознанной картой. Карта учитывается один раз за сообщение. Фильтры колоды и типа скрывают строки и сохраняют знаменатель.":
    "The denominator includes all posts with at least one identified card. Each card counts once per post. Deck and type filters hide rows without changing the denominator.",
  "Какие карты называют вместе": "Cards mentioned together",
  "Одно сообщение может описывать несколько этапов или вариантов билда. Совместное упоминание само по себе не доказывает, что карты одновременно стояли на поле.":
    "A post may describe several stages or builds. Co-mentions do not prove the cards were on the board at the same time.",
  "За кого собирали необычные билды": "Kings in unusual builds",
  "Включены сообщения с одним однозначно указанным основным королём. Здесь есть и разборы своих партий, и советы по сборкам.":
    "Posts naming a single clear main king. These include run reports and build advice.",
  "Указы в рассказах игроков": "Decrees in player reports",
  "Считаются сообщения, где автор явно назвал взятый указ. Копии не умножают результат. Советы без подтверждения выбора пропущены.":
    "Posts that explicitly name a chosen decree. Copies count once. Advice without confirmation of a pick is excluded.",
  "Перки в рассказах игроков": "Perks in player reports",
  "Явных названий взятых перков мало. Описания одного лишь эффекта пропущены. Для выводов о предпочтениях всей аудитории этих данных недостаточно.":
    "Few players named their chosen perks. Descriptions of effects alone were skipped. This sample cannot establish preferences across all players.",
  "За кого сыграли авторы скриншотов": "Kings on player screenshots",
  "Из 288 последних публикаций Steam за 4–27 декабря 2026 года отобраны 78 итоговых экранов с читаемым королём и годом. Взято по одному самому свежему из них от каждого автора. Режимы и сложности разные.":
    "Among 288 recent Steam posts from December 4–27, 2026, 78 end screens showed the king and year. Only the latest qualifying screen per author was kept. Modes and difficulties vary.",
  "Кого назвали любимым на Reddit": "Favorite kings on Reddit",
  "Пять обсуждений, 64 прямых ответа. Из 59 различимых аккаунтов 39 назвали одного явного фаворита. Учитывается один ответ от человека. Доступность королей менялась со временем. Нажмите «Открыть» в столбце примеров, чтобы прочитать мотивы.":
    "Five threads with 64 direct replies. Of 59 identifiable accounts, 39 named a single favorite. One response per person. King availability varied over time. Select Open in the examples column to read their reasons.",
  "Кого выбрали для прохождения на время": "Kings used for speedruns",
  "Только проверенные заявки Speedrun.com за 2025–2026 годы. Результаты до версии 1.0. Участник мог отправить несколько забегов. Можно оставить по одному быстрейшему в пределах выбранных условий.":
    "Verified Speedrun.com submissions from 2025–2026 before version 1.0. Runners may have multiple submissions. Filter to the fastest qualifying time per runner.",
  "Какие действия совершали хотя бы раз": "Actions completed at least once",
  "Steam показывает долю игроков, получивших конкретное достижение за всё время. Условия и даты добавления различаются. Эти проценты не измеряют шансы выбора или победы в партии.":
    "Steam tracks the lifetime share of players earning an achievement. Conditions and release dates vary. These rates cannot measure the odds of choosing or winning in one game.",
  Карта: "Card",
  "Две карты": "Card pair",
  Король: "King",
  Указ: "Decree",
  Перк: "Perk",
  "Условие достижения": "Achievement condition",
  "Дата сообщения": "Post date",
  "Как считать карты": "Card counting method",
  "Исходная разметка": "Original tags",
  "Король в описании": "King in post",
  "Все, включая неизвестных": "All, including unknown",
  "Источник карты или бонуса": "Card or bonus source",
  "Все колоды": "All decks",
  "С чем сочетают": "Paired with",
  "Любая карта": "Any card",
  Минимум: "Minimum",
  "От 1 упоминания": "1+ mentions",
  "От 2 упоминаний": "2+ mentions",
  "От 5 упоминаний": "5+ mentions",
  "Прожито лет": "Years survived",
  "Все итоги": "All results",
  "99 лет и больше": "99+ years",
  "Меньше 99 лет": "Under 99 years",
  Обсуждение: "Thread",
  "Все пять обсуждений": "All five threads",
  "отв.": "replies",
  "33-й год · без ограничений": "Year 33 · Unrestricted",
  "99-й год": "Year 99",
  "33-й год · только здания": "Year 33 · Buildings only",
  "33-й год · только отряды": "Year 33 · Troops only",
  "Обе сложности": "Both difficulties",
  Крестьянин: "Peasant",
  Подсчёт: "Counting",
  "Все результаты": "All results",
  "Лучший от каждого": "Best per runner",
  Действие: "Action",
  '<label class="grow">Поиск<input id="q" type="search" placeholder="':
    '<label class="grow">Search<input id="q" type="search" placeholder="',
  "Крыса или Lab Rat": "Rat or Lab Rat",
  "Название или ключевое слово": "Name or keyword",
  '"></label><button id="csv">Скачать CSV</button>':
    '"></label><button id="csv">Download CSV</button>',
  '<button id="raw">Примеры CSV</button>':
    '<button id="raw">Examples CSV</button>',
  "Проверка на тех же сообщениях. Ищем полное название по-русски или по-английски и простые формы множественного числа. Сокращения пропускаются, обычные слова могут дать ложные совпадения. Знаменатель до отбора пары остаётся прежним.":
    "Full-name matching on the same posts uses Russian and English names and simple English plurals. It skips abbreviations and may miscount ordinary words. The denominator before filtering pairs is unchanged.",
  "В разметке есть пропуски и неоднозначные сокращения. Сравните с режимом «По названию».":
    "The tags contain omissions and ambiguous shorthand. Compare with By name.",
  "Из 68 сообщений со Shrine в 54 есть и Lab Rat (79,4%). Среди 164 сообщений с Lab Rat святилище есть в 54 (32,9%).":
    "Of 68 posts mentioning Shrine, 54 also mention Lab Rat (79.4%). Of 164 Lab Rat posts, 54 mention Shrine (32.9%).",
  "Колоду можно дополнять чужими картами. Например, в":
    "Cards can come from other decks. In",
  "игрок за Алчность добавил к наёмникам кладбище из колоды Крови.":
    "a Greed player added Cemetery from the Blood deck to a Mercenary build.",
  "Доля рассчитана среди сообщений с картой": "Share among posts mentioning",
  "В знаменателе все сообщения с картами. Выберите конкретную карту, чтобы увидеть частоту её сочетаний с остальными.":
    "The denominator includes all posts with cards. Select a card to see how often others appear alongside it.",
  "Overwork даёт постройкам поддержки дополнительное срабатывание. Игроки сочетали его со святилищами и лабораторными крысами.":
    "Overwork triggers support buildings an extra time. Players combined it with Shrines and Lab Rats.",
  "После выхода 1.0 в теме всего 14 сообщений с названиями карт. В шести встречается Slime, в трёх из этих шести — и Singularity.":
    "Only 14 posts name cards after 1.0. Six mention Slime and three of those also mention Singularity.",
  "«Rats» не совпадает с Lab Rat. Разница между способами подсчёта показывает, как меняется результат от трактовки текста.":
    "“Rats” does not match Lab Rat. Compare the counts to see how interpreting shorthand changes the ranking.",
  "Сообщений —": "Posts —",
  Колода: "Deck",
  "Сообщ.": "Posts",
  "Авторов —": "Authors —",
  "Галерея Steam": "Steam gallery",
  Экраны: "Screens",
  "Медиана лет": "Median years",
  "Игроки сами решают, чем поделиться. Затяжные и необычные партии могут быть представлены чаще. Джокер показан отдельно.":
    "Players decide which runs to share. Long and unusual runs may be overrepresented. Joker is shown separately.",
  Ответы: "Replies",
  "Ответов —": "Replies —",
  "Эти ответы не удалось независимо подтвердить. Значения приведены по исходной разметке. Мнения об Алчности расходятся.":
    "Individual responses could not be independently verified. Counts use the original tags. Opinions on Greed vary.",
  "Один игрок": "One player",
  "любит тратить золото на поиск редких сочетаний.":
    "likes spending gold to find rare combinations.",
  Другой: "Another",
  "недоволен тем, что траты уменьшают армию наёмников. Второй отзыв из Steam в подсчёт Reddit не входит.":
    "dislikes how spending shrinks the Mercenary army. This second comment comes from Steam and is excluded from Reddit counts.",
  Игроки: "Players",
  "Лучшее время": "Best time",
  "Забегов —": "Runs —",
  "· участников —": "· runners —",
  "Показаны только опубликованные и проверенные результаты. Люди, которые загружают спидраны, целенаправленно сокращают время прохождения.":
    "Only published, verified times count. Speedrunners aim to finish as quickly as possible.",
  "Достижений —": "Achievements —",
  "из 99 ·": "of 99 ·",
  "9 зачарований на отряде получили 71,1% игроков. Девять разных зачарований на одном бойце — 24,0%. Для второго достижения условие строже.":
    "71.1% of players reached nine enchantments on a troop. The stricter achievement of nine different enchantments on one unit reached 24.0%.",
  Примеры: "Examples",
  '">Открыть</button>': '">Open</button>',
  "<span>Строк —": "<span>Rows —",
  '<button id="more">Показать ещё</button>':
    '<button id="more">Show more</button>',
  '<button id="reset">Сбросить фильтры</button>':
    '<button id="reset">Reset filters</button>',
  "Ссылки ведут на конкретные сообщения. В каждом перечислены распознанные элементы. Карты могли встречаться на разных этапах сборки.":
    "Links open individual posts and list the identified elements. Cards may have appeared at different stages of a build.",
  "Ссылка открывает экран итогов. Номер соответствует позиции в исходной галерее.":
    "Links open end screens. Numbers indicate position in the original gallery.",
  "Смысл ответа передан по-русски. Нажмите дату для перехода к комментарию.":
    "Replies are paraphrased. Select the date to open the comment.",
  "Самые быстрые попытки идут первыми.": "Fastest times first.",
  "· автор #": "· author #",
  "<small>Указы —": "<small>Decrees —",
  "<small>Перки —": "<small>Perks —",
  "Скриншот №": "Screenshot #",
  "· прожито лет —": "· years survived —",
  "Ответ ·": "Reply ·",
  "Вся тема на Reddit": "Full Reddit thread",
  "Автор назвал короля без объяснения.":
    "The author gave no reason for this pick.",
  "· участник": "· runner",
  Дата: "Date",
  "Автор в источнике": "Source author",
  "Комментарий Steam": "Steam comment",
  "Мотив выбора": "Reason for choice",
  Лет: "Years",
  Секунды: "Seconds",
  Патч: "Patch",
  Подпись: "Label",
  Знаменатель: "Denominator",
  "· В исходном отчёте рассмотрены 1 613 комментариев от 23.02.2025 до 24.12.2026, в том числе 1 365 с текстом после удаления цитат и ссылок. Без ограничения по дате выделены 756 сообщений с картами от 690 авторов, 175 с основным королём, 62 с указом и 9 с перком. Эти группы пересекаются.":
    "· The original report reviewed 1,613 comments from February 23, 2025 to December 24, 2026. Of these, 1,365 contained text after removing quotes and links. Across all dates, 756 posts by 690 authors mention cards, 175 identify a main king, 62 mention a decree and 9 mention a perk. Groups overlap.",
  "В описаниях сборок и рекомендациях искались названия, понятные сокращения и варианты написания, преимущественно по-английски. В исходной разметке учитывался контекст. Карты на изображениях не распознавались. Возможны пропуски и ошибки интерпретации. Точные повторы одного автора исключены. «Авторы» — уникальные аккаунты в строке. Номера авторов Steam условные. Варианты Хаоса учтены под базовым именем, когда оно звучало явно.":
    "Build reports and advice were searched for names, clear abbreviations and spelling variants, mainly in English. Original tags used context. Cards in images were ignored. Omissions and interpretation errors are possible. Exact repeats from the same author were excluded. Authors count distinct accounts per row. Steam author numbers are anonymous IDs. Chaos variants count under the base name when explicitly mentioned.",
  "Периоды задаются датой сообщения по UTC, а не версией клиента. По умолчанию отсчёт с 23 мая 2025. Граница выхода":
    "Periods use UTC post dates. The default starts May 23, 2025. The release date for",
  "версии 1.0": "version 1.0",
  "— 12 ноября 2026. В старых сообщениях встречаются изменённые карты. Категория колоды указывает происхождение карты, и у играющего короля она может быть позаимствована.":
    "was November 12, 2026. Older posts may refer to changed cards. Deck names indicate origin. Players can borrow cards from other kings.",
  "Названия сверялись с": "We checked names against",
  картами: "cards",
  перками: "perks",
  указами: "decrees",
  "каталогом LoadoutGG": "the LoadoutGG catalog",
  ". Русские подписи даны для поиска по смыслу и могут отличаться от локализации.":
    ". Localized labels are search aids and may differ from in-game names.",
  "· У итоговых экранов учтён заголовок с именем правителя. Показатель лет — из правой панели. Результаты режимов, сложностей и испытаний смешаны. Количество сыгранных одним игроком партий неизвестно.":
    "· King names come from the end screen title. Years come from the right panel. Modes, difficulties and challenges are combined. Total games per player are unknown.",
  ". Учтены прямые ответы без голосов за комментарии. Исключены авторы исходных постов, удалённые аккаунты, ничьи и неопределённые ответы.":
    ". Only direct replies count. Upvotes, original posters, deleted accounts, ties and unclear answers are excluded.",
  "Проверенные заявки": "Verified submissions",
  ". Используются четыре категории из 195 записей. Суммировать категории нельзя.":
    ". Four categories from 195 records are used. Do not add categories together.",
  "Проценты API": "API percentages",
  ". Округление до 0,1 п. п.": ". Rounded to 0.1 percentage points.",
  "«CSV» выгружает все строки с текущими фильтрами, «Примеры» — соответствующие первичные записи по одной на источник. Снимок данных фиксирован. Цифры на внешних страницах со временем меняются.":
    "CSV exports all filtered rows. Examples exports the matching source records once per source. This snapshot is fixed. External figures may change.",
  '<h2>Что раскрыла Sad Socket</h2><p class="write">Проверены':
    '<h2>What Sad Socket reported</h2><p class="write">We reviewed',
  "83 публикации в Steam": "83 Steam posts",
  ". Среди них есть выводы по внутренним данным. Полной таблицы частот выбора студия в них не приводит.</p>":
    ". Some discuss internal data. The studio did not publish a full pick-rate table.</p>",
  '<div class="case"><h3>Старое усиление работало в слишком узкой связке</h3><p>До патча №29 в <b class="green">21 из 24</b> сообщений с Reinforce также фигурировала Lab Rat (87,5%). Для сравнения, в остальных описаниях с картами с начала раннего доступа до того же патча — <b>139 из 443</b> (31,4%). Одна и та же карта могла усиливать другого бойца.':
    '<div class="case"><h3>Reinforce used to depend on a narrow combo</h3><p>Before patch 29, <b class="green">21 of 24</b> posts mentioning Reinforce also mentioned Lab Rat (87.5%). Among other card posts from Early Access until the same patch, the figure was <b>139 of 443</b> (31.4%). Reinforce could have targeted a different unit.',
  '</p><p class="write">Это подсчёт по исходной разметке сообщений Steam. Он согласуется с объяснением студии, но не позволяет оценить долю всех забегов. Для проверки выберите период до 29 июля и откройте Reinforce.</p><button id="old">Показать 24 сообщения</button></div>':
    '</p><p class="write">These Steam tags are consistent with the studio’s explanation. They cannot establish the share of all runs. To check, choose the period before July 29 and open Reinforce.</p><button id="old">Show 24 posts</button></div>',
  '<div class="tablebox dv"><table><thead><tr><th>Механика</th><th>Наблюдение студии</th><th>Что изменили</th></tr></thead><tbody>':
    '<div class="tablebox dv"><table><thead><tr><th>Mechanic</th><th>Developer observation</th><th>Change</th></tr></thead><tbody>',
  "Патч №": "Patch #",
  '<div class="case"><h3>Как работает цепочка с крысами</h3><p>Lab Rat растёт вместе с соседними участками и не имеет обычного предела уровня. Shrine улучшает случайный участок каждый год. Указ Overwork повторяет эффект построек поддержки. Так один прирост уровня может передаваться от крысы к крысе.':
    '<div class="case"><h3>How the rat chain works</h3><p>Lab Rat levels up with neighboring plots and has no normal level cap. Shrine upgrades a random plot each year. Overwork repeats support building effects. One level gain can spread from rat to rat.',
  '</p><p class="write">Есть и другой пример. После выхода 1.0 в трёх из шести описаний со Slime назвали Singularity. Слизни размножаются на свободных участках. Слияние копий суммирует их характеристики и освобождает место для нового размножения.':
    '</p><p class="write">After 1.0, three of six Slime posts also named Singularity. Slimes multiply on free plots. Merging them combines their stats and opens space for new copies.',
  '<h3>На сколько усилили перки 4 июля 2025 года</h3><p class="write">Здесь проценты означают величину бонуса. Студия не указала порядок популярности внутри восьмёрки.</p><div class="tablebox"><table><thead><tr><th>Перк</th><th>Характеристика</th><th>Бонус</th></tr></thead><tbody>':
    '<h3>Perk buffs on July 4, 2025</h3><p class="write">Percentages show bonus size. The studio did not rank these eight perks by popularity.</p><div class="tablebox"><table><thead><tr><th>Perk</th><th>Stat</th><th>Bonus</th></tr></thead><tbody>',
  '<p class="write">В': '<p class="write">In',
  "патче №31": "patch 31",
  "добавили просмотр сборок соперника после PvP. Публичного свода по всем матчам эта возможность не даёт.</p>":
    "the studio added an opponent build view after PvP. It cannot show aggregate figures for all matches.</p>",
  "Постоянный эффект": "Permanent effect",
  Натиск: "Rush",
  Осколки: "Shards",
  Крит: "Crit",
  Щит: "Shield",
  Горение: "Burn",
  Яд: "Poison",
  Мороз: "Frost",
  Обычные: "Common",
  Уникальные: "Unique",
  Редкие: "Rare",
  Эпические: "Epic",
  Прочие: "Other",
  Легендарные: "Legendary",
  "Легендарные за задания": "Legendary quest rewards",
  "Размер команды": "Team size",
  Английский: "English",
  "Другие языки": "Other languages",
  Русский: "Russian",
  "В вики две стадии эффекта": "The wiki lists two stages of this effect",
  "Эффект неизвестен": "Unknown effect",
  "Забеги с башней Dispenser.": "Runs with Dispenser.",
  "Много слабых призывов и демонических алтарей.":
    "Lots of weak summons and Demon Altars.",
  "Из-за корабля Mothership.": "For the Mothership.",
  "Хорошо наращивает силу по ходу забега.": "Scales well throughout a run.",
  "Сотни кабанов без всадников, грибы и башни, обездвиживающие врагов.":
    "Hundreds of riderless Boars, mushrooms and towers that root enemies.",
  "Пока играет за Камень, допускает, что фаворит может смениться.":
    "Currently plays Stone but may change favorites.",
  "Доход позволяет чаще менять предложения и собирать необычные сочетания карт разных королей.":
    "Income allows rerolls and unusual combinations from different kings.",
  "Любит добавлять карты Времени и Жадности.":
    "Likes adding Time and Greed cards.",
  "Простой и приятный игровой процесс.": "Simple and enjoyable gameplay.",
  "Требушеты и сборки через башни.": "Trebuchets and tower builds.",
  "Усиливает пагоду кузницей и перками на количество и силу призывов.":
    "Buffs Pagoda with Blacksmith and perks that increase summon count and strength.",
  "Нравятся усиления заклинаний.": "Enjoys spell buffs.",
  "Из-за крестьян.": "For the peasants.",
  "Кровь на первом месте, Природа на втором.": "Blood first, Nature second.",
  "Играет только через гоблинов.": "Only plays goblin builds.",
  "Любит защиту с помощью башен.": "Enjoys tower defense.",
  "Нравятся скорострельные башни.": "Likes fast-firing towers.",
  "Ставит Кочевников чуть выше Небытия.": "Puts Nomads just ahead of Nothing.",
  "Выбирает Время по удовольствию от игры, хотя сильнейшими считает других.":
    "Finds Time the most fun, even if others are stronger.",
  "Любит войска и библиотеку.": "Likes troops and Library.",
  "Нравятся непрерывные волны Warpers. Внешне предпочитает Прогресс.":
    "Enjoys constant waves of Warpers. Prefers Progress visually.",
  "Склоняется к Природе, хотя понравились и башни Камня.":
    "Leans toward Nature but also likes Stone’s towers.",
  "Сам открывает участки, строит башни и любит постоянные усиления, баллисты и требушеты.":
    "Unlocks plots, builds towers and loves permanent buffs, Ballistas and Trebuchets.",
  "Нравятся скачущие валуны базы и паладины.":
    "Likes bouncing boulders from the base and Paladins.",
  "Подбирает всадников на кабанов, лечит и размножает войска, клонирует нужные карты.":
    "Finds Boar riders, heals and multiplies troops, and clones key cards.",
  "Рано усиливает мечами слабые отряды.":
    "Uses Swords to strengthen weak troops early.",
  "Кровь дополнительно ценит как источник вспомогательных карт.":
    "Also values Blood for support cards.",
  "Нравятся дворец, обилие золота и наёмников.":
    "Likes Palace, abundant gold and Mercenaries.",
  "Строит библиотеки вокруг чернокнижника.":
    "Surrounds a Warlock with Libraries.",
  "Перемещает войска туда и обратно через цепочку лагерей.":
    "Moves troops back and forth through a chain of Camps.",
  "Часто берёт из-за стрельбы Dispenser.":
    "Often picks it for Dispenser’s firing speed.",
  "Собирает толпу на военачальнике и размножает её каждым перемещением.":
    "Builds a Mob around the Warlord and multiplies it with each move.",
  "Золото даёт доступ к сильным картам всех соперников.":
    "Gold gives access to strong cards from every opponent.",
  "Любит ставить много подрывников и алтарей.":
    "Enjoys filling the board with Bombers and Altars.",
  "Отправляет бесов и подрывников на гибель, чтобы разгонять демонов.":
    "Sends Imps and Bombers to die to strengthen Demons.",
  "На 29 июля 2026 года Precision использовали реже всех карт в игре. Процент не раскрыт.":
    "On July 29, 2026 Precision was the least used card in the game. No rate was published.",
  "Студия связала это с нехваткой комбинаций. Recycler даёт соседям по 2% урона и здоровья за уровень при сбросе любой карты в яму.":
    "The team attributed this to limited synergies. Recycler grants adjacent plots 2% damage and HP per level when a card goes into the pit.",
  "Reinforce и Lab Rat": "Reinforce and Lab Rat",
  "По оценке Sad Socket, прежнее усиление слишком часто вело к тупику за пределами связки с крысами.":
    "Sad Socket said the former buff too often led to a dead end outside Lab Rat builds.",
  "Новый эффект восстанавливает 2% здоровья в секунду в бою и позволяет превысить максимум здоровья.":
    "The new effect heals 2% HP per second in combat and can exceed maximum HP.",
  "Яма и Oblation": "The pit and Oblation",
  "Команда считала, что игроки слишком редко используют яму.":
    "The team felt players used the pit too rarely.",
  "Сброс Oblation добавляет бойца каждому отряду. Каждый сброс любой карты наращивает этот эффект ещё на единицу.":
    "Discarding Oblation adds a unit to every troop. Every card discarded into the pit increases that effect by one.",
  "По данным студии, лечение плохо сочеталось с колодой Крови, где гибель бойцов выгодна. Карта подходила малому числу сборок.":
    "The team found healing a poor fit for Blood, where unit deaths help. Few builds benefited.",
  "Место карты заняла Oblation. Студия не сообщила долю побед или частоту выбора после замены.":
    "Oblation replaced the card. The studio did not report subsequent win or pick rates.",
  "По наблюдению команды, стартовые Reinforce у Прогресса разочаровали большинство игроков.":
    "The team found that most players were disappointed with Progress starting with Reinforce.",
  "С перком стали выдавать Concabulator.": "The perk now grants Concabulator.",
  "Редко используемые перки": "Rarely used perks",
  "Команда начала с самых редко используемых перков. Порядок и проценты выбора не опубликованы.":
    "The team started with the least used perks. No pick rates or ordering were published.",
  "В патче удвоили бонусы восьми перков. Они перечислены ниже.":
    "The patch doubled bonuses for eight perks, listed below.",
  "Больше 100 000 партий": "Over 100,000 games",
  "Студия сообщила объём проанализированных партий в разделе о борьбе с читерами.":
    "The studio reported the number of games analyzed in its anti-cheat section.",
  "На их основе обновили фильтры против читеров. Распределения карт и королей в публикации нет.":
    "The data informed updated anti-cheat filters. No card or king breakdown was published.",
  "Урон Trapper": "Trapper damage",
  "Шанс критического удара войск": "Troop critical hit chance",
  "Скорость атаки войск Небытия": "Attack speed of Nothing’s troops",
  "Все характеристики Soldier": "All Soldier stats",
  "Область атаки Warlock": "Warlock area of effect",
  "Область атаки Mangler": "Mangler area of effect",
  "Область атаки Bomber": "Bomber area of effect",
  "Критический урон Thief": "Thief critical damage",
  "Партии и режимы": "Games and modes",
  "Экономика и рука": "Economy and hand",
  Постройки: "Buildings",
  "Войска и поле": "Troops and board",
  Магия: "Magic",
  "Короли и время": "Kings and time",
  Постройка: "Building",
  Отряд: "Troop",
  "Демо • исходное название и эффект не подтверждены":
    "Demo • Original name and effect unconfirmed",
  "Правки разработчиков": "Developer changes",
  "Steam · весь список": "Steam · Full list",
  "Справочник достижений": "Achievement guide",
  "Патч №12 · 4 июля 2025": "Patch 12 · July 4, 2025",
  Талант: "Power",
  Необычная: "Uncommon",
  Навык: "Skill",
  Обычная: "Common",
  Редкая: "Rare",
  Атака: "Attack",
  "Карта события": "Event card",
  "Вампиры (?)": "Vampires (?)",
  "Заменить базовые «Удары» на «Укусы». Варианты с потерей максимального здоровья и с обменом флакона учитываются вместе.":
    "Replace basic Strikes with Bites. Both losing Max HP and trading the Blood Vial count.",
  "Совет призраков": "Council of Ghosts",
  "Принять обмен и получить «Призрачность» за часть максимального здоровья.":
    "Accept the trade for Apparitions at the cost of Max HP.",
  Улучшатель: "Augmenter",
  "Взять К.А.Ч. Можно также преобразовать две карты или взять реликвию.":
    "Take J.A.X. The alternatives are transforming two cards or taking a relic.",
  Гнездо: "The Nest",
  "Присоединиться к культу и взять кинжал за здоровье. Альтернатива — украсть золото.":
    "Join the cult and pay HP for the dagger. The alternative is stealing gold.",
  "Выбор карты": "Card picks",
  "Играют только им": "Play exclusively",
  "Дошли до этажей 50–51": "Reached floors 50–51",
  "Взяли из нескольких": "Picked from alternatives",
  "Карты событий": "Event cards",
  "Описание на русском": "Russian text",
  "Необычная реликвия": "Uncommon relic",
  "Древняя реликвия": "Ancient relic",
  "Обычная реликвия": "Common relic",
  "Реликвия за событие": "Event relic",
  "Редкая реликвия": "Rare relic",
  "Реликвия из магазина": "Shop relic",
  "Начальная реликвия": "Starter relic",
  Особое: "Special",
  Необычное: "Uncommon",
  Обычное: "Common",
  Редкое: "Rare",
  Обозначение: "Token",
  "Паучья медитация": "Zen Weaver",
  "Купить карту за 25 золота. Дорогие альтернативы доступны не каждому. В знаменателе учтена одна запись с недоступной кнопкой.":
    "Buy the card for 25 gold. More expensive options may be unavailable. The denominator includes one disabled option.",
  "Техника дыхания": "Breathing technique",
  "Гроза жуков": "Bugslayer",
  "Выбрать «Истребление» из двух атак.": "Choose Exterminate from two attacks.",
  "Освоить технику истребления": "Learn to exterminate",
  "У блюда, дающего карту, зарегистрировано 22 392 выбора. Событие допускает несколько действий, поэтому из суммы нажатий нельзя получить долю посетителей, выбравших карту.":
    "The dish granting this card was selected 22,392 times. Each visit allows multiple actions, so total clicks cannot tell us what share of visitors took the card.",
  "В событии Tinker Time 232 329 раз перешли к созданию карты. Дальше игрок выбирает тип и свойство. Складывать все эти нажатия для подсчёта доли принявших карту нельзя.":
    "Players began crafting a card at Tinker Time 232,329 times. Next they chose its type and effect. Summing these actions would overcount players accepting the card.",
  "Призрачный паразит": "Spirit Grafter",
  "Получить карту вместе с лечением. Альтернатива — потерять здоровье и улучшить карту.":
    "Receive the card and heal. The alternative costs HP and upgrades a card.",
  "Впустить его": "Let it in",
  "Святилище вождя": "Shrine of the Warlord",
  "Получить щит. Две другие возможности — орудие или крылья с проклятием.":
    "Take the shield. Alternatives include a weapon or cursed wings.",
  "Взять щит": "Take the shield",
  "Получить орудие. Две другие возможности — щит или крылья с проклятием.":
    "Take the weapon. Alternatives include a shield or cursed wings.",
  "Взять орудие": "Take the weapon",
  "Деревянные фигурки": "Wood Carvings",
  "Превратить одну стартовую карту в «Клюв».":
    "Transform a starter card into Peck.",
  Птица: "Bird",
  "Выбрать «Давление» из двух атак.": "Choose Squash from two attacks.",
  "Освоить технику наступления": "Learn to squash",
  "Превратить одну стартовую карту в «Торическую выдержку».":
    "Transform a starter card into Toric Toughness.",
  Торус: "Torus",
  Древняя: "Ancient",
  "Шкатулка с украшениями": "Jewelry Box",
  "Даёт один «Апофеоз».": "Adds one Apotheosis.",
  "Выдающийся плащ": "Distinguished Cape",
  "Даёт три «Привидения» вместе с двумя случайными проклятиями.":
    "Adds three Apparitions and two random curses.",
  Сказка: "Storybook",
  "Добавляет в колоду одно «Ярчайшее пламя».": "Adds one Brightest Flame.",
  Когти: "Claws",
  "Позволяет превратить до шести карт в «Побои». Игрок сам решает, сколько карт преобразовать.":
    "Transform up to six cards into Maul. The player chooses how many.",
  "Угнетение Ньяу": "Neow’s Torment",
  "Добавляет в колоду одну «Ярость Ньяу».": "Adds one Neow’s Fury.",
  "Рог Паэля": "Pael’s Horn",
  "Добавляет в колоду две «Передышки».": "Adds two copies of Relax.",
  "Свисток Танкcа": "Tanx’s Whistle",
  "Добавляет в колоду один «Свисток».": "Adds one Whistle.",
  "Иссушенный коготь": "Sere Talon",
  "Даёт три «Желания» ценой девяти единиц максимального здоровья.":
    "Adds three Wishes at the cost of 9 Max HP.",
  "Без магазина": "Outside shops",
  Покупки: "Purchases",
  "Итоговая колода": "Final deck",
  "Доля участий": "Share of entries",
  Применяли: "Used",
  "Доля решений": "Choice share",
  "Доля действий": "Action share",
  "Карты Древних": "Ancient cards",
  Костёр: "Rest site",
  "Список событий": "Event list",
  "Текст в игре": "In-game text",
  Поддержка: "Support",
  Эффект: "Effect",
  "Особая кость": "Special die",
  "Стартовая колода из семи костей": "Seven-die starting deck",
  Стартовая: "Starter",
  Пассивная: "Passive",
  Нера: "Nera",
  Защита: "Defense",
  Эпическая: "Epic",
  Легендарная: "Legendary",
  Босс: "Boss",
  Проклятие: "Curse",
  "Вне магазина": "Outside shops",
  "Можно купить": "Purchasable",
  Усиленная: "Enhanced",
  "Прямой эффект": "Direct effect",
  "С условием": "Conditional",
  "Кость врага": "Enemy die",
  "Служебный тип": "Internal type",
  "Только в конфигурации": "Configuration only",
  "Доп. конфигурация": "Extra configuration",
  "Искажённая версия": "Corrupted version",
  "Больше, чем на старте": "Above starting count",
  "Число копий": "Copy count",
  "Завершили забег": "Run cleared",
  Свойства: "Properties",
  "Другие варианты": "Other variants",
  "Обновление 1.0": "Update 1.0",
  "Вики перенаправляет на современную версию кубика.":
    "The wiki redirects to the modern version of this die.",
  "Запись раннего доступа": "Early Access entry",
  "Проверены 9 350 уникальных адресов, включая ссылки на фрагменты страниц. Для 7 909 получен прямой ответ сайта. Ещё 1 040 адресов сверены по идентификаторам статей wiki.gg, 286 — по реестру Speedrun.com и 70 — по галереям Steam. Шесть тем Reddit открылись через поиск. Для 39 ответов Reddit доступны исходные темы, но подтвердить ссылки на отдельные комментарии не удалось.":
    "We checked 9,350 unique links, including page fragments. Sites responded directly for 7,909 links. Another 1,040 matched wiki.gg article IDs, 286 matched the Speedrun.com registry and 70 matched Steam galleries. Six Reddit threads opened through search. For 39 Reddit replies the threads are available, but the individual comment links remain unconfirmed.",
  "Улучшение стартовой реликвии": "Starting relic upgrade",
  "Без названия": "Unnamed",
  "Есть в колоде": "In deck",
  "Экраны итогов": "End screens",
  "Видны на экране": "Visible on screen",
  Привал: "Campfire",
};
