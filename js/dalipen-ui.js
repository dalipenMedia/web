(function () {
  "use strict";

  var languages = [
    { code: "en", label: "English", prefix: "" },
    { code: "zh", label: "中文", prefix: "zh" },
    { code: "hi", label: "हिन्दी", prefix: "hi" },
    { code: "pt", label: "Português", prefix: "pt" }
  ];

  var LANGUAGE_STORAGE_KEY = "dalipen:last-language";
  var PLATFORM_URL = "https://platform.dalipen.com/home";

  var pageTargets = {
    home: {
      en: "/",
      zh: "/zh/",
      hi: "/hi/",
      pt: "/pt/"
    },
    kolay: {
      en: "/kolay.html",
      zh: "/zh/kolay.html",
      hi: "/hi/kolay.html",
      pt: "/pt/kolay.html"
    },
    privacy: {
      en: "/privacy-policy.html",
      zh: "/zh/privacy-policy.html",
      hi: "/hi/privacy-policy.html",
      pt: "/pt/privacy-policy.html"
    },
    contact: {
      en: "/contact.html",
      hi: "/hi/contact.html"
    },
    about: {
      en: "/about.html"
    }
  };

  var uiText = {
    en: {
      language: "Language",
      home: "Home",
      platform: "AIGC平台",
      kolay: "Kolay",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      userAgreement: "User Agreement",
      about: "About",
      contact: "Contact",
      products: "Products",
      company: "Company",
      tagline: "AI-powered video and multimedia tools",
      kolayMaker: "Kolay Video Maker",
      aiChat: "AIGC平台",
      copyright: "Copyright © 2025 dalipen.com - All rights reserved."
    },
    zh: {
      language: "语言",
      home: "首页",
      platform: "AIGC平台",
      kolay: "Kolay",
      privacy: "隐私政策",
      terms: "使用条款",
      userAgreement: "用户协议",
      about: "关于我们",
      contact: "联系我们",
      products: "产品",
      company: "公司",
      tagline: "AI驱动的视频和多媒体工具",
      kolayMaker: "Kolay视频制作器",
      aiChat: "AIGC平台",
      copyright: "© 2025 dalipen.com - 版权所有。"
    },
    hi: {
      language: "भाषा",
      home: "होम",
      platform: "AIGC平台",
      kolay: "Kolay",
      privacy: "गोपनीयता नीति",
      terms: "उपयोग की शर्तें",
      userAgreement: "उपयोगकर्ता समझौता",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      products: "उत्पाद",
      company: "कंपनी",
      tagline: "AI-संचालित वीडियो और मल्टीमीडिया टूल",
      kolayMaker: "Kolay वीडियो मेकर",
      aiChat: "AIGC平台",
      copyright: "© 2025 dalipen.com - सर्वाधिकार सुरक्षित।"
    },
    pt: {
      language: "Idioma",
      home: "Início",
      platform: "AIGC平台",
      kolay: "Kolay",
      privacy: "Política de Privacidade",
      terms: "Termos de Uso",
      userAgreement: "Acordo do Usuário",
      about: "Sobre nós",
      contact: "Contato",
      products: "Produtos",
      company: "Empresa",
      tagline: "Ferramentas de vídeo e multimídia com IA",
      kolayMaker: "Criador de Vídeo Kolay",
      aiChat: "AIGC平台",
      copyright: "© 2025 dalipen.com - Todos os direitos reservados."
    }
  };

  var linkRoutes = {
    "/": { type: "page", key: "home", text: "home" },
    "/index": { type: "page", key: "home", text: "home" },
    "/kolay": { type: "page", key: "kolay", text: "kolay" },
    "/privacy-policy": { type: "page", key: "privacy", text: "privacy" },
    "/contact": { type: "page", key: "contact", text: "contact" },
    "/about": { type: "page", key: "about", text: "about" },
    "/kolay/kolay_privacy_policy": { type: "kolayDocument", key: "kolay_privacy_policy", text: "privacy" },
    "/kolay/kolay_terms_of_use": { type: "kolayDocument", key: "kolay_terms_of_use", text: "terms" },
    "/kolay/kolay_user_agreement": { type: "kolayDocument", key: "kolay_user_agreement", text: "userAgreement" }
  };

  var footerTitleKeys = {
    Products: "products",
    "产品": "products",
    "उत्पाद": "products",
    Produtos: "products",
    Company: "company",
    "公司": "company",
    "कंपनी": "company",
    Empresa: "company"
  };

  function isSupportedLanguage(languageCode) {
    return languages.some(function (language) {
      return language.code === languageCode;
    });
  }

  function normalizeLanguage(languageCode) {
    var code = String(languageCode || "").toLowerCase();

    if (code.indexOf("zh") === 0) {
      return "zh";
    }

    if (code.indexOf("hi") === 0) {
      return "hi";
    }

    if (code.indexOf("pt") === 0) {
      return "pt";
    }

    return "en";
  }

  function getStoredLanguage() {
    try {
      var languageCode = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return isSupportedLanguage(languageCode) ? languageCode : "";
    } catch (error) {
      return "";
    }
  }

  function setStoredLanguage(languageCode) {
    if (!isSupportedLanguage(languageCode)) {
      return;
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, languageCode);
    } catch (error) {
      return;
    }
  }

  function getBrowserLanguage() {
    var browserLanguage = navigator.languages && navigator.languages.length ? navigator.languages[0] : navigator.language || "";
    return normalizeLanguage(browserLanguage);
  }

  function getPreferredLanguage() {
    return getStoredLanguage() || getBrowserLanguage();
  }

  function getCurrentLanguage(pathname) {
    var firstPart = pathname.split("/").filter(Boolean)[0];
    return isSupportedLanguage(firstPart) ? firstPart : "en";
  }

  function stripLanguagePrefix(pathname) {
    var parts = pathname.split("/").filter(Boolean);
    if (parts.length && languages.some(function (language) {
      return language.code === parts[0];
    })) {
      parts.shift();
    }
    return "/" + parts.join("/");
  }

  function withLanguagePrefix(languageCode, path) {
    if (languageCode === "en") {
      return path;
    }

    return "/" + languageCode + path;
  }

  function getText(languageCode) {
    return uiText[languageCode] || uiText.en;
  }

  function getTargetForPage(pageKey, languageCode) {
    var targets = pageTargets[pageKey];
    return targets ? targets[languageCode] || targets.en || "" : "";
  }

  function getTargetForKolayDocument(documentKey, languageCode) {
    return withLanguagePrefix(languageCode, "/kolay/" + documentKey + ".html");
  }

  function getPageKey(pathname) {
    var normalized = stripLanguagePrefix(pathname).replace(/\/index\.html$/, "/");

    if (normalized === "/" || normalized === "") {
      return "home";
    }

    if (normalized === "/kolay" || normalized === "/kolay/" || normalized === "/kolay.html") {
      return "kolay";
    }

    if (normalized === "/privacy-policy" || normalized === "/privacy-policy.html") {
      return "privacy";
    }

    if (normalized === "/contact" || normalized === "/contact.html") {
      return "contact";
    }

    if (normalized === "/about" || normalized === "/about.html") {
      return "about";
    }

    return "";
  }

  function getKolayDocument(pathname) {
    var normalized = stripLanguagePrefix(pathname);
    var match = normalized.match(/^\/kolay\/(kolay_(?:privacy_policy|terms_of_use|user_agreement))(?:\.html)?$/);
    return match ? match[1] : "";
  }

  function getLanguageTarget(languageCode) {
    var pathname = window.location.pathname;
    var kolayDocument = getKolayDocument(pathname);

    if (kolayDocument) {
      return getTargetForKolayDocument(kolayDocument, languageCode);
    }

    var pageKey = getPageKey(pathname);
    return pageKey ? getTargetForPage(pageKey, languageCode) || window.location.pathname : window.location.pathname;
  }

  function shouldRedirectToLanguage(preferredLanguage) {
    if (!isSupportedLanguage(preferredLanguage)) {
      return false;
    }

    var currentLanguage = getCurrentLanguage(window.location.pathname);
    return currentLanguage !== preferredLanguage;
  }

  function applyPreferredLanguage() {
    var preferredLanguage = getPreferredLanguage();

    if (!shouldRedirectToLanguage(preferredLanguage)) {
      return false;
    }

    var target = getLanguageTarget(preferredLanguage);
    var currentPath = window.location.pathname;

    if (!target || target === currentPath) {
      return false;
    }

    window.location.replace(target + window.location.search + window.location.hash);
    return true;
  }

  function createLanguageSwitcher(currentLanguage) {
    var item = document.createElement("li");
    item.className = "language-switcher-item";
    var text = getText(currentLanguage);

    var label = document.createElement("label");
    label.className = "sr-only";
    label.setAttribute("for", "dalipen-language-select");
    label.textContent = text.language;

    var select = document.createElement("select");
    select.id = "dalipen-language-select";
    select.className = "language-switcher";
    select.setAttribute("aria-label", text.language);

    languages.forEach(function (language) {
      var option = document.createElement("option");
      option.value = language.code;
      option.textContent = language.label;
      option.selected = language.code === currentLanguage;
      select.appendChild(option);
    });

    select.addEventListener("change", function () {
      var selectedLanguage = select.value;
      setStoredLanguage(selectedLanguage);
      window.location.href = getLanguageTarget(selectedLanguage) + window.location.search + window.location.hash;
    });

    item.appendChild(label);
    item.appendChild(select);
    return item;
  }

  function addLanguageSwitchers() {
    var currentLanguage = getCurrentLanguage(window.location.pathname);

    document.querySelectorAll(".nav-menu-two").forEach(function (menu, index) {
      if (menu.querySelector(".language-switcher")) {
        return;
      }

      var switcher = createLanguageSwitcher(currentLanguage);
      if (index > 0) {
        switcher.querySelector("label").removeAttribute("for");
        switcher.querySelector("select").removeAttribute("id");
      }
      menu.appendChild(switcher);
    });
  }

  function canonicalContentPath(pathname) {
    var normalized = stripLanguagePrefix(pathname).replace(/\/index\.html$/, "/");

    if (normalized.length > 5 && normalized.slice(-5) === ".html") {
      normalized = normalized.slice(0, -5);
    }

    if (normalized.length > 1 && normalized.charAt(normalized.length - 1) === "/") {
      normalized = normalized.slice(0, -1);
    }

    return normalized || "/";
  }

  function getSitePath(anchor) {
    var href = anchor.getAttribute("href");

    if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) {
      return "";
    }

    try {
      var url = new URL(href, window.location.origin);
      var hostname = url.hostname.replace(/^www\./, "");
      var currentHostname = window.location.hostname.replace(/^www\./, "");

      if (hostname !== currentHostname && hostname !== "dalipen.com") {
        return "";
      }

      return canonicalContentPath(url.pathname);
    } catch (error) {
      return "";
    }
  }

  function isPlatformLink(anchor) {
    var href = anchor.getAttribute("href");

    if (!href) {
      return false;
    }

    try {
      var hostname = new URL(href, window.location.origin).hostname;
      return hostname === "platform.dalipen.com";
    } catch (error) {
      return false;
    }
  }

  function shouldLocalizeAnchorText(anchor) {
    return !anchor.querySelector("img") && Boolean(anchor.closest(".nav-menu-two, .footer-dark, footer"));
  }

  function routeTarget(route, languageCode) {
    if (route.type === "kolayDocument") {
      return getTargetForKolayDocument(route.key, languageCode);
    }

    return getTargetForPage(route.key, languageCode);
  }

  function localizeLinks(languageCode) {
    var text = getText(languageCode);

    document.querySelectorAll("a[href]").forEach(function (anchor) {
      if (isPlatformLink(anchor)) {
        anchor.setAttribute("href", PLATFORM_URL);
        if (shouldLocalizeAnchorText(anchor)) {
          anchor.textContent = text.platform;
        }
        return;
      }

      var route = linkRoutes[getSitePath(anchor)];

      if (!route) {
        return;
      }

      var target = routeTarget(route, languageCode);

      if (target) {
        anchor.setAttribute("href", target);
      }

      if (shouldLocalizeAnchorText(anchor)) {
        anchor.textContent = text[route.text];
      }
    });
  }

  function localizeFooterText(languageCode) {
    var text = getText(languageCode);

    document.querySelectorAll(".footer-title").forEach(function (element) {
      var key = footerTitleKeys[element.textContent.trim()];

      if (key) {
        element.textContent = text[key];
      }
    });

    document.querySelectorAll(".footer-text").forEach(function (element) {
      element.textContent = text.tagline;
    });

    document.querySelectorAll(".footer-bottom-text, .footer-copyright-center, .footer-copyright-center p").forEach(function (element) {
      if (!element.children.length) {
        element.textContent = text.copyright;
      }
    });
  }

  function localizeSharedUi() {
    var currentLanguage = getCurrentLanguage(window.location.pathname);

    localizeLinks(currentLanguage);
    localizeFooterText(currentLanguage);
  }

  function ensureMenuButton(nav, wrapper, menu, index) {
    var button = nav.querySelector(".menu-button, .w-nav-button");

    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "menu-button w-nav-button dalipen-menu-button";
      button.innerHTML = "<span></span><span></span><span></span>";
      wrapper.appendChild(button);
    }

    var menuId = menu.id || "dalipen-nav-menu-" + index;
    menu.id = menuId;

    button.classList.add("dalipen-menu-button");
    button.setAttribute("aria-label", "Toggle navigation");
    button.setAttribute("aria-controls", menuId);
    button.setAttribute("aria-expanded", "false");

    if (button.tagName.toLowerCase() !== "button") {
      button.setAttribute("role", "button");
      button.setAttribute("tabindex", "0");
    }

    return button;
  }

  function setNavOpen(nav, button, isOpen) {
    nav.classList.toggle("dalipen-nav-open", isOpen);
    button.classList.toggle("w--open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  }

  function setupMobileNavigation() {
    document.querySelectorAll(".navbar-logo-left-container").forEach(function (nav, index) {
      var wrapper = nav.querySelector(".navbar-wrapper");
      var menu = nav.querySelector(".nav-menu-wrapper");

      if (!wrapper || !menu) {
        return;
      }

      nav.classList.add("dalipen-nav");
      var button = ensureMenuButton(nav, wrapper, menu, index);

      button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setNavOpen(nav, button, !nav.classList.contains("dalipen-nav-open"));
      }, true);

      button.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setNavOpen(nav, button, !nav.classList.contains("dalipen-nav-open"));
        }
      });

      menu.addEventListener("click", function (event) {
        if (event.target.closest("a") || event.target.closest(".language-switcher")) {
          setNavOpen(nav, button, false);
        }
      });

      document.addEventListener("click", function (event) {
        if (!nav.contains(event.target)) {
          setNavOpen(nav, button, false);
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 991) {
          setNavOpen(nav, button, false);
        }
      });
    });
  }

  function markCurrentLanguage() {
    var currentLanguage = getCurrentLanguage(window.location.pathname);

    document.documentElement.setAttribute("lang", currentLanguage);
    document.documentElement.setAttribute("data-language", currentLanguage);
  }

  function init() {
    if (applyPreferredLanguage()) {
      return;
    }

    document.body.classList.add("dalipen-ui-ready");
    markCurrentLanguage();
    localizeSharedUi();
    addLanguageSwitchers();
    setupMobileNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
