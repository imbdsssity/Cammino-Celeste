import {days, sources, stories, words} from "./content.js";

const $ = (id) => document.getElementById(id);
const localized = (value) => typeof value === "string" ? value : value[language];
const phrase = (key) => words[language][key];

function readPreference(key) {
  try {
    return localStorage.getItem("cammino:" + key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem("cammino:" + key, value);
    return true;
  } catch {
    return false;
  }
}

const savedLanguage = readPreference("language") === "zh" ? "zh" : "en";
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let language = savedLanguage;
let theme = readPreference("theme") === "dark" ? "dark" : "light";
if (readPreference("theme") === null && systemTheme.matches) theme = "dark";
let currentDay = 1;
let mapState = null;
let routeError = false;

function readUrl() {
  const query = new URLSearchParams(location.search);
  const day = Number(query.get("day"));
  const dayForStop = days.findIndex(({fieldStops}) => fieldStops?.some(({id}) => location.hash === `#${id}`)) + 1;
  const requestedDay = Number.isInteger(day) && day >= 1 && day <= days.length ? day : 0;
  currentDay = requestedDay || dayForStop || 1;
  const requestedLanguage = query.get("lang");
  language = ["en", "zh"].includes(requestedLanguage) ? requestedLanguage : savedLanguage;
  return Boolean(requestedDay || dayForStop);
}

function urlFor(day, anchor = location.hash) {
  const url = new URL(location.href);
  url.searchParams.set("day", String(day));
  url.searchParams.set("lang", language);
  url.hash = anchor;
  return url;
}

function make(tag, {className, text} = {}) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function link(url, label) {
  const element = make("a", {className: "text-link", text: label + " ↗"});
  element.href = url;
  return element;
}

function slideIn(element, x, y) {
  if (reducedMotion.matches || !element?.animate) return;
  element.getAnimations().filter(({id}) => id === "cammino-slide").forEach((animation) => animation.cancel());
  const animation = element.animate([
    {transform: `translate(${x}px, ${y}px)`, opacity: .55},
    {transform: "translate(0, 0)", opacity: 1}
  ], {duration: 320, easing: "cubic-bezier(.2,.72,.28,1)"});
  animation.id = "cammino-slide";
}

function fieldStopLink(day, id, label, className) {
  const anchor = `#${id}`;
  const action = make("a", {className, text: label});
  action.href = urlFor(day, anchor);
  action.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectDay(day, anchor);
    const heading = $(id);
    heading.focus({preventScroll: true});
    heading.scrollIntoView();
    slideIn(heading.closest(".field-stop").querySelector(".field-stop-gallery"), 0, 12);
  });
  return action;
}

function dayLabel(day) {
  return language === "zh" ? `第 ${day} 天` : `Day ${day}`;
}

function journey(day) {
  return `${day.from} → ${day.to}`;
}

function applyTranslations() {
  document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
  document.title = "Cammino Celeste · " + phrase("heroSubtitle");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = phrase(element.dataset.i18n);
  });
  document.querySelectorAll("[data-label]").forEach((element) => {
    element.setAttribute("aria-label", phrase(element.dataset.label));
  });
  $("language").textContent = language === "zh" ? "EN" : "中文";
  $("language").lang = language === "zh" ? "en" : "zh-Hans";
  $("language").setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换至中文");
  updateTheme();
}

function updateTheme() {
  document.documentElement.dataset.theme = theme;
  $("theme").setAttribute("aria-label", phrase(theme === "dark" ? "light" : "night"));
}

function renderDayList() {
  const focusDay = document.activeElement?.dataset.day;
  const items = days.map((item, index) => {
    const day = index + 1;
    const anchor = make("a");
    anchor.href = urlFor(day, "#route");
    anchor.dataset.day = day;
    anchor.setAttribute("aria-label", `${dayLabel(day)} · ${journey(item)}`);
    if (day === currentDay) anchor.setAttribute("aria-current", "true");
    anchor.append(make("small", {text: dayLabel(day)}), make("strong", {text: item.short}));
    anchor.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectDay(day, "#route");
    });
    return anchor;
  });
  $("day-list").replaceChildren(...items);
  if (focusDay) items[Number(focusDay) - 1]?.focus({preventScroll: true});
}

function renderStage() {
  const stage = days[currentDay - 1];
  const lead = stage.photos[0];
  const image = $("stage-photo");
  image.src = lead.src;
  image.alt = localized(lead.label);
  $("stage-eyebrow").textContent = `${dayLabel(currentDay)} · ${language === "zh" ? "约 " : "≈ "}${stage.km} km`;
  $("stage-title").textContent = localized(stage.title);
  $("stage-summary").textContent = localized(stage.summary);
}

