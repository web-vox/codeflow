"use strict";

function formatSom(value) {
  return `${somFormat.format(value)} сом`;
}

function localDate(daysAhead = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

for (const input of document.querySelectorAll("input[data-lead]")) {
  input.min = localDate(Number(input.dataset.lead));
}

for (const link of document.querySelectorAll("[data-pick]")) {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.hash.slice(1));
    const select = target?.querySelector("[data-choice]");
    if (!select) return;

    select.value = link.dataset.pick;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

for (const form of document.querySelectorAll("[data-confirm]")) {
  const status = form.querySelector("[data-status]");
  form.addEventListener("input", () => { status.textContent = ""; });
  form.addEventListener("change", () => { status.textContent = ""; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const details = [];
    for (const [name, value] of new FormData(form)) {
      if (name === "payment" || !value) continue;
      if (name === "guests") {
        details.push(`участники — ${value}`);
      } else if (name === "date" || name === "return") {
        details.push(formatDate(value));
      } else {
        details.push(value);
      }
    }

    const extra = form.querySelector("[data-course-slot], [data-travel-total]");
    if (extra?.textContent) details.push(extra.textContent);
    status.textContent = `${form.dataset.confirm} ${details.join(" · ")}.`;
  });
}

let paymentDialog;

function showPayment(method, amount) {
  if (!paymentDialog) {
    paymentDialog = document.createElement("dialog");
    paymentDialog.className = "d-panel d-dialog";
    paymentDialog.setAttribute("aria-labelledby", "demo-payment-title");
    paymentDialog.innerHTML = `
      <form class="d-dialog-content" method="dialog">
        <h3 id="demo-payment-title">Демо-оплата по QR</h3>
        <strong data-payment-summary></strong>
        <img src="assets/demos/demo-qr.png" width="142" height="142" alt="Учебный QR-код CODE &amp; FLOW">
        <p>QR-код содержит демонстрационный текст. Списания не происходит.</p>
        <button type="submit" class="d-button d-button-quiet" autofocus>Закрыть</button>
      </form>`;
    document.body.append(paymentDialog);
  }
  paymentDialog.querySelector("[data-payment-summary]").textContent = `${method} · ${formatSom(amount)}`;
  paymentDialog.showModal();
}

for (const button of document.querySelectorAll("[data-payment]")) {
  button.addEventListener("click", () => {
    showPayment(button.form.elements.payment.value, Number(button.dataset.payment));
  });
}

function initBeauty() {
  const tiers = document.querySelector("[data-tiers]");
  if (!tiers) return;

  const booking = document.querySelector("#booking form");
  const level = booking.elements.level;
  const buttons = [...tiers.querySelectorAll("[data-tier]")];
  const prices = document.querySelectorAll("[data-master]");
  const branches = document.querySelector("[data-branches]");
  const branchButtons = [...branches.querySelectorAll("[data-branch]")];
  const map = branches.querySelector("[data-map]");
  const mapLink = branches.querySelector("[data-map-link]");

  function updatePrices() {
    const tier = buttons[level.selectedIndex].dataset.tier;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.tier === tier));
    }
    for (const cell of prices) cell.textContent = formatSom(Number(cell.dataset[tier]));
  }

  function updateBranch() {
    const active = branchButtons[booking.elements.branch.selectedIndex];
    for (const button of branchButtons) {
      button.setAttribute("aria-pressed", String(button === active));
    }
    const [latitude, longitude] = active.dataset.branch.split(",").map(Number);
    const bbox = [longitude - .017, latitude - .009, longitude + .017, latitude + .009].join(",");
    const query = new URLSearchParams({ bbox, layer: "mapnik", marker: `${latitude},${longitude}` });
    map.src = `https://www.openstreetmap.org/export/embed.html?${query}`;
    mapLink.href = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;
  }

  buttons.forEach((button, index) => button.addEventListener("click", () => {
    level.selectedIndex = index;
    level.dispatchEvent(new Event("change", { bubbles: true }));
  }));
  branchButtons.forEach((button, index) => button.addEventListener("click", () => {
    booking.elements.branch.selectedIndex = index;
    booking.elements.branch.dispatchEvent(new Event("change", { bubbles: true }));
  }));
  level.addEventListener("change", updatePrices);
  booking.elements.branch.addEventListener("change", updateBranch);
}

