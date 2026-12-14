# Как продолжать проверку

[Итоги](README.md) · [Карточки](register.md) · [Данные](audit.json) · [План карты](../dynamics-26.md)

## Единица анализа

Срез на 14 декабря 2026 года, основа — `d190930` в `main`. ID хранится строкой. Для каждого элемента [tasks](../../maps/26/data.js) взяты его собственные метки и причина исключения. Роль определяется вхождением в `nodes[].id` или `nodes[].practice`. У исключённых узел пуст. Текущие `category`, исследовательские `status` и предлагаемые `recommended_category` независимы. Переносить подписи представителя группы на все задачи нельзя.

В `original` сохранены адрес, исходная строка, массивы меток и дополнительных находок, причина и флаг исключения из данных карты. Пропущенные поля обозначены `null`. В Markdown одинаковая подпись выводится один раз. Для исключённых и №25392 поле `local_pdf_page` отсылает к [исходному PDF](../../sources/excluded-original.pdf). Прочитаны и 13 условий, отсутствующих в JS. Позицию определяет ID на странице, а не порядковый номер карточки. На с. 22, например, две задачи.

В массиве `evidence` один элемент на связку «задача и место в публикации». У ресурса указаны URL, год или сезон, вариант или группа, номер, физическая страница PDF от единицы и характер сопоставления. Для двойных разворотов печатные номера могут отличаться. В ZIP демоверсий нужен именно PDF демо. У «Решу ЕГЭ» номер означает ID карточки, тип стоит в названии, исходные датировки при наличии приведены в `as_reported`. Год темы и год публикации различаются. `official` описывает издателя на данном адресе, а не достоверность всех меток задачи. `контроль` означает проверку конкурирующей гипотезы. Если точное условие не найдено, сохраняем отрицательные примеры с объяснением, откуда взялся ложный результат.

## Поиск и сверка

1. Взять условие, вопрос и схему отдельно. Записать массы, углы, коэффициенты, границу режима, направление движения, тело приложения силы и точки крепления нитей. Ускорение оси, натяжение и ускорение подвеса — разные вопросы.
2. Собрать документы по годам. Проверить С2, позиции 28–30, №26 и примеры внутри рекомендаций независимо от номера. В демоверсии смотреть обе части выбора «ИЛИ». В учебном банке отдельно проверить тип 26 и архивные типы, включая Д29 и Д30. Д29 сам по себе даёт архивный прототип.
3. Извлечь PDF постранично через PyMuPDF, HTML через BeautifulSoup, у формул использовать также текстовые альтернативы картинок. Для поиска привести текст к нижнему регистру, унифицировать ё/е и й, убрать мягкие переносы. Из слов по шаблону `[а-я]{3,}` собрать множество последовательных троек. Для первичного ранжирования отсекать типовое окончание «Какие законы», «Сделайте», «Обоснуйте». Отбирать страницы с пересечением от трёх троек и от 16% троек условия. Порог нужен только для поиска кандидатов.
4. Параллельно искать по отдельным фразам, данным в разных единицах, ответам и конструкциям, читать соседние номера и варианты. У сканов применять распознавание русского текста для поиска и открывать страницу как изображение. Сравнивать знаки, индексы, графики и рисунки визуально. Поисковая выдача не служит доказательством. Например, 1, 2 и 3 кг дают ложное совпадение №19941 с №9010.
5. При проверке против собственной гипотезы менять искомую величину, рассматривать другие годы и зеркальное изображение, читать исходную ссылку и прямую карточку. Фиксировать даже более раннее свидетельство без вывода о первенстве. Сопоставлять контрольное условие из официального варианта этого года, не распространять результат на другие комплекты.

## Правила оценки