function photoFigure(photo) {
  const figure = make("figure");
  const caption = localized(photo.label);
  const image = make("img");
  image.src = photo.src;
  image.alt = "";
  image.loading = "lazy";
  image.width = photo.width ?? 360;
  image.height = photo.height ?? 320;
  const button = make("button");
  button.type = "button";
  button.setAttribute("aria-label", caption);
  button.append(image);
  button.addEventListener("click", () => {
    const full = make("img");
    full.src = photo.src;
    full.alt = localized(photo.detail ?? photo.label);
    showDialog(caption, full);
  });
  const legend = make("figcaption");
  legend.append(make("span", {className: "photo-title", text: caption}));
  if (photo.detail) legend.append(make("span", {className: "photo-detail", text: localized(photo.detail)}));
  if (photo.source) legend.append(link(photo.source.url, localized(photo.source.label)));
  figure.append(button, legend);
  return figure;
}

function renderFieldStop(stop) {
  const section = make("section", {className: "field-stop"});
  section.dataset.place = stop.id;
  const heading = make("h3", {text: localized(stop.title)});
  heading.id = stop.id;
  heading.tabIndex = -1;
  section.setAttribute("aria-labelledby", heading.id);
  const introduction = make("p", {className: "field-stop-intro", text: localized(stop.introduction)});
  const photos = make("div", {className: "gallery field-stop-gallery"});
  photos.append(...stop.photos.map(photoFigure));
  const actions = make("div", {className: "field-copy field-stop-actions"});
  const story = stories.find(({fieldStop}) => fieldStop === stop.id);
  const enter = make("button", {className: "button", text: phrase("enterFiction")});
  enter.type = "button";
  enter.addEventListener("click", () => showScene(story));
  actions.append(renderNotebook(stop.prompt, stop.noteKey ?? `note-${stop.id}`), enter);
  section.append(heading, introduction, photos,
    make("p", {className: "photo-credit", text: localized(stop.credit)}), actions);
  return section;
}

function renderNotebook(prompt, storageKey) {
  const notebook = make("details");
  const summary = make("summary", {text: phrase("fieldPrompt")});
  const label = make("label", {text: localized(prompt)});
  const input = make("textarea");
  input.maxLength = 3000;
  input.value = readPreference(storageKey) ?? "";
  const status = make("p", {text: phrase("notePrivacy")});
  status.setAttribute("aria-live", "polite");
  input.addEventListener("input", () => {
    if (!savePreference(storageKey, input.value)) status.textContent = phrase("noteUnavailable");
  });
  label.append(input);
  notebook.append(summary, label, status);
  return notebook;
}

function renderFieldNotes() {
  const stage = days[currentDay - 1];
  const stops = stage.fieldStops ?? [];
  const copy = make("div", {className: "field-copy"});
  const heading = make("h3", {text: journey(stage)});
  heading.id = "field-day-title";
  heading.tabIndex = -1;
  const travelUrl = `https://www.erxiyu.com/${language === "zh" ? "zh/" : ""}travel/cammino-celeste-day-${currentDay}/`;
  copy.append(
    make("p", {className: "eyebrow section-kicker", text: dayLabel(currentDay)}),
    heading,
    make("p", {text: localized(stage.note)}),
    link(travelUrl, phrase("fullChapter"))
  );
  if (stage.places.length) {
    const list = make("ul", {className: "place-links"});
    stage.places.forEach(({url, label}) => {
      const item = make("li");
      item.append(link(url, localized(label)));
      list.append(item);
    });
    copy.append(list);
  }

  if (stops.length) {
    const index = make("nav", {className: "stop-index"});
    index.setAttribute("aria-label", phrase("fieldStops"));
    index.append(make("p", {className: "eyebrow section-kicker", text: phrase("fieldStops")}));
    const list = make("ul");
    for (const {id, title} of stops) {
      const item = make("li");
      item.append(fieldStopLink(currentDay, id, localized(title), "text-link"));
      list.append(item);
    }
    index.append(list);
    copy.append(index);
  }
  if (stage.prompt) copy.append(renderNotebook(stage.prompt, `note-${currentDay}`));

  const gallery = make("div", {className: "gallery"});
  gallery.append(...stage.photos.map(photoFigure));
  const content = make("div", {className: "field-grid"});
  content.append(copy, gallery);
  const adjacentDays = make("nav", {className: "field-nav"});
  adjacentDays.setAttribute("aria-label", phrase("fieldNav"));
  for (const [day, label, direction] of [[currentDay - 1, "previousDay", "prev"], [currentDay + 1, "nextDay", "next"]]) {
    if (!days[day - 1]) continue;
    const navLink = make("a", {className: "text-link", text: `${phrase(label)} · ${days[day - 1].short}`});
    navLink.rel = direction;
    navLink.href = urlFor(day, "#field-notes");
    navLink.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectDay(day, "#field-notes");
      $("field-day-title").focus({preventScroll: true});
      $("field-notes").scrollIntoView();
    });
    adjacentDays.append(navLink);
  }
  $("field-content").replaceChildren(content, ...stops.map(renderFieldStop), adjacentDays);
}

