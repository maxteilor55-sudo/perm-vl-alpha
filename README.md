# Perm VL · Beta 2.0.3

Browser railway simulator: Perm II — Yekaterinburg. The production GitHub Pages site is also the entry point of the «Альфа Пермь» Telegram Mini App.

## Beta 2.0.3

- Автоведение проверяет весь состав на своём пути, включая препятствие **до** следующей мачты. Кабина показывает причину блокировки, даже когда сама мачта защищает свободный участок дальше. На соседнем пути ложной остановки нет.
- ИИ пропускает хвост длинного поезда перед слиянием путей. Новый состав повторно проверяется после смены его длины или пути рождения. Физическая защита не разрешает составам пересечься за один шаг симуляции. Если поезд уже прошёл горловину, он может освободить её хвостом только при свободном участке впереди.
- После завершения заказа открывается местное 3D-депо. На крупной промежуточной станции в него можно выйти после полной остановки, закрытия дверей и подтверждения отмены без выплаты. Можно сменить состав и взять новый заказ на месте. Сдача уже принятого груза проверяет занятость его пути, а не движение в дальней горловине.
- Регрессии: 32 цистерны в обе стороны, сигналы, контакт в ручном режиме и на автоведении, перезагрузка, ЭД4М → Кунгур → депо → грузовой в Шалю. Это тесты симуляции и мобильного Chromium, не реального Android WebView.

## Beta 2.0.2

- Dispatch checks the road already assigned to an approaching train as well as current physical occupation. It can select an independent adjacent road before the points if the whole consist fits and a passenger platform serves each coach. A route already occupied by the player is not moved. An incoming AI train may use a genuinely free parallel berth only before it has entry authority. Real conflicts still show red.
- Streamed scenery carries the same positions, colours, normals and indices without per-vertex padding. At Irensky on High, the sampled winter chunk transfers 29.04 MB rather than 32.61 MB; orbit and cab frames match pixel for pixel in the daytime and at night. Uploads retain the existing per-frame byte cap. Opaque cab and passenger interior panels now draw first so they hide the world behind them without extra shading or a change to the view.
- Settings, audio assets, weather and saves are unchanged. Motion performance must still be measured on the Android Telegram device.

## Beta 2.0.1

- Removed synchronous WebGL queries from the driver cab and coach glazing. The software edge pass restores depth for subsequent frames.
- Fully opaque indexed scenery uses a dedicated shader that preserves the lighting, fog and materials. The first view waits for an active scenery upload rather than always opening at nine seconds; skipping remains possible.
- Reduced redundant nearby-train and turnout calculations. Preserved dispatch and obstruction decisions.
- Refined exterior details of eight locomotive classes and the ED4M; fixed mechanically connected couplers vanishing on tight curves. See [visual references](locomotive-prototype-references.md).
- Menus keep keyboard focus on visible controls, and local station announcements use the right station without replaying expired train departures.
- [Performance and QA notes](PERFORMANCE_AUDIT.md) distinguish browser measurements from phone performance.

## Beta 2.0

- In a running shift, touch gestures now use one controller for the depot-independent exterior, driver and passenger views. Two-finger zoom and cancellation do not leave a stale camera drag. Driver look direction and saved inversion remain unchanged.
- Compact system notices never take on depot or fullscreen panel dimensions, do not block controls and do not replace an active critical warning.
- Interlock checks skip distant switches without changing their decisions, occupation or signal aspects.
- The storage key and save format are unchanged. Existing journeys resume, including saved coupling and passenger transactions.

## Beta 1

- Passenger timetable, next stop in the cockpit, intermediate boarding and alighting. Autodrive serves scheduled intermediate stops; the player can skip individual stops. Route and door progress survive reloads.
- Short duty briefing with an approximate elevation profile, crossings, intermediate stations and a ready-to-review freight contract.
- Route saves from previous versions stay in the same browser storage key. New Game explicitly asks before replacing an existing shift.
- A local-only diagnostic snapshot is available under Settings. It neither shares nor exports the save.
- In-cab radio uses publisher streams, with no autoplay or streaming proxy. Dispatch and station announcements take priority. See [broadcaster sources](radio-sources.md).
- Unchanged signals reuse render geometry. Signal state changes still draw immediately.

Multiplayer is not part of this release.

## Testing locally

Serve the repository root over HTTP. The mobile browser tests use their own Chromium environment and save, never a live Telegram save.

