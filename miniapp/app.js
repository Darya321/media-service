const API = "http://localhost:3000/api/v1";

const feedEl        = document.getElementById("feed");
const filtersEl     = document.getElementById("filters");
const articleEl     = document.getElementById("article");
const listScreen    = document.getElementById("screen-list");
const articleScreen = document.getElementById("screen-article");

let allPublications = [];
let activeSlug = "all";

const MONTHS = ["января","февраля","марта","апреля","мая","июня",
                "июля","августа","сентября","октября","ноября","декабря"];

function formatDate(iso){
  if(!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

async function init(){
  try{
    const [pubs, cats] = await Promise.all([
      fetch(`${API}/publications`).then(r => r.json()),
      fetch(`${API}/categories`).then(r => r.json())
    ]);
    allPublications = pubs;
    renderFilters(cats);
    renderFeed();
  }catch(e){
    feedEl.innerHTML = `<p class="error">Не удалось загрузить данные.<br>Проверь, что бэкенд запущен на localhost:3000.</p>`;
    console.error(e);
  }
}

function renderFilters(cats){
  const items = [{ name: "Все публикации", slug: "all" }, ...cats];
  filtersEl.innerHTML = items.map(c =>
    `<button class="chip ${c.slug === activeSlug ? "chip--active" : ""}" data-slug="${c.slug}">${c.name}</button>`
  ).join("");
  filtersEl.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => {
      activeSlug = b.dataset.slug;
      renderFilters(cats);
      renderFeed();
    });
  });
}

function renderFeed(){
  const list = activeSlug === "all"
    ? allPublications
    : allPublications.filter(p => p.category.slug === activeSlug);

  if(list.length === 0){
    feedEl.innerHTML = `<p class="empty">Пока ничего не нашли.</p>`;
    return;
  }

  feedEl.innerHTML = list.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="card__cat">${p.category.name}</div>
      <h2 class="card__title">${p.title}</h2>
      <p class="card__lead">${p.lead || ""}</p>
      <div class="card__meta">${formatDate(p.published_on)} · ${p.reading_time} мин чтения</div>
    </article>`).join("");

  feedEl.querySelectorAll(".card").forEach(c => {
    c.addEventListener("click", () => openArticle(c.dataset.id));
  });
}

async function openArticle(id){
  try{
    const p = await fetch(`${API}/publications/${id}`).then(r => r.json());
    articleEl.innerHTML = `
      <div class="article__cat">${p.category.name}</div>
      <h1 class="article__title">${p.title}</h1>
      <div class="article__meta">${p.author} · ${formatDate(p.published_on)} · ${p.reading_time} мин чтения</div>
      <p class="article__lead">${p.lead || ""}</p>
      <div class="article__body">${(p.body || "").split("\n").map(x => `<p>${x}</p>`).join("")}</div>`;
    listScreen.hidden = true;
    articleScreen.hidden = false;
    window.scrollTo(0, 0);
  }catch(e){ console.error(e); }
}

document.getElementById("back").addEventListener("click", () => {
  articleScreen.hidden = true;
  listScreen.hidden = false;
});

init();
