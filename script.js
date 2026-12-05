const niches = {
  electrician: {
    name: 'Електромонтажні роботи',
    eyebrow: 'ЕЛЕКТРИК У ДНІПРІ',
    title: 'Електромонтажні роботи будь-якої складності у Дніпрі',
    services: [
      ['Монтаж розетки або вимикача', 'Заміна, підключення, перевірка контактів', 450, 'за точку'],
      ['Заміна електропроводки', 'Демонтаж старої та прокладання нової лінії', 180, 'за м²'],
      ['Встановлення електрощита', 'Збірка, автомати, підключення ліній', 1800, 'за роботу'],
      ['Пошук та усунення несправності', 'Діагностика короткого замикання чи обриву', 600, 'за виїзд'],
      ['Монтаж освітлення', 'Люстри, світильники, точкові LED-системи', 500, 'за точку']
    ],
    cases: [
      ['Повна заміна проводки', 'Центральний район', '2 дні', 'від 8 500 ₴', '⌁', 'ЕЛЕКТРИКА'],
      ['Монтаж щита на 12 ліній', 'Перемога, приватний будинок', '5 годин', 'від 4 200 ₴', '▤', 'ЕЛЕКТРИКА'],
      ['Освітлення кухні та коридору', 'Нагірний, квартира', '1 день', 'від 3 600 ₴', '✳', 'ОСВІТЛЕННЯ'],
      ['Діагностика та ремонт лінії', 'Лівий берег, житловий масив', '2 години', 'від 1 200 ₴', 'ϟ', 'ТЕРМІНОВО']
    ]
  },
  welder: {
    name: 'Зварювальні роботи',
    eyebrow: 'ЗВАРЮВАЛЬНИК У ДНІПРІ',
    title: 'Зварювальні роботи та металоконструкції у Дніпрі',
    services: [
      ['Зварювання металу', 'Ремонтні роботи, сталь та профіль', 700, 'за годину'],
      ['Виготовлення воріт', 'Зварювання каркаса за вашими розмірами', 6500, 'від'],
      ['Зварювання огорожі', 'Секції, хвіртки, посилення конструкцій', 900, 'за м²'],
      ['Ремонт металевих конструкцій', 'Виїзд, підсилення, відновлення швів', 800, 'від'],
      ['Монтаж навісу чи каркаса', 'Збірка та встановлення на об’єкті', 1200, 'за м²']
    ],
    cases: [
      ['Розпашні ворота на замовлення', 'Самарський район, приватний будинок', '3 дні', 'від 12 500 ₴', '⊞', 'КОНСТРУКЦІЯ'],
      ['Ремонт огорожі та хвіртки', 'Перемога, приватний сектор', '1 день', 'від 3 800 ₴', '⌗', 'ЗВАРЮВАННЯ'],
      ['Каркас під навіс для авто', 'Соборний район', '2 дні', 'від 9 000 ₴', '⌂', 'МЕТАЛОКАРКАС'],
      ['Посилення металевих сходів', 'Центр, комерційне приміщення', '5 годин', 'від 4 500 ₴', '╱', 'РЕМОНТ']
    ]
  },
  plumber: {
    name: 'Сантехнічні роботи',
    eyebrow: 'САНТЕХНІК У ДНІПРІ',
    title: 'Сантехнічні роботи та ремонт водопроводу у Дніпрі',
    services: [
      ['Заміна змішувача', 'Демонтаж старого та встановлення нового', 500, 'за роботу'],
      ['Усунення протікання', 'Діагностика та аварійний ремонт труб', 600, 'від'],
      ['Монтаж унітаза', 'Встановлення, підключення та перевірка', 900, 'за роботу'],
      ['Заміна труб водопостачання', 'Монтаж водопроводу у квартирі чи будинку', 250, 'за пог. м'],
      ['Встановлення бойлера', 'Підключення до мережі водопостачання', 1400, 'за роботу']
    ],
    cases: [
      ['Заміна труб у санвузлі', 'Соборний район, квартира', '1 день', 'від 6 500 ₴', '⌁', 'ВОДОПОСТАЧАННЯ'],
      ['Монтаж бойлера 80 л', 'Лівий берег, житловий масив', '3 години', 'від 2 100 ₴', '▤', 'САНТЕХНІКА'],
      ['Ремонт протікання стояка', 'Центральний район', '2 години', 'від 1 300 ₴', '◉', 'ТЕРМІНОВО'],
      ['Встановлення сантехніки', 'Перемога, новобудова', '1 день', 'від 4 800 ₴', '⌂', 'МОНТАЖ']
    ]
  },
  roofer: {
    name: 'Покрівельні роботи',
    eyebrow: 'ПОКРІВЕЛЬНИК У ДНІПРІ',
    title: 'Покрівельні роботи та ремонт дахів у Дніпрі',
    services: [
      ['Локальний ремонт покрівлі', 'Усунення протікання та заміна покриття', 500, 'за м²'],
      ['Монтаж металочерепиці', 'Укладання покрівельного покриття', 350, 'за м²'],
      ['Заміна водостоку', 'Монтаж ринв та водостічних труб', 280, 'за пог. м'],
      ['Гідроізоляція даху', 'Ремонт покрівельного шару та примикань', 400, 'за м²'],
      ['Монтаж покрівлі під ключ', 'Обрешітка, мембрана, покриття', 850, 'за м²']
    ],
    cases: [
      ['Ремонт покрівлі приватного будинку', 'Передмістя Дніпра', '2 дні', 'від 14 000 ₴', '⌂', 'ПОКРІВЛЯ'],
      ['Заміна водостічної системи', 'Соборний район', '1 день', 'від 5 200 ₴', '⌁', 'ВОДОСТІК'],
      ['Усунення протікання даху', 'Центральний район, багатоповерхівка', '4 години', 'від 3 500 ₴', '◒', 'РЕМОНТ'],
      ['Монтаж покриття на гараж', 'Лівий берег, приватний сектор', '1 день', 'від 7 800 ₴', '▱', 'МОНТАЖ']
    ]
  }
};