let dialogOpener;
const dialog = $("viewer");

function showDialog(title, ...body) {
  dialogOpener = document.activeElement;
  $("viewer-title").textContent = title;
  $("viewer-content").replaceChildren(...body);
  dialog.showModal();
  dialog.querySelector("button").focus();
}

dialog.addEventListener("close", () => dialogOpener?.focus({preventScroll: true}));

function showScene(story) {
  const body = make("div", {className: "encounter-body"});
  const label = make("p", {className: "eyebrow section-kicker", text: phrase("fictionLabel") + " · " + localized(story.place)});
  const scene = make("p", {text: localized(story.scene)});
  const choices = make("div", {className: "encounter-actions"});
  const response = make("p", {className: "encounter-result"});
  response.setAttribute("role", "status");
  response.hidden = true;
  story.choices.forEach(([choice, outcome]) => {
    const button = make("button", {className: "button", text: localized(choice)});
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      choices.querySelectorAll("button").forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
      response.hidden = false;
      response.textContent = localized(outcome);
    });
    choices.append(button);
  });
  const routeLink = link(urlFor(story.day, "#route"), phrase("showDay"));
  routeLink.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.close();
    selectDay(story.day, "#route");
    requestAnimationFrame(() => {
      const heading = $("route-title");
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
      $("route").scrollIntoView();
    });
  });
  body.append(label, scene, choices, response, routeLink);
  showDialog(localized(story.title), body);
}

function renderStories() {
  const cards = stories.map((story) => {
    const card = make("article", {className: "story-card"});
    card.dataset.place = story.fieldStop;
    const stop = days[story.day - 1].fieldStops.find(({id}) => id === story.fieldStop);
    const cover = stop.photos[0];
    const photo = make("img");
    photo.src = cover.src;
    photo.alt = "";
    photo.loading = "lazy";
    photo.width = cover.width;
    photo.height = cover.height;
    const frame = make("div", {className: "story-image"});
    frame.append(photo);
    const copy = make("div", {className: "story-copy"});
    copy.append(
      make("p", {className: "eyebrow section-kicker", text: localized(story.place)}),
      make("h3", {text: localized(story.title)}),
      make("p", {text: localized(story.teaser)}),
      fieldStopLink(story.day, stop.id, localized(story.startLabel), "button")
    );
    card.append(frame, copy);
    return card;
  });
  $("story-list").replaceChildren(...cards);
}

function renderSources() {
  $("source-links").replaceChildren(...sources.map(([label, url]) => {
    const item = make("li");
    item.append(link(localized(url), phrase(label)));
    return item;
  }));
}

function chartElement(tag, attributes) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function renderElevation(day) {
  const container = $("elevation");
  if (!day) {
    container.replaceChildren();
    $("profile-range").textContent = routeError ? phrase("routeError") : "";
    return;
  }
  const points = day.profile.flat();
  const elevation = points.map((point) => point[1]);
  const minimum = Math.min(...elevation);
  const maximum = Math.max(...elevation);
  const end = points.at(-1)[0];
  const range = maximum - minimum || 1;
  const format = new Intl.NumberFormat(document.documentElement.lang);
  const stats = `${format.format(minimum)}–${format.format(maximum)} m`;
  $("profile-range").textContent = stats;
  const chart = chartElement("svg", {viewBox: "0 0 900 85", preserveAspectRatio: "none", role: "img", "aria-label": `${phrase("profileAlt")} · ${stats}`});
  [12, 40, 78].forEach((y) => chart.append(chartElement("line", {x1: 0, y1: y, x2: 900, y2: y, class: "profile-axis"})));
  day.profile.forEach((segment) => {
    const coords = segment.map(([distance, altitude]) => [
      (distance * 900 / (end || 1)).toFixed(1),
      (74 - (altitude - minimum) * 62 / range).toFixed(1)
    ]);
    const line = coords.map((point) => point.join(",")).join(" ");
    chart.append(chartElement("polygon", {points: `${coords[0][0]},78 ${line} ${coords.at(-1)[0]},78`, class: "profile-fill"}));
    chart.append(chartElement("polyline", {points: line, class: "profile-line"}));
  });
  container.replaceChildren(chart);
}