```sh
python3 -m http.server 8463
# In another terminal, with Playwright and @sparticuz/chromium installed:
export PERM_URL=http://127.0.0.1:8463/
export PERM_CHROMIUM_MODULE="$(node -p "require.resolve('@sparticuz/chromium')")"
node tests/depot-fullscreen-smoke.cjs
node tests/depot-journey-smoke.cjs
node tests/settings-sections-smoke.cjs
node tests/settings-sections-smoke.cjs --landscape
node tests/camera-directions-smoke.cjs
node tests/driving-touch-smoke.cjs
node tests/flash-contexts-smoke.cjs
node tests/flash-contexts-smoke.cjs --landscape
node tests/route-signals-smoke.cjs
node tests/station-spawn-berth-smoke.cjs
PERM_DT=0.008333333333333333 node tests/passenger-yekaterinburg-smoke.cjs
```

The latter checks the route at the game's fixed physics step, not real-time frame rate on a phone. Desktop software WebGL is not a substitute for performance testing in the Telegram Android WebView. The route and terrain are a game approximation, not an operating railway map.

## Beta 1.1.1

- Cab radio controls stay above the Telegram driving panel and are reachable on short screens.

## Beta 1.1

- Continuous electric and diesel traction sounds, plus separate brake-shoe squeal at low speeds under strong braking.
- More two-way dispatch dialogue and station announcements. Nearby AI trains sound the horn and report at actual station approach/departure events.
- Distinct, map-informed station yard shapes. Decorative service spurs are not dispatchable.

## Beta 1.2

- Rebuilt all six locomotive models and eleven wagon/load families. Scheduled AI commuter services use an original ED4M-inspired model. Distant train models are simplified; physics and coupling envelopes are unchanged.
- Four simulated commuter patterns have stopping/holding rules, event-driven platform calls, and numbered services; this is not the official railway timetable. Station dispatch has a fixed fictional cast.
- Watertight near/far terrain seams and grounded buildings around the station yards.
- Two recorded, filtered approach beds for VL10 and VL11 complement their synthesized traction sounds.
- The displayed version in the main menu and depot comes from the same source.

## Beta 1.3

- 2ЭС10 «Гранит» and 2ЭС6 «Синара» as selectable locomotives and AI freight stock. Technical sources and in-game scaling: [modern locomotive references](assets/modern-locomotives-sources.md).
- Optional ED4M all-stops service, including minor stops. The ordinary passenger express is unchanged.
- Near-station yard traffic uses real track occupancy and the common dispatcher. The exit signal explains a true lock or occupied path; it can release a reservation only when a stopped train behind the player physically cannot use it.
- Fuller crossing barriers, consistent rails and ballast, small wayside details, and a field recording of braking friction; [audio attribution](assets/audio/brake-friction-field-credit.txt).

## Beta 1.4

- Station platforms and train doorways now share their actual geometry, for both ordinary coaches and the all-stops ED4M.
- Animated arrivals and departures through the doors, one counted passenger per crossing. The demand draw and progress persist when the train is saved or reloaded mid-stop.
- Restored the original station-announcement voice. The lower-quality generated numbered announcements are disabled; the dispatcher channel is unchanged.

## Beta 1.4.1

- Reworked the ED4M body and cab silhouette from [prototype references](assets/ed4m-prototype-sources.md), with unchanged door coordinates and collision footprint.

