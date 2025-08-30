"use strict";

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

const COMPANY_NAMES = [
  "Acme Inc.",
  "Globex LLC",
  "Innotech",
  "Blue Ocean",
  "Vertex Labs",
  "Northwind",
  "Stark Systems",
  "Umbrella Co.",
  "Wayne Group",
  "Hooli"
];

function getRandomInt(min, max) {
  const minCeil = Math.ceil(min);
  const maxFloor = Math.floor(max);
  return Math.floor(Math.random() * (maxFloor - minCeil + 1)) + minCeil;
}

function pick(array) {
  return array[getRandomInt(0, array.length - 1)];
}

function generateDateWithin(daysBack) {
  const now = new Date();
  const deltaDays = getRandomInt(0, daysBack);
  const d = new Date(now);
  d.setDate(now.getDate() - deltaDays);
  d.setHours(getRandomInt(8, 19), getRandomInt(0, 59), getRandomInt(0, 59), 0);
  return d;
}

function formatRelative(date) {
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();
  const time = date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  if (isToday) return `Сегодня, ${time}`;
  if (isYesterday) return `Вчера, ${time}`;
  const d = date.toLocaleDateString("ru-RU", { day: "2-digit", month: "short" });
  return `${d}, ${time}`;
}

function generateTransactions(count = 8) {
  const items = [];
  for (let i = 0; i < count; i += 1) {
    const amount = getRandomInt(1000, 5000); // USD 1000..5000
    const from = pick(COMPANY_NAMES);
    const date = generateDateWithin(7);
    const status = Math.random() < 0.76 ? "success" : "pending";
    items.push({ id: `${date.getTime()}-${i}`, amount, from, date, status });
  }
  // Newest first
  items.sort((a, b) => b.date.getTime() - a.date.getTime());
  return items;
}

function createAvatarLetter(name) {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  const parts = trimmed.split(/\s+/);
  const first = parts[0]?.[0] ?? "?";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

function renderTransactions(items) {
  const list = document.getElementById("transactions");
  if (!list) return;
  list.setAttribute("aria-busy", "true");
  list.innerHTML = items
    .map((t) => {
      const amount = CURRENCY_FORMATTER.format(t.amount);
      const when = formatRelative(t.date);
      const statusText = t.status === "success" ? "Зачислено" : "Ожидает";
      const statusClass = t.status === "success" ? "success" : "pending";
      const initials = createAvatarLetter(t.from);
      return `
        <li class="tx" data-id="${t.id}">
          <div class="tx-left">
            <div class="avatar" aria-hidden="true">${initials}</div>
            <div class="meta">
              <div class="from">${t.from}</div>
              <div class="time">${when}</div>
            </div>
          </div>
          <div class="tx-right">
            <div class="amount positive">+${amount}</div>
            <div class="status ${statusClass}">${statusText}</div>
          </div>
        </li>
      `;
    })
    .join("");
  list.setAttribute("aria-busy", "false");
}

function refresh() {
  const items = generateTransactions(getRandomInt(6, 10));
  renderTransactions(items);
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
}

window.addEventListener("DOMContentLoaded", () => {
  setYear();
  refresh();
  const btn = document.getElementById("refresh");
  if (btn) btn.addEventListener("click", refresh);
});


