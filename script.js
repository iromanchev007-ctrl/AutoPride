/* =================================================================
   КОНФИГУРАЦИЯ TELEGRAM
   -----------------------------------------------------------------
   👉 ВСТАВЬТЕ СВОИ ДАННЫЕ НИЖЕ:
      1. TELEGRAM_BOT_TOKEN — токен бота от @BotFather
         (выглядит так: 123456789:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx)
      2. TELEGRAM_CHAT_ID — ID чата/группы/менеджера, куда придут заявки
         (узнать можно у бота @userinfobot или @getmyid_bot)

   ВАЖНО: эти ключи будут видны в коде сайта (фронтенд). Это нормально
   для приёма заявок, но бот сможет только ОТПРАВЛЯТЬ сообщения в ваш
   чат. Не используйте этот бот для чего-то ещё.
   ================================================================= */
const TELEGRAM_BOT_TOKEN = "ВСТАВЬТЕ_ТОКЕН_БОТА";
const TELEGRAM_CHAT_ID   = "ВСТАВЬТЕ_CHAT_ID";
/* ================================================================= */


/* ============ ГОД В ПОДВАЛЕ ============ */
document.getElementById("year").textContent = new Date().getFullYear();


/* ============ МОБИЛЬНОЕ МЕНЮ ============ */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.classList.toggle("active", open);
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
  })
);


/* ============ АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ ПРОКРУТКЕ ============ */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 70);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}


/* ============ БАЗА МАРОК И МОДЕЛЕЙ ============ */
const CARS = {
  "LADA (ВАЗ)": ["Granta", "Vesta", "Largus", "XRAY", "Niva", "Priora", "Kalina", "2107", "2110", "2114"],
  "Toyota": ["Camry", "Corolla", "RAV4", "Land Cruiser", "Land Cruiser Prado", "Highlander", "Avensis", "Yaris"],
  "Kia": ["Rio", "Sportage", "Ceed", "Optima", "Sorento", "Cerato", "Soul", "Picanto"],
  "Hyundai": ["Solaris", "Creta", "Tucson", "Santa Fe", "Elantra", "Sonata", "Accent", "i30"],
  "Volkswagen": ["Polo", "Golf", "Passat", "Tiguan", "Touareg", "Jetta", "Caddy"],
  "Renault": ["Logan", "Sandero", "Duster", "Kaptur", "Megane", "Arkana", "Fluence"],
  "Nissan": ["Almera", "Qashqai", "X-Trail", "Juke", "Note", "Teana", "Murano"],
  "Skoda": ["Octavia", "Rapid", "Kodiaq", "Karoq", "Superb", "Fabia", "Yeti"],
  "Ford": ["Focus", "Fiesta", "Mondeo", "Kuga", "Explorer", "EcoSport"],
  "Chevrolet": ["Cruze", "Aveo", "Lacetti", "Niva", "Cobalt", "Captiva"],
  "Mercedes-Benz": ["A-class", "C-class", "E-class", "S-class", "GLA", "GLC", "GLE", "Sprinter"],
  "BMW": ["1 Series", "3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X6"],
  "Audi": ["A3", "A4", "A6", "A8", "Q3", "Q5", "Q7"],
  "Mazda": ["3", "6", "CX-5", "CX-30", "CX-9"],
  "Mitsubishi": ["Lancer", "Outlander", "ASX", "Pajero", "Pajero Sport", "Eclipse Cross"],
  "Honda": ["Civic", "Accord", "CR-V", "Pilot", "Jazz"],
  "Geely": ["Coolray", "Atlas", "Tugella", "Monjaro", "Emgrand"],
  "Chery": ["Tiggo 4", "Tiggo 7 Pro", "Tiggo 8 Pro", "Arrizo 8"],
  "Haval": ["Jolion", "F7", "F7x", "Dargo", "H9"],
  "UAZ (УАЗ)": ["Patriot", "Hunter", "Pickup", "Buhanka (3909)"],
  "GAZ (ГАЗ)": ["Gazel Next", "Gazel 3302", "Sobol", "Volga"],
  "Opel": ["Astra", "Corsa", "Insignia", "Mokka", "Zafira"],
  "Peugeot": ["208", "308", "408", "2008", "3008"],
  "Citroen": ["C3", "C4", "C5", "Berlingo"],
};

const brandSelect  = document.getElementById("brand");
const modelSelect  = document.getElementById("model");
const brandManual  = document.getElementById("brandManual");
const modelManual  = document.getElementById("modelManual");

// Заполняем марки
Object.keys(CARS).sort().forEach((brand) => {
  const opt = document.createElement("option");
  opt.value = brand;
  opt.textContent = brand;
  brandSelect.appendChild(opt);
});
// Пункт "Другая марка"
const otherBrand = document.createElement("option");
otherBrand.value = "__other__";
otherBrand.textContent = "Другая марка (ввести вручную)";
brandSelect.appendChild(otherBrand);

