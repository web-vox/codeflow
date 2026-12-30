"use strict";

const paymentMethods = ["MBank", "О!Деньги", "Элкарт", "единый Finik QR"];

const demos = [
  {
    name: "FORMA",
    niche: "Бьюти-студия и маникюр",
    category: "services",
    href: "demo-beauty.html",
    photo: "assets/demos/beauty.webp",
    photoAlt: "Рука с тёмным маникюром",
    price: 9500,
    summary: "Услуги, мастера и онлайн-запись с предоплатой.",
    pain: "Администратор отвечает на одни и те же вопросы, а отмены в последний момент оставляют окна в расписании.",
    features: ["Прайс услуг и портфолио мастеров", "Выбор мастера, даты и времени", "Предоплата при записи"],
    payments: paymentMethods,
  },
  {
    name: "Сахар дома",
    niche: "Домашняя выпечка и услуги",
    category: "sales",
    href: "demo-home.html",
    photo: "assets/demos/home.webp",
    photoAlt: "Ягодная выпечка на светлом столе",
    price: 4500,
    summary: "Бенто-торты, подарочные наборы и домашние мастер-классы.",
    pain: "В переписке трудно согласовать начинку, дату и предоплату, особенно когда заказов несколько.",
    features: ["Витрина десертов и домашних услуг", "Выбор начинки и даты", "Предоплата и заказ в WhatsApp"],
    payments: paymentMethods,
  },
  {
    name: "Белая линия",
    niche: "Медицина и стоматология",
    category: "services",
    href: "demo-dental.html",
    photo: "assets/demos/dental.webp",
    photoAlt: "Светлый стоматологический кабинет",
    price: 9500,
    summary: "Каталог процедур, профили врачей и запись на приём.",
    pain: "Пациенту сложно найти стоимость, выбрать врача и записаться за один визит на сайт.",
    features: ["Страницы процедур с ценами", "Профили специалистов", "Запись и предоплата первичного приёма"],
    payments: paymentMethods,
  },
  {
    name: "Полка",
    niche: "Магазин, шоурум и доставка",
    category: "sales",
    href: "demo-shop.html",
    photo: "assets/demos/shop.webp",
    photoAlt: "Торговый зал с одеждой на стойках",
    price: 14500,
    summary: "Каталог товаров, корзина, доставка и онлайн-оплата.",
    pain: "Остатки, варианты и доставку приходится уточнять вручную, а оформление заказа прерывается на переписке.",
    features: ["Каталог с фильтрами и вариантами товаров", "Корзина и выбор способа доставки", "Оплата заказа и экран подтверждения"],
    payments: paymentMethods,
  },
  {
    name: "Школа практики",
    niche: "Образование и консультации",
    category: "education",
    href: "demo-courses.html",
    photo: "assets/demos/courses.webp",
    photoAlt: "Участники занятия работают за ноутбуками",
    price: 9500,
    summary: "Программы, расписание потоков и оплата обучения.",
    pain: "Ученики теряют программу и даты старта, а координатор вручную проверяет заявки и переводы.",
    features: ["Программа, преподаватели и тарифы", "Календарь наборов и бронь места", "Оплата курса по выбранному тарифу"],
    payments: paymentMethods,
  },
  {
    name: "Вертикаль",
    niche: "Ремонт и мебель на заказ",
    category: "services",
    href: "demo-build.html",
    photo: "assets/demos/build.webp",
    photoAlt: "Гостиная с деревянными панелями и панорамными окнами",
    price: 9500,
    summary: "Разделы услуг, портфолио и заявки на смету.",
    pain: "Запросы приходят без площади, сроков и данных об объекте. Подготовка сметы начинается с переписки.",
    features: ["Портфолио ремонта и столярных работ", "Калькулятор сметы по площади", "Заявка на выезд замерщика"],
    payments: paymentMethods,
  },
  {
    name: "Выше гор",
    niche: "Туризм, автопрокат и СТО",
    category: "travel",
    href: "demo-travel.html",
    photo: "assets/demos/travel.webp",
    photoAlt: "Горная долина с хвойным лесом",
    price: 14500,
    summary: "Маршруты по Кыргызстану, автопрокат и бронирование по датам.",
    pain: "Отзывы, программа и даты разнесены по разным каналам, а наличие мест приходится уточнять у менеджера.",
    features: ["Витрина маршрутов, автопарка и СТО", "Выбор даты поездки и числа участников", "Расчёт аренды и бронирование"],
    payments: paymentMethods,
  },
  {
    name: "Тихий двор",
    niche: "Кофейня, ресторан и доставка",
    category: "sales",
    href: "demo-cafe.html",
    photo: "assets/demos/cafe.webp",
    photoAlt: "Интерьер кафе с деревянной мебелью",
    price: 4500,
    summary: "Слайд-меню, корзина и быстрый заказ на вынос или с доставкой.",
    pain: "Данные в бумажном меню устаревают, а брони и предзаказы теряются между звонками.",
    features: ["Меню напитков и блюд", "Корзина с подсчётом суммы", "Быстрый заказ с выбором получения"],
    payments: paymentMethods,
  },
];