### Beta 1.4.2
- У Перми II появились городские кварталы, улицы и тротуары. Лес вдоль хода сгущён лёгкими дальними силуэтами; летом трава растёт группами. На платформы добавлены отдельные прохожие, не участвующие в учёте посадки.
- ВЛ10 получил уточнённый кузов; колёса локомотивов, вагонов и электричек вращаются по фактическому перемещению. Цистерны нефтепродуктов синие.
- Звон закрывающихся переездов затихает с расстоянием и меняет тон при проезде. Старый вокзальный голос, диспетчерская связь и стук колёс сохранены.
- Референсы ВЛ10: [ВЛ10-712 на перегоне Оверята — Курья](https://railgallery.ru/photo/172807/), [ВЛ10-257](https://railgallery.ru/photo/186324/). Фотографии использованы как визуальные референсы, не как игровые ассеты.

### Beta 1.4.3
- Обложка, настройки из меню и выбор контракта не запускают 3D. В рейсе на телефоне ниже разрешение и объём загрузки за кадр; облегчены дальние составы, рельсы, шпалы и подвесы контактной сети.
- Остановки с посадкой и высадкой возможны у подходящих платформ по маршруту и вне расписания. Внеплановые визиты считаются отдельно. Двери электрички раздвигаются, у пассажирского вагона открываются внутрь, только со стороны платформы.
- Ожидающие пассажиры есть и на малых платформах в любое время суток. Диктор объявляет отправление с фактического планового визита; точные номер и маршрут в субтитре. У переговоров короткий шум открытия и закрытия канала.

### Beta 1.4.4
- Рейс начинает отдельная подготовка: шейдеры, первый участок, состав и пробный кадр. Главное меню по-прежнему не загружает 3D. Высокое качество стало чётче; низкое и авто сохраняют прежние ограничения.
- У Перми II появились связные тротуары и мощение, киоски, навесы и детали входов. Зимой и летом подписи рассвета и заката соответствуют сезону и месту.
- При посадке открываются двери каждого пассажирского вагона со стороны платформы. Закрывает их игрок, а прежний физический подсчёт посадки сохранён. Размеры групп на платформах различаются.
- Бортовые объявления называют следующую остановку по расписанию и предупреждают о дверях. Звук составов учитывает положение и движение, а звуки вокзала, радио и музыка сохраняют отдельные каналы. Красная краска «Гранита» не светится как фонарь.

### Beta 1.4.5
- Физические платформы с контрастной кромкой видны даже в облегчённой сцене до полной подгрузки. Геометрия настила совпадает с точками посадки.
- Пассажиры ожидают на платформе перед открытием дверей. Каждое засчитанное пересечение двери имеет анимацию, а вышедшие отходят по платформе. Очереди и оставшиеся после высадки группы ограничены для производительности.

## Beta 3.0.16 — звуковой патч

Внутриигровые колёса, тяга, тормоза, окружение и речь подняты по отдельным каналам. Интернет-радио, его регулятор и штатное приглушение под объявления и рацию оставлены без изменений. Новые вокзальные отражения различаются у больших вокзалов, открытых платформ и малых остановок. Новые реплики привязаны к событиям движения, без разрешения проезда красного или заявления об освобождении пути по положению головы поезда.

Все девять тяговых профилей переработаны. Полевые звуковые слои: ВЛ10, оборудование 2ЭС6 и 2ЭС10, силовые полосы 2ТЭ10В и 2ТЭ116-тип. Динамика скорости и нагрузки моделируется, а не берётся из зацикленного проезда. ВЛ11/ВЛ8/ВЛ23 используют явно обозначенную запись семейства ВЛ как акустический ориентир и свои настройки; у ЭД4М отдельная модель, индивидуальной проверенной полевой петли нет. Разрешения, авторы, монтаж звука: [аудиотитры](assets/audio/credits.txt), [новые голоса](assets/audio/stations/beta-316-voice-credits.md).

## Beta 3.0.17 — живое депо и ритм колёс

- В ремонтных боксах виден интерьер через остекление. Бригада осматривает поезд снаружи; в камере от первого лица машинист больше не дублирует игрока. Помощник остаётся у состава.
- У тележек и верстака работают сотрудники с инструментами. Стук инструмента, сверление и пила слышны со своих мест, с отражениями внутри бокса.
- Отдельные записи ударов колёс привязаны к пройденному расстоянию: при разгоне пары ударов учащаются, при торможении расходятся, на месте замолкают. Тяга, вентиляция, тормоза и интернет-радио остаются отдельными каналами.

## Beta 3.0.18 — живая линия

- Фоновый график всех 28 станций отображается в ДЦ. За пределами видимости пассажирские и грузовые рейсы считаются схематически; рядом состав проходит обычный физический допуск и блокировки. Остановочные платформы обслуживают проходящие пригородные поезда.
- Встречаются обычные восьмивагонные экспрессы: они идут отдельным графиком по подходящим крупным платформам, открывают двери с нужной стороны и отправляются по разрешению.
- Можно принимать поезд на свободный сквозной путь рядом с другим составом. Проверяется весь поезд, включая хвост, длину пути и доступ к платформе. Общая занятая стрелка не открывается; при занятом перегоне поезд может ждать у выходного. Тупики не используются как сквозные пути.
- У всех 19 переездов продлены дороги, добавлена осевая и краевая разметка. Работа автомобилей, сигналов и шлагбаумов не менялась.
- Эхо вокзала и ремонтного бокса стало заметнее, а экипаж получил четыре дополнительных диалога с анимацией по времени реплик. Стук колёс, громкость диспетчера и интернет-радио не менялись.