// При выборе марки — заполняем модели
brandSelect.addEventListener("change", () => {
  const brand = brandSelect.value;
  modelSelect.innerHTML = "";
  modelManual.classList.add("hidden");
  modelManual.value = "";

  if (brand === "__other__") {
    // ручной ввод марки и модели
    brandManual.classList.remove("hidden");
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">Введите модель вручную</option>';
    modelManual.classList.remove("hidden");
    return;
  }

  brandManual.classList.add("hidden");
  brandManual.value = "";

  if (!brand) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
    return;
  }

  modelSelect.disabled = false;
  modelSelect.innerHTML = '<option value="">Выберите модель</option>';
  (CARS[brand] || []).forEach((model) => {
    const opt = document.createElement("option");
    opt.value = model;
    opt.textContent = model;
    modelSelect.appendChild(opt);
  });
  const otherModel = document.createElement("option");
  otherModel.value = "__other__";
  otherModel.textContent = "Другая модель (ввести вручную)";
  modelSelect.appendChild(otherModel);
});

// При выборе "Другая модель" — показываем ручной ввод
modelSelect.addEventListener("change", () => {
  if (modelSelect.value === "__other__") {
    modelManual.classList.remove("hidden");
    modelManual.focus();
  } else {
    modelManual.classList.add("hidden");
    modelManual.value = "";
  }
});


/* ============ ПРЕДЗАПОЛНЕНИЕ УСЛУГИ ИЗ КАРТОЧЕК ============ */
const serviceSelect = document.getElementById("service");
document.querySelectorAll(".service__link").forEach((link) => {
  link.addEventListener("click", () => {
    const name = link.getAttribute("data-service");
    if (name && serviceSelect) {
      [...serviceSelect.options].forEach((o) => {
        if (o.value === name || o.textContent === name) serviceSelect.value = o.value;
      });
    }
  });
});


/* ============ ОТПРАВКА ФОРМЫ В TELEGRAM ============ */
const form = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");
const successBox = document.getElementById("formSuccess");
const errorBox = document.getElementById("formError");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  successBox.classList.add("hidden");
  errorBox.classList.add("hidden");

  // Простая валидация
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  if (!name || !phone) {
    errorBox.textContent = "⚠️ Пожалуйста, укажите имя и телефон.";
    errorBox.classList.remove("hidden");
    return;
  }

  // Собираем данные
  const email = document.getElementById("email").value.trim();
  const service = serviceSelect.value;
  const brand = brandSelect.value === "__other__" ? brandManual.value.trim() : brandSelect.value;
  const model = modelSelect.value === "__other__" ? modelManual.value.trim() : modelSelect.value;
  const comment = document.getElementById("comment").value.trim();

  const text =
    "🚗 *Новая заявка с сайта АвтоПрайд*\n\n" +
    `👤 Имя: ${name}\n` +
    `📞 Телефон: ${phone}\n` +
    (email ? `✉️ Email: ${email}\n` : "") +
    (service ? `🛠 Услуга: ${service}\n` : "") +
    (brand ? `🚘 Марка: ${brand}\n` : "") +
    (model ? `🔧 Модель: ${model}\n` : "") +
    (comment ? `💬 Комментарий: ${comment}\n` : "") +
    `\n🕒 ${new Date().toLocaleString("ru-RU")}`;

  submitBtn.disabled = true;
  submitBtn.textContent = "Отправляем...";

  try {
    // Если токен не настроен — не отправляем, но показываем успех в демо-режиме
    if (TELEGRAM_BOT_TOKEN.includes("ВСТАВЬТЕ") || TELEGRAM_CHAT_ID.includes("ВСТАВЬТЕ")) {
      console.warn("Telegram не настроен. Заявка (демо):\n" + text);
      showSuccess();
      return;
    }

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: text,
        parse_mode: "Markdown",
      }),
    });

    if (!res.ok) throw new Error("Telegram API error " + res.status);
    showSuccess();
  } catch (err) {
    console.error(err);
    errorBox.innerHTML =
      '⚠️ Не удалось отправить заявку. Позвоните нам: <a href="tel:+79085444773">+7 (908) 544-47-73</a>';
    errorBox.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Отправить заявку";
  }
});

function showSuccess() {
  form.reset();
  modelSelect.disabled = true;
  modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
  brandManual.classList.add("hidden");
  modelManual.classList.add("hidden");
  successBox.classList.remove("hidden");
  successBox.scrollIntoView({ behavior: "smooth", block: "center" });
}


/* ============ ХЕДЕР: ТЕНЬ ПРИ ПРОКРУТКЕ ============ */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.style.boxShadow = window.scrollY > 10 ? "0 6px 20px rgba(0,0,0,0.4)" : "none";
});
