(() => {
  "use strict";

  const texts = EXHIBITION_TEXTS;
  const images = EXHIBITION_IMAGES;
  const app = document.querySelector("#app");
  const curtain = document.querySelector("#curtain");
  const storageKey = "wahl-der-wirklichkeit-journey-v2";
  const pathIds = ["democracy", "monarchy", "dictatorship"];
  const state = {
    firstVisited: new Set(),
    throughVisited: new Set(),
    revealed: false,
    mode: "first",
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    timers: [],
    scrollHandler: null,
    thresholdHandler: null,
    observer: null,
    collapseStarted: false
  };

  document.title = texts.meta.title;
  document.querySelector('meta[name="description"]').content = texts.meta.description;
  loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved || typeof saved !== "object") return;
      if (saved.revealed === true) {
        localStorage.removeItem(storageKey);
        return;
      }
      state.firstVisited = new Set(Array.isArray(saved.firstVisited) ? saved.firstVisited.filter((id) => pathIds.includes(id)) : []);
      state.throughVisited = new Set(Array.isArray(saved.throughVisited) ? saved.throughVisited.filter((id) => pathIds.includes(id)) : []);
      state.mode = "first";
    } catch (error) {
      console.warn("Der Ausstellungsfortschritt konnte nicht geladen werden.", error);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        firstVisited: [...state.firstVisited],
        throughVisited: [...state.throughVisited],
        revealed: state.revealed,
        mode: state.mode
      }));
    } catch (error) {
      console.warn("Der Ausstellungsfortschritt konnte nicht gespeichert werden.", error);
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function button(label, className, action, attrs = "") {
    return `<button type="button" class="${className}" data-action="${action}" ${attrs}>${escapeHtml(label)}</button>`;
  }

  function imageMarkup(key, alt, className = "") {
    const src = images[key] ? escapeHtml(images[key]) : "";
    return `<div class="image-frame ${className}" data-image-frame>
      ${src ? `<img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" data-parallax>` : `<span class="image-placeholder">${escapeHtml(texts.meta.missingImage)}</span>`}
      <span class="image-shade" aria-hidden="true"></span>
    </div>`;
  }

  function footerMarkup() {
    return `<footer class="site-footer">
      <span>${escapeHtml(texts.meta.footer)}</span>
      <span>${escapeHtml(texts.meta.imageCredit)}</span>
    </footer>`;
  }

  function modeControls() {
    if (!state.revealed) return "";
    return `<div class="mode-controls" role="group" aria-label="${escapeHtml(texts.meta.modeLabel)}">
      ${["first", "second"].map((mode) => `<button type="button" data-mode="${mode}" class="${state.mode === mode ? "is-current" : ""}" ${state.mode === mode ? 'aria-pressed="true"' : 'aria-pressed="false"'}>${escapeHtml(texts.meta.modes[mode])}</button>`).join("")}
    </div>`;
  }

  function headerMarkup() {
    return `<header class="path-header">
      ${state.revealed
        ? `<a class="brand-logo-link" href="#home" data-action="home">${logoMarkup("is-navigation-logo")}</a>`
        : `<a class="wordmark" href="#home" data-action="home">${escapeHtml(texts.meta.title)}</a>`}
      <div class="header-center">
        <nav class="path-nav" aria-label="${escapeHtml(texts.accessibility.routeNavigation)}">
          ${pathIds.map((pathId) => `<button type="button" data-path="${pathId}">${escapeHtml(texts.meta.pathShortNames[pathId])}</button>`).join("")}
        </nav>
        ${modeControls()}
      </div>
      ${button(texts.meta.back, "back-button", "home")}
    </header>`;
  }

  function renderLanding() {
    clearAsyncWork();
    const mode = state.mode;
    app.innerHTML = `
      <section class="landing screen-enter" aria-labelledby="landing-title">
        <div class="landing-backdrop" aria-hidden="true"></div>
        ${state.revealed ? `<header class="second-journey-header">
          <a class="brand-logo-link" href="#home" data-action="home">${logoMarkup("is-navigation-logo")}</a>
          ${modeControls()}
        </header>` : ""}
        <div class="landing-heading">
          <h1 id="landing-title">${escapeHtml(texts.meta.prompt)}</h1>
          ${state.revealed ? `<p class="landing-mode-label">${escapeHtml(texts.meta.phaseLabel)} · ${escapeHtml(texts.meta.modes[mode])}</p>
            <p class="landing-instruction">${escapeHtml(texts.meta.modeDescriptions[mode === "first" ? "first" : "second"])}</p>` : ""}
        </div>
        <div class="path-grid" role="group" aria-label="${escapeHtml(texts.accessibility.cardGroup)}">
          ${pathIds.map((id) => {
            const path = texts.paths[id];
            return `<button type="button" class="path-card path-card--${id}" data-path="${id}" aria-label="${escapeHtml(path.name)}. ${escapeHtml(path.cardText)}">
              ${imageMarkup(`${id}Hero`, path.cardText, "path-card-image")}
              <span class="card-wash" aria-hidden="true"></span>
              <span class="path-card-content">
                <span class="card-index">${escapeHtml(path.index)} / WEG</span>
                <span class="card-title">${escapeHtml(path.name)}</span>
                <span class="card-description">${escapeHtml(path.cardText)}</span>
                <span class="card-mood">${escapeHtml(path.cardMood)}</span>
                <span class="card-enter">${escapeHtml(texts.meta.enter)} <span aria-hidden="true">↗</span></span>
              </span>
            </button>`;
          }).join("")}
        </div>
        ${state.revealed ? `<div class="landing-progress" aria-live="polite">
          <span>${escapeHtml(mode === "second" ? texts.meta.secondModeNote : texts.meta.firstModeNote)}</span>
          ${mode === "second" ? `<span>${escapeHtml(texts.meta.progressCount.replace("{count}", state.throughVisited.size))}</span>` : ""}
        </div>` : ""}
      </section>`;

    bindPathControls();
    bindModeControls();
    bindCommonActions();
    refreshParallax();
  }

  function renderPath(id) {
    clearAsyncWork();
    const path = texts.paths[id];
    if (!path) {
      renderLanding();
      return;
    }
    if (!state.revealed) {
      state.firstVisited.add(id);
      state.collapseStarted = false;
    } else if (state.mode === "second") {
      state.throughVisited.add(id);
    }
    saveState();

    const isSecondLook = state.revealed && state.mode === "second";
    const copy = isSecondLook ? path.throughblick : path;
    const seen = state.revealed ? state.throughVisited : state.firstVisited;
    const others = pathIds.filter((pathId) => pathId !== id);
    const routeActions = others.map((pathId) => button(texts.meta.pathNames[pathId], "text-button", `path:${pathId}`)).join("");
    const thresholdContent = renderThreshold(id, seen, isSecondLook);

    app.innerHTML = `
      <article class="path-page path-page--${id} ${isSecondLook ? "is-throughblick" : ""} screen-enter" data-shift="0">
        <div class="atmosphere-grain" aria-hidden="true"></div>
        <div class="fracture-screen" aria-hidden="true">
          <span class="fracture-memory fracture-memory--one"></span>
          <span class="fracture-memory fracture-memory--two"></span>
          <span class="fracture-memory fracture-memory--three"></span>
          <span class="fracture-scanline"></span>
        </div>
        ${headerMarkup()}
        <section class="path-hero">
          ${imageMarkup(`${id}Hero`, copy.heroTitle, "hero-image")}
          <div class="hero-overlay"></div>
          <div class="hero-copy">
            <p class="eyebrow">${escapeHtml(copy.heroEyebrow)}</p>
            <p class="hero-index">${escapeHtml(path.index)} <span>/ 03</span></p>
            <h1>${escapeHtml(copy.heroTitle)}</h1>
            <p class="hero-lead">${escapeHtml(copy.heroLead)}</p>
            <a class="hero-scroll" href="#chapter-0"><span>${escapeHtml(texts.meta.next)}</span><span aria-hidden="true">↓</span></a>
          </div>
          <span class="hero-caption">${escapeHtml(path.theme)}</span>
        </section>
        <section class="quote-band">
          <p>${escapeHtml(copy.openingQuote)}</p>
        </section>
        ${path.sections.map((section, index) => {
          const sectionCopy = isSecondLook ? path.throughblick.sections[index] : section;
          return `<section class="story-section story-section--${index % 2 ? "reverse" : "forward"}${id === "dictatorship" && index === 0 ? " story-title-fit" : ""}" id="chapter-${index}">
            <div class="story-image">${imageMarkup(`${id}${capitalize(section.image)}`, section.imageAlt, "story-photo")}</div>
            <div class="story-copy">
              <p class="eyebrow">${escapeHtml(sectionCopy.eyebrow)}</p>
              <h2>${escapeHtml(sectionCopy.title)}</h2>
              <p>${escapeHtml(sectionCopy.body)}</p>
            </div>
          </section>`;
        }).join("")}
        <section class="path-closing">
          <span class="eyebrow">${escapeHtml(path.closingLabel)}</span>
          <p>${escapeHtml(copy.closing)}</p>
          <div class="path-closing-actions">${button(texts.meta.back, "outline-button", "home")}${routeActions}</div>
        </section>
        ${thresholdContent}
        ${footerMarkup()}
      </article>`;

    bindPathControls();
    bindModeControls();
    bindCommonActions();
    setupScrollAtmosphere();
    refreshParallax();
    observeRevealSections();
    setupAutomaticThreshold();
    setupFractureScreen(id);
  }

  function renderThreshold(id, seen, isSecondLook) {
    const allSeen = seen.size === pathIds.length;
    let message;
    let actions;
    let scrollCue = "";
    if (!state.revealed) {
      message = allSeen
        ? `<p class="threshold-question">${escapeHtml(texts.meta.thresholdQuestion)}</p>
          <p class="threshold-support threshold-auto">${escapeHtml(texts.meta.thresholdAuto)}</p>`
        : `<p class="threshold-question">${escapeHtml(texts.meta.thresholdIncomplete)}</p>`;
      scrollCue = allSeen
        ? `<p class="threshold-scroll-cue">${escapeHtml(texts.meta.thresholdScrollCue)} <span aria-hidden="true">↓</span></p>`
        : "";
      actions = allSeen
        ? ""
        : pathIds.filter((pathId) => !seen.has(pathId)).map((pathId) => button(texts.meta.pathNames[pathId], "threshold-link", `path:${pathId}`)).join("");
    } else if (!isSecondLook) {
      message = `<p class="threshold-question">${escapeHtml(texts.ending.secondJourneyTitle)}</p>
        <p class="threshold-support">${escapeHtml(texts.ending.secondJourneyText)}</p>`;
      actions = button(texts.meta.modes.second, "threshold-button", "set-mode:second");
    } else {
      message = allSeen
        ? `<p class="threshold-question">${escapeHtml(texts.meta.democracyChapter)}</p>`
        : `<p class="threshold-question">${escapeHtml(texts.meta.continuePaths)}</p>`;
      actions = allSeen
        ? button(texts.meta.democracyChapter, "threshold-button", "democracy")
        : pathIds.filter((pathId) => !seen.has(pathId)).map((pathId) => button(texts.meta.pathNames[pathId], "threshold-link", `path:${pathId}`)).join("");
    }

    return `<section class="threshold-section" id="threshold-${id}" aria-labelledby="threshold-title">
      <div class="threshold-inner">
        <span class="threshold-pause" aria-hidden="true"></span>
        <p class="eyebrow">${escapeHtml(texts.meta.thresholdIntro)}</p>
        <h2 id="threshold-title">${message}</h2>
        <div class="threshold-actions">${actions}</div>
        ${scrollCue}
      </div>
    </section>`;
  }

  function logoMarkup(className = "") {
    return `<span class="exhibition-logo ${className}">
      <span class="logo-image-stage">
        <img class="logo-image" src="${escapeHtml(images.logo)}" alt="${escapeHtml(texts.meta.logoAlt)}">
        <span class="logo-light-sweep" aria-hidden="true"></span>
        <span class="logo-placeholder" hidden>${escapeHtml(texts.meta.logoPlaceholder)}</span>
      </span>
    </span>`;
  }

  function renderLogoSequence() {
    clearAsyncWork();
    app.innerHTML = `
      <section class="logo-sequence screen-enter" aria-labelledby="logo-title">
        <p class="eyebrow logo-prelude">${escapeHtml(texts.meta.stage)}</p>
        ${logoMarkup("is-animating")}
        <h1 id="logo-title" class="visually-hidden">${escapeHtml(texts.ending.logoTagline)}</h1>
        <div class="logo-sequence-actions">
          ${button(texts.meta.logoSkip, "logo-skip", "disclosure")}
          ${button(texts.meta.logoContinue, "logo-continue", "disclosure", "disabled")}
        </div>
      </section>`;
    bindCommonActions();
    const delay = state.reducedMotion ? 50 : 7200;
    const timer = window.setTimeout(() => {
      const next = app.querySelector(".logo-continue");
      if (next) {
        next.disabled = false;
        next.classList.add("is-ready");
        next.focus();
      }
    }, delay);
    state.timers.push(timer);
  }

  function renderDisclosure() {
    clearAsyncWork();
    app.innerHTML = `
      <article class="disclosure screen-enter">
        <header class="reveal-header">
          <a class="brand-logo-link" href="#home" data-action="home">${logoMarkup("is-navigation-logo")}</a>
        </header>
        <section class="disclosure-opening">
          <p class="eyebrow">${escapeHtml(texts.meta.stage)}</p>
          <h1>${escapeHtml(texts.ending.confession)}</h1>
          <div class="reveal-list disclosure-reveal" aria-label="${escapeHtml(texts.accessibility.ending)}">
            ${texts.ending.reveal.map((line, index) => `<p class="reveal-line" style="--line-index:${index}">${escapeHtml(line)}</p>`).join("")}
            <p class="reveal-line reveal-final">${escapeHtml(texts.ending.confession)}</p>
          </div>
          <p class="disclosure-explanation">${escapeHtml(texts.ending.explanation)}</p>
          <p class="bridge-copy">${escapeHtml(texts.ending.bridge)}</p>
        </section>
        <section class="reflection-section">
          <div class="section-intro">
            <p class="eyebrow">${escapeHtml(texts.meta.modes.second)}</p>
            <h2>${escapeHtml(texts.ending.reflectionTitle)}</h2>
            <p>${escapeHtml(texts.ending.reflectionIntro)}</p>
          </div>
          <div class="reflection-grid">
            ${texts.ending.reflection.map((item, index) => `<article class="reflection-card">
              <span class="reflection-number">0${index + 1}</span>
              <p class="eyebrow">${escapeHtml(item.term)}</p>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.body)}</p>
            </article>`).join("")}
          </div>
        </section>
        <section class="meta-section">
          <div class="section-intro">
            <p class="eyebrow">${escapeHtml(texts.ending.metaTitle)}</p>
            <h2>${escapeHtml(texts.ending.metaIntro)}</h2>
          </div>
          <div class="meta-details">
            ${texts.ending.metaDetails.map((line, index) => `<p class="meta-line" style="--line-index:${index}">${escapeHtml(line)}</p>`).join("")}
          </div>
          <div class="meta-examples">
            ${texts.ending.metaExamples.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
          </div>
        </section>
        <section class="second-journey-intro">
          <p class="eyebrow">${escapeHtml(texts.ending.secondJourneyTitle)}</p>
          <h2>${escapeHtml(texts.ending.secondJourneyText)}</h2>
          <div class="journey-choice">${modeChoiceButton("first")}${modeChoiceButton("second")}</div>
        </section>
        ${footerMarkup()}
      </article>`;
    bindModeControls(true);
    bindCommonActions();
    observeRevealSections();
  }

  function modeChoiceButton(mode) {
    return `<button type="button" class="journey-mode journey-mode--${mode}" data-mode="${mode}">
      <span class="journey-mode-name">${escapeHtml(texts.meta.modes[mode])}</span>
      <span>${escapeHtml(texts.meta.modeDescriptions[mode])}</span>
      <span class="journey-mode-arrow" aria-hidden="true">↗</span>
    </button>`;
  }

  function renderDemocracyChapter() {
    clearAsyncWork();
    const chapter = texts.democracy;
    app.innerHTML = `
      <article class="democracy-chapter screen-enter">
        ${headerMarkup()}
        <section class="democracy-hero">
          ${imageMarkup("democracyHero", chapter.title, "democracy-image")}
          <div class="hero-overlay"></div>
          <div class="democracy-hero-copy">
            <p class="eyebrow">${escapeHtml(chapter.eyebrow)}</p>
            <h1>${escapeHtml(chapter.title)}</h1>
            <p>${escapeHtml(chapter.lead)}</p>
          </div>
        </section>
        <section class="democracy-mechanisms">
          <div class="section-intro">
            <p class="eyebrow">${escapeHtml(texts.meta.democracyChapter)}</p>
            <h2>${escapeHtml(texts.meta.secondModeNote)}</h2>
          </div>
          <div class="mechanism-list">
            ${chapter.mechanisms.map((item, index) => `<article class="mechanism-row">
              <span>0${index + 1}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.body)}</p>
            </article>`).join("")}
          </div>
        </section>
        <section class="democracy-statement"><p>${escapeHtml(chapter.statement)}</p></section>
        <section class="democracy-next">
          <p class="eyebrow">${escapeHtml(texts.ending.questionsTitle)}</p>
          <h2>${escapeHtml(chapter.closing)}</h2>
          ${button(texts.meta.finalChapter, "threshold-button", "final")}
        </section>
        ${footerMarkup()}
      </article>`;
    bindModeControls();
    bindCommonActions();
    bindPathControls();
    refreshParallax();
    observeRevealSections();
  }

  function renderFinalChapter() {
    clearAsyncWork();
    app.innerHTML = `
      <article class="final-chapter screen-enter">
        <section class="final-reflection">
          <p class="eyebrow">${escapeHtml(texts.meta.finalChapter)}</p>
          <h1>${escapeHtml(texts.ending.questionsTitle)}</h1>
          <div class="final-question-list">
            ${texts.ending.questions.map((question) => `<p>${escapeHtml(question)}</p>`).join("")}
          </div>
        </section>
        <section class="final-logo-section">
          <p class="final-main-message">${escapeHtml(texts.democracy.closing)}</p>
          ${logoMarkup("is-final")}
          <p class="final-disclaimer">${escapeHtml(texts.ending.attribution)}</p>
          ${button(texts.meta.restart, "restart-button", "restart")}
          <small>${escapeHtml(texts.meta.restartNote)}</small>
        </section>
        ${footerMarkup()}
      </article>`;
    bindCommonActions();
    observeRevealSections();
  }

  function bindModeControls(fromDisclosure = false) {
    app.querySelectorAll("[data-mode]").forEach((control) => control.addEventListener("click", () => {
      state.mode = control.dataset.mode === "second" ? "second" : "first";
      saveState();
      if (fromDisclosure) {
        navigate("home");
      } else {
        renderRoute();
      }
    }));
  }

  function bindPathControls() {
    app.querySelectorAll("[data-path]").forEach((control) => control.addEventListener("click", () => {
      navigateToPath(control.dataset.path);
    }));
  }

  function bindCommonActions() {
    app.querySelectorAll('[data-action="home"]').forEach((element) => element.addEventListener("click", (event) => {
      event.preventDefault();
      navigate("home");
    }));
    app.querySelectorAll('[data-action^="path:"]').forEach((element) => element.addEventListener("click", () => {
      navigateToPath(element.dataset.action.slice(5));
    }));
    app.querySelectorAll('[data-action="start-reveal"]').forEach((element) => element.addEventListener("click", startLogoSequence));
    app.querySelectorAll('[data-action="disclosure"]').forEach((element) => element.addEventListener("click", () => navigate("disclosure")));
    app.querySelectorAll('[data-action="democracy"]').forEach((element) => element.addEventListener("click", () => navigate("democracy-next")));
    app.querySelectorAll('[data-action="final"]').forEach((element) => element.addEventListener("click", () => navigate("final")));
    app.querySelectorAll('[data-action="restart"]').forEach((element) => element.addEventListener("click", restart));
    app.querySelectorAll('[data-action^="set-mode:"]').forEach((element) => element.addEventListener("click", () => {
      state.mode = element.dataset.action.slice(9) === "second" ? "second" : "first";
      saveState();
      navigate("home");
    }));
    setupLogoPlaceholders();
  }

  function setupLogoPlaceholders() {
    app.querySelectorAll(".logo-image").forEach((image) => {
      const placeholder = image.parentElement.querySelector(".logo-placeholder");
      const setState = (isMissing) => {
        image.hidden = isMissing;
        placeholder.hidden = !isMissing;
      };
      image.addEventListener("error", () => setState(true), { once: true });
      image.addEventListener("load", () => setState(false), { once: true });
      if (image.complete) setState(image.naturalWidth === 0);
    });
  }

  function navigateToPath(id) {
    if (!texts.paths[id]) return;
    navigate(id);
  }

  function navigate(route) {
    clearAsyncWork();
    curtain.classList.add("is-closing");
    window.setTimeout(() => {
      window.location.hash = route;
      renderRoute();
      window.scrollTo(0, 0);
      curtain.classList.remove("is-closing");
    }, state.reducedMotion ? 0 : 260);
  }

  function startLogoSequence() {
    state.revealed = true;
    state.mode = "first";
    saveState();
    navigate("logo");
  }

  function restart() {
    clearAsyncWork();
    state.firstVisited.clear();
    state.throughVisited.clear();
    state.revealed = false;
    state.mode = "first";
    saveState();
    navigate("home");
  }

  function renderRoute() {
    const route = window.location.hash.slice(1);
    if (texts.paths[route]) {
      renderPath(route);
    } else if (route === "logo" && state.revealed && state.firstVisited.size === pathIds.length) {
      renderLogoSequence();
    } else if (route === "disclosure" && state.revealed) {
      renderDisclosure();
    } else if (route === "democracy-next" && state.revealed && state.throughVisited.size === pathIds.length) {
      renderDemocracyChapter();
    } else if (route === "final" && state.revealed && state.throughVisited.size === pathIds.length) {
      renderFinalChapter();
    } else {
      renderLanding();
    }
  }

  function setupScrollAtmosphere() {
    if (state.scrollHandler) window.removeEventListener("scroll", state.scrollHandler);
    const page = app.querySelector(".path-page");
    if (!page || state.revealed) return;
    state.scrollHandler = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 1;
      page.style.setProperty("--shift", String(Math.max(0, (progress - 0.78) / 0.22)));
      const fracture = state.firstVisited.size === pathIds.length && !state.revealed
        ? Math.max(0, Math.min(1, (progress - 0.92) / 0.08))
        : 0;
      page.style.setProperty("--fracture", String(fracture));
      page.classList.toggle("is-fracturing", fracture > 0);
      page.dataset.shift = progress >= 0.78 ? "true" : "false";
    };
    window.addEventListener("scroll", state.scrollHandler, { passive: true });
    state.scrollHandler();
  }

  function setupAutomaticThreshold() {
    const threshold = app.querySelector(".threshold-section");
    if (state.revealed || state.firstVisited.size !== pathIds.length || !threshold) return;
    if (state.thresholdHandler) window.removeEventListener("scroll", state.thresholdHandler);
    const wait = 900;
    let timer = 0;
    const hasReachedEnd = () => {
      const documentHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      const endBuffer = Math.min(120, window.innerHeight * 0.12);
      return window.scrollY > 0 && window.innerHeight + window.scrollY >= documentHeight - endBuffer;
    };
    state.thresholdHandler = () => {
      if (state.collapseStarted) return;
      if (!hasReachedEnd()) {
        if (timer) {
          window.clearTimeout(timer);
          state.timers = state.timers.filter((pending) => pending !== timer);
          timer = 0;
        }
        threshold.classList.remove("is-ready", "is-awakening");
        return;
      }
      threshold.classList.add("is-ready");
      if (timer) return;
      threshold.classList.add("is-awakening");
      timer = window.setTimeout(() => {
        state.timers = state.timers.filter((pending) => pending !== timer);
        timer = 0;
        if (hasReachedEnd()) beginCollapseTransition();
        else threshold.classList.remove("is-ready", "is-awakening");
      }, wait);
      state.timers.push(timer);
    };
    window.addEventListener("scroll", state.thresholdHandler, { passive: true });
  }

  function setupFractureScreen(id) {
    const screen = app.querySelector(".fracture-screen");
    if (!screen) return;
    ["Hero", "Gallery1", "Gallery2"].forEach((suffix, index) => {
      const image = images[`${id}${suffix}`];
      if (image) screen.querySelector(`.fracture-memory--${["one", "two", "three"][index]}`)
        .style.setProperty("--fracture-image", `url("${image}")`);
    });
  }

  function beginCollapseTransition() {
    if (state.collapseStarted || state.revealed) return;
    const page = app.querySelector(".path-page");
    if (!page) return;
    state.collapseStarted = true;
    page.classList.add("is-collapsing");
    const timer = window.setTimeout(
      startLogoSequence,
      state.reducedMotion ? 0 : 1900
    );
    state.timers.push(timer);
  }

  function refreshParallax() {
    if (state.parallaxHandler) {
      window.removeEventListener("scroll", state.parallaxHandler);
      state.parallaxHandler = null;
    }
    if (state.reducedMotion) return;
    const imagesToMove = app.querySelectorAll("[data-parallax]");
    if (!imagesToMove.length) return;
    state.parallaxHandler = () => {
      imagesToMove.forEach((image) => {
        const rect = image.parentElement.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.035;
        image.style.setProperty("--parallax-y", `${Math.max(-28, Math.min(28, offset))}px`);
      });
    };
    window.addEventListener("scroll", state.parallaxHandler, { passive: true });
    state.parallaxHandler();
  }

  function observeRevealSections() {
    if (state.observer) state.observer.disconnect();
    const elements = app.querySelectorAll(".reflection-card, .fact-row, .meta-line, .meta-examples p, .question-list p, .second-look-point, .mechanism-row, .reveal-line");
    if (state.reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    state.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          state.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => state.observer.observe(element));
  }

  function clearAsyncWork() {
    state.timers.forEach((timer) => window.clearTimeout(timer));
    state.timers = [];
    if (state.scrollHandler) {
      window.removeEventListener("scroll", state.scrollHandler);
      state.scrollHandler = null;
    }
    if (state.thresholdHandler) {
      window.removeEventListener("scroll", state.thresholdHandler);
      state.thresholdHandler = null;
    }
    if (state.observer) {
      state.observer.disconnect();
      state.observer = null;
    }
    if (state.parallaxHandler) {
      window.removeEventListener("scroll", state.parallaxHandler);
      state.parallaxHandler = null;
    }
  }

  function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && window.location.hash !== "#home") navigate("home");
  });
  renderRoute();
})();