1. **Точное совпадение в официальной публикации** означает тождество физической постановки, данных, схемы и основного расчётного вопроса. Это не счётчик посимвольных копий. Вводный теоретический пункт, перевод единиц, обоснование законов, редактура и явная описка отмечены отдельно. Так, у №160060 по схеме груз кладут на брусок, в тексте карты напечатано «на один из блоков». У №198826 сокращено требование к оформлению.
2. **Числовой вариант** сохраняет связи, режим и неизвестную. Допускается зеркальное переобозначение оси. При точном вторичном совпадении и числовом аналоге у ФИПИ итог 2 указывает именно на предел официального подтверждения, как у №25394.
3. **Близкий прототип** меняет вопрос, режим, способ приложения силы или заменяет буквенную постановку числовой.
4. **Только модель** описывает общее физическое устройство. Так отмечены три учебные задачи с исходными метками, у которых удалось сопоставить только механизм.
5. **Вторичная публикация** содержит искомую постановку или выделенный пункт. Её происхождение за пределами опубликованного текста остаётся открытым. В эту группу входят перепечатки с реквизитами.
6. **Источник не найден** относится к четырём исходно пустым карточкам и одному неподтверждённому исключению. Для них сохранены отвергнутые аналогии уровня модели. В отличие от 4 здесь акцент на результате целевого поиска пропущенного оригинала.
7. **Ошибка атрибуции** имеет приоритет при конкретной проверяемой ошибке ссылки или подписи. Она не означает, что вся исходная строка опровергнута.

Уверенность относится к выводу о происхождении или к указанной ошибке. Высокая — проверен первичный документ или видна ошибка непосредственно по ссылке. Средняя — есть сопоставимый текст, требуется подтверждение самостоятельной редакции или происхождения. Низкая — не найдено достаточно близкого текста. Неполнота архива, иной вопрос в одном варианте или недоступная страница не доказывают отсутствия задачи на экзамене.

Отдельно фиксируются тип публикации и доказательства проведения экзамена. Для последнего нужны год, конкретный вариант с совпадающим условием и надёжная привязка этого комплекта к экзамену. Пересказ даты, номер у реконструкции, открытый вариант без привязки к дню, демо, методический пример, ЕГКР, СтатГрад или сборник такой привязки сами по себе не дают. Формулировки «впервые» требуют дополнительного исторического поиска.

## Границы поиска и повторный доступ

