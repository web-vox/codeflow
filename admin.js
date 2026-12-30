(function () {
  "use strict";

  var LS_KEY = "cf_admin_state_v1";
  var SS_UNLOCK = "cfa_unlocked";
  var SS_REOPEN = "cfa_reopen";
  var SS_BANNER = "cfa_banner_closed";

  var DEFAULT_PAYMENTS = ["MBank", "О!Деньги", "Элкарт", "единый Finik QR"];
  var DEFAULT_CATEGORIES = [
    { id: "all", label: "Все ниши" },
    { id: "services", label: "Услуги" },
    { id: "sales", label: "Продажи" },
    { id: "education", label: "Обучение" },
    { id: "travel", label: "Туризм" },
  ];

  var DEFAULT_TARIFFS = {
    "demo-beauty.html": 9500,
    "demo-home.html": 4500,
    "demo-dental.html": 9500,
    "demo-shop.html": 14500,
    "demo-courses.html": 9500,
    "demo-build.html": 9500,
    "demo-travel.html": 14500,
    "demo-cafe.html": 4500,
  };

  var STORE_THEMES = [
    { key: "beauty", label: "Бьюти-мастер" },
    { key: "home", label: "Дело из дома" },
    { key: "clinic", label: "Врач и косметолог" },
    { key: "expert", label: "Репетитор и эксперт" },
    { key: "auto", label: "Автоуслуги и ремонт" },
    { key: "shop", label: "Магазин в Instagram" },
  ];

  var DEFAULT_STORE = {
    prices: { base: 4500, pay: 1500, seo: 2000, support: 2500 },
    niches: [
      { key: "beauty", brand: "LUMÉRA", category: "Студия красоты · Бишкек", tagline: "Маникюр, педикюр и уход. Запись открыта.", chip: "Онлайн-запись", listTitle: "Услуги",
        items: [["Маникюр + гель-лак", "1 800"], ["Педикюр SMART", "2 200"], ["Дизайн / укрепление", "700"]],
        themeName: "Розовый кварц", themeSub: "Бьюти", seoCategory: "студия красоты в Бишкеке", seoDesc: "Маникюр, педикюр, уход. Цены, запись и оплата онлайн." },
      { key: "home", brand: "ТЁПЛЫЙ САХАР", category: "Домашняя кондитерская · Бишкек", tagline: "Торты и десерты на заказ. Своя кухня.", chip: "Приём заказов", listTitle: "Витрина",
        items: [["Бенто-торт", "1 400"], ["Торт на заказ", "от 2 500"], ["Капкейки, 6 шт.", "1 200"]],
        themeName: "Тёплый сандал", themeSub: "Дом", seoCategory: "домашняя кондитерская в Бишкеке", seoDesc: "Торты и десерты на заказ. Витрина, цены и доставка." },
      { key: "clinic", brand: "DERMA LINE", category: "Врач-дерматолог · Бишкек", tagline: "Косметология и уход. Онлайн-запись.", chip: "Онлайн-запись", listTitle: "Услуги",
        items: [["Консультация", "2 000"], ["Чистка лица", "3 500"], ["Пилинг / уход", "2 800"]],
        themeName: "Клиника", themeSub: "Врач", seoCategory: "врач-дерматолог в Бишкеке", seoDesc: "Косметология и дерматология. Услуги, цены и запись онлайн." },
      { key: "expert", brand: "LINGVO", category: "Репетитор · ОРТ и IELTS", tagline: "Подготовка к ОРТ и IELTS. Без воды.", chip: "Набор в группы", listTitle: "Услуги",
        items: [["Диагностика уровня", "0"], ["Индивидуальный урок", "1 200"], ["Пакет из 8 уроков", "8 800"]],
        themeName: "Академия", themeSub: "Эксперт", seoCategory: "репетитор по ОРТ и IELTS", seoDesc: "Подготовка к ОРТ и IELTS. Программа, цены и запись онлайн." },
      { key: "auto", brand: "GARAGE 312", category: "Автосервис · Бишкек", tagline: "Ремонт, диагностика и уход за авто.", chip: "Запись на сервис", listTitle: "Услуги",
        items: [["Диагностика ходовой", "1 500"], ["Замена масла", "от 1 800"], ["Химчистка салона", "4 500"]],
        themeName: "Механика", themeSub: "Авто", seoCategory: "автосервис в Бишкеке", seoDesc: "Диагностика, ремонт и детейлинг. Прайс и запись онлайн." },
      { key: "shop", brand: "MIRA STORE", category: "Женская одежда · Доставка", tagline: "Новая коллекция. Примерка и доставка.", chip: "Доставка по Бишкеку", listTitle: "Витрина",
        items: [["Жакет oversize", "5 400"], ["Брюки palazzo", "2 900"], ["Топ-борцовка", "1 500"]],
        themeName: "Витрина", themeSub: "Магазин", seoCategory: "магазин женской одежды", seoDesc: "Новая коллекция. Витрина, цены и заказ в одно касание." },
    ],
    templates: [
      { brand: "LUMÉRA", cat: "Бьюти-студия", theme: "beauty", img: "photo-1519014816548-bf5fe059798b",
        desc: "Студия маникюра и ухода. Прайс, запись и онлайн-оплата без переписки в Direct.",
        features: ["Готовая структура бьюти-студии", "Обложка с живым фото и аватаром", "Онлайн-оплата и заявка в WhatsApp"] },
      { brand: "ТЁПЛЫЙ САХАР", cat: "Домашняя кондитерская", theme: "home", img: "photo-1535141192574-5d4897c12636",
        desc: "Домашние торты и десерты на заказ. Витрина, цены и доставка по Бишкеку.",
        features: ["Витрина десертов с ценами", "Блок заказа и доставки", "Онлайн-оплата и WhatsApp"] },
      { brand: "DERMA LINE", cat: "Врач и косметология", theme: "clinic", img: "photo-1570172619644-dfd03ed5d881",
        desc: "Косметология и дерматология. Услуги с ценами, запись и предоплата онлайн.",
        features: ["Структура для врача и клиники", "Услуги с ценами и запись", "Предоплата и WhatsApp"] },
      { brand: "LINGVO", cat: "Репетитор и эксперт", theme: "expert", img: "photo-1544717297-fa95b6ee9643",
        desc: "Подготовка к ОРТ и IELTS. Понятная программа, цены и быстрая запись.",
        features: ["Программа и форматы занятий", "Прайс на уроки и пакеты", "Запись и оплата онлайн"] },
      { brand: "GARAGE 312", cat: "Автосервис и ремонт", theme: "auto", img: "photo-1487754180451-c456f719a1fc",
        desc: "Автосервис с понятным прайсом. Диагностика, ремонт и заявка в WhatsApp.",
        features: ["Прайс на ремонт и диагностику", "Блок доверия и контактов", "Заявка в WhatsApp в один клик"] },
      { brand: "MIRA STORE", cat: "Магазин в Instagram", theme: "shop", img: "photo-1483985988355-763728e1935b",
        desc: "Витрина одежды из Instagram. Категории, цены и заказ в одно касание.",
        features: ["Витрина коллекции с ценами", "Категории и размеры", "Заказ и доставка через WhatsApp"] },
      { brand: "GLOSS LAB", cat: "Бьюти-мастер", theme: "beauty", img: "photo-1487412947147-5cebf100ffc2",
        desc: "Локальный бьюти-бренд. Портфолио, услуги и онлайн-оплата.",
        features: ["Портфолио и услуги мастера", "Прайс с онлайн-записью", "Онлайн-оплата и WhatsApp"] },
      { brand: "VOLT DETAILING", cat: "Детейлинг и уход", theme: "auto", img: "photo-1607860108855-64acf2078ed9",
        desc: "Детейлинг и уход за авто. Комплексы, прайс и запись онлайн.",
        features: ["Комплексы детейлинга и прайс", "Фото работ и преимущества", "Запись и оплата онлайн"] },
    ],
  };

  var DEFAULT_HEADINGS = {
    heroTitle: "Проектируем сайты, торговые витрины и Telegram-приложения, которые системно конвертируют трафик в <em>оплаченные заявки</em>",
    heroText: "Индивидуальная сборка под ключ и поэтапная разработка с согласованием. Подключим онлайн-оплату: MBank, О!Деньги, Элкарт и единый Finik QR. Настраиваем техническое SEO с первого релиза.",
    demosTitle: "8 готовых отраслевых макетов",
    solutionsTitle: "Отраслевые <em>решения</em>",
  };

  var FALLBACK_DEMOS = [
    { name: "FORMA", niche: "Бьюти-студия и маникюр", category: "services", href: "demo-beauty.html", photo: "assets/demos/beauty.webp", photoAlt: "Рука с тёмным маникюром", price: 9500, summary: "Услуги, мастера и онлайн-запись с предоплатой.", pain: "Администратор отвечает на одни и те же вопросы, а отмены в последний момент оставляют окна в расписании.", features: ["Прайс услуг и портфолио мастеров", "Выбор мастера, даты и времени", "Предоплата при записи"], payments: DEFAULT_PAYMENTS },
    { name: "Сахар дома", niche: "Домашняя выпечка и услуги", category: "sales", href: "demo-home.html", photo: "assets/demos/home.webp", photoAlt: "Ягодная выпечка на светлом столе", price: 4500, summary: "Бенто-торты, подарочные наборы и домашние мастер-классы.", pain: "В переписке трудно согласовать начинку, дату и предоплату, особенно когда заказов несколько.", features: ["Витрина десертов и домашних услуг", "Выбор начинки и даты", "Предоплата и заказ в WhatsApp"], payments: DEFAULT_PAYMENTS },
    { name: "Белая линия", niche: "Медицина и стоматология", category: "services", href: "demo-dental.html", photo: "assets/demos/dental.webp", photoAlt: "Светлый стоматологический кабинет", price: 9500, summary: "Каталог процедур, профили врачей и запись на приём.", pain: "Пациенту сложно найти стоимость, выбрать врача и записаться за один визит на сайт.", features: ["Страницы процедур с ценами", "Профили специалистов", "Запись и предоплата первичного приёма"], payments: DEFAULT_PAYMENTS },
    { name: "Полка", niche: "Магазин, шоурум и доставка", category: "sales", href: "demo-shop.html", photo: "assets/demos/shop.webp", photoAlt: "Торговый зал с одеждой на стойках", price: 14500, summary: "Каталог товаров, корзина, доставка и онлайн-оплата.", pain: "Остатки, варианты и доставку приходится уточнять вручную, а оформление заказа прерывается на переписке.", features: ["Каталог с фильтрами и вариантами товаров", "Корзина и выбор способа доставки", "Оплата заказа и экран подтверждения"], payments: DEFAULT_PAYMENTS },
    { name: "Школа практики", niche: "Образование и консультации", category: "education", href: "demo-courses.html", photo: "assets/demos/courses.webp", photoAlt: "Участники занятия работают за ноутбуками", price: 9500, summary: "Программы, расписание потоков и оплата обучения.", pain: "Ученики теряют программу и даты старта, а координатор вручную проверяет заявки и переводы.", features: ["Программа, преподаватели и тарифы", "Календарь наборов и бронь места", "Оплата курса по выбранному тарифу"], payments: DEFAULT_PAYMENTS },
    { name: "Вертикаль", niche: "Ремонт и мебель на заказ", category: "services", href: "demo-build.html", photo: "assets/demos/build.webp", photoAlt: "Гостиная с деревянными панелями и панорамными окнами", price: 9500, summary: "Разделы услуг, портфолио и заявки на смету.", pain: "Запросы приходят без площади, сроков и данных об объекте. Подготовка сметы начинается с переписки.", features: ["Портфолио ремонта и столярных работ", "Калькулятор сметы по площади", "Заявка на выезд замерщика"], payments: DEFAULT_PAYMENTS },
    { name: "Выше гор", niche: "Туризм, автопрокат и СТО", category: "travel", href: "demo-travel.html", photo: "assets/demos/travel.webp", photoAlt: "Горная долина с хвойным лесом", price: 14500, summary: "Маршруты по Кыргызстану, автопрокат и бронирование по датам.", pain: "Отзывы, программа и даты разнесены по разным каналам, а наличие мест приходится уточнять у менеджера.", features: ["Витрина маршрутов, автопарка и СТО", "Выбор даты поездки и числа участников", "Расчёт аренды и бронирование"], payments: DEFAULT_PAYMENTS },
    { name: "Тихий двор", niche: "Кофейня, ресторан и доставка", category: "sales", href: "demo-cafe.html", photo: "assets/demos/cafe.webp", photoAlt: "Интерьер кафе с деревянной мебелью", price: 4500, summary: "Слайд-меню, корзина и быстрый заказ на вынос или с доставкой.", pain: "Данные в бумажном меню устаревают, а брони и предзаказы теряются между звонками.", features: ["Меню напитков и блюд", "Корзина с подсчётом суммы", "Быстрый заказ с выбором получения"], payments: DEFAULT_PAYMENTS },
  ];

  var MOCKUPS = [
    { file: "demo-beauty.html", name: "FORMA — бьюти-студия и маникюр", kind: "beauty" },
    { file: "demo-home.html", name: "Сахар дома — выпечка и мастер-классы", kind: "home" },
    { file: "demo-dental.html", name: "Белая линия — стоматология", kind: "dental" },
    { file: "demo-shop.html", name: "Полка — магазин и шоурум", kind: "shop" },
    { file: "demo-courses.html", name: "Школа практики — курсы", kind: "courses" },
    { file: "demo-build.html", name: "Вертикаль — ремонт и мебель", kind: "build" },
    { file: "demo-travel.html", name: "Выше гор — туризм и автопрокат", kind: "travel" },
    { file: "demo-cafe.html", name: "Тихий двор — кофейня и доставка", kind: "cafe" },
  ];

  var MOCKUP_BY_FILE = {};
  MOCKUPS.forEach(function (m) { MOCKUP_BY_FILE[m.file] = m; });

  function one(id, label, def, extra) {
    return { key: id, label: label || id, fields: [{ id: "value", label: "Цена", def: def }], _meta: extra || null };
  }

  var SCHEMAS = {
    beauty: {
      photos: [
        { src: "assets/demos/beauty.webp", label: "Главное фото (hero)" },
      ],
      prices: [
        { key: "Маникюр без покрытия", label: "Маникюр без покрытия", fields: [{ id: "master", label: "Мастер", def: 1200 }, { id: "top", label: "Топ-мастер", def: 1500 }] },
        { key: "Маникюр с гель-лаком", label: "Маникюр с гель-лаком", fields: [{ id: "master", label: "Мастер", def: 1800 }, { id: "top", label: "Топ-мастер", def: 2200 }] },
        { key: "Укрепление и покрытие", label: "Укрепление и покрытие", fields: [{ id: "master", label: "Мастер", def: 2300 }, { id: "top", label: "Топ-мастер", def: 2750 }] },
        { key: "Педикюр с покрытием", label: "Педикюр с покрытием", fields: [{ id: "master", label: "Мастер", def: 2700 }, { id: "top", label: "Топ-мастер", def: 3200 }] },
        { key: "__advance", label: "Предоплата за бронь", fields: [{ id: "value", label: "Сумма", def: 500 }] },
      ],
      addHint: "Новая строка появится в прайсе (цены «Мастер» и «Топ-мастер») и в форме записи.",
      addPhoto: false,
      addFields: [
        { name: "name", label: "Название услуги", type: "text", required: true, placeholder: "Например, Дизайн ногтей" },
        { name: "desc", label: "Время", type: "text", placeholder: "60 мин" },
        { name: "price", label: "Цена «Мастер», сом", type: "number", required: true },
        { name: "priceTop", label: "Цена «Топ-мастер», сом", type: "number" },
      ],
    },
    home: {
      photos: [
        { src: "assets/demos/home.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/cake-berry.webp", label: "Карточка «Ягодный бенто»" },
        { src: "assets/demos/cake-chocolate.webp", label: "Карточка «Шоколадный бенто»" },
        { src: "assets/demos/cake-box.webp", label: "Карточка «Коробка капкейков»" },
      ],
      prices: [
        { key: "Ягодный бенто", label: "Ягодный бенто", fields: [{ id: "value", label: "Цена", def: 1700 }] },
        { key: "Шоколадный бенто", label: "Шоколадный бенто", fields: [{ id: "value", label: "Цена", def: 1900 }] },
        { key: "Коробка капкейков", label: "Коробка капкейков", fields: [{ id: "value", label: "Цена", def: 2100 }] },
        { key: "Мастер-класс по капкейкам", label: "Мастер-класс (выезд на дом)", fields: [{ id: "value", label: "Цена", def: 2600 }] },
      ],
      addHint: "Новая карточка появится в разделе «Десерты на заказ» и в форме заказа.",
      addPhoto: true,
      addFields: [
        { name: "name", label: "Название", type: "text", required: true, placeholder: "Например, Медовик классический" },
        { name: "desc", label: "Подпись", type: "text", placeholder: "Торт на заказ · 800 г" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
        { name: "service", label: "Это услуга без начинки", type: "checkbox" },
      ],
    },
    dental: {
      photos: [
        { src: "assets/demos/dental.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/doctor-a.webp", label: "Врач 1" },
        { src: "assets/demos/doctor-b.webp", label: "Врач 2" },
        { src: "assets/demos/doctor-c.webp", label: "Врач 3" },
      ],
      prices: [
        { key: "Первичная консультация", label: "Первичная консультация", from: false, fields: [{ id: "value", label: "Цена", def: 800 }] },
        { key: "Прицельный снимок", label: "Прицельный снимок", from: false, fields: [{ id: "value", label: "Цена", def: 900 }] },
        { key: "Профессиональная гигиена", label: "Профессиональная гигиена", from: true, fields: [{ id: "value", label: "Цена", def: 2800 }] },
        { key: "Лечение кариеса", label: "Лечение кариеса", from: true, fields: [{ id: "value", label: "Цена", def: 3200 }] },
      ],
      addHint: "Новая строка появится в прайсе «Стоимость приёма» и в форме записи.",
      addPhoto: false,
      addFields: [
        { name: "name", label: "Название процедуры", type: "text", required: true, placeholder: "Например, Отбеливание" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
        { name: "from", label: "Показывать «от»", type: "checkbox" },
      ],
    },
    shop: {
      photos: [
        { src: "assets/demos/shop.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/shop-shirt.webp", label: "Карточка «Футболка «База»»" },
        { src: "assets/demos/shop-jacket.webp", label: "Карточка «Куртка «Север»»" },
        { src: "assets/demos/shop-bag.webp", label: "Карточка «Рюкзак «Город»»" },
      ],
      prices: [
        { key: "Футболка «База»", label: "Футболка «База»", fields: [{ id: "value", label: "Цена", def: 1490 }] },
        { key: "Куртка «Север»", label: "Куртка «Север»", fields: [{ id: "value", label: "Цена", def: 3990 }] },
        { key: "Рюкзак «Город»", label: "Рюкзак «Город»", fields: [{ id: "value", label: "Цена", def: 2750 }] },
      ],
      addHint: "Новая карточка появится в каталоге магазина с выбором размера и кнопкой «В корзину».",
      addPhoto: true,
      addFields: [
        { name: "name", label: "Название товара", type: "text", required: true, placeholder: "Например, Худи «Сити»" },
        { name: "desc", label: "Подпись", type: "text", placeholder: "Графит · плотный футер" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
        { name: "variants", label: "Размеры через запятую", type: "text", placeholder: "S, M, L, XL" },
      ],
    },
    courses: {
      photos: [
        { src: "assets/demos/courses.webp", label: "Главное фото (hero)" },
      ],
      prices: [
        { key: "Дизайн первого сайта", label: "Дизайн первого сайта", fields: [{ id: "value", label: "Цена", def: 9800 }] },
        { key: "Запуск личного бренда", label: "Запуск личного бренда", fields: [{ id: "value", label: "Цена", def: 6500 }] },
        { key: "Личная консультация", label: "Личная консультация", fields: [{ id: "value", label: "Цена", def: 2200 }] },
      ],
      addHint: "Новая строка появится в разделе «Программы», в форме записи и в расписании.",
      addPhoto: false,
      addFields: [
        { name: "name", label: "Название программы", type: "text", required: true, placeholder: "Например, Техническое SEO" },
        { name: "desc", label: "Подзаголовок", type: "text", placeholder: "3 недели · онлайн" },
        { name: "text", label: "Описание", type: "textarea", placeholder: "Чему научится участник" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
        { name: "schedule", label: "Ближайшее занятие", type: "text", placeholder: "Ближайшая среда, 19:00" },
      ],
    },
    build: {
      photos: [
        { src: "assets/demos/build.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/build-detail.webp", label: "Фото работы в блоке «Наши работы»" },
      ],
      prices: [
        { key: "Косметический ремонт", label: "Косметический ремонт, сом/м²", fields: [{ id: "value", label: "Цена", def: 4900 }] },
        { key: "Капитальный ремонт", label: "Капитальный ремонт, сом/м²", fields: [{ id: "value", label: "Цена", def: 8400 }] },
        { key: "Кухня на заказ", label: "Кухня на заказ, сом/м²", fields: [{ id: "value", label: "Цена", def: 12500 }] },
        { key: "Шкаф или гардеробная", label: "Шкаф или гардеробная, сом/м²", fields: [{ id: "value", label: "Цена", def: 9800 }] },
      ],
      addHint: "Новая услуга появится в калькуляторе сметы (цена за м²).",
      addPhoto: false,
      addFields: [
        { name: "name", label: "Название услуги", type: "text", required: true, placeholder: "Например, Дизайн-проект" },
        { name: "price", label: "Цена, сом/м²", type: "number", required: true },
      ],
    },
    travel: {
      photos: [
        { src: "assets/demos/travel.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/travel-lake.webp", label: "Карточка «Южный берег Иссык-Куля»" },
        { src: "assets/demos/travel-valley.webp", label: "Карточка «Ущелье Ала-Арча»" },
        { src: "assets/demos/travel-car.webp", label: "Карточка «Кроссовер 4×4»" },
      ],
      prices: [
        { key: "Южный берег Иссык-Куля", label: "Южный берег Иссык-Куля (маршрут)", kind: "trip", fields: [{ id: "value", label: "Цена", def: 6900 }] },
        { key: "Ущелье Ала-Арча", label: "Ущелье Ала-Арча (маршрут)", kind: "trip", fields: [{ id: "value", label: "Цена", def: 2500 }] },
        { key: "Кроссовер 4×4", label: "Кроссовер 4×4 (автопрокат)", kind: "car", fields: [{ id: "value", label: "Цена", def: 5200 }] },
        { key: "Проверка перед поездкой", label: "Проверка перед поездкой (СТО)", kind: "service", fields: [{ id: "value", label: "Цена", def: 1600 }] },
      ],
      addHint: "Новая карточка появится в витрине и в форме бронирования.",
      addPhoto: true,
      addFields: [
        { name: "name", label: "Название", type: "text", required: true, placeholder: "Например, Озеро Сон-Куль" },
        { name: "desc", label: "Подпись", type: "text", placeholder: "2 дня · из Бишкека" },
        { name: "text", label: "Описание", type: "textarea", placeholder: "Что входит в программу" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
        { name: "kind", label: "Тип позиции", type: "select", options: [{ value: "trip", label: "Маршрут" }, { value: "car", label: "Автопрокат" }, { value: "service", label: "СТО" }] },
      ],
    },
    cafe: {
      photos: [
        { src: "assets/demos/cafe.webp", label: "Главное фото (hero)" },
        { src: "assets/demos/coffee.webp", label: "Карточка «Капучино»" },
        { src: "assets/demos/cafe-brunch.webp", label: "Карточка «Тост с яйцом»" },
        { src: "assets/demos/cafe-pastry.webp", label: "Карточка «Масляный круассан»" },
        { src: "assets/demos/cafe-lunch.webp", label: "Карточка «Овощной боул»" },
      ],
      prices: [
        { key: "Капучино", label: "Капучино", fields: [{ id: "value", label: "Цена", def: 220 }] },
        { key: "Тост с яйцом", label: "Тост с яйцом", fields: [{ id: "value", label: "Цена", def: 390 }] },
        { key: "Масляный круассан", label: "Масляный круассан", fields: [{ id: "value", label: "Цена", def: 190 }] },
        { key: "Овощной боул", label: "Овощной боул", fields: [{ id: "value", label: "Цена", def: 460 }] },
      ],
      addHint: "Новая позиция появится в слайдере меню и в корзине.",
      addPhoto: true,
      addFields: [
        { name: "name", label: "Название позиции", type: "text", required: true, placeholder: "Например, Раф ванильный" },
        { name: "desc", label: "Подпись", type: "text", placeholder: "300 мл · сливки и ваниль" },
        { name: "price", label: "Цена, сом", type: "number", required: true },
      ],
    },
  };

  /* ================= utils ================= */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function uid(prefix) {
    return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  var somFormat = new Intl.NumberFormat("ru-KG");
  function fmtNum(n) { return somFormat.format(Number(n) || 0); }
  function fmtSom(n) { return fmtNum(n) + " сом"; }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function getByPath(obj, path) {
    var parts = path.split("|");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setByPath(obj, path, value) {
    var parts = path.split("|");
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var k = parts[i];
      if (cur[k] == null || typeof cur[k] !== "object") cur[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function currentFile() {
    try { return decodeURIComponent((location.pathname.split("/").pop() || "")); } catch (e) { return ""; }
  }
  function isDemoFile(file) { return !!MOCKUP_BY_FILE[file]; }
  function isDemoPage() { return !!(document.body && document.body.classList.contains("demo-page")) && isDemoFile(currentFile()); }
  function isIndex() { var f = currentFile(); return f === "" || f === "index.html"; }

  function getLiveDemos() {
    try { return typeof demos !== "undefined" && Array.isArray(demos) ? demos : null; } catch (e) { return null; }
  }

  function demosInfo() {
    var live = getLiveDemos();
    var src = live && live.length ? live : FALLBACK_DEMOS;
    return src.map(function (d) { return { href: d.href, name: d.name, niche: d.niche }; });
  }

  function safeJson(value) {
    return JSON.stringify(value)
      .replace(/</g, "\\u003c")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
  }

  /* ================= state ================= */

  function defaultState() {
    return {
      v: 1,
      password: "0909",
      settings: {
        logo: "",
        headings: { heroTitle: "", heroText: "", demosTitle: "", solutionsTitle: "" },
        tariffs: clone(DEFAULT_TARIFFS),
        contacts: {
          whatsappLabel: "+7 925 926-82-97",
          whatsappUrl: "https://wa.me/79259268297",
          telegram: "@thewomanx",
          telegramUrl: "https://t.me",
          instagram: "@the.womanx",
          instagramUrl: "https://instagram.com/the.womanx",
        },
      },
      bannerEnabled: true,
      promos: [
        {
          id: "promo-start",
          title: "Спецпредложение запуска",
          text: "−15% на отраслевые решения: онлайн-оплата, SEO и мобильная версия уже включены.",
          image: "assets/demos/beauty-card.webp",
          url: "services.html",
          active: true,
        },
      ],
      cases: [],
      reviews: [
        { id: "rv1", name: "Айгуль К.", role: "Домашняя кондитерская «Сахар дома»", text: "Клиенты выбирают начинку и дату сами, предоплата приходит онлайн. На согласование заказа уходит минута вместо переписки.", rating: 5 },
        { id: "rv2", name: "Алина М.", role: "Нейл-студия FORMA", text: "Записи идут круглосуточно, администратор больше не отвечает на одни и те же вопросы. Отмен стало заметно меньше.", rating: 5 },
        { id: "rv3", name: "Тимур А.", role: "Стоматология «Белая линия»", text: "Пациенты видят цены и врачей заранее, приходят подготовленными. Запуск прошёл спокойно и по плану.", rating: 5 },
      ],
      works: [
        { id: "wk1", title: "Маникюр · FORMA", image: "assets/demos/beauty-card.webp" },
        { id: "wk2", title: "Бенто-торт · Сахар дома", image: "assets/demos/home-card.webp" },
        { id: "wk3", title: "Витрина · Полка", image: "assets/demos/shop-card.webp" },
        { id: "wk4", title: "Кабинет · Белая линия", image: "assets/demos/dental-card.webp" },
      ],
      mockups: {},
      store: clone(DEFAULT_STORE),
    };
  }

  function normalizeStore(src) {
    var d = clone(DEFAULT_STORE);
    var s = src && typeof src === "object" ? src : {};
    var p = s.prices && typeof s.prices === "object" ? s.prices : {};
    function num(v, def) { v = Number(v); return isFinite(v) && v >= 0 ? Math.round(v) : def; }
    var out = {
      prices: { base: num(p.base, d.prices.base), pay: num(p.pay, d.prices.pay), seo: num(p.seo, d.prices.seo), support: num(p.support, d.prices.support) },
      niches: [],
      templates: [],
    };
    d.niches.forEach(function (dn) {
      var sn = null;
      if (Array.isArray(s.niches)) sn = s.niches.find(function (x) { return x && x.key === dn.key; }) || null;
      var o = clone(dn);
      if (sn) {
        ["brand", "category", "tagline", "chip", "listTitle", "themeName", "themeSub", "seoCategory", "seoDesc"].forEach(function (k) {
          if (typeof sn[k] === "string" && sn[k].trim()) o[k] = sn[k].trim();
        });
        if (Array.isArray(sn.items)) {
          o.items = [0, 1, 2].map(function (i) {
            var it = Array.isArray(sn.items[i]) ? sn.items[i] : ["", ""];
            return [String(it[0] == null ? "" : it[0]), String(it[1] == null ? "" : it[1])];
          });
        }
      }
      out.niches.push(o);
    });
    var list = Array.isArray(s.templates) ? s.templates : d.templates;
    list.forEach(function (t) {
      if (!t || typeof t !== "object") return;
      var brand = String(t.brand == null ? "" : t.brand).trim();
      if (!brand) return;
      var theme = STORE_THEMES.some(function (x) { return x.key === t.theme; }) ? t.theme : "beauty";
      var feats = Array.isArray(t.features) ? t.features.map(function (f) { return String(f == null ? "" : f).trim(); }).filter(Boolean) : [];
      out.templates.push({
        brand: brand,
        cat: String(t.cat == null ? "" : t.cat).trim() || "Сайт-визитка",
        theme: theme,
        img: String(t.img == null ? "" : t.img).trim(),
        desc: String(t.desc == null ? "" : t.desc).trim(),
        features: feats.slice(0, 4),
      });
    });
    if (!out.templates.length) out.templates = clone(d.templates);
    return out;
  }

  function normalize(raw) {
    var d = defaultState();
    var s = raw && typeof raw === "object" ? raw : {};
    var settings = s.settings && typeof s.settings === "object" ? s.settings : {};
    var out = {
      v: 1,
      password: typeof s.password === "string" && s.password ? s.password : d.password,
      settings: {
        logo: typeof settings.logo === "string" ? settings.logo : "",
        headings: Object.assign({}, d.settings.headings, settings.headings || {}),
        tariffs: Object.assign({}, d.settings.tariffs, settings.tariffs || {}),
        contacts: Object.assign({}, d.settings.contacts, settings.contacts || {}),
      },
      bannerEnabled: typeof s.bannerEnabled === "boolean" ? s.bannerEnabled : d.bannerEnabled,
      promos: Array.isArray(s.promos) ? s.promos.map(function (p, i) {
        return {
          id: (p && p.id) || uid("promo"),
          title: (p && p.title) || "",
          text: (p && p.text) || "",
          image: (p && p.image) || "",
          url: (p && p.url) || "",
          active: p && typeof p.active === "boolean" ? p.active : true,
        };
      }) : d.promos,
      cases: Array.isArray(s.cases) ? s.cases : [],
      reviews: Array.isArray(s.reviews) ? s.reviews : d.reviews,
      works: Array.isArray(s.works) ? s.works : d.works,
      mockups: {},
      store: normalizeStore(s.store),
    };
    MOCKUPS.forEach(function (m) {
      var src = (s.mockups && s.mockups[m.file]) || {};
      out.mockups[m.file] = {
        photos: src.photos && typeof src.photos === "object" ? src.photos : {},
        prices: src.prices && typeof src.prices === "object" ? src.prices : {},
        items: Array.isArray(src.items) ? src.items : [],
      };
    });
    return out;
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  var hasLocal = false;
  var published = null;
  var state = null;
  var activeTab = "settings";
  var uiMockFile = "";
  var pendingPhotos = {};
  var unlocked = false;

  /* ================= image compression ================= */

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type || "")) { reject(new Error("Файл не является изображением")); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var MAX = 1000;
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var scale = Math.min(1, MAX / Math.max(w, h));
          var tw = Math.max(1, Math.round(w * scale));
          var th = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement("canvas");
          canvas.width = tw;
          canvas.height = th;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, tw, th);
          ctx.drawImage(img, 0, 0, tw, th);
          var dataUrl = canvas.toDataURL("image/jpeg", 0.8);
          canvas.width = 0;
          canvas.height = 0;
          URL.revokeObjectURL(url);
          resolve({ dataUrl: dataUrl, width: tw, height: th, size: Math.round(dataUrl.length * 0.75) });
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Не удалось прочитать изображение"));
      };
      img.src = url;
    });
  }

  function compressedMsg(res) {
    return "Фото сжато: " + res.width + "×" + res.height + " px, JPEG 0.8, ~" + Math.max(1, Math.round(res.size / 1024)) + " КБ.";
  }

  /* ================= injected styles ================= */

  function injectStyles() {
    if (document.getElementById("cfa-style")) return;
    var style = document.createElement("style");
    style.id = "cfa-style";
    style.textContent = `
.cfa-lock { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; padding: 0; border: 0; background: transparent; color: inherit; opacity: .26; cursor: pointer; float: right; margin-top: -2px; transition: opacity .2s, color .2s; -webkit-tap-highlight-color: transparent; }
.cfa-lock:hover, .cfa-lock:focus-visible { opacity: .95; color: #d4af37; outline: none; }
.cfa-lock svg { width: 15px; height: 15px; display: block; }
.d-footer-links .cfa-lock { float: none; margin: 0; align-self: center; opacity: .45; }
.cfa-lock-slot { display: inline-flex; align-items: center; }
.cfa-lock-slot .cfa-lock { float: none; margin: 0; }

.cfa-logo { width: 100%; height: 100%; object-fit: contain; display: block; border-radius: 6px; }

#cfa-promo-banner, #cfa-promo-banner * { box-sizing: border-box; margin: 0; padding: 0; border: 0; background: none; font-family: inherit; color: inherit; }
#cfa-promo-banner { position: fixed; left: 16px; bottom: 16px; z-index: 9000; display: flex; align-items: stretch; width: min(370px, calc(100vw - 32px)); background: #111318; color: #f4f3f0; border: 1px solid rgba(212, 175, 55, .34); border-radius: 14px; overflow: hidden; box-shadow: 0 18px 50px rgba(0, 0, 0, .5); font-family: "Manrope", Arial, sans-serif; font-size: 13px; line-height: 1.45; text-align: left; }
#cfa-promo-banner[hidden] { display: none; }
#cfa-promo-banner .cfa-promo-img { display: block; width: 104px; height: auto; min-height: 104px; object-fit: cover; flex: none; align-self: stretch; background: #16191f; }
#cfa-promo-banner .cfa-promo-body { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 12px 30px 12px 13px; min-width: 0; flex: 1; }
#cfa-promo-banner .cfa-promo-title { font-size: 13px; font-weight: 800; color: #e5c77a; letter-spacing: 0; }
#cfa-promo-banner .cfa-promo-text { font-size: 12px; color: #a4a7b0; }
#cfa-promo-banner .cfa-promo-link { margin-top: 4px; align-self: flex-start; font-size: 12px; font-weight: 800; color: #11100a; background: #d4af37; padding: 6px 10px; border-radius: 7px; text-decoration: none; display: inline-flex; gap: 5px; align-items: center; }
#cfa-promo-banner .cfa-promo-link:hover { background: #e5c77a; }
#cfa-promo-banner .cfa-promo-close { position: absolute; top: 5px; right: 6px; width: 24px; height: 24px; background: transparent; color: #a4a7b0; cursor: pointer; font-size: 17px; line-height: 1; }
#cfa-promo-banner .cfa-promo-close:hover { color: #f4f3f0; }

#cfa-reviews .cfa-reviews-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
#cfa-reviews .cfa-review { display: flex; flex-direction: column; gap: 10px; padding: 20px; border: 1px solid var(--line, rgba(255,255,255,.08)); border-radius: var(--radius, 14px); background: var(--panel, #111318); }
#cfa-reviews .cfa-review-stars { color: var(--gold, #d4af37); font-size: 13px; letter-spacing: .14em; line-height: 1; }
#cfa-reviews .cfa-review-text { margin: 0; color: var(--muted, #a4a7b0); font-size: 13px; line-height: 1.6; }
#cfa-reviews .cfa-review-name { margin: 0; font-size: 13px; font-weight: 800; }
#cfa-reviews .cfa-review-role { margin: 2px 0 0; font-size: 11px; color: var(--muted, #a4a7b0); }
#cfa-reviews .cfa-subhead { margin: 26px 0 12px; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; color: var(--text, #f4f3f0); }
#cfa-reviews .cfa-works-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
#cfa-reviews .cfa-work { margin: 0; border: 1px solid var(--line, rgba(255,255,255,.08)); border-radius: var(--radius, 14px); overflow: hidden; background: var(--panel, #111318); }
#cfa-reviews .cfa-work img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; }
#cfa-reviews .cfa-work figcaption { padding: 10px 12px; font-size: 12px; color: var(--muted, #a4a7b0); }
@media (max-width: 900px) { #cfa-reviews .cfa-reviews-grid { grid-template-columns: 1fr; } #cfa-reviews .cfa-works-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { #cfa-reviews .cfa-works-grid { grid-template-columns: 1fr; } }

#cfa-overlay, #cfa-overlay * { box-sizing: border-box; }
#cfa-overlay { position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 14px; background: rgba(4, 5, 7, .82); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); font-family: "Manrope", Arial, sans-serif; color: #f4f3f0; font-size: 13px; line-height: 1.5; text-align: left; color-scheme: dark; }
#cfa-overlay[hidden] { display: none !important; }
#cfa-overlay [hidden] { display: none !important; }
#cfa-overlay * { margin: 0; padding: 0; border: 0; background: none; font-family: inherit; color: inherit; }
#cfa-overlay option { background: #111318; color: #f4f3f0; }

#cfa-overlay .cfa-login { width: min(360px, 100%); background: #111318; border: 1px solid rgba(255, 255, 255, .14); border-radius: 16px; padding: 26px 24px 22px; text-align: center; box-shadow: 0 30px 90px rgba(0, 0, 0, .6); }
#cfa-overlay .cfa-lockmark { width: 46px; height: 46px; margin: 0 auto 12px; display: grid; place-items: center; border: 1px solid rgba(212, 175, 55, .28); border-radius: 12px; background: rgba(212, 175, 55, .08); color: #d4af37; }
#cfa-overlay .cfa-lockmark svg { width: 20px; height: 20px; }
#cfa-overlay .cfa-login-title { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; }
#cfa-overlay .cfa-login-sub { margin-top: 4px; font-size: 11px; color: #8e919b; font-family: "JetBrains Mono", monospace; letter-spacing: .06em; text-transform: uppercase; }
#cfa-overlay .cfa-login form { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
#cfa-overlay .cfa-error { min-height: 18px; margin-top: 10px; font-size: 12px; color: #ff9a86; }

#cfa-overlay .cfa-modal { width: min(1000px, 100%); max-height: min(92vh, 920px); display: flex; flex-direction: column; background: #0d0e12; border: 1px solid rgba(255, 255, 255, .14); border-radius: 16px; overflow: hidden; box-shadow: 0 30px 90px rgba(0, 0, 0, .6); }
#cfa-overlay .cfa-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; background: #111318; border-bottom: 1px solid rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-title { font-size: 14px; font-weight: 800; letter-spacing: .02em; }
#cfa-overlay .cfa-title span { color: #d4af37; }
#cfa-overlay .cfa-x { width: 34px; height: 34px; display: inline-grid; place-items: center; border: 1px solid rgba(255, 255, 255, .14); border-radius: 8px; color: #a4a7b0; font-size: 20px; line-height: 1; cursor: pointer; transition: color .15s, border-color .15s; }
#cfa-overlay .cfa-x:hover { color: #e5c77a; border-color: rgba(212, 175, 55, .4); }
#cfa-overlay .cfa-tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 10px 14px 0; background: #111318; border-bottom: 1px solid rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-tab { padding: 9px 14px; border: 1px solid transparent; border-bottom: 0; border-radius: 9px 9px 0 0; color: #a4a7b0; font-size: 12.5px; font-weight: 700; cursor: pointer; transition: color .15s; white-space: nowrap; }
#cfa-overlay .cfa-tab:hover { color: #f4f3f0; }
#cfa-overlay .cfa-tab.is-active { background: #0d0e12; border-color: rgba(255, 255, 255, .1); color: #e5c77a; margin-bottom: -1px; }
#cfa-overlay .cfa-body { flex: 1; overflow-y: auto; padding: 16px 18px 22px; }
#cfa-overlay .cfa-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 13px 18px; background: #111318; border-top: 1px solid rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-status { flex: 1 1 200px; min-width: 180px; font-size: 11.5px; color: #a4a7b0; }
#cfa-overlay .cfa-status.is-error { color: #ff9a86; }
#cfa-overlay .cfa-status.is-ok { color: #e5c77a; }

#cfa-overlay .cfa-card { background: #111318; border: 1px solid rgba(255, 255, 255, .09); border-radius: 12px; padding: 14px 16px; margin-bottom: 12px; }
#cfa-overlay .cfa-h3 { font-size: 13px; font-weight: 800; margin-bottom: 10px; }
#cfa-overlay .cfa-mb0 { margin-bottom: 0; }
#cfa-overlay .cfa-hint { display: block; color: #8e919b; font-size: 11.5px; font-weight: 500; line-height: 1.5; margin-top: 6px; text-transform: none; letter-spacing: 0; }
#cfa-overlay .cfa-sub { display: block; color: #8e919b; font-size: 10.5px; font-weight: 500; margin-top: -3px; text-transform: none; letter-spacing: 0; }
#cfa-overlay .cfa-flex { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
#cfa-overlay .cfa-between { justify-content: space-between; }
#cfa-overlay .cfa-col { display: flex; flex-direction: column; align-items: flex-start; gap: 0; flex: 1; min-width: 200px; }
#cfa-overlay .cfa-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
#cfa-overlay .cfa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 14px; }
#cfa-overlay .cfa-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
#cfa-overlay .cfa-span2 { grid-column: span 2; }
#cfa-overlay .cfa-field { display: flex; flex-direction: column; gap: 5px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: #a4a7b0; }
#cfa-overlay .cfa-field-inline { min-width: 118px; }
#cfa-overlay .cfa-input, #cfa-overlay .cfa-select { width: 100%; min-height: 38px; padding: 8px 11px; background: #090a0d; border: 1px solid rgba(255, 255, 255, .14); border-radius: 8px; color: #f4f3f0; font-size: 13px; font-weight: 500; line-height: 1.4; text-transform: none; letter-spacing: 0; }
#cfa-overlay textarea.cfa-input { resize: vertical; min-height: 64px; }
#cfa-overlay .cfa-input:focus, #cfa-overlay .cfa-select:focus { outline: none; border-color: #d4af37; box-shadow: 0 0 0 2px rgba(212, 175, 55, .25); }
#cfa-overlay .cfa-input::placeholder { color: #62656e; }
#cfa-overlay .cfa-check { display: inline-flex; align-items: center; gap: 8px; padding-top: 18px; font-size: 12px; font-weight: 600; color: #d8d6d0; cursor: pointer; }
#cfa-overlay .cfa-check input { accent-color: #d4af37; width: 16px; height: 16px; }

#cfa-overlay .cfa-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 38px; padding: 0 14px; border: 1px solid transparent; border-radius: 8px; font-size: 12.5px; font-weight: 800; line-height: 1.2; text-align: center; cursor: pointer; text-decoration: none; transition: background-color .15s, border-color .15s, color .15s; }
#cfa-overlay .cfa-btn-gold { background: #d4af37; border-color: #d4af37; color: #11100a; }
#cfa-overlay .cfa-btn-gold:hover { background: #e5c77a; border-color: #e5c77a; }
#cfa-overlay .cfa-btn-outline { background: #16191f; border-color: rgba(255, 255, 255, .16); color: #f4f3f0; }
#cfa-overlay .cfa-btn-outline:hover { border-color: rgba(212, 175, 55, .5); color: #e5c77a; }
#cfa-overlay .cfa-btn-ghost { color: #a4a7b0; }
#cfa-overlay .cfa-btn-ghost:hover { color: #f4f3f0; }
#cfa-overlay .cfa-btn-danger { border-color: rgba(255, 130, 105, .35); color: #ff9a86; }
#cfa-overlay .cfa-btn-danger:hover { background: rgba(255, 130, 105, .1); }
#cfa-overlay .cfa-file { position: relative; overflow: hidden; }
#cfa-overlay .cfa-file:focus-within { box-shadow: 0 0 0 2px rgba(212, 175, 55, .35); }

#cfa-overlay .cfa-switch { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 12px; font-weight: 700; color: #c9ccd4; }
#cfa-overlay .cfa-switch input { position: absolute; opacity: 0; width: 0; height: 0; pointer-events: none; }
#cfa-overlay .cfa-switch-track { position: relative; flex: none; width: 38px; height: 22px; border-radius: 999px; background: #22252c; border: 1px solid rgba(255, 255, 255, .16); transition: background-color .15s, border-color .15s; }
#cfa-overlay .cfa-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #a4a7b0; transition: transform .15s, background-color .15s; }
#cfa-overlay .cfa-switch input:checked + .cfa-switch-track { background: rgba(212, 175, 55, .25); border-color: rgba(212, 175, 55, .6); }
#cfa-overlay .cfa-switch input:checked + .cfa-switch-track::after { transform: translateX(16px); background: #d4af37; }
#cfa-overlay .cfa-switch input:focus-visible + .cfa-switch-track { outline: 2px solid #d4af37; outline-offset: 2px; }

#cfa-overlay .cfa-thumb { width: 64px; height: 44px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(255, 255, 255, .12); background: #16191f; flex: none; display: block; }
#cfa-overlay .cfa-thumb-lg { width: 92px; height: 60px; }
#cfa-overlay .cfa-thumb-empty { display: inline-grid; place-items: center; font-size: 10px; color: #8e919b; border-style: dashed; text-align: center; line-height: 1.2; padding: 4px; }
#cfa-overlay .cfa-logo-box { width: 74px; height: 58px; display: grid; place-items: center; border: 1px solid rgba(255, 255, 255, .12); border-radius: 10px; background: #090a0d; overflow: hidden; flex: none; }
#cfa-overlay .cfa-logo-prev { max-width: 100%; max-height: 100%; object-fit: contain; display: block; }
#cfa-overlay .cfa-brandmark { display: inline-grid; place-items: center; width: 37px; height: 36px; border: 1px solid rgba(212, 175, 55, .28); border-radius: 8px; background: rgba(212, 175, 55, .08); color: #d4af37; font: 600 14px/1 "JetBrains Mono", monospace; letter-spacing: -0.08em; }

#cfa-overlay .cfa-photo-row { display: flex; align-items: center; gap: 12px; padding: 9px 0; border-bottom: 1px dashed rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-photo-row:last-of-type { border-bottom: 0; }
#cfa-overlay .cfa-photo-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 12.5px; }
#cfa-overlay .cfa-photo-meta small { color: #8e919b; font-size: 11px; overflow-wrap: anywhere; }
#cfa-overlay .cfa-photo-meta .cfa-badge { color: #e5c77a; }
#cfa-overlay .cfa-photo-row .cfa-actions { margin-top: 0; }

#cfa-overlay .cfa-price-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 14px; padding: 9px 0; border-bottom: 1px dashed rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-price-row:last-of-type { border-bottom: 0; }
#cfa-overlay .cfa-price-label { flex: 1 1 170px; min-width: 130px; font-size: 13px; font-weight: 700; padding-bottom: 8px; }
#cfa-overlay .cfa-price-fields { display: flex; flex-wrap: wrap; gap: 10px; }

#cfa-overlay .cfa-item-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px dashed rgba(255, 255, 255, .08); font-size: 12.5px; }
#cfa-overlay .cfa-item-row:last-child { border-bottom: 0; }
#cfa-overlay .cfa-added-list { margin-top: 12px; padding-top: 4px; border-top: 1px solid rgba(255, 255, 255, .08); }
#cfa-overlay .cfa-form .cfa-actions:last-child { margin-top: 12px; }

#cfa-overlay .cfa-act-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
#cfa-overlay .cfa-act-row { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border: 1px solid rgba(255, 255, 255, .08); border-radius: 10px; background: #0e1014; }
#cfa-overlay .cfa-act-row .cfa-act-info { flex: 1; min-width: 0; font-size: 12.5px; }
#cfa-overlay .cfa-act-row .cfa-act-info small { display: block; color: #8e919b; font-size: 11px; margin-top: 2px; overflow-wrap: anywhere; }
#cfa-overlay .cfa-form-block { border: 1px dashed rgba(255, 255, 255, .16); border-radius: 10px; padding: 12px; margin-top: 12px; }
#cfa-overlay .cfa-form-block .cfa-h3 { margin-bottom: 8px; color: #e5c77a; }
#cfa-overlay .cfa-mt { margin-top: 10px; }
#cfa-overlay .cfa-store-block { padding: 12px 0 4px; margin-top: 12px; border-top: 1px dashed rgba(255, 255, 255, .12); }
#cfa-overlay .cfa-store-block > .cfa-h3 { margin-bottom: 2px; color: #e5c77a; }
#cfa-overlay .cfa-store-block .cfa-grid { margin-top: 10px; }
#cfa-overlay .cfa-store-tpl-head { display: flex; align-items: center; gap: 12px; }
#cfa-overlay .cfa-store-tpl-head > div { flex: 1; min-width: 0; }
#cfa-overlay .cfa-store-tpl-head small { display: block; color: #8e919b; font-size: 11px; overflow-wrap: anywhere; }

@media (max-width: 680px) {
  #cfa-overlay { padding: 0; align-items: stretch; }
  #cfa-overlay .cfa-modal { max-height: none; width: 100%; height: 100%; border-radius: 0; border: 0; }
  #cfa-overlay .cfa-grid, #cfa-overlay .cfa-grid-3 { grid-template-columns: 1fr; }
  #cfa-overlay .cfa-span2 { grid-column: auto; }
  #cfa-overlay .cfa-col { min-width: 0; width: 100%; }
  #cfa-overlay .cfa-foot { flex-direction: column; align-items: stretch; gap: 8px; padding: 10px 14px 12px; }
  #cfa-overlay .cfa-foot .cfa-status { flex: 0 0 auto; min-width: 0; width: 100%; }
  #cfa-overlay .cfa-foot .cfa-btn { flex: none; width: 100%; }
  #cfa-overlay .cfa-body { padding: 12px 14px 18px; }
  #cfa-overlay .cfa-head { padding: 11px 14px; }
  #cfa-overlay .cfa-tabs { padding: 8px 10px 0; }
  #cfa-overlay .cfa-photo-row { flex-wrap: wrap; }
  #cfa-overlay .cfa-tab { padding: 8px 10px; font-size: 12px; }
  #cfa-overlay .cfa-card { padding: 12px 12px; }
  #cfa-overlay .cfa-item-row { flex-wrap: wrap; }
  #cfa-overlay .cfa-item-row > * { overflow-wrap: anywhere; }
}
`;
    document.head.appendChild(style);
  }

  /* ================= lock icon + overlay ================= */

  var LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>';

  function injectLock() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".cfa-lock")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cfa-lock";
    btn.setAttribute("aria-label", "Панель управления сайтом");
    btn.innerHTML = LOCK_SVG;
    btn.addEventListener("click", openAdmin);
    var slot = footer.querySelector(".cfa-lock-slot");
    var bottom = footer.querySelector(".footer-bottom");
    if (slot) {
      slot.appendChild(btn);
    } else if (bottom) {
      bottom.appendChild(btn);
    } else {
      var host = footer.querySelector(".d-footer-links") || footer.querySelector(".d-footer-inner") || footer;
      host.appendChild(btn);
    }
  }

  var overlay = null;

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "cfa-overlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="cfa-login" data-cfa-login>
        <div class="cfa-lockmark">${LOCK_SVG}</div>
        <p class="cfa-login-title">Панель управления</p>
        <p class="cfa-login-sub">CODE &amp; FLOW · CMS</p>
        <form data-form="cfa-login" autocomplete="off">
          <input class="cfa-input" type="password" name="password" aria-label="Пароль" autocomplete="off" spellcheck="false">
          <button class="cfa-btn cfa-btn-gold" type="submit">Войти</button>
        </form>
        <p class="cfa-error" data-cfa-login-error role="alert"></p>
      </div>
      <div class="cfa-modal" data-cfa-modal hidden>
        <div class="cfa-head">
          <p class="cfa-title">CMS · <span>CODE &amp; FLOW</span></p>
          <button class="cfa-x" type="button" data-cfa-close aria-label="Закрыть панель">×</button>
        </div>
        <div class="cfa-tabs" role="tablist" aria-label="Разделы админ-панели">
          <button type="button" class="cfa-tab is-active" data-cfa-tab="settings">Основные настройки</button>
          <button type="button" class="cfa-tab" data-cfa-tab="promo">Акции</button>
          <button type="button" class="cfa-tab" data-cfa-tab="content">Кейсы и отзывы</button>
          <button type="button" class="cfa-tab" data-cfa-tab="mockups">8 макетов</button>
          <button type="button" class="cfa-tab" data-cfa-tab="store">Витрина визиток</button>
        </div>
        <div class="cfa-body" data-cfa-body></div>
        <div class="cfa-foot">
          <button class="cfa-btn cfa-btn-gold" type="button" data-cfa-save>Сохранить локально</button>
          <button class="cfa-btn cfa-btn-outline" type="button" data-cfa-download>Скачать обновлённый файл data.js (для публикации в интернет)</button>
          <button class="cfa-btn cfa-btn-ghost" type="button" data-cfa-reset>Сбросить локальные</button>
          <span class="cfa-status" data-cfa-status role="status"></span>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    overlay.addEventListener("click", onClick);
    overlay.addEventListener("input", onBindChange);
    overlay.addEventListener("change", onBindChange);
    overlay.addEventListener("submit", onSubmit);
    overlay.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target && e.target.matches && e.target.matches('[data-cfa-login] input[name="password"]')) {
        e.preventDefault();
        onSubmitLogin(e.target.form);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay && !overlay.hidden) closeAdmin();
    });
    return overlay;
  }

  function openAdmin() {
    ensureOverlay();
    overlay.hidden = false;
    if (unlocked || sessionStorage.getItem(SS_UNLOCK) === "1") {
      unlocked = true;
      showPanel();
    } else {
      showLogin();
    }
  }

  function closeAdmin() {
    if (overlay) overlay.hidden = true;
  }

  function showLogin() {
    var login = overlay.querySelector("[data-cfa-login]");
    var modal = overlay.querySelector("[data-cfa-modal]");
    modal.hidden = true;
    login.hidden = false;
    var input = login.querySelector('input[name="password"]');
    var err = login.querySelector("[data-cfa-login-error]");
    input.value = "";
    err.textContent = "";
    setTimeout(function () { input.focus(); }, 30);
  }

  function showPanel() {
    var login = overlay.querySelector("[data-cfa-login]");
    var modal = overlay.querySelector("[data-cfa-modal]");
    login.hidden = true;
    modal.hidden = false;
    renderTab();
  }

  function onSubmitLogin(form) {
    var input = form.querySelector('input[name="password"]');
    var err = overlay.querySelector("[data-cfa-login-error]");
    if (input.value === state.password) {
      unlocked = true;
      sessionStorage.setItem(SS_UNLOCK, "1");
      err.textContent = "";
      showPanel();
    } else {
      err.textContent = "Неверный пароль";
      input.value = "";
      input.focus();
    }
  }

  function setStatus(text, isError) {
    if (!overlay) return;
    var el = overlay.querySelector("[data-cfa-status]");
    if (!el) return;
    el.textContent = text || "";
    el.className = "cfa-status" + (isError ? " is-error" : text ? " is-ok" : "");
  }

  /* ================= events ================= */

  function onClick(e) {
    var t = e.target.closest("[data-act], [data-cfa-tab], [data-cfa-close], [data-cfa-save], [data-cfa-download], [data-cfa-reset]");
    if (e.target === overlay) { closeAdmin(); return; }
    if (!t) return;
    if (t.dataset.cfaTab) { activeTab = t.dataset.cfaTab; renderTab(); return; }
    if (t.hasAttribute("data-cfa-close")) { closeAdmin(); return; }
    if (t.hasAttribute("data-cfa-save")) { saveLocal(); return; }
    if (t.hasAttribute("data-cfa-download")) { downloadDataJs(); return; }
    if (t.hasAttribute("data-cfa-reset")) { resetLocal(); return; }
    switch (t.dataset.act) {
      case "logo-reset":
        state.settings.logo = "";
        renderTab();
        break;
      case "pw-change":
        changePassword();
        break;
      case "promo-add":
        state.promos.push({ id: uid("promo"), title: "Новая акция", text: "", image: "", url: "services.html", active: true });
        renderTab();
        setStatus("Акция добавлена. Заполните текст, загрузите фото-баннер и нажмите «Сохранить локально».", false);
        break;
      case "promo-del":
        state.promos.splice(Number(t.dataset.index), 1);
        renderTab();
        break;
      case "promo-photo-clear":
        if (state.promos[Number(t.dataset.index)]) state.promos[Number(t.dataset.index)].image = "";
        renderTab();
        break;
      case "case-del":
        state.cases = state.cases.filter(function (c) { return c.id !== t.dataset.id; });
        renderTab();
        break;
      case "review-del":
        state.reviews = state.reviews.filter(function (r) { return r.id !== t.dataset.id; });
        renderTab();
        break;
      case "work-del":
        state.works = state.works.filter(function (w) { return w.id !== t.dataset.id; });
        renderTab();
        break;
      case "mp-photo-reset": {
        var f = t.dataset.file;
        if (state.mockups[f]) delete state.mockups[f].photos[t.dataset.src];
        renderTab();
        setStatus("Фото возвращено к исходному. Нажмите «Сохранить локально».", false);
        break;
      }
      case "mp-item-del": {
        var mock = state.mockups[uiMockFile];
        if (mock) mock.items = mock.items.filter(function (it) { return it.id !== t.dataset.id; });
        renderTab();
        break;
      }
      case "store-tpl-del":
        if (state.store.templates.length <= 1) {
          setStatus("В каталоге должен остаться хотя бы один шаблон.", true);
          break;
        }
        state.store.templates.splice(Number(t.dataset.index), 1);
        renderTab();
        setStatus("Шаблон удалён. Нажмите «Сохранить локально», чтобы применить изменения на cards-store.html.", false);
        break;
    }
  }

  function onBindChange(e) {
    var t = e.target;
    if (!t || !t.dataset) return;

    if (t.matches && t.matches('input[type="file"][data-upload]')) {
      handleUpload(t);
      return;
    }
    if (t.hasAttribute("data-mp-file")) {
      var mf = t.dataset.mpFile;
      var key = t.dataset.mpKey;
      var field = t.dataset.mpField;
      if (mf && key && field && state.mockups[mf]) {
        var row = state.mockups[mf].prices[key] || (state.mockups[mf].prices[key] = {});
        row[field] = Math.max(0, Math.round(Number(t.value) || 0));
      }
      return;
    }
    if (t.dataset.bind) {
      var v = t.type === "checkbox" ? t.checked : t.value;
      if (t.dataset.lines) v = String(v || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 4);
      else if (t.dataset.num) v = Math.max(0, Math.round(Number(v) || 0));
      setByPath(state, t.dataset.bind, v);
      if (t.type === "checkbox") {
        var textEl = t.closest(".cfa-switch") && t.closest(".cfa-switch").querySelector(".cfa-switch-text");
        if (textEl) textEl.textContent = t.checked ? "Вкл" : "Выкл";
        var note = t.closest("[data-promo-card]") && t.closest("[data-promo-card]").querySelector(".cfa-promo-state");
        if (note) note.textContent = t.checked ? "Активна — показывается на сайте" : "Выключена — скрыта";
      }
      return;
    }
    if (t.matches && t.matches("[data-cfa-mock-select]")) {
      uiMockFile = t.value;
      renderTab();
    }
  }

  function onSubmit(e) {
    var form = e.target;
    if (!form || !form.dataset || !form.dataset.form) return;
    e.preventDefault();
    var kind = form.dataset.form;
    if (kind === "cfa-login") { onSubmitLogin(form); return; }
    if (kind === "case-add") { handleCaseAdd(form); return; }
    if (kind === "review-add") { handleReviewAdd(form); return; }
    if (kind === "work-add") { handleWorkAdd(form); return; }
    if (kind === "mockup-add") { handleMockupAdd(form); return; }
    if (kind === "store-tpl-add") { handleStoreTplAdd(form); return; }
  }

  function handleUpload(input) {
    var file = input.files && input.files[0];
    if (!file) return;
    var target = (input.dataset.upload || "").split("|");
    setStatus("Сжимаю изображение…", false);
    compressImage(file).then(function (res) {
      if (target[0] === "logo") {
        state.settings.logo = res.dataUrl;
        renderTab();
        setStatus(compressedMsg(res) + " Логотип применён после сохранения.", false);
      } else if (target[0] === "promo") {
        var p = state.promos.find(function (x) { return x.id === target[1]; });
        if (p) p.image = res.dataUrl;
        renderTab();
        setStatus(compressedMsg(res), false);
      } else if (target[0] === "mp-photo") {
        var mf = target[1];
        var src = target.slice(2).join("|");
        if (state.mockups[mf]) state.mockups[mf].photos[src] = res.dataUrl;
        renderTab();
        setStatus(compressedMsg(res), false);
      } else if (target[0] === "store-tpl") {
        var ti = Number(target[1]);
        if (state.store && state.store.templates[ti]) state.store.templates[ti].img = res.dataUrl;
        renderTab();
        setStatus(compressedMsg(res) + " Фото шаблона применено после сохранения.", false);
      } else if (target[0] === "pending") {
        pendingPhotos[target[1]] = res.dataUrl;
        var prev = overlay.querySelector('[data-pending-preview="' + target[1] + '"]');
        if (prev) { prev.src = res.dataUrl; prev.hidden = false; }
        setStatus(compressedMsg(res), false);
      }
    }).catch(function (err) {
      setStatus("Ошибка загрузки фото: " + (err && err.message ? err.message : "неизвестная ошибка"), true);
    }).then(function () {
      try { input.value = ""; } catch (err) { /* noop */ }
    });
  }

  function fv(form, name) {
    var el = form.elements.namedItem(name);
    return el ? String(el.value || "").trim() : "";
  }
  function fc(form, name) {
    var el = form.elements.namedItem(name);
    return !!(el && el.checked);
  }

  function handleCaseAdd(form) {
    var name = fv(form, "name");
    if (!name) { setStatus("Укажите название кейса.", true); return; }
    var metrics = [1, 2, 3].map(function (i) {
      return { value: fv(form, "m" + i + "v"), label: fv(form, "m" + i + "l") };
    }).filter(function (m) { return m.value || m.label; });
    state.cases.push({
      id: uid("case"),
      niche: fv(form, "niche"),
      name: name,
      before: fv(form, "before"),
      after: fv(form, "after"),
      metrics: metrics,
      href: fv(form, "href"),
    });
    form.reset();
    renderTab();
    setStatus("Кейс «" + name + "» добавлен. Нажмите «Сохранить локально», чтобы увидеть его на cases.html.", false);
  }

  function handleReviewAdd(form) {
    var name = fv(form, "name");
    var text = fv(form, "text");
    if (!name || !text) { setStatus("Укажите имя автора и текст отзыва.", true); return; }
    state.reviews.push({
      id: uid("review"),
      name: name,
      role: fv(form, "role"),
      rating: Math.min(5, Math.max(1, Number(fv(form, "rating")) || 5)),
      text: text,
    });
    form.reset();
    renderTab();
    setStatus("Отзыв добавлен. Нажмите «Сохранить локально», чтобы увидеть его на cases.html.", false);
  }

  function handleWorkAdd(form) {
    var image = pendingPhotos["work-photo"];
    if (!image) { setStatus("Выберите фото работы — оно сожмётся автоматически.", true); return; }
    state.works.push({ id: uid("work"), title: fv(form, "title") || "Фото работы", image: image });
    delete pendingPhotos["work-photo"];
    renderTab();
    setStatus("Фото работы добавлено. Нажмите «Сохранить локально».", false);
  }

  function handleMockupAdd(form) {
    var kind = form.dataset.kind;
    var file = uiMockFile;
    var name = fv(form, "name");
    var price = Number(fv(form, "price"));
    if (!name) { setStatus("Укажите название услуги или товара.", true); return; }
    if (!(price > 0)) { setStatus("Укажите цену больше нуля.", true); return; }
    var item = { id: uid("it"), name: name, desc: fv(form, "desc"), text: fv(form, "text"), price: price };
    if (kind === "beauty") item.priceTop = Number(fv(form, "priceTop")) || price;
    if (kind === "home") item.service = fc(form, "service");
    if (kind === "dental") item.from = fc(form, "from");
    if (kind === "shop") item.variants = fv(form, "variants") || "Единый";
    if (kind === "courses") item.schedule = fv(form, "schedule") || "Уточняется";
    if (kind === "travel") item.kind = fv(form, "kind") || "trip";
    if (SCHEMAS[kind].addPhoto && pendingPhotos["mockup-item"]) {
      item.photo = pendingPhotos["mockup-item"];
      delete pendingPhotos["mockup-item"];
    }
    state.mockups[file].items.push(item);
    renderTab();
    setStatus("Позиция «" + name + "» добавлена в макет " + file + ". Нажмите «Сохранить локально», чтобы применить.", false);
  }

  function handleStoreTplAdd(form) {
    var brand = fv(form, "brand");
    if (!brand) { setStatus("Укажите название бренда шаблона.", true); return; }
    var theme = fv(form, "theme") || "beauty";
    if (!STORE_THEMES.some(function (x) { return x.key === theme; })) theme = "beauty";
    var lines = String(fv(form, "features") || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 4);
    var photo = pendingPhotos["store-tpl"];
    state.store.templates.push({
      brand: brand,
      cat: fv(form, "cat") || "Сайт-визитка",
      theme: theme,
      img: photo || fv(form, "img"),
      desc: fv(form, "desc"),
      features: lines.length ? lines : ["Адаптив под смартфоны", "Кнопки WhatsApp и Telegram", "Онлайн-оплата и заявки"],
    });
    delete pendingPhotos["store-tpl"];
    form.reset();
    renderTab();
    setStatus("Шаблон «" + brand + "» добавлен. Нажмите «Сохранить локально», чтобы увидеть его на cards-store.html.", false);
  }

  function changePassword() {
    var body = overlay.querySelector("[data-cfa-body]");
    var cur = body.querySelector('[data-pw="current"]');
    var nw = body.querySelector('[data-pw="new"]');
    var rep = body.querySelector('[data-pw="repeat"]');
    var msg = body.querySelector("[data-pw-msg]");
    if (!cur || !nw || !rep || !msg) return;
    if (cur.value !== state.password) { msg.textContent = "Текущий пароль указан неверно."; msg.style.color = "#ff9a86"; return; }
    if (nw.value.length < 4) { msg.textContent = "Новый пароль — минимум 4 символа."; msg.style.color = "#ff9a86"; return; }
    if (nw.value !== rep.value) { msg.textContent = "Новый пароль и подтверждение не совпадают."; msg.style.color = "#ff9a86"; return; }
    state.password = nw.value;
    cur.value = "";
    nw.value = "";
    rep.value = "";
    msg.textContent = "Пароль изменён. Нажмите «Сохранить локально», чтобы закрепить его.";
    msg.style.color = "#e5c77a";
  }

  /* ================= render tabs ================= */

  function renderTab() {
    if (!overlay) return;
    var body = overlay.querySelector("[data-cfa-body]");
    overlay.querySelectorAll("[data-cfa-tab]").forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.cfaTab === activeTab);
    });
    if (activeTab === "settings") body.innerHTML = settingsHTML();
    else if (activeTab === "promo") body.innerHTML = promoHTML();
    else if (activeTab === "content") body.innerHTML = contentHTML();
    else if (activeTab === "store") body.innerHTML = storeHTML();
    else body.innerHTML = mockupsHTML();
    body.scrollTop = 0;
  }

  function settingsHTML() {
    var s = state.settings;
    var list = demosInfo();
    var logo = s.logo
      ? '<img class="cfa-logo-prev" src="' + esc(s.logo) + '" alt="Логотип студии">'
      : '<span class="cfa-brandmark" aria-hidden="true">&lt;/&gt;</span>';
    return `
    <section class="cfa-card">
      <p class="cfa-h3">Логотип студии</p>
      <div class="cfa-flex">
        <div class="cfa-logo-box">${logo}</div>
        <div class="cfa-col">
          <div class="cfa-actions" style="margin-top:0">
            <label class="cfa-btn cfa-btn-outline cfa-file">Загрузить логотип<input type="file" accept="image/*" data-upload="logo" hidden></label>
            ${s.logo ? '<button type="button" class="cfa-btn cfa-btn-ghost" data-act="logo-reset">Убрать логотип</button>' : ""}
          </div>
          <span class="cfa-hint">PNG, JPG или WebP. Изображение сжимается до 1000 px (качество 0.8). Логотип заменит знак «&lt;/&gt;» в шапке и футере портала.</span>
        </div>
      </div>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Заголовки страниц</p>
      <div class="cfa-grid">
        <label class="cfa-field cfa-span2">Главный заголовок · index.html
          <textarea class="cfa-input" rows="3" data-bind="settings|headings|heroTitle" placeholder="${esc(DEFAULT_HEADINGS.heroTitle)}">${esc(s.headings.heroTitle)}</textarea>
          <span class="cfa-hint">Можно использовать HTML: &lt;em&gt;фрагмент&lt;/em&gt; выделит текст золотом. Пустое поле — исходный заголовок.</span>
        </label>
        <label class="cfa-field cfa-span2">Описание под заголовком · index.html
          <textarea class="cfa-input" rows="2" data-bind="settings|headings|heroText" placeholder="${esc(DEFAULT_HEADINGS.heroText)}">${esc(s.headings.heroText)}</textarea>
        </label>
        <label class="cfa-field">Заголовок блока макетов · index.html
          <input class="cfa-input" type="text" data-bind="settings|headings|demosTitle" placeholder="${esc(DEFAULT_HEADINGS.demosTitle)}" value="${esc(s.headings.demosTitle)}">
        </label>
        <label class="cfa-field">Заголовок каталога · solutions.html
          <input class="cfa-input" type="text" data-bind="settings|headings|solutionsTitle" placeholder="${esc(DEFAULT_HEADINGS.solutionsTitle)}" value="${esc(s.headings.solutionsTitle)}">
        </label>
      </div>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Цены тарифов — отраслевые решения (сом)</p>
      <div class="cfa-grid cfa-grid-3">
        ${list.map(function (d) {
          return '<label class="cfa-field">' + esc(d.name) + '<span class="cfa-sub">' + esc(d.niche) + '</span>' +
            '<input class="cfa-input" type="number" min="0" step="100" inputmode="numeric" data-bind="settings|tariffs|' + esc(d.href) + '" data-num="1" value="' + (Number(s.tariffs[d.href]) || 0) + '"></label>';
        }).join("")}
      </div>
      <span class="cfa-hint">Новые цены обновятся в каталоге «Решения», в карусели на главной и в скачанном data.js.</span>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Контакты</p>
      <div class="cfa-grid">
        <label class="cfa-field">WhatsApp — номер<input class="cfa-input" type="text" data-bind="settings|contacts|whatsappLabel" value="${esc(s.contacts.whatsappLabel)}"></label>
        <label class="cfa-field">WhatsApp — ссылка<input class="cfa-input" type="text" data-bind="settings|contacts|whatsappUrl" value="${esc(s.contacts.whatsappUrl)}"></label>
        <label class="cfa-field">Telegram — ник<input class="cfa-input" type="text" data-bind="settings|contacts|telegram" value="${esc(s.contacts.telegram)}"></label>
        <label class="cfa-field">Telegram — ссылка<input class="cfa-input" type="text" data-bind="settings|contacts|telegramUrl" value="${esc(s.contacts.telegramUrl)}"></label>
        <label class="cfa-field">Instagram — ник<input class="cfa-input" type="text" data-bind="settings|contacts|instagram" value="${esc(s.contacts.instagram)}"></label>
        <label class="cfa-field">Instagram — ссылка<input class="cfa-input" type="text" data-bind="settings|contacts|instagramUrl" value="${esc(s.contacts.instagramUrl)}"></label>
      </div>
      <span class="cfa-hint">Контакты в футере, кнопки «Обсудить проект» и «Написать в WhatsApp» обновятся на всех страницах портала.</span>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Смена пароля</p>
      <div class="cfa-grid cfa-grid-3">
        <label class="cfa-field">Текущий пароль<input class="cfa-input" type="password" autocomplete="off" data-pw="current"></label>
        <label class="cfa-field">Новый пароль<input class="cfa-input" type="password" autocomplete="off" data-pw="new"></label>
        <label class="cfa-field">Повторите новый<input class="cfa-input" type="password" autocomplete="off" data-pw="repeat"></label>
      </div>
      <div class="cfa-actions">
        <button type="button" class="cfa-btn cfa-btn-outline" data-act="pw-change">Изменить пароль</button>
        <span class="cfa-hint" style="margin-top:0" data-pw-msg></span>
      </div>
    </section>`;
  }

  function promoHTML() {
    var list = state.promos || [];
    return `
    <section class="cfa-card">
      <div class="cfa-flex cfa-between">
        <div>
          <p class="cfa-h3 cfa-mb0">Акционный баннер на главной и в макетах</p>
          <span class="cfa-hint">Карточка акции появляется в левом нижнем углу на index.html и всех 8 макетах demo-*.html. Показывается первая активная акция.</span>
        </div>
        <label class="cfa-switch">
          <input type="checkbox" data-bind="bannerEnabled" ${state.bannerEnabled ? "checked" : ""}>
          <span class="cfa-switch-track"></span>
          <span class="cfa-switch-text">${state.bannerEnabled ? "Вкл" : "Выкл"}</span>
        </label>
      </div>
    </section>

    ${list.map(function (p, i) {
      return `
      <section class="cfa-card" data-promo-card>
        <div class="cfa-flex cfa-between">
          <div class="cfa-flex">
            ${p.image ? '<img class="cfa-thumb cfa-thumb-lg" src="' + esc(p.image) + '" alt="Фото-баннер акции">' : '<span class="cfa-thumb cfa-thumb-lg cfa-thumb-empty">Без фото</span>'}
            <div>
              <p class="cfa-h3 cfa-mb0">Акция ${i + 1}</p>
              <span class="cfa-hint cfa-promo-state">${p.active ? "Активна — показывается на сайте" : "Выключена — скрыта"}</span>
            </div>
          </div>
          <div class="cfa-flex">
            <label class="cfa-switch">
              <input type="checkbox" data-bind="promos|${i}|active" ${p.active ? "checked" : ""}>
              <span class="cfa-switch-track"></span>
              <span class="cfa-switch-text">${p.active ? "Вкл" : "Выкл"}</span>
            </label>
            <button type="button" class="cfa-btn cfa-btn-danger" data-act="promo-del" data-index="${i}">Удалить</button>
          </div>
        </div>
        <div class="cfa-grid" style="margin-top:10px">
          <label class="cfa-field">Заголовок<input class="cfa-input" type="text" data-bind="promos|${i}|title" value="${esc(p.title)}"></label>
          <label class="cfa-field">Ссылка кнопки (например, services.html)<input class="cfa-input" type="text" data-bind="promos|${i}|url" value="${esc(p.url)}"></label>
          <label class="cfa-field cfa-span2">Текст акции<textarea class="cfa-input" rows="2" data-bind="promos|${i}|text">${esc(p.text)}</textarea></label>
        </div>
        <div class="cfa-actions">
          <label class="cfa-btn cfa-btn-outline cfa-file">${p.image ? "Заменить фото-баннер" : "Загрузить фото-баннер"}<input type="file" accept="image/*" data-upload="promo|${esc(p.id)}" hidden></label>
          ${p.image ? '<button type="button" class="cfa-btn cfa-btn-ghost" data-act="promo-photo-clear" data-index="' + i + '">Убрать фото</button>' : ""}
        </div>
      </section>`;
    }).join("")}

    <button type="button" class="cfa-btn cfa-btn-gold" data-act="promo-add">+ Добавить новую акцию</button>`;
  }

  function contentHTML() {
    var cases = state.cases || [];
    var reviews = state.reviews || [];
    var works = state.works || [];
    var mockOptions = '<option value="">— без ссылки на макет —</option>' + MOCKUPS.map(function (m) {
      return '<option value="' + m.file + '">' + esc(m.name) + " (" + m.file + ")</option>";
    }).join("");
    return `
    <section class="cfa-card">
      <p class="cfa-h3">Кейсы · добавляются в раздел «Кейсы» на cases.html</p>
      ${cases.length ? '<div class="cfa-act-list">' + cases.map(function (c) {
        return '<div class="cfa-act-row"><div class="cfa-act-info"><strong>' + esc(c.name) + "</strong>" +
          (c.niche ? " · " + esc(c.niche) : "") + (c.href ? " · макет: " + esc(c.href) : "") +
          '<small>' + esc((c.metrics || []).map(function (m) { return m.value + " " + m.label; }).join(" · ") || "Без метрик") + "</small></div>" +
          '<button type="button" class="cfa-btn cfa-btn-danger" data-act="case-del" data-id="' + esc(c.id) + '">Удалить</button></div>';
      }).join("") + "</div>" : '<p class="cfa-hint">Новых кейсов пока нет — шесть базовых разборов остаются на странице.</p>'}
      <form class="cfa-form-block" data-form="case-add">
        <p class="cfa-h3">Новый кейс «Было / Стало / Цифры»</p>
        <div class="cfa-grid">
          <label class="cfa-field">Ниша<input class="cfa-input" type="text" name="niche" placeholder="Например, Цветочная мастерская"></label>
          <label class="cfa-field">Название<input class="cfa-input" type="text" name="name" placeholder="Например, Букет"></label>
          <label class="cfa-field cfa-span2">Было<textarea class="cfa-input" rows="2" name="before" placeholder="Что мешало продажам до запуска"></textarea></label>
          <label class="cfa-field cfa-span2">Стало<textarea class="cfa-input" rows="2" name="after" placeholder="Что изменили на сайте"></textarea></label>
          <label class="cfa-field">Цифра 1<input class="cfa-input" type="text" name="m1v" placeholder="−35%"></label>
          <label class="cfa-field">Подпись 1<input class="cfa-input" type="text" name="m1l" placeholder="потерянных заказов"></label>
          <label class="cfa-field">Цифра 2<input class="cfa-input" type="text" name="m2v" placeholder="+28%"></label>
          <label class="cfa-field">Подпись 2<input class="cfa-input" type="text" name="m2l" placeholder="повторных клиентов"></label>
          <label class="cfa-field">Цифра 3<input class="cfa-input" type="text" name="m3v" placeholder="24/7"></label>
          <label class="cfa-field">Подпись 3<input class="cfa-input" type="text" name="m3l" placeholder="приём заказов онлайн"></label>
          <label class="cfa-field cfa-span2">Ссылка на макет<select class="cfa-select" name="href">${mockOptions}</select></label>
        </div>
        <div class="cfa-actions"><button class="cfa-btn cfa-btn-gold" type="submit">Добавить кейс</button></div>
      </form>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Отзывы клиентов · блок «Отзывы и работы» на cases.html</p>
      ${reviews.length ? '<div class="cfa-act-list">' + reviews.map(function (r) {
        return '<div class="cfa-act-row"><div class="cfa-act-info"><strong>' + esc(r.name) + "</strong>" + (r.role ? " · " + esc(r.role) : "") +
          " · " + "★".repeat(Math.max(1, Math.min(5, Number(r.rating) || 5))) +
          "<small>" + esc(r.text) + "</small></div>" +
          '<button type="button" class="cfa-btn cfa-btn-danger" data-act="review-del" data-id="' + esc(r.id) + '">Удалить</button></div>';
      }).join("") + "</div>" : '<p class="cfa-hint">Отзывов пока нет.</p>'}
      <form class="cfa-form-block" data-form="review-add">
        <p class="cfa-h3">Новый отзыв</p>
        <div class="cfa-grid">
          <label class="cfa-field">Имя автора<input class="cfa-input" type="text" name="name" placeholder="Например, Айгуль К."></label>
          <label class="cfa-field">Ниша, роль или проект<input class="cfa-input" type="text" name="role" placeholder="Домашняя кондитерская"></label>
          <label class="cfa-field">Оценка<select class="cfa-select" name="rating"><option value="5">5 — отлично</option><option value="4">4 — хорошо</option><option value="3">3 — средне</option><option value="2">2 — слабо</option><option value="1">1 — плохо</option></select></label>
          <label class="cfa-field cfa-span2">Текст отзыва<textarea class="cfa-input" rows="2" name="text" placeholder="Что изменилось после запуска"></textarea></label>
        </div>
        <div class="cfa-actions"><button class="cfa-btn cfa-btn-gold" type="submit">Добавить отзыв</button></div>
      </form>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Фото работ · галерея в блоке «Отзывы и работы» на cases.html</p>
      ${works.length ? '<div class="cfa-act-list">' + works.map(function (w) {
        return '<div class="cfa-act-row"><img class="cfa-thumb" src="' + esc(w.image) + '" alt="">' +
          '<div class="cfa-act-info"><strong>' + esc(w.title) + '</strong></div>' +
          '<button type="button" class="cfa-btn cfa-btn-danger" data-act="work-del" data-id="' + esc(w.id) + '">Удалить</button></div>';
      }).join("") + "</div>" : '<p class="cfa-hint">Фото работ пока нет.</p>'}
      <form class="cfa-form-block" data-form="work-add">
        <p class="cfa-h3">Новое фото работы</p>
        <div class="cfa-grid">
          <label class="cfa-field">Подпись<input class="cfa-input" type="text" name="title" placeholder="Например, Торт «Красный бархат»"></label>
          <div class="cfa-field">Файл фото
            <div class="cfa-flex">
              <label class="cfa-btn cfa-btn-outline cfa-file">Загрузить фото<input type="file" accept="image/*" data-upload="pending|work-photo" hidden></label>
              <img class="cfa-thumb cfa-thumb-lg" data-pending-preview="work-photo" alt="" hidden>
            </div>
          </div>
        </div>
        <div class="cfa-actions"><button class="cfa-btn cfa-btn-gold" type="submit">Добавить фото работы</button></div>
      </form>
    </section>`;
  }

  function storeImgUrl(v) {
    v = String(v || "").trim();
    if (!v) return "";
    return /^(https?:|data:|assets\/)/.test(v) ? v : ("https://images.unsplash.com/" + v + "?auto=format&fit=crop&w=200&h=144&q=70");
  }

  function storeThemeLabel(key) {
    var t = STORE_THEMES.find(function (x) { return x.key === key; });
    return t ? t.label : key;
  }

  function storeHTML() {
    var st = state.store;
    function priceInput(label, key, val) {
      return '<label class="cfa-field">' + esc(label) +
        '<input class="cfa-input" type="number" min="0" step="100" inputmode="numeric" data-bind="store|prices|' + key + '" data-num="1" value="' + (Number(val) || 0) + '"></label>';
    }
    var nichesHTML = st.niches.map(function (n, i) {
      var p = "store|niches|" + i + "|";
      var itemsHTML = [0, 1, 2].map(function (k) {
        var it = n.items[k] || ["", ""];
        return '<label class="cfa-field">Услуга ' + (k + 1) + '<input class="cfa-input" type="text" data-bind="' + p + 'items|' + k + '|0" value="' + esc(it[0]) + '"></label>' +
          '<label class="cfa-field">Цена ' + (k + 1) + '<input class="cfa-input" type="text" data-bind="' + p + 'items|' + k + '|1" value="' + esc(it[1]) + '"></label>';
      }).join("");
      return `
        <div class="cfa-store-block">
          <p class="cfa-h3">${esc(storeThemeLabel(n.key))}</p>
          <span class="cfa-hint" style="margin-top:0">Вкладка в первом экране, макет в переключателе ниш и тема в конфигураторе.</span>
          <div class="cfa-grid">
            <label class="cfa-field">Бренд в макете<input class="cfa-input" type="text" data-bind="${p}brand" value="${esc(n.brand)}"></label>
            <label class="cfa-field">Категория / подпись<input class="cfa-input" type="text" data-bind="${p}category" value="${esc(n.category)}"></label>
            <label class="cfa-field cfa-span2">Слоган<textarea class="cfa-input" rows="2" data-bind="${p}tagline">${esc(n.tagline)}</textarea></label>
            <label class="cfa-field">Плашка на обложке<input class="cfa-input" type="text" data-bind="${p}chip" value="${esc(n.chip)}"></label>
            <label class="cfa-field">Заголовок прайса<input class="cfa-input" type="text" data-bind="${p}listTitle" value="${esc(n.listTitle)}"></label>
            ${itemsHTML}
            <label class="cfa-field">Тема — название<input class="cfa-input" type="text" data-bind="${p}themeName" value="${esc(n.themeName)}"></label>
            <label class="cfa-field">Тема — подпись<input class="cfa-input" type="text" data-bind="${p}themeSub" value="${esc(n.themeSub)}"></label>
            <label class="cfa-field">SEO-сниппет — категория<input class="cfa-input" type="text" data-bind="${p}seoCategory" value="${esc(n.seoCategory)}"></label>
            <label class="cfa-field">SEO-сниппет — описание<input class="cfa-input" type="text" data-bind="${p}seoDesc" value="${esc(n.seoDesc)}"></label>
          </div>
        </div>`;
    }).join("");

    var tplHTML = st.templates.map(function (t, i) {
      var p = "store|templates|" + i + "|";
      var isData = /^data:/.test(t.img || "");
      var thumb = t.img
        ? '<img class="cfa-thumb cfa-thumb-lg" src="' + esc(storeImgUrl(t.img)) + '" alt="">'
        : '<span class="cfa-thumb cfa-thumb-lg cfa-thumb-empty">Без фото</span>';
      var opts = STORE_THEMES.map(function (x) {
        return '<option value="' + x.key + '"' + (x.key === t.theme ? " selected" : "") + ">" + esc(x.label) + "</option>";
      }).join("");
      return `
        <div class="cfa-store-block">
          <div class="cfa-store-tpl-head">
            ${thumb}
            <div>
              <p class="cfa-h3 cfa-mb0">Шаблон ${String(i + 1).padStart(2, "0")} · ${esc(t.brand)}</p>
              <small>${esc(t.cat)} · тема «${esc(storeThemeLabel(t.theme))}»${isData ? " · фото загружено" : ""}</small>
            </div>
            <button type="button" class="cfa-btn cfa-btn-danger" data-act="store-tpl-del" data-index="${i}">Удалить</button>
          </div>
          <div class="cfa-grid">
            <label class="cfa-field">Название бренда<input class="cfa-input" type="text" data-bind="${p}brand" value="${esc(t.brand)}"></label>
            <label class="cfa-field">Категория / ниша<input class="cfa-input" type="text" data-bind="${p}cat" value="${esc(t.cat)}"></label>
            <label class="cfa-field">Тема макета<select class="cfa-select" data-bind="${p}theme">${opts}</select></label>
            <label class="cfa-field">Фото — ссылка или ID Unsplash<input class="cfa-input" type="text" data-bind="${p}img" value="${isData ? "" : esc(t.img)}" placeholder="https://… или photo-…"></label>
            <label class="cfa-field cfa-span2">Описание<textarea class="cfa-input" rows="2" data-bind="${p}desc">${esc(t.desc)}</textarea></label>
            <label class="cfa-field cfa-span2">Преимущества — по одному в строке (до 4)<textarea class="cfa-input" rows="3" data-bind="${p}features" data-lines="1">${esc((t.features || []).join("\n"))}</textarea></label>
          </div>
          <div class="cfa-actions">
            <label class="cfa-btn cfa-btn-outline cfa-file">Загрузить фото шаблона<input type="file" accept="image/*" data-upload="store-tpl|${i}" hidden></label>
            ${isData ? '<span class="cfa-hint" style="margin-top:0">Сейчас стоит загруженное фото. Чтобы вернуть ссылку, впишите её в поле «Фото» выше.</span>' : ""}
          </div>
        </div>`;
    }).join("");

    var addThemeOpts = STORE_THEMES.map(function (x) {
      return '<option value="' + x.key + '">' + esc(x.label) + "</option>";
    }).join("");

    return `
    <section class="cfa-card">
      <p class="cfa-h3">Цены витрины визиток · cards-store.html (сом)</p>
      <div class="cfa-grid cfa-grid-3">
        ${priceInput("База — старт визитки", "base", st.prices.base)}
        ${priceInput("Онлайн-оплата · опция", "pay", st.prices.pay)}
        ${priceInput("SEO · опция", "seo", st.prices.seo)}
        ${priceInput("Сопровождение · сом/мес", "support", st.prices.support)}
      </div>
      <span class="cfa-hint">Цены обновятся на первом экране, в конфигураторе, карточках карусели, модальном окне и тексте заявки в WhatsApp.</span>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Контент ниш · переключатель в первом экране и конфигуратор</p>
      <span class="cfa-hint" style="margin-top:0">Меняются бренд, подписи, слоган, три услуги с ценами, название темы и SEO-сниппет. Фото, палитра и иконки ниш сохраняются.</span>
      ${nichesHTML}
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Карточки шаблонов · карусель «Готовые визитки»</p>
      <span class="cfa-hint" style="margin-top:0">Шаблоны можно править, удалять и добавлять новые. Фото сжимается через Canvas до 1000 px (JPEG, качество 0.8).</span>
      ${tplHTML}
      <form class="cfa-form-block" data-form="store-tpl-add">
        <p class="cfa-h3">Новый шаблон визитки</p>
        <div class="cfa-grid">
          <label class="cfa-field">Название бренда<input class="cfa-input" type="text" name="brand" required placeholder="Например, BROW BAR"></label>
          <label class="cfa-field">Категория / ниша<input class="cfa-input" type="text" name="cat" placeholder="Например, Бьюти-студия"></label>
          <label class="cfa-field">Тема макета<select class="cfa-select" name="theme">${addThemeOpts}</select></label>
          <label class="cfa-field">Фото — ссылка или ID Unsplash<input class="cfa-input" type="text" name="img" placeholder="Можно загрузить файл ниже"></label>
          <label class="cfa-field cfa-span2">Описание<textarea class="cfa-input" rows="2" name="desc" placeholder="Коротко о том, для кого шаблон"></textarea></label>
          <label class="cfa-field cfa-span2">Преимущества — по одному в строке (до 4)<textarea class="cfa-input" rows="3" name="features" placeholder="Готовая структура студии&#10;Прайс и онлайн-запись&#10;Заявка в WhatsApp"></textarea></label>
        </div>
        <div class="cfa-actions">
          <label class="cfa-btn cfa-btn-outline cfa-file">Фото шаблона (необязательно)<input type="file" accept="image/*" data-upload="pending|store-tpl" hidden></label>
          <img class="cfa-thumb cfa-thumb-lg" data-pending-preview="store-tpl" alt="" hidden>
        </div>
        <div class="cfa-actions"><button class="cfa-btn cfa-btn-gold" type="submit">+ Добавить шаблон</button></div>
      </form>
    </section>`;
  }

  function fieldControl(f) {
    var req = f.required ? " required" : "";
    if (f.type === "checkbox") {
      return '<label class="cfa-check"><input type="checkbox" name="' + f.name + '"><span>' + esc(f.label) + "</span></label>";
    }
    if (f.type === "select") {
      return '<label class="cfa-field">' + esc(f.label) + '<select class="cfa-select" name="' + f.name + '">' +
        (f.options || []).map(function (o) { return '<option value="' + esc(o.value) + '">' + esc(o.label) + "</option>"; }).join("") +
        "</select></label>";
    }
    if (f.type === "textarea") {
      return '<label class="cfa-field cfa-span2">' + esc(f.label) + '<textarea class="cfa-input" rows="2" name="' + f.name + '" placeholder="' + esc(f.placeholder || "") + '"></textarea></label>';
    }
    return '<label class="cfa-field">' + esc(f.label) +
      '<input class="cfa-input" type="' + f.type + '" name="' + f.name + '"' + req +
      (f.type === "number" ? ' min="0" step="10" inputmode="numeric"' : "") +
      ' placeholder="' + esc(f.placeholder || "") + '"></label>';
  }

  function mockupsHTML() {
    if (!uiMockFile || !MOCKUP_BY_FILE[uiMockFile]) {
      uiMockFile = isDemoFile(currentFile()) ? currentFile() : MOCKUPS[0].file;
    }
    var meta = MOCKUP_BY_FILE[uiMockFile];
    var schema = SCHEMAS[meta.kind];
    var mock = state.mockups[uiMockFile] || { photos: {}, prices: {}, items: [] };
    return `
    <section class="cfa-card">
      <label class="cfa-field">Выберите макет ниши
        <select class="cfa-select" data-cfa-mock-select>
          ${MOCKUPS.map(function (m) { return '<option value="' + m.file + '"' + (m.file === uiMockFile ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("")}
        </select>
      </label>
      <span class="cfa-hint">Редактируется файл ${esc(uiMockFile)}. Меняются только фото, цены и новые позиции — индивидуальный дизайн каждого макета сохраняется.</span>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Фотографии макета</p>
      ${schema.photos.map(function (ph) {
        var stored = mock.photos[ph.src];
        return '<div class="cfa-photo-row">' +
          '<img class="cfa-thumb cfa-thumb-lg" src="' + esc(stored || ph.src) + '" alt="">' +
          '<div class="cfa-photo-meta"><strong>' + esc(ph.label) + "</strong><small>" + esc(ph.src) + "</small>" +
          (stored ? '<small class="cfa-badge">Фото заменено</small>' : "") + "</div>" +
          '<div class="cfa-actions">' +
          '<label class="cfa-btn cfa-btn-outline cfa-file">Заменить<input type="file" accept="image/*" data-upload="mp-photo|' + esc(uiMockFile) + "|" + esc(ph.src) + '" hidden></label>' +
          (stored ? '<button type="button" class="cfa-btn cfa-btn-ghost" data-act="mp-photo-reset" data-file="' + esc(uiMockFile) + '" data-src="' + esc(ph.src) + '">Сброс</button>' : "") +
          "</div></div>";
      }).join("")}
      <span class="cfa-hint">Фото с телефона сжимается через Canvas до 1000 px по длинной стороне (JPEG, качество 0.8).</span>
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">Цены и позиции макета</p>
      ${schema.prices.map(function (row) {
        var cur = mock.prices[row.key] || {};
        return '<div class="cfa-price-row"><span class="cfa-price-label">' + esc(row.label) + '</span><div class="cfa-price-fields">' +
          row.fields.map(function (f) {
            var v = cur[f.id] != null && cur[f.id] !== "" && isFinite(Number(cur[f.id])) ? Number(cur[f.id]) : f.def;
            return '<label class="cfa-field cfa-field-inline">' + esc(f.label) + ', сом' +
              '<input class="cfa-input" type="number" min="0" step="10" inputmode="numeric" value="' + v + '" data-mp-file="' + esc(uiMockFile) + '" data-mp-key="' + esc(row.key) + '" data-mp-field="' + f.id + '"></label>';
          }).join("") + "</div></div>";
      }).join("")}
    </section>

    <section class="cfa-card">
      <p class="cfa-h3">+ Добавить услугу/товар</p>
      <span class="cfa-hint" style="margin:0 0 10px">${esc(schema.addHint)}</span>
      <form class="cfa-form" data-form="mockup-add" data-kind="${meta.kind}">
        <div class="cfa-grid">
          ${schema.addFields.map(fieldControl).join("")}
        </div>
        ${schema.addPhoto ? '<div class="cfa-actions"><label class="cfa-btn cfa-btn-outline cfa-file">Фото позиции (необязательно)<input type="file" accept="image/*" data-upload="pending|mockup-item" hidden></label><img class="cfa-thumb cfa-thumb-lg" data-pending-preview="mockup-item" alt="" hidden></div>' : ""}
        <div class="cfa-actions"><button class="cfa-btn cfa-btn-gold" type="submit">+ Добавить услугу/товар</button></div>
      </form>
      ${(mock.items || []).length ? '<div class="cfa-added-list">' + mock.items.map(function (it) {
        return '<div class="cfa-item-row"><span><strong>' + esc(it.name) + "</strong> — " + esc(fmtSom(it.price)) +
          (it.priceTop ? " / " + esc(fmtSom(it.priceTop)) : "") + "</span>" +
          '<button type="button" class="cfa-btn cfa-btn-danger" data-act="mp-item-del" data-id="' + esc(it.id) + '">Удалить</button></div>';
      }).join("") + "</div>" : ""}
    </section>`;
  }

  /* ================= save / reset / download ================= */

  function saveLocal() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (err) {
      setStatus("Не хватает места в локальном хранилище браузера (~5 МБ). Удалите часть фото или скачайте data.js и опубликуйте его на хостинге.", true);
      return;
    }
    hasLocal = true;
    applyPage();
    setStatus("Сохранено локально — изменения применены в браузере.", false);
    if (isDemoPage()) {
      sessionStorage.setItem(SS_REOPEN, "1");
      setTimeout(function () { location.reload(); }, 350);
    }
  }

  function resetLocal() {
    if (!window.confirm("Удалить локальные правки и вернуться к исходным данным?")) return;
    try { localStorage.removeItem(LS_KEY); } catch (e) { /* noop */ }
    hasLocal = false;
    sessionStorage.removeItem(SS_REOPEN);
    state = normalize(published || null);
    applyPage();
    renderTab();
    setStatus("Локальные правки сброшены.", false);
    if (isDemoPage()) setTimeout(function () { location.reload(); }, 250);
  }

  function publishPayload() {
    var copy = clone(state);
    copy.v = 1;
    copy.updatedAt = new Date().toISOString();
    return copy;
  }

  function buildDataJs() {
    var live = getLiveDemos();
    var baseDemos = (live && live.length ? clone(live) : clone(FALLBACK_DEMOS)).map(function (d) {
      var t = Number(state.settings.tariffs[d.href]);
      if (isFinite(t) && t > 0) d.price = t;
      return d;
    });
    function fnSource(name) {
      var fn = window[name];
      if (typeof fn !== "function") throw new Error("Не найдена функция " + name + "() из data.js — обновите страницу с data.js и повторите.");
      return fn.toString();
    }
    var out = [];
    out.push('"use strict";');
    out.push("");
    out.push("/* ===== Файл data.js обновлён CMS-админкой CODE & FLOW · " + new Date().toISOString() + " ===== */");
    out.push("");
    out.push("const paymentMethods = " + JSON.stringify(DEFAULT_PAYMENTS) + ";");
    out.push("");
    out.push("const demos = " + JSON.stringify(baseDemos, null, 2) + ";");
    out.push("");
    out.push("const catalogCategories = " + JSON.stringify(DEFAULT_CATEGORIES) + ";");
    out.push("");
    out.push('const somFormat = new Intl.NumberFormat("ru-KG");');
    out.push("");
    out.push(fnSource("demoCard"));
    out.push("");
    out.push(fnSource("initMenu"));
    out.push("");
    out.push(fnSource("initCarousel"));
    out.push("");
    out.push(fnSource("initCatalog"));
    out.push("");
    out.push(fnSource("initDemoPreview"));
    out.push("");
    out.push(fnSource("initContactModal"));
    out.push("");
    out.push(fnSource("initCalculator"));
    out.push("");
    out.push("initMenu();");
    out.push("initCarousel();");
    out.push("initCatalog();");
    out.push("initDemoPreview();");
    out.push("initContactModal();");
    out.push("initCalculator();");
    out.push("");
    out.push(fnSource("loadIcons"));
    out.push("");
    out.push("if (window.lucide) {");
    out.push("  loadIcons();");
    out.push("} else {");
    out.push('  document.querySelector("[data-lucide-script]")?.addEventListener("load", loadIcons, { once: true });');
    out.push("}");
    out.push("");
    out.push("/* ===== Данные CMS-админки: настройки, акции, кейсы, отзывы, правки макетов и фото ===== */");
    out.push("window.CF_ADMIN_DATA = " + safeJson(publishPayload()) + ";");
    out.push('if (window.CFAdmin && typeof window.CFAdmin.hydrate === "function") {');
    out.push("  window.CFAdmin.hydrate(window.CF_ADMIN_DATA);");
    out.push("}");
    out.push("");
    return out.join("\n");
  }

  function downloadDataJs() {
    try {
      var text = buildDataJs();
      var blob = new Blob([text], { type: "text/javascript;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      setStatus("Файл data.js сформирован и скачан. Загрузите его на хостинг вместо старого data.js — фото, акции и цены появятся у всех посетителей.", false);
    } catch (err) {
      setStatus("Не удалось сформировать data.js: " + (err && err.message ? err.message : "ошибка"), true);
    }
  }

  /* ================= apply: settings & general ================= */

  function applyPage() {
    applyBranding();
    applyHeadings();
    applyTariffs();
    applyContacts();
    applyCases();
    applyReviews();
    applyStore();
    renderBanner();
  }

  function applyBranding() {
    var logo = state.settings.logo;
    document.querySelectorAll(".brand-mark").forEach(function (mark) {
      var img = mark.querySelector("img.cfa-logo");
      if (logo) {
        if (!img) {
          mark.textContent = "";
          img = document.createElement("img");
          img.className = "cfa-logo";
          img.alt = "";
          mark.appendChild(img);
        }
        if (img.getAttribute("src") !== logo) img.src = logo;
      } else if (img) {
        mark.textContent = "</>";
      }
    });
  }

  function applyHeadings() {
    var h = state.settings.headings || {};
    var file = currentFile();
    if (file === "" || file === "index.html") {
      var h1 = document.querySelector(".hero h1");
      if (h1 && h.heroTitle && String(h.heroTitle).trim()) h1.innerHTML = h.heroTitle;
      var desc = document.querySelector(".hero-description");
      if (desc && h.heroText && String(h.heroText).trim()) desc.textContent = h.heroText;
      var dt = document.getElementById("demos-title");
      if (dt && h.demosTitle && String(h.demosTitle).trim()) dt.textContent = h.demosTitle;
    }
    if (file === "solutions.html") {
      var sh1 = document.querySelector(".catalog-hero h1");
      if (sh1 && h.solutionsTitle && String(h.solutionsTitle).trim()) sh1.innerHTML = h.solutionsTitle;
    }
  }

  function applyTariffs() {
    var tariffs = state.settings.tariffs || {};
    document.querySelectorAll(".demo-card").forEach(function (card) {
      var link = card.querySelector(".demo-link");
      var price = card.querySelector(".demo-price");
      if (!link || !price) return;
      var href = (link.getAttribute("href") || "").split("#")[0].split("/").pop();
      var val = Number(tariffs[href]);
      if (isFinite(val) && val > 0) price.textContent = "от " + fmtNum(val) + " сом";
    });
  }

  function applyContacts() {
    var c = state.settings.contacts || {};
    document.querySelectorAll(".footer-contacts a").forEach(function (a) {
      var small = a.querySelector("small");
      if (!small) return;
      var key = small.textContent.trim().toLowerCase();
      var label = null;
      var url = null;
      if (key.indexOf("whatsapp") !== -1) { label = c.whatsappLabel; url = c.whatsappUrl; }
      else if (key.indexOf("telegram") !== -1) { label = c.telegram; url = c.telegramUrl; }
      else if (key.indexOf("instagram") !== -1) { label = c.instagram; url = c.instagramUrl; }
      if (url) a.setAttribute("href", url);
      if (label != null) {
        var node = small.nextSibling;
        if (node && node.nodeType === 3) node.nodeValue = String(label);
        else small.parentNode.insertBefore(document.createTextNode(String(label)), small.nextSibling);
      }
    });
    document.querySelectorAll("a").forEach(function (a) {
      if (a.closest(".footer-contacts") || a.closest(".msgr-modal") || a.hasAttribute("data-direct")) return;
      var href = a.getAttribute("href") || "";
      if (href.indexOf("https://wa.me/") === 0 && href.indexOf("?") === -1 && c.whatsappUrl) a.setAttribute("href", c.whatsappUrl);
      else if ((href.indexOf("https://t.me/") === 0 || href === "https://t.me") && c.telegramUrl) a.setAttribute("href", c.telegramUrl);
      else if ((href.indexOf("https://instagram.com/") === 0 || href === "https://instagram.com") && c.instagramUrl) a.setAttribute("href", c.instagramUrl);
      else if (href === "https://whatsapp.com" && c.whatsappUrl) a.setAttribute("href", c.whatsappUrl);
    });
  }

  /* ================= apply: store (cards-store.html) ================= */

  function applyStore() {
    if (currentFile() !== "cards-store.html") return;
    if (!window.CFStore || typeof window.CFStore.apply !== "function") return;
    try { window.CFStore.apply(clone(state.store)); } catch (e) { /* noop */ }
  }

  /* ================= apply: cases & reviews on cases.html ================= */

  function applyCases() {
    if (currentFile() !== "cases.html") return;
    var grid = document.querySelector("#cases .case-grid");
    if (!grid) return;
    grid.querySelectorAll("[data-cfa-case]").forEach(function (n) { n.remove(); });
    var tpl = grid.querySelector(".case-card");
    if (!tpl) return;
    (state.cases || []).forEach(function (c) {
      var node = tpl.cloneNode(true);
      node.setAttribute("data-cfa-case", c.id);
      var niche = node.querySelector(".case-niche");
      if (niche) niche.textContent = c.niche || "";
      var h3 = node.querySelector("h3");
      if (h3) h3.textContent = c.name || "";
      var link = node.querySelector(".demo-link");
      if (link) {
        if (c.href) {
          link.setAttribute("href", c.href);
          link.setAttribute("aria-label", "Открыть макет " + c.name);
        } else {
          link.remove();
        }
      }
      var before = node.querySelector(".case-before p");
      if (before) before.textContent = c.before || "";
      var after = node.querySelector(".case-after p");
      if (after) after.textContent = c.after || "";
      var lis = node.querySelectorAll(".case-metrics li");
      (c.metrics || []).slice(0, 3).forEach(function (m, i) {
        if (!lis[i]) return;
        var strong = lis[i].querySelector("strong");
        var span = lis[i].querySelector("span");
        if (strong) strong.textContent = m.value || "—";
        if (span) span.textContent = m.label || "";
      });
      grid.appendChild(node);
    });
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  }

  function stars(rating) {
    var r = Math.max(1, Math.min(5, Number(rating) || 5));
    return "★".repeat(r) + "☆".repeat(5 - r);
  }

  function applyReviews() {
    if (currentFile() !== "cases.html") return;
    var main = document.querySelector("main");
    if (!main) return;
    var old = document.getElementById("cfa-reviews");
    if (old) old.remove();
    var reviews = state.reviews || [];
    var works = state.works || [];
    if (!reviews.length && !works.length) return;
    var cta = main.querySelector(".catalog-contact");
    var sec = document.createElement("section");
    sec.className = "section-block";
    sec.id = "cfa-reviews";
    sec.setAttribute("aria-labelledby", "cfa-reviews-title");
    var html = '<div class="shell">' +
      '<div class="section-head"><p class="eyebrow"><span></span> Контент студии</p>' +
      '<h2 id="cfa-reviews-title">Отзывы и <em>работы</em></h2>' +
      '<p>Живая лента пополняется из админ-панели: новые отзывы и фото работ появляются здесь сразу после сохранения.</p></div>';
    if (reviews.length) {
      html += '<div class="cfa-reviews-grid">' + reviews.map(function (r) {
        return '<article class="cfa-review"><p class="cfa-review-stars" aria-label="Оценка ' + (Number(r.rating) || 5) + ' из 5">' + stars(r.rating) + "</p>" +
          '<p class="cfa-review-text">' + esc(r.text) + "</p>" +
          '<div><p class="cfa-review-name">' + esc(r.name) + "</p>" + (r.role ? '<p class="cfa-review-role">' + esc(r.role) + "</p>" : "") + "</div></article>";
      }).join("") + "</div>";
    }
    if (works.length) {
      html += '<h3 class="cfa-subhead">Фото работ</h3><div class="cfa-works-grid">' + works.map(function (w) {
        return '<figure class="cfa-work"><img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy" decoding="async"><figcaption>' + esc(w.title) + "</figcaption></figure>";
      }).join("") + "</div>";
    }
    html += "</div>";
    sec.innerHTML = html;
    if (cta && cta.parentNode === main) main.insertBefore(sec, cta);
    else main.appendChild(sec);
  }

  /* ================= apply: promo banner ================= */

  function renderBanner() {
    var old = document.getElementById("cfa-promo-banner");
    if (old) old.remove();
    if (!state.bannerEnabled) return;
    if (!(isIndex() || isDemoPage())) return;
    try { if (sessionStorage.getItem(SS_BANNER) === "1") return; } catch (e) { /* noop */ }
    var promo = (state.promos || []).find(function (p) {
      return p.active && (p.title || p.text || p.image);
    });
    if (!promo) return;
    var el = document.createElement("aside");
    el.id = "cfa-promo-banner";
    el.className = "cfa-promo";
    el.setAttribute("role", "complementary");
    el.setAttribute("aria-label", "Акционное предложение");
    el.innerHTML =
      (promo.image ? '<img class="cfa-promo-img" src="' + esc(promo.image) + '" alt="">' : "") +
      '<div class="cfa-promo-body">' +
      '<button type="button" class="cfa-promo-close" data-cfa-promo-close aria-label="Закрыть баннер">×</button>' +
      (promo.title ? '<p class="cfa-promo-title">' + esc(promo.title) + "</p>" : "") +
      (promo.text ? '<p class="cfa-promo-text">' + esc(promo.text) + "</p>" : "") +
      (promo.url ? '<a class="cfa-promo-link" href="' + esc(promo.url) + '">Подробнее</a>' : "") +
      "</div>";
    el.querySelector("[data-cfa-promo-close]").addEventListener("click", function () {
      try { sessionStorage.setItem(SS_BANNER, "1"); } catch (e) { /* noop */ }
      el.remove();
    });
    document.body.appendChild(el);
  }

  /* ================= apply: mockups ================= */

  function mockOf(file) {
    return state.mockups[file] || (state.mockups[file] = { photos: {}, prices: {}, items: [] });
  }

  function priceOf(file, key, field, def) {
    var m = state.mockups[file];
    var row = m && m.prices && m.prices[key];
    if (row && row[field] != null && row[field] !== "" && isFinite(Number(row[field]))) return Number(row[field]);
    return def;
  }

  function itemsOf(file) {
    var m = state.mockups[file];
    return m && Array.isArray(m.items) ? m.items : [];
  }

  function applyPhotos(file, mock) {
    var photos = mock.photos || {};
    Object.keys(photos).forEach(function (src) {
      var data = photos[src];
      if (!data) return;
      document.querySelectorAll("img").forEach(function (img) {
        if (img.getAttribute("src") === src) img.src = data;
      });
    });
  }

  function optionExists(sel, text) {
    return Array.prototype.some.call(sel.options, function (o) { return o.textContent.trim() === text; });
  }

  function hasMark(id) { return !!document.querySelector('[data-cfa-item="' + id + '"]'); }

  var APPLIERS = {
    beauty: function (file, mock) {
      var tbody = document.querySelector("#price .d-table tbody");
      if (!tbody) return;
      tbody.querySelectorAll("tr").forEach(function (tr) {
        if (tr.hasAttribute("data-cfa-item")) return;
        var name = tr.querySelector("th") ? tr.querySelector("th").textContent.trim() : "";
        var row = SCHEMAS.beauty.prices.find(function (r) { return r.key === name; });
        var td = tr.querySelector("td[data-master]");
        if (!row || !td || row.key === "__advance") return;
        var master = priceOf(file, row.key, "master", row.fields[0].def);
        var top = priceOf(file, row.key, "top", row.fields[1].def);
        td.dataset.master = String(master);
        td.dataset.top = String(top);
        td.textContent = fmtSom(master);
      });
      var adv = priceOf(file, "__advance", "value", 500);
      var payBtn = document.querySelector("#booking [data-payment]");
      if (payBtn) {
        payBtn.dataset.payment = String(adv);
        payBtn.innerHTML = "Предоплата · " + fmtSom(adv) + ' <i data-lucide="qr-code" aria-hidden="true"></i>';
      }
      var hint = document.querySelector("#booking .d-form .d-muted");
      if (hint) hint.textContent = "Предоплата для брони в макете — " + fmtSom(adv) + ".";
      var sel = document.querySelector('#booking select[name="item"]');
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var tr = document.createElement("tr");
        tr.setAttribute("data-cfa-item", it.id);
        var th = document.createElement("th");
        th.scope = "row";
        th.textContent = it.name;
        var dur = document.createElement("td");
        dur.textContent = it.desc || "60 мин";
        var td = document.createElement("td");
        td.dataset.master = String(it.price);
        td.dataset.top = String(it.priceTop || it.price);
        td.textContent = fmtSom(it.price);
        tr.append(th, dur, td);
        tbody.appendChild(tr);
        if (sel && !optionExists(sel, it.name)) {
          var o = document.createElement("option");
          o.textContent = it.name;
          sel.appendChild(o);
        }
      });
    },

    home: function (file, mock) {
      document.querySelectorAll("#sweets .d-card-grid .home-card").forEach(function (card) {
        if (card.hasAttribute("data-cfa-item")) return;
        var name = card.querySelector("h3") ? card.querySelector("h3").textContent.trim() : "";
        var row = SCHEMAS.home.prices.find(function (r) { return r.key === name; });
        if (!row) return;
        var st = card.querySelector(".d-card-line strong");
        if (st) st.textContent = fmtSom(priceOf(file, row.key, "value", row.fields[0].def));
      });
      var lesson = document.querySelector(".home-lesson");
      if (lesson) {
        var lp = priceOf(file, "Мастер-класс по капкейкам", "value", 2600);
        var lst = lesson.querySelector("strong");
        if (lst) lst.textContent = fmtSom(lp) + " · до 4 участников";
      }
      var sel = document.querySelector('#order select[name="item"]');
      if (!sel) return;
      Array.prototype.forEach.call(sel.options, function (opt) {
        if (opt.hasAttribute("data-cfa-item")) return;
        var row = SCHEMAS.home.prices.find(function (r) { return r.key === opt.textContent.trim(); });
        if (row) opt.dataset.price = String(priceOf(file, row.key, "value", row.fields[0].def));
      });
      var grid = document.querySelector("#sweets .d-card-grid");
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var o = document.createElement("option");
        o.textContent = it.name;
        o.dataset.price = String(it.price);
        if (it.service) o.dataset.service = "";
        o.setAttribute("data-cfa-item", it.id);
        sel.appendChild(o);
        if (!grid) return;
        var tpl = grid.querySelector(".home-card:not([data-cfa-item])");
        if (!tpl) return;
        var card = tpl.cloneNode(true);
        card.setAttribute("data-cfa-item", it.id);
        var img = card.querySelector("img");
        if (img) {
          if (it.photo) img.src = it.photo;
          img.alt = it.name;
        }
        var muted = card.querySelector(".d-muted");
        if (muted) muted.textContent = it.desc || "Домашняя выпечка";
        card.querySelector("h3").textContent = it.name;
        card.querySelector(".d-card-line strong").textContent = fmtSom(it.price);
        var pick = card.querySelector("[data-pick]");
        if (pick) pick.setAttribute("data-pick", it.name);
        grid.appendChild(card);
      });
    },

    dental: function (file, mock) {
      var tbody = document.querySelector("#price .d-table tbody");
      if (!tbody) return;
      tbody.querySelectorAll("tr").forEach(function (tr) {
        if (tr.hasAttribute("data-cfa-item")) return;
        var name = tr.querySelector("th") ? tr.querySelector("th").textContent.trim() : "";
        var row = SCHEMAS.dental.prices.find(function (r) { return r.key === name; });
        if (!row) return;
        var td = tr.children[1];
        if (!td) return;
        td.textContent = (row.from ? "от " : "") + fmtSom(priceOf(file, row.key, "value", row.fields[0].def));
      });
      var strip = document.querySelector(".dental-strip strong");
      if (strip) strip.textContent = "От " + fmtSom(priceOf(file, "Первичная консультация", "value", 800));
      var sel = document.querySelector('#booking select[name="item"]');
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var tr = document.createElement("tr");
        tr.setAttribute("data-cfa-item", it.id);
        var th = document.createElement("th");
        th.scope = "row";
        th.textContent = it.name;
        var td = document.createElement("td");
        td.textContent = (it.from ? "от " : "") + fmtSom(it.price);
        tr.append(th, td);
        tbody.appendChild(tr);
        if (sel && !optionExists(sel, it.name)) {
          var o = document.createElement("option");
          o.textContent = it.name;
          sel.appendChild(o);
        }
      });
    },

    shop: function (file, mock) {
      document.querySelectorAll(".shop-products [data-product]").forEach(function (card) {
        if (card.hasAttribute("data-cfa-item")) return;
        var row = SCHEMAS.shop.prices.find(function (r) { return r.key === card.dataset.name; });
        if (!row) return;
        var v = priceOf(file, row.key, "value", row.fields[0].def);
        card.dataset.price = String(v);
        var st = card.querySelector(".d-card-body > strong");
        if (st) st.textContent = fmtSom(v);
      });
      var wrap = document.querySelector(".shop-products");
      if (!wrap) return;
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var tpl = wrap.querySelector(".product-card:not([data-cfa-item])");
        if (!tpl) return;
        var card = tpl.cloneNode(true);
        card.setAttribute("data-cfa-item", it.id);
        card.dataset.name = it.name;
        card.dataset.price = String(it.price);
        var img = card.querySelector("img");
        if (img) {
          if (it.photo) img.src = it.photo;
          img.alt = it.name;
        }
        var body = card.querySelector(".d-card-body");
        var muted = body.querySelector(".d-muted");
        if (muted) muted.textContent = it.desc || "Новинка";
        body.querySelector("h3").textContent = it.name;
        body.querySelector("strong").textContent = fmtSom(it.price);
        var sel = card.querySelector('select[name="variant"]');
        if (sel) {
          var variants = String(it.variants || "Единый").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (!variants.length) variants = ["Единый"];
          sel.innerHTML = "";
          variants.forEach(function (v) {
            var o = document.createElement("option");
            o.textContent = v;
            sel.appendChild(o);
          });
        }
        wrap.appendChild(card);
      });
    },

    courses: function (file, mock) {
      document.querySelectorAll(".course-list .course-row").forEach(function (rowEl) {
        if (rowEl.hasAttribute("data-cfa-item")) return;
        var h3 = rowEl.querySelector("h3");
        var name = h3 ? h3.textContent.trim() : "";
        var row = SCHEMAS.courses.prices.find(function (r) { return r.key === name; });
        if (!row) return;
        var st = rowEl.querySelector(".course-row-action strong");
        if (st) st.textContent = fmtSom(priceOf(file, row.key, "value", row.fields[0].def));
      });
      var list = document.querySelector(".course-list");
      if (!list) return;
      var sel = document.querySelector('#enroll select[name="item"]');
      var tbody = document.querySelector("[data-schedule] tbody");
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var tpl = list.querySelector(".course-row:not([data-cfa-item])");
        if (!tpl) return;
        var rowEl = tpl.cloneNode(true);
        rowEl.setAttribute("data-cfa-item", it.id);
        var info = rowEl.children[0];
        var kicker = info.querySelector(".d-kicker");
        if (kicker) kicker.textContent = it.desc || "";
        info.querySelector("h3").textContent = it.name;
        var ps = info.querySelectorAll("p");
        var lastP = ps[ps.length - 1];
        if (lastP && !lastP.classList.contains("d-kicker")) lastP.textContent = it.text || "";
        rowEl.querySelector(".course-row-action strong").textContent = fmtSom(it.price);
        var pick = rowEl.querySelector("[data-pick]");
        if (pick) pick.setAttribute("data-pick", it.name);
        list.appendChild(rowEl);
        if (sel && !optionExists(sel, it.name)) {
          var o = document.createElement("option");
          o.textContent = it.name;
          sel.appendChild(o);
        }
        if (tbody) {
          var tr = document.createElement("tr");
          var th = document.createElement("th");
          th.scope = "row";
          th.textContent = it.name;
          var td = document.createElement("td");
          td.textContent = it.schedule || "Уточняется";
          tr.append(th, td);
          tbody.appendChild(tr);
        }
      });
    },

    build: function (file, mock) {
      var sel = document.querySelector('select[name="kind"]');
      if (!sel) return;
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.hasAttribute("data-cfa-item")) return;
        var row = SCHEMAS.build.prices.find(function (r) { return r.key === o.textContent.trim(); });
        if (row) o.value = String(priceOf(file, row.key, "value", row.fields[0].def));
      });
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var o = document.createElement("option");
        o.value = String(it.price);
        o.textContent = it.name;
        o.setAttribute("data-cfa-item", it.id);
        sel.appendChild(o);
      });
    },

    travel: function (file, mock) {
      var suffix = { trip: " / чел.", car: " / сутки", service: "" };
      document.querySelectorAll(".travel-grid .travel-card").forEach(function (card) {
        if (card.hasAttribute("data-cfa-item")) return;
        var h3 = card.querySelector("h3");
        var name = h3 ? h3.textContent.trim() : "";
        var row = SCHEMAS.travel.prices.find(function (r) { return r.key === name; });
        if (!row) return;
        var st = card.querySelector(".d-card-line strong");
        if (st) st.textContent = fmtSom(priceOf(file, row.key, "value", row.fields[0].def)) + (suffix[row.kind] || "");
      });
      var sel = document.querySelector('#reserve select[name="item"]');
      if (sel) {
        Array.prototype.forEach.call(sel.options, function (o) {
          if (o.hasAttribute("data-cfa-item")) return;
          var row = SCHEMAS.travel.prices.find(function (r) { return r.key === o.textContent.trim(); });
          if (row) o.dataset.price = String(priceOf(file, row.key, "value", row.fields[0].def));
        });
      }
      var grid = document.querySelector(".travel-grid");
      if (!grid) return;
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var kind = it.kind || "trip";
        var tpl = grid.querySelector('.travel-card[data-travel-card="' + kind + '"]:not([data-cfa-item])') ||
          grid.querySelector('.travel-card:not([data-cfa-item])');
        if (!tpl) return;
        var card = tpl.cloneNode(true);
        card.setAttribute("data-cfa-item", it.id);
        card.dataset.travelCard = kind;
        var img = card.querySelector("img");
        if (kind === "service") {
          if (img) img.remove();
        } else if (img) {
          if (it.photo) img.src = it.photo;
          img.alt = it.name;
        }
        var body = card.querySelector(".d-card-body");
        var kicker = body.querySelector(".d-kicker");
        if (kicker) kicker.textContent = it.desc || "";
        body.querySelector("h3").textContent = it.name;
        var p = body.querySelector("p:not(.d-kicker)");
        if (p) p.textContent = it.text || "";
        body.querySelector(".d-card-line strong").textContent = fmtSom(it.price) + suffix[kind];
        var pick = body.querySelector("[data-pick]");
        if (pick) pick.setAttribute("data-pick", it.name);
        grid.appendChild(card);
        if (sel && !optionExists(sel, it.name)) {
          var o = document.createElement("option");
          o.dataset.price = String(it.price);
          o.dataset.kind = kind;
          o.textContent = it.name;
          sel.appendChild(o);
        }
      });
    },

    cafe: function (file, mock) {
      document.querySelectorAll(".cafe-slider [data-product]").forEach(function (card) {
        if (card.hasAttribute("data-cfa-item")) return;
        var row = SCHEMAS.cafe.prices.find(function (r) { return r.key === card.dataset.name; });
        if (!row) return;
        var v = priceOf(file, row.key, "value", row.fields[0].def);
        card.dataset.price = String(v);
        var st = card.querySelector(".d-card-body > strong");
        if (st) st.textContent = fmtSom(v);
      });
      var track = document.querySelector(".cafe-slider");
      if (!track) return;
      itemsOf(file).forEach(function (it) {
        if (hasMark(it.id)) return;
        var tpl = track.querySelector(".product-card:not([data-cfa-item])");
        if (!tpl) return;
        var card = tpl.cloneNode(true);
        card.setAttribute("data-cfa-item", it.id);
        card.dataset.name = it.name;
        card.dataset.price = String(it.price);
        var img = card.querySelector("img");
        if (img) {
          if (it.photo) img.src = it.photo;
          img.alt = it.name;
        }
        var body = card.querySelector(".d-card-body");
        var muted = body.querySelector(".d-muted");
        if (muted) muted.textContent = it.desc || "";
        body.querySelector("h3").textContent = it.name;
        body.querySelector("strong").textContent = fmtSom(it.price);
        track.appendChild(card);
      });
    },
  };

  function applyMockupPage() {
    var file = currentFile();
    if (!isDemoFile(file)) return;
    var meta = MOCKUP_BY_FILE[file];
    var mock = state.mockups[file];
    if (!mock) return;
    applyPhotos(file, mock);
    var fn = APPLIERS[meta.kind];
    if (fn) fn(file, mock);
  }

  /* ================= hydrate (published data.js) & boot ================= */

  function hydrate(pub) {
    if (!pub || typeof pub !== "object") return;
    published = pub;
    if (hasLocal) return;
    state = normalize(pub);
    applyMockupPage();
    if (document.readyState !== "loading") applyPage();
  }

  window.CFAdmin = {
    hydrate: hydrate,
    buildDataJs: buildDataJs,
    getState: function () { return state; },
  };

  /* ================= boot ================= */

  injectStyles();
  var rawLocal = loadLocal();
  hasLocal = !!rawLocal;
  state = normalize(rawLocal || null);

  if (isDemoPage()) applyMockupPage();
  injectLock();

  function onReady() {
    injectLock();
    applyPage();
    try {
      if (sessionStorage.getItem(SS_REOPEN) === "1") {
        sessionStorage.removeItem(SS_REOPEN);
        openAdmin();
      }
    } catch (e) { /* noop */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady);
  else onReady();
})();