function renderMapText() {
  const status = $("map-state");
  const reason = routeError ? "routeError" : mapState?.missingTiles ? "tileError" : "";
  status.hidden = !reason;
  status.textContent = reason ? phrase(reason) : "";
  if (!mapState) return;
  for (const [index, marker] of mapState.markers.entries()) {
    const name = `${dayLabel(index + 1)} · ${journey(days[index])}`;
    marker.getElement().setAttribute("aria-label", name);
    marker.getElement().title = name;
  }
  const zoomLabels = language === "zh" ? ["放大", "缩小"] : ["Zoom in", "Zoom out"];
  $("map").querySelectorAll(".leaflet-control-zoom a").forEach((anchor, index) => {
    anchor.title = zoomLabels[index];
    anchor.setAttribute("aria-label", zoomLabels[index]);
  });
}

function showMap(overview) {
  if (!mapState) return;
  mapState.overview = overview;
  const {map, traces, markers, bounds} = mapState;
  const currentBounds = overview ? bounds : traces[currentDay - 1].getBounds();
  map.fitBounds(currentBounds, {padding: [32, 30], maxZoom: overview ? 12 : 13, animate: false});
  traces.forEach((trace, index) => {
    const active = index + 1 === currentDay;
    trace.setStyle({color: active ? "#974968" : "#465e89", opacity: active ? 1 : .78, weight: active ? 5 : 3});
    if (active) trace.bringToFront();
    markers[index].getElement().classList.toggle("is-active", active);
  });

}

async function loadMap(focusDay) {
  try {
    const response = await fetch("assets/route.json");
    if (!response.ok) throw new Error("Route data request failed");
    const {days: data} = await response.json();
    const leaflet = window.L;
    if (data.length !== days.length || !leaflet) throw new Error("Route layers unavailable");
    const map = leaflet.map($("map"), {scrollWheelZoom: false, maxZoom: 18});
    const traces = data.map(({lines}, index) => leaflet.polyline(lines).addTo(map).on("click", () => selectDay(index + 1, "#route")));
    const markers = data.map(({lines}, index) => {
      const icon = leaflet.divIcon({className: "day-pin", html: String(index + 1), iconSize: [27, 27]});
      return leaflet.marker(lines[0][0], {icon, alt: days[index].from}).addTo(map).on("click", () => selectDay(index + 1, "#route"));
    });
    const bounds = leaflet.featureGroup(traces).getBounds();
    mapState = {data, map, traces, markers, bounds, overview: !focusDay, missingTiles: false};
    map.attributionControl.setPrefix(false);
    leaflet.control.scale({imperial: false}).addTo(map);
    let tileLoaded = false;
    const tiles = leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    });
    tiles.on("loading", () => { tileLoaded = false; });
    tiles.on("tileload", () => {
      tileLoaded = true;
      if (mapState.missingTiles) {
        mapState.missingTiles = false;
        renderMapText();
      }
    });
    tiles.on("load", () => {
      mapState.missingTiles = !tileLoaded;
      renderMapText();
    });
    tiles.addTo(map);
    showMap(!focusDay && !new URLSearchParams(location.search).has("day"));
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => map.invalidateSize({pan: false})).observe($("map"));
    }
    $("map-reset").disabled = false;
  } catch (error) {
    console.warn("The route map failed to initialize.", error);
    routeError = true;
  }
  renderMapText();
  renderElevation(mapState?.data[currentDay - 1]);
}

function renderCurrentDay() {
  renderDayList();
  renderStage();
  renderFieldNotes();
  renderElevation(mapState?.data[currentDay - 1]);
}

function selectDay(day, anchor) {
  const direction = Math.sign(day - currentDay);
  currentDay = day;
  const nextUrl = urlFor(day, anchor);
  if (nextUrl.href !== location.href) history.pushState(null, "", nextUrl);
  if (direction) {
    renderCurrentDay();
    const content = document.querySelector(anchor === "#field-notes" ? ".field-grid" : ".day-card-body");
    slideIn(content, direction * 12, 0);
  }
  showMap(false);
}

function renderPage() {
  applyTranslations();
  renderCurrentDay();
  renderStories();
  renderSources();
  renderMapText();
}

$("language").addEventListener("click", () => {
  language = language === "en" ? "zh" : "en";
  savePreference("language", language);
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
  renderPage();
});

$("theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  savePreference("theme", theme);
  updateTheme();
});

$("map-reset").disabled = true;
$("map-reset").addEventListener("click", () => showMap(true));
function restoreFieldStop() {
  const stop = days[currentDay - 1].fieldStops?.find(({id}) => location.hash === `#${id}`);
  if (stop) requestAnimationFrame(() => $(stop.id)?.scrollIntoView({behavior: "instant"}));
}

window.addEventListener("popstate", () => {
  const focusDay = readUrl();
  renderPage();
  showMap(!focusDay);
  restoreFieldStop();
});

const focusDay = readUrl();
renderPage();
restoreFieldStop();
loadMap(focusDay);