- Все 119 исходных URL карточек Школково вернули HTTP 503. Условия сверены по снимку карты и исходному PDF. Все 13 различных URL из полей `labels` дали HTTP 200. Страница подборки могла открыться и при ошибке самой подписи.
- Прямой доступ к банку ФИПИ, старому пути печати и запросам карточек в ходе проверки не дал условий (HTTP 503). На с. 10 навигатора 2026 для №26 напечатаны `587384 5D4738 AB3A90 DB33E7 8D9256 3ECDA4 24D9C3 338EF9 C594F9 4F0963`. Все десять запросов по этим кодам повторены. При восстановлении доступа открыть проект физики `BA1F39653304A5B041B656915DC36B38` на ege.fipi.ru, проверить каждый код и сохранить текст, рисунок и дату просмотра. Коды пока не присвоены задачам.
- Прочитаны открытые варианты и доступные материалы ФИПИ по таблице ниже. Отдельно искались досрочные, основные, резервные дни и пересдача. Полного официального архива всех дней и регионов получить не удалось. Для ряда дат есть лишь перепечатки. Форматы DOC 2007 и RAR 2008 в постраничный поиск не вошли. Первичный текст демо 2002 не подтверждён.
- Полный экземпляр нужного издания Демидовой 2019 и книги Стрыгина 2026 с проверяемой пагинацией не установлен. Аннотации и видеостраницы не засчитывались. Нужны титульный лист, выходные данные и страницы вариантов. Сверять каждую редакцию отдельно.
- [Решу ЕГЭ — 26](https://phys-ege.sdamgia.ru/test?theme=402&ttest=true), [Д29](https://phys-ege.sdamgia.ru/test?theme=305&ttest=true), [Д30](https://phys-ege.sdamgia.ru/test?theme=416&ttest=true), [Д28](https://phys-ege.sdamgia.ru/test?theme=271&ttest=true) и [Д14](https://phys-ege.sdamgia.ru/test?theme=324&ttest=true) дали соответственно 49, 81, 6, 52 и 8 карточек на просмотренных страницах. Использовались также отдельные запросы по ID и тексту. Помета «подборка Школково» может замыкать ссылку на тот же банк. Сводный лист MathUs и отдельный вариант на MathUs, задание и решение организатора, повторные выпуски рекомендаций и разные зеркала одной работы не считаются независимыми свидетельствами.
- Все URL из массива свидетельств были получены с HTTP 200 при сборе. Состояние относится к этой дате. Для сверки при изменении файла ниже приведены SHA-256 извлечённых PDF, включая PDF внутри ZIP. Текстовый поиск по 42 документам охватил 1537 страниц. Ручная проверка касалась кандидатов и спорных мест. Скан без текстового слоя, разрыв строки или перефразирование могут скрыть совпадение.

## Документы ФИПИ

| Серия | Публикация | Страниц | SHA-256 PDF |
| --- | --- | ---: | --- |
| Демо | [2009](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2009/fiz.zip) | 24 | `7f1ac2e175080e99345d5ab802fe102c0c9ccf1923d17eb68ef394e025528353` |
| Демо | [2010](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2010/fi.zip) | 27 | `46f08cb997e09c73b0c43d57552b6d9e0d992f82a84ff1d9ac07ab5ed7350de6` |
| Демо | [2011](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2011/phys_11_11_10.zip) | 14 | `fadfacb5c351b06831f47e5adc42d68eebdbcce660a00100f0222d43e2054674` |
| Демо | [2012](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2012/phiEGE2012.zip) | 15 | `943b396226cf901c06c4b6c62bcfab07563a06881d5f6519bfbd5909e729407f` |
| Демо | [2013](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2013/fiz11.zip) | 15 | `1c37a7d833de11eca6098876c4b70b70f010c4fe618a9105d08e2b6cdf6432f7` |
| Демо | [2014](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2014/Fiz_ege14.zip) | 15 | `2d11d2843fe314c013cd139099ebd2bb46944b19300f7730c6c0432d3fb877a3` |
| Демо | [2015](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2015/fi_11_2015.zip) | 15 | `cfc15041c46908bd6cd8c9748afbe150f5c65e94c576ff466db9aedba059de08` |
| Демо | [2016](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2016/fi_11_2016.zip) | 17 | `1c48d7dbf36c9237f5500b652eda13f876b9107ea6020f85b8109d3f66d1eef9` |
| Демо | [2017](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2017/fi_ege_2017.zip) | 15 | `aa7f7a11c5b522c81a62432a0b17c69f4ad46f07d626eb41173c27b7552c1b29` |
| Демо | [2018](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2018/fi_ege_2018.zip) | 16 | `0e65f8718ab9cbeaafee7732e8e32384bda4161d3f821e34442b872e393b5a4c` |
| Демо | [2019](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2019/fi_ege_2019.zip) | 16 | `3f6ca95ad2aac76f052bcb37642624a18402dd6236371f84d93defc3eae88075` |
| Демо | [2020](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2020/fi_ege_2020.zip) | 18 | `2debd7008b5c93000a1d6b84502707daab39d136f75df1bb07edad7243fafb46` |
| Демо | [2021](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2021/fi-ege-2021.zip) | 18 | `60930606fc57d32796385795d49809eff98f8f034340d5db374eb7594c100cfd` |
| Демо | [2022](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2022/fi_11_2022.zip) | 21 | `7131c2b9185c018fe30459da8abf54fa613c47b247be583acc62e0e4ecf4f7d8` |
| Демо | [2023](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2023/fi_11_2023.zip) | 21 | `a5174740e49cb3626f371ed7b2addc0d078fe6630f98bf7133540f3329bce485` |
| Демо | [2024](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2024/fi_11_2024.zip) | 18 | `746903cadd391a52948aea59155f713c7677521ba22b52c369d2473fb0fc2057` |
| Демо | [2025](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2025/fi_11_2025.zip) | 20 | `ac9bcf8d54e2511e495ee33932acfecaf9bf9e04cdbe4c16e2258693838b31fc` |
| Демо | [2026](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2026/fi_11_2026.zip) | 21 | `e93318f05b38a664a09a7b154a24710930b833c7a18110f81470398f34fa716a` |
| Демо | [2027](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2027/fi_11_2027.zip) | 21 | `34f98584c0f88f521884ecda2b2497de39a74968d6518c350db814e3edcda27a` |
| Открытый вариант | [2022](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2022/Fiz_1_ege2022.zip) | 8 | `5d3f319cc3c5f8ab218e89da27250dcded7285db6c078cfaf303ec9878065448` |
| Открытый вариант | [2023](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2023/Fiz_1_ege2023.zip) | 8 | `eca1b990cc8903556cd4d3c4e22a2ec69c4d4330ea5215021907567c73047fbc` |
| Открытый вариант | [2024](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2024/Fiz_1_ege2024.zip) | 7 | `739987c3cc04de50a999a2aed08ebf3dfab19ff00a1bea6367e653f12c91bd9a` |
| Открытый вариант | [2025](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2025/Fiz_1_ege2025.zip) | 8 | `1e7666aec930e6be2bd623f144c5c58a50cddf0f49298b8ae119e893e11ff20d` |
| Открытый вариант | [2026](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2026/Fiz_1_ege2026.zip) | 7 | `f4a2f6f769fc230c8bbfa2766f0a800f571ec6e22d71fef7551137c9949d3a62` |
| Открытый вариант | [2025, Брайль](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2025/fiz_2025_braille.zip) | 6 | `99e0a25676b9b8c32a0568d6b3be0d2524b69d005a19c871fe87d936fc354116` |
| Навигатор по механике | [2023](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2023/fi-1-mehanika.pdf) | 10 | `26f1ba7890fde924603b6261d350461214eade1ffc75e0436cd0ddfa41763d94` |
| Навигатор по механике | [2024](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2024/fi-1-mehanika.pdf) | 9 | `83772eeeb2d1b4f16a71d1027ed3871e2b9d9f56610a2398b62a4c704b148b22` |
| Навигатор по механике | [2025](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2025/fi-1-mehanika.pdf) | 10 | `f86c60eaa0993c78eb30418d43a4df9d53749a40b9e4cd89c202063bd1b8876d` |
| Навигатор по механике | [2026](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2026/fi-1-mehanika.pdf) | 10 | `fd2eaee517a2e633d9a507c248c259858ea794e2ca25556f56828aa54e030378` |
| Учителям | [2019](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2019/fizika_2019.pdf) | 30 | `0aa183d94176373d3e3686bafc91388bf999ca7e89b0a51cd9e06c1cc807c161` |
| Учителям | [2020](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2020/Fizika_mr_2020.pdf) | 29 | `4953fa6b6fffe26812e84ca7fed6406a25a03e00ff80beae1abfcb606fbc0edc` |
| Учителям | [2021](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2021/fiz_mr_2021.pdf) | 34 | `123eb709016665daa79aacc59640ce1d2c1d4d65291cb68062bd43d0fc2d891f` |
| Учителям | [2022](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2022/fi_mr_2022.pdf) | 40 | `75ecd16486dfc45fe9bed88bb23898094d08d0d39c1356bc7fab7fc76c926534` |
| Учителям | [2023](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2023/fi_mr_2023.pdf) | 34 | `a4b674c3733b48f8bb84b49e15724764a83fa2869dc9e67958988f389a792c48` |
| Учителям | [2024](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2024/fi_mr_2024.pdf) | 35 | `9f134e995ac86af3a1d354188dfe1443053a23694c6ade927c84004f0e5d2c37` |
| Учителям | [2025](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2025/fi_mr_2025.pdf) | 37 | `6c3b119600288f1e35ba53f1ef8e2e6fd57a0d610cfb19ad737a71b460c852e3` |
| Учителям | [2026](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2026/fi_mr_2026.pdf) | 37 | `9ce0e2d6dbfcbc186e01cc85ec6273df952bc2bf69253d7a9a1582d014da438b` |
| Предметным комиссиям | [2022](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2022/fizika_mr_ege_2022.pdf) | 123 | `de5867707f3a1a0b238d1839a15e026a1049933df67fb839953c17fb2a6f7b31` |
| Предметным комиссиям | [2023](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2023/fizika_mr_ege_2023.pdf) | 135 | `937187b3ad3e82b8ec69d9ba09b130780f7618ef4153efeebe39ff899a866730` |
| Предметным комиссиям | [2024](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2024/fizika_mr_ege_2024.pdf) | 169 | `7920e1246eb169682c9261b32aa312200bf5cd33d5a728b0c3bada51c3996210` |
| Предметным комиссиям | [2025](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2025/fizika_mr_ege_2025.pdf) | 196 | `966ff5f20ca8cdc82806096385cd2f3d5f1f68ddd0ae70dea664be705b762562` |
| Предметным комиссиям | [2026](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2026/fizika_mr_ege_2026.pdf) | 208 | `c95f37a92615538a64b9a6354ed6952b9da0dc393e17ba0bb78d0c373019aabe` |

## Проверка реестра без сети

Из корня репозитория запустить следующий блок в Python 3. Скрипт сверяет исходные поля, роли, категории и счётчики. Проверка смысла совпадений остаётся ручной.

```python
from collections import Counter
from pathlib import Path
import json, re

folder = Path("docs/dynamics-26")
raw = Path("maps/26/data.js").read_text(encoding="utf-8")
data = json.loads(raw.split("=", 1)[1].strip().rstrip(";"))
tasks, nodes = data["tasks"], data["nodes"]
audit = json.loads((folder / "audit.json").read_text(encoding="utf-8"))
md = (folder / "register.md").read_text(encoding="utf-8")
ids = [a["id"] for a in audit]
assert len(ids) == len(set(ids)) == 119 and set(ids) == set(tasks)
assert re.findall(r"^### ID (\d+)$", md, re.M) == ids
pairs = [(i, n) for n in nodes for i in [n["id"]] + n["practice"]]
assert len(nodes) == 43 and len(pairs) == len(dict(pairs)) == 85
assert set(dict(pairs)) == {i for i, t in tasks.items() if t["cat"] != 3}
assert len(data["branches"]) == 8 and len(data["edges"]) == 59
assert sum(tasks[i]["cat"] != tasks[n["id"]]["cat"] for i, n in pairs) == 20
for a in audit:
    i = a["id"]
    t, n = tasks[i], dict(pairs).get(i, {})
    assert (i, a["category"], a["section"], a["index"]) == (t["id"], t["cat"], t["sec"], t["n"])
    assert (a["node_id"], a["node"]) == (n.get("id"), n.get("title"))
    assert a["role"] == ("вне карты" if not n else "основная" if i == n["id"] else "практика")
    assert a["condition_in_js"] == bool(t.get("text"))
    assert bool(a["local_pdf_page"]) == (not n or i == "25392")
    for key in ("url", "src", "labels", "found", "excluded", "foundExcl"):
        assert a["original"][key] == t.get(key)
    assert all(a[k] for k in ("evidence", "description", "differences", "remaining", "reason", "confidence", "match"))
    assert a["status"] in range(1, 8) and a["recommended_category"] in (1, 2, 3)
    assert all(e["url"] in md for e in a["evidence"])
assert Counter(a["category"] for a in audit) == {1: 32, 2: 53, 3: 34}
assert Counter(a["recommended_category"] for a in audit) == {1: 13, 2: 72, 3: 34}
assert sum(a["category"] != a["recommended_category"] for a in audit) == 21
exact = [(a["id"], e["url"]) for a in audit for e in a["evidence"]
         if e["official"] and e["relation"] == "совпадение"]
assert {i for i, url in exact} == {a["id"] for a in audit if a["status"] == 1}
assert (len(exact), len(set(exact)), len({url for i, url in exact})) == (35, 33, 27)
assert len({i for i, url in exact}) == 22
print("OK", len(ids), Counter(a["status"] for a in audit))
```