const catalogCategories = [
  { id: "all", label: "Все ниши" },
  { id: "services", label: "Услуги" },
  { id: "sales", label: "Продажи" },
  { id: "education", label: "Обучение" },
  { id: "travel", label: "Туризм" },
];

const somFormat = new Intl.NumberFormat("ru-KG");

function demoCard(demo, detailed = false) {
  const details = detailed ? `
    <div class="card-detail">
      <h4>Где теряются заявки</h4>
      <p>${demo.pain}</p>
    </div>
    <div class="card-detail">
      <h4>Что входит в решение</h4>
      <ul class="feature-list">
        ${demo.features.map((feature) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${feature}</span></li>`).join("")}
      </ul>
    </div>
    <ul class="payment-list flex flex-wrap gap-2" aria-label="Поддерживаемые способы оплаты">
      ${demo.payments.map((payment) => `<li>${payment}</li>`).join("")}
    </ul>` : "";

  return `
    <article class="demo-card" data-category="${demo.category}">
      <div class="demo-image">
        <a class="demo-image-link" href="${demo.href}" aria-label="Открыть живой макет — ${demo.name}" tabindex="-1">
          <img src="${demo.photo.replace(".webp", "-card.webp")}" width="720" height="480"
            alt="${demo.photoAlt}" loading="lazy" decoding="async">
        </a>
      </div>
      <div class="demo-text">
        <p class="demo-niche">${demo.niche}</p>
        <h3><a href="${demo.href}">${demo.name}</a></h3>
        <p class="demo-summary">${demo.summary}</p>
        ${details}
        <div class="demo-bottom">
          <span class="demo-price">от ${somFormat.format(demo.price)} сом</span>
          <a class="demo-link" href="${demo.href}" aria-label="Открыть живой макет — ${demo.name}">Открыть живой макет <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </article>`;
}

function initMenu() {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const toggle = header.querySelector("[data-menu-toggle]");
  const nav = document.getElementById(toggle.getAttribute("aria-controls"));

  toggle.hidden = false;
  header.dataset.menuReady = "";

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    header.toggleAttribute("data-menu-open", open);
  }

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") === "false"));

  if (!nav.querySelector(".nav-cta")) {
    nav.insertAdjacentHTML("beforeend", `
      <a class="button button-gold nav-cta" href="https://wa.me/79259268297">Обсудить проект <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`);
  }

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.hasAttribute("data-menu-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 901px)");
  desktop.addEventListener("change", () => setMenu(false));
}

function initCarousel() {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector("[data-carousel-track]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const controls = carousel.querySelector("[data-carousel-controls]");
  const counter = carousel.querySelector("[data-carousel-counter]");

  track.innerHTML = demos.map((demo) => demoCard(demo)).join("");
  if (controls) controls.hidden = false;

  function cardStride() {
    const [first, second] = track.children;
    return second ? second.offsetLeft - first.offsetLeft : 0;
  }

  function updateControls() {
    const end = track.scrollWidth - track.clientWidth;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= end - 1;
    if (counter) {
      const stride = cardStride();
      const index = stride > 0 ? Math.round(track.scrollLeft / stride) : 0;
      counter.textContent = `${Math.min(demos.length, Math.max(1, index + 1))} / ${demos.length}`;
    }
  }

  function scrollByCard(direction) {
    const distance = cardStride();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (distance) track.scrollBy({ left: direction * distance, behavior });
  }

  previous.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  const resizeObserver = new ResizeObserver(updateControls);
  resizeObserver.observe(track);
  updateControls();
}

function initCatalog() {
  const catalog = document.querySelector("[data-catalog]");
  if (!catalog) return;

  const toolbar = document.querySelector("[data-catalog-toolbar]");
  const filters = document.querySelector("[data-catalog-filters]");
  const status = document.querySelector("[data-catalog-status]");

  catalog.innerHTML = demos.map((demo) => demoCard(demo, true)).join("");
  filters.innerHTML = catalogCategories.map(({ id, label }) => `
    <button type="button" class="filter-button" data-filter="${id}" aria-pressed="false">${label}</button>
  `).join("");

  const filterButtons = Array.from(filters.querySelectorAll("[data-filter]"));

  function selectCategory(category) {
    let shown = 0;
    for (const card of catalog.children) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) shown += 1;
    }
    for (const button of filterButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    status.textContent = `Показано ${shown} из ${demos.length}`;
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) selectCategory(button.dataset.filter);
  });

  selectCategory("all");
  toolbar.hidden = false;
}

function initDemoPreview() {
  const bar = document.querySelector("[data-demo-preview]");
  if (!bar) return;

  const pathname = window.location.pathname.replace(/\/$/, "");
  const slug = pathname.split("/").pop().replace(/\.html$/, "");
  const demo = demos.find(({ href }) => href.replace(/\.html$/, "") === slug);

  bar.classList.add("demo-preview");
  bar.setAttribute("aria-label", "Предпросмотр отраслевого макета");
  bar.innerHTML = `
    <div class="shell demo-preview-inner">
      <div class="demo-preview-brand">
        <a class="brand-mark" href="index.html" aria-label="CODE &amp; FLOW — на главную">&lt;/&gt;</a>
        <div>
          <p class="demo-preview-label"><span class="dp-long">Демонстрационный макет ниши</span><span class="dp-short">Демо-макет</span> <span>•</span> CODE &amp; FLOW</p>
          <p class="demo-preview-niche">${demo?.niche ?? "Отраслевой макет"}</p>
        </div>
      </div>
      <div class="demo-preview-actions">
        <button class="button button-outline demo-preview-back" type="button" data-demo-back>← Назад</button>
        <a class="button button-gold" href="services.html">Заказать такой сайт</a>
      </div>
    </div>`;

  bar.querySelector("[data-demo-back]")?.addEventListener("click", () => {
    if (window.history.length > 1) window.history.back();
    else window.location.href = "solutions.html";
  });
}

function initContactModal() {
  const triggers = document.querySelectorAll(".header-cta, .nav-cta");
  if (!triggers.length) return;

  const modal = document.createElement("div");
  modal.className = "msgr-modal";
  modal.id = "cf-msgr";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="msgr-backdrop" data-msgr-close></div>
    <div class="msgr-dialog" role="dialog" aria-modal="true" aria-labelledby="msgr-title">
      <button class="msgr-close" type="button" aria-label="Закрыть окно" data-msgr-close><i data-lucide="x" aria-hidden="true"></i></button>
      <p class="eyebrow"><span></span> CODE &amp; FLOW</p>
      <h2 id="msgr-title">Обсудить проект</h2>
      <p class="msgr-text">Выберите удобный мессенджер — ответим в ближайшее время, подберём формат сайта и рассчитаем стоимость в сомах.</p>
      <div class="msgr-list">
        <a class="msgr-link" href="https://whatsapp.com" target="_blank" rel="noopener" data-direct>
          <span class="msgr-icon"><i data-lucide="message-circle" aria-hidden="true"></i></span>
          <span class="msgr-info"><strong>WhatsApp</strong><small>Быстрый ответ в чате</small></span>
          <i class="msgr-arrow" data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
        <a class="msgr-link" href="https://t.me" target="_blank" rel="noopener" data-direct>
          <span class="msgr-icon"><i data-lucide="send" aria-hidden="true"></i></span>
          <span class="msgr-info"><strong>Telegram</strong><small>Переписка и файлы</small></span>
          <i class="msgr-arrow" data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
        <a class="msgr-link" href="https://instagram.com" target="_blank" rel="noopener" data-direct>
          <span class="msgr-icon"><i data-lucide="instagram" aria-hidden="true"></i></span>
          <span class="msgr-info"><strong>Instagram</strong><small>Профиль и работы студии</small></span>
          <i class="msgr-arrow" data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </div>`;
  document.body.append(modal);

  let lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.documentElement.classList.add("msgr-open");
    modal.querySelector(".msgr-link")?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.documentElement.classList.remove("msgr-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  for (const trigger of triggers) {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  }

  modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-msgr-close]")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initCalculator() {
  const form = document.querySelector("[data-calc]");
  if (!form) return;

  const total = form.querySelector("[data-calc-total]");
  const monthly = form.querySelector("[data-calc-monthly]");
  const format = form.elements.namedItem("format");
  const payment = form.elements.namedItem("payment");
  const support = form.elements.namedItem("support");

  function updateCalc() {
    let sum = Number(format.value) || 0;
    if (payment.checked) sum += 1500;
    total.textContent = `от ${somFormat.format(sum)} сом`;
    monthly.hidden = !support.checked;
  }

  form.addEventListener("change", updateCalc);
  form.addEventListener("submit", (event) => event.preventDefault());
  updateCalc();
}

initMenu();
initCarousel();
initCatalog();
initDemoPreview();
initContactModal();
initCalculator();

function loadIcons() {
  window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
}

if (window.lucide) {
  loadIcons();
} else {
  document.querySelector("[data-lucide-script]")?.addEventListener("load", loadIcons, { once: true });
}