const nicheButtons = [...document.querySelectorAll('.niche-button')];
const serviceList = document.querySelector('#service-list');
const caseGrid = document.querySelector('#case-grid');
const workType = document.querySelector('#work-type');
const estimatePrice = document.querySelector('#estimate-price');
const districtSelect = document.querySelector('#district');
const urgencySelect = document.querySelector('#urgency');
const phoneInput = document.querySelector('#phone');
const form = document.querySelector('#estimate-form');
const modal = document.querySelector('#confirmation-modal');
let currentNiche = 'electrician';
let lastFocusedElement = null;
document.querySelector('#current-year').textContent = String(new Date().getFullYear());

function renderNiche(nicheKey) {
  const niche = niches[nicheKey];
  if (!niche) return;
  currentNiche = nicheKey;

  document.querySelector('#hero-eyebrow').textContent = niche.eyebrow;
  document.querySelector('#hero-title').textContent = niche.title;
  document.querySelector('#service-niche-label').textContent = niche.name;

  serviceList.innerHTML = niche.services.map(([name, description, price, unit], index) => `
    <article class="service-row">
      <div class="service-name"><span class="service-number">${String(index + 1).padStart(2, '0')}</span><span><strong>${name}</strong><small>${description}</small></span></div>
      <span class="service-price">від ${price.toLocaleString('uk-UA')} <small>₴ ${unit}</small></span>
      <button class="service-order" type="button" data-service="${index}">Замовити ↗</button>
    </article>`).join('');

  workType.innerHTML = niche.services.map(([name, , price], index) =>
    `<option value="${index}" data-price="${price}">${name}</option>`).join('');

  caseGrid.innerHTML = niche.cases.map(([title, place, duration, price, symbol, type], index) => `
    <article class="case-card">
      <div class="case-art"><span class="case-number">0${index + 1} / 04</span><span class="case-symbol" aria-hidden="true">${symbol}</span><span class="case-type">${type}</span></div>
      <div class="case-content"><h3>${title}</h3><p>${place}</p><div class="case-meta"><span>◷ ${duration}</span><strong>${price}</strong></div></div>
    </article>`).join('');

  nicheButtons.forEach(button => {
    const active = button.dataset.niche === nicheKey;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  updateEstimate();
}

function updateEstimate() {
  const selectedOption = workType.selectedOptions[0];
  if (!selectedOption) return;
  let total = Number(selectedOption.dataset.price);
  if (districtSelect.value === 'left') total *= 1.1;
  if (districtSelect.value === 'suburb') total *= 1.25;
  if (urgencySelect.value === 'urgent') total *= 1.3;
  estimatePrice.innerHTML = `від ${(Math.round(total / 10) * 10).toLocaleString('uk-UA')} <small>₴</small>`;
}

function sendToTelegram(text) {
  const telegramLink = document.querySelector('#telegram-send');
  const viberLink = document.querySelector('#viber-send');
  const encodedText = encodeURIComponent(text);
  telegramLink.href = `https://t.me/share/url?url=&text=${encodedText}`;
  viberLink.href = `viber://forward?text=${encodedText}`;
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement) lastFocusedElement.focus();
}

nicheButtons.forEach(button => button.addEventListener('click', () => renderNiche(button.dataset.niche)));
[workType, districtSelect, urgencySelect].forEach(select => select.addEventListener('change', updateEstimate));

serviceList.addEventListener('click', event => {
  const orderButton = event.target.closest('[data-service]');
  if (!orderButton) return;
  workType.value = orderButton.dataset.service;
  updateEstimate();
  document.querySelector('#calculator').scrollIntoView({ behavior: 'smooth' });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const phoneDigits = phoneInput.value.replace(/\D/g, '');
  phoneInput.setCustomValidity(phoneDigits.length >= 10 && phoneDigits.length <= 15 ? '' : 'Введіть номер телефону з 10–15 цифр.');
  if (!form.reportValidity()) return;

  const service = niches[currentNiche].services[Number(workType.value)];
  const district = districtSelect.options[districtSelect.selectedIndex].text;
  const urgency = urgencySelect.value === 'urgent' ? 'Терміново сьогодні' : 'Планово';
  const phone = phoneInput.value.trim();
  const message = `Вітаю! Потрібен майстер у Дніпрі.\nПрофесія: ${niches[currentNiche].name}\nРобота: ${service[0]}\nРайон: ${district}\nТерміновість: ${urgency}\nОрієнтовна вартість: ${estimatePrice.textContent.trim()}\nТелефон: ${phone}`;

  document.querySelector('#modal-summary').textContent = `${service[0]}\n${district} · ${urgency}\n${estimatePrice.textContent.trim()} · ${phone}`;
  sendToTelegram(message);
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
});
phoneInput.addEventListener('input', () => phoneInput.setCustomValidity(''));

modal.addEventListener('click', event => {
  if (event.target === modal || event.target.closest('.modal-close')) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  primaryNav.classList.toggle('is-open', !isOpen);
});
primaryNav.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  primaryNav.classList.remove('is-open');
});

renderNiche(currentNiche);
