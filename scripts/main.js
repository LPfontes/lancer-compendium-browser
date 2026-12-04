/**
 * Lancer — C/C Compêndio: Ponto de Entrada do Módulo para Foundry VTT (v11, v12 e v13)
 * Usa `lancer-data` e `compcon-locales` no lugar de packs de Journal.
 */

import { MODULE_ID } from "./search-index.js";
import { isCompendioOpen, openCompendio, resetCompendioCache, toggleCompendio } from "./compendio-app.js";

Hooks.once("init", () => {
  // Idioma dos dados e regras SRD (compcon-locales)
  game.settings.register(MODULE_ID, "locale", {
    name: "Idioma do Compêndio",
    hint: "Escolha entre Português (Brasil) via compcon-locales ou Inglês original (lancer-data).",
    scope: "client",
    config: true,
    type: String,
    choices: {
      pt_BR: "Português (Brasil)",
      en: "English (Original)"
    },
    default: "pt_BR",
    onChange: () => {
      resetCompendioCache();
    }
  });

  // Tema visual do usuário (Claro GMS / Escuro Terminal)
  game.settings.register(MODULE_ID, "theme", {
    name: "Tema da Janela de Regras",
    hint: "Escolha entre o tema Claro (estilo GMS) ou Escuro (Terminal).",
    scope: "client",
    config: true,
    type: String,
    choices: {
      light: "Claro (GMS)",
      dark: "Escuro (Terminal)"
    },
    default: "light"
  });

  // Favoritos salvos por cliente
  game.settings.register(MODULE_ID, "favorites", {
    name: "Favoritos do Compêndio",
    scope: "client",
    config: false,
    type: Array,
    default: []
  });

  // Escala de fonte salva por cliente (padrão: 115%)
  game.settings.register(MODULE_ID, "fontScale", {
    name: "Tamanho da Fonte do Compêndio",
    scope: "client",
    config: false,
    type: Number,
    default: 115
  });

  // Atalho global configurável (padrão: Ctrl + Shift + L)
  if (game.keybindings?.register) {
    game.keybindings.register(MODULE_ID, "toggleCompendio", {
      name: "Abrir/Fechar C/C Compêndio de Regras",
      hint: "Abre ou fecha a janela de referência de regras de Lancer.",
      editable: [
        {
          key: "KeyL",
          modifiers: ["Control", "Shift"]
        }
      ],
      onDown: () => {
        toggleCompendio();
        return true;
      },
      precedence: CONST.KEYBINDING_PRECEDENCE?.NORMAL ?? 0
    });
  }
});

Hooks.once("ready", () => {
  const api = {
    open: (opts) => openCompendio(opts),
    toggle: () => toggleCompendio(),
    search: (query) => openCompendio({ query }),
    openPage: (journalId, pageId, topicId = null) => openCompendio({ journalId, pageId, topicId }),
    openShortcut: (shortcutId) => openCompendio({ shortcutId }),
    openQuickRef: () => openCompendio({ shortcutId: "ref-combate" })
  };

  const mod = game.modules.get(MODULE_ID);
  if (mod) mod.api = api;
  globalThis.LancerCompendio = api;

  injectSceneControlsButton(document);

  console.log(`${MODULE_ID} | C/C Compêndio (lancer-data + compcon-locales) pronto.`);
});

const CONTROL_LABEL = "C/C // Compêndio de Regras (Lancer)";

/**
 * Sincroniza o estado ativo (`aria-pressed` / `.active`) do ícone na barra lateral esquerda.
 * @param {boolean} isOpen
 */
function syncSceneControlState(isOpen) {
  document
    .querySelectorAll('[data-lancer-compendio-btn="true"]')
    .forEach((el) => {
      if (el.tagName === "BUTTON") {
        el.setAttribute("aria-pressed", String(Boolean(isOpen)));
      } else {
        el.classList.toggle("active", Boolean(isOpen));
      }
    });
}

/**
 * Injeta o botão do Compêndio no padrão nativo do Foundry dentro de
 * `#ui-left-column-1 > #scene-controls > #scene-controls-layers` (v13)
 * ou `#controls > ol.main-controls` (v11/v12), sempre visível independente da camada ativa.
 */
function injectSceneControlsButton(html) {
  const root = html instanceof HTMLElement || html instanceof Document ? html : html?.[0];
  if (!root) return;

  // Foundry VTT v13: <menu id="scene-controls-layers">
  const layersMenu =
    root.matches?.("#scene-controls-layers")
      ? root
      : root.querySelector("#scene-controls-layers");

  if (layersMenu) {
    if (layersMenu.querySelector('[data-lancer-compendio-btn="true"]')) {
      syncSceneControlState(isCompendioOpen());
      return;
    }

    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "control ui-control layer icon fa-solid fa-book-open";
    btn.dataset.control = "lancer-cc-compendio";
    btn.dataset.lancerCompendioBtn = "true";
    btn.dataset.tooltip = CONTROL_LABEL;
    btn.setAttribute("aria-label", CONTROL_LABEL);
    btn.setAttribute("aria-pressed", String(isCompendioOpen()));

    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      toggleCompendio();
    });

    li.appendChild(btn);
    layersMenu.appendChild(li);
    return;
  }

  // Fallback Foundry VTT v11 / v12: <ol class="main-controls">
  const legacyList = root.querySelector("ol.main-controls");
  if (legacyList) {
    if (legacyList.querySelector('[data-lancer-compendio-btn="true"]')) {
      syncSceneControlState(isCompendioOpen());
      return;
    }

    const li = document.createElement("li");
    li.className = `scene-control${isCompendioOpen() ? " active" : ""}`;
    li.dataset.control = "lancer-cc-compendio";
    li.dataset.lancerCompendioBtn = "true";
    li.dataset.tooltip = CONTROL_LABEL;
    li.setAttribute("aria-label", CONTROL_LABEL);
    li.innerHTML = `<i class="fa-solid fa-book-open"></i>`;

    li.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      toggleCompendio();
    });

    legacyList.appendChild(li);
  }
}

Hooks.on("renderSceneControls", (_app, html) => injectSceneControlsButton(html));
Hooks.on("lancerCompendio.toggle", (isOpen) => syncSceneControlState(isOpen));

/**
 * Injeta botão de acesso rápido na aba de Diários (JournalDirectory) e Compêndios (CompendiumDirectory).
 */
function injectDirectoryButton(html) {
  const root = html instanceof HTMLElement ? html : html?.[0];
  if (!root || root.querySelector(".lancer-cc-dir-btn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lancer-cc-dir-btn";
  btn.innerHTML = `<i class="fa-solid fa-book-open"></i> <span>C/C // Referência de Regras</span>`;
  btn.addEventListener("click", (ev) => {
    ev.preventDefault();
    openCompendio();
  });

  const headerActions =
    root.querySelector(".header-actions") ??
    root.querySelector(".directory-header") ??
    root.querySelector("header");

  if (headerActions) {
    headerActions.appendChild(btn);
  }
}

Hooks.on("renderJournalDirectory", (_app, html) => injectDirectoryButton(html));
Hooks.on("renderCompendiumDirectory", (_app, html) => injectDirectoryButton(html));
