# Короткие диалоги экипажа в депо

Оригинальный русский текст игры в depot-crew-transcripts.tsv, вымышленные машинист и помощник. Это синтез, не запись реальных железнодорожников. Движок и модели в сборку не входят.

- Машинист: [Piper ru_RU Denis medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/denis/medium/MODEL_CARD). Набор записей и базовый голос CC0.
- Помощник: [Piper ru_RU Dmitri medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/dmitri/medium/MODEL_CARD). Русский набор записей CC0. Базовый английский голос: NVIDIA Corporation, E. Bakhturina, V. Lavrukhin, B. Ginsburg и Y. Zhang, [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reader 92 (Cori Samuel). См. [цепочку лицензий Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md).
- Синтез локально [Piper](https://github.com/OHF-Voice/piper1-gpl) из нового текста, короткие паузы между собеседниками, полосовой фильтр, лёгкая компрессия, нормализация, MP3 (моно, 22,05 кГц, 48 кбит/с). Без встроенной реверберации, чтобы движок симулировал акустику депо.