function initHomeOrder() {
  const form = document.querySelector("[data-home-order]");
  if (!form) return;

  const choice = form.elements.namedItem("item");
  const filling = form.querySelector("[data-filling]");
  const payment = form.querySelector("[data-payment]");
  const status = form.querySelector("[data-status]");
  const whatsapp = form.querySelector("[data-whatsapp]");
  const total = form.querySelector("[data-home-total]");

  function updateOrder() {
    const selected = choice.selectedOptions[0];
    const price = Number(selected.dataset.price);
    const advance = Math.round(price * .3);
    filling.hidden = selected.hasAttribute("data-service");
    filling.querySelector("select").disabled = filling.hidden;
    payment.dataset.payment = String(advance);
    total.textContent = `${formatSom(price)} · предоплата ${formatSom(advance)}`;
    whatsapp.hidden = true;
    status.textContent = "";
  }

  form.addEventListener("change", updateOrder);
  form.addEventListener("input", updateOrder);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const order = [
      "Здравствуйте! Проверяю демо-заказ на сайте «Сахар дома» от CODE & FLOW.",
      `Позиция — ${choice.value}.`,
      filling.hidden ? "" : `Начинка — ${form.elements.filling.value}.`,
      `Дата — ${formatDate(form.elements.date.value)}.`,
      `${total.textContent} через ${form.elements.payment.value}.`,
    ].filter(Boolean).join("\n");

    whatsapp.href = `https://wa.me/79259268297?${new URLSearchParams({ text: order })}`;
    whatsapp.hidden = false;
    status.textContent = "Демо-заказ готов. Откройте WhatsApp студии, чтобы посмотреть черновик сообщения.";
    whatsapp.focus();
  });
  updateOrder();
}

function initCourseSchedule() {
  const select = document.querySelector("[data-course]");
  if (!select) return;

  const rows = [...document.querySelectorAll("[data-schedule] tbody tr")];
  const slot = document.querySelector("[data-course-slot]");
  select.addEventListener("change", () => {
    slot.textContent = rows[select.selectedIndex].cells[1].textContent;
  });
}

function initEstimate() {
  const form = document.querySelector("[data-estimate]");
  if (!form) return;

  const rate = form.querySelector("[data-rate]");
  const total = form.querySelector("[data-estimate-total]");
  function updateEstimate() {
    const unitPrice = Number(form.elements.kind.value);
    const area = form.elements.area;
    rate.textContent = `${formatSom(unitPrice)}/м²`;
    total.textContent = area.validity.valid
      ? formatSom(Math.round(area.valueAsNumber * unitPrice))
      : "Введите площадь от 0,5 до 1 000 м²";
  }
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", updateEstimate);
  updateEstimate();
}

function initTravel() {
  const list = document.querySelector("[data-travel-list]");
  if (!list) return;

  const filters = list.querySelectorAll("[data-travel-filter]");
  const cards = list.querySelectorAll("[data-travel-card]");

  function filterCards(kind) {
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.travelFilter === kind));
    }
    for (const card of cards) card.hidden = card.dataset.travelCard !== kind;
  }
  for (const button of filters) {
    button.addEventListener("click", () => filterCards(button.dataset.travelFilter));
  }
  filterCards("trip");

  const form = document.querySelector("[data-travel-booking]");
  const total = form.querySelector("[data-travel-total]");
  const item = form.elements.namedItem("item");
  const { date, return: end, guests } = form.elements;
  const oneDay = 86_400_000;

  function updateTravelTotal() {
    const { price, kind } = item.selectedOptions[0].dataset;
    end.disabled = kind !== "car";
    guests.disabled = kind !== "trip";
    end.closest("[data-return]").hidden = end.disabled;
    guests.closest("[data-guests]").hidden = guests.disabled;

    if (kind === "car") {
      end.min = date.value
        ? new Date(Date.parse(date.value) + oneDay).toISOString().slice(0, 10)
        : localDate(1);
      const days = (Date.parse(end.value) - Date.parse(date.value)) / oneDay;
      total.textContent = date.validity.valid && end.validity.valid && days > 0
        ? `${formatSom(Number(price) * days)} · суток: ${days}`
        : `${formatSom(Number(price))} / сутки · выберите даты`;
    } else if (kind === "trip") {
      total.textContent = `${formatSom(Number(price) * Number(guests.value))} · участников: ${guests.value}`;
    } else {
      total.textContent = formatSom(Number(price));
    }
  }

  form.addEventListener("input", updateTravelTotal);
  form.addEventListener("change", updateTravelTotal);
  updateTravelTotal();
}

