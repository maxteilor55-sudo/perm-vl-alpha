# Новые реплики: платформа и диспетчерская

Оригинальный русский текст игры (см. beta-316-transcripts.tsv), вымышленные роли, не запись реального ДСП или машиниста, не имитация конкретного реального человека. Синтез локально стандартными предобученными голосами, без клонирования, облачного сервиса и включения моделей или движка в игру. Ранее существовавшие процедурные файлы в проекте остаются отдельными.

- Piper 1.9.2, [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl), GPL-3.0; используется при изготовлении файлов, не включается в дистрибутив игры.
- [ru_RU Denis medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/denis/medium/MODEL_CARD): модели размещены в репозитории с лицензией MIT; набор данных и базовый голос CC0. Часть реплик соседних составов.
- [ru_RU Dmitri medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/dmitri/medium/MODEL_CARD): модели размещены в репозитории с лицензией MIT; набор данных CC0; базовый голос — CC BY 4.0 (см. ниже). Новые реплики вымышленного диспетчера Дмитрия и часть реплик соседних составов.

MP3 48 кбит/с, моно 22,05 кГц. Фильтры 105–8000 Гц (платформа) или 250–3300 Гц (рация), лёгкая компрессия, цель −18 LUFS. Без печати эха, вокзальной реверберации или шума рации: они остаются за игровым микшером. По итогам декодирования 3,71–4,99 с, −18,91…−17,16 LUFS, максимальный true peak −1,89 dBTP; объём 308498 байт. Прочитанный текст задан в beta-316-transcripts.tsv, голос и естественность требуют финального прослушивания в игре.

Базовый английский голос модели Dmitri (и Natasha): NVIDIA Corporation, E. Bakhturina, V. Lavrukhin, B. Ginsburg, and Y. Zhang, [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reader 92 (Cori Samuel). Использована предобученная модель Piper; русский звук сгенерирован из нового текста и обработан полосовыми фильтрами, компрессией и нормализацией. См. [цепочку лицензий Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md).

Объявления Natasha: [Piper ru_RU Natasha medium](https://huggingface.co/rhasspy/piper-voices/raw/main/ru/ru_RU/natasha/medium/MODEL_CARD), обучен на [SOVA.ai, SOVA-TTS / Natasha](http://dataset.sova.ai/SOVA-TTS/natasha) ([описание набора SOVA](https://sova.ai/dataset/)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); затем применены описанные выше генерация и обработка. Базовый английский голос Hi-Fi TTS reader 92 указан выше.