function initCart() {
  const cart = document.querySelector("[data-cart]");
  if (!cart) return;

  const items = new Map();
  const list = cart.querySelector("[data-cart-items]");
  const empty = cart.querySelector("[data-cart-empty]");
  const checkout = cart.querySelector("[data-checkout]");
  const total = cart.querySelector("[data-cart-total]");
  const status = cart.querySelector("[data-status]");
  const fulfillment = cart.querySelector('[name="fulfillment"]');
  let amount = 0;

  function renderCart() {
    amount = 0;
    let count = 0;
    list.replaceChildren();
    for (const [key, item] of items) {
      const row = document.createElement("li");
      const name = document.createElement("p");
      name.textContent = item.label;
      const controls = document.createElement("div");
      controls.className = "d-quantity";
      const quantity = document.createElement("span");
      quantity.textContent = item.quantity;
      const subtotal = document.createElement("strong");
      subtotal.textContent = formatSom(item.price * item.quantity);

      const countButtons = [["−", -1, "Уменьшить"], ["+", 1, "Увеличить"]].map(([sign, step, action]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = sign;
        button.setAttribute("aria-label", `${action} количество — ${item.label}`);
        button.addEventListener("click", () => {
          item.quantity += step;
          if (!item.quantity) items.delete(key);
          renderCart();
          status.textContent = items.has(key)
            ? `${item.label} · количество: ${item.quantity}.`
            : `${item.label} удалён из корзины.`;
          const nextButton = [...list.querySelectorAll("button")]
            .find((current) => current.getAttribute("aria-label") === button.getAttribute("aria-label"));
          (nextButton ?? list.querySelector("button") ?? item.trigger).focus();
        });
        return button;
      });

      controls.append(countButtons[0], quantity, countButtons[1]);
      row.append(name, controls, subtotal);
      list.append(row);
      count += item.quantity;
      amount += item.price * item.quantity;
    }

    total.textContent = formatSom(amount);
    empty.hidden = count > 0;
    checkout.disabled = count === 0;
  }

  for (const form of document.querySelectorAll("[data-add]")) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const { name, price } = form.closest("[data-product]").dataset;
      const variant = form.elements.variant?.value;
      const label = variant ? `${name} · ${variant}` : name;
      const item = items.get(label) ?? { label, price: Number(price), quantity: 0, trigger: form.querySelector("button") };
      item.quantity++;
      items.set(label, item);
      renderCart();
      status.textContent = `В корзине: ${label} × ${item.quantity}.`;
    });
  }

  fulfillment?.addEventListener("change", () => { status.textContent = ""; });
  checkout.addEventListener("click", () => {
    if (cart.dataset.cart === "shop") {
      showPayment(cart.querySelector('[name="payment"]').value, amount);
    } else {
      status.textContent = `Демо-заказ оформлен. ${fulfillment.value}. Итого ${formatSom(amount)}.`;
    }
  });
}

function initCafeSlider() {
  const slider = document.querySelector("[data-menu-slider]");
  if (!slider) return;

  const track = slider.querySelector("[data-slide-track]");
  const previous = slider.querySelector("[data-prev]");
  const next = slider.querySelector("[data-next]");

  function updateControls() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  }

  function scroll(direction) {
    const [first, second] = track.children;
    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reducedMotion ? "instant" : "smooth" });
  }

  previous.addEventListener("click", () => scroll(-1));
  next.addEventListener("click", () => scroll(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
}

initBeauty();
initHomeOrder();
initCourseSchedule();
initEstimate();
initTravel();
initCart();
initCafeSlider();
