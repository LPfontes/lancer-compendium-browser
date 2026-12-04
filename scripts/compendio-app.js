/**
 * Lancer — C/C Compêndio: Adaptador da Janela para Foundry VTT (v11, v12 e v13)
 * Carrega diretamente de `lancer-data` + `compcon-locales` (sem dependência de packs).
 * Usa ApplicationV2 nativo no v12/v13 e Application clássico como fallback no v11.
 */

import { CompendioSearchIndex, MODULE_ID, escapeHtml } from "./search-index.js";
import { loadLancerCompendioDocuments } from "./lancer-data-loader.js";
import { CompendioUI } from "./compendio-ui.js";

/** @type {Map<string, CompendioSearchIndex>} */
const cachedIndexes = new Map();
/** @type {Map<string, Promise<CompendioSearchIndex>>} */
const loadingPromises = new Map();
let singletonWindow = null;

/**
 * Retorna o idioma configurado (`pt_BR` ou `en`).
 */
export function getActiveLocale() {
  return getClientSetting("locale", "pt_BR") === "en" ? "en" : "pt_BR";
}

/**
 * Invalida o cache do índice.
 */
export function resetCompendioCache() {
  cachedIndexes.clear();
  loadingPromises.clear();
}

/**
 * Carrega e indexa os dados oficiais de `lancer-data` + `compcon-locales`.
 * @param {"pt_BR"|"en"} [locale]
 * @returns {Promise<CompendioSearchIndex>}
 */
export async function getCompendioIndex(locale = getActiveLocale()) {
  if (cachedIndexes.has(locale)) {
    return cachedIndexes.get(locale);
  }
  if (loadingPromises.has(locale)) {
    return loadingPromises.get(locale);
  }

  const promise = (async () => {
    const docs = await loadLancerCompendioDocuments({ locale });
    const index = new CompendioSearchIndex().build(docs, { includeGMOnly: true });
    cachedIndexes.set(locale, index);
    loadingPromises.delete(locale);
    return index;
  })();

  loadingPromises.set(locale, promise);
  return promise;
}

/**
 * Enriquecimento de HTML compatível com Foundry v11, v12 e v13.
 * @param {string} html
 * @returns {Promise<string>}
 */
async function enrichFoundryHtml(html) {
  const impl = foundry?.applications?.ux?.TextEditor?.implementation ?? globalThis.TextEditor;
  if (!impl?.enrichHTML) return html;
  try {
    return await impl.enrichHTML(html, { async: true });
  } catch {
    return html;
  }
}

/**
 * Envia um trecho de regra formatado no estilo COMP/CON para o Chat do Foundry.
 */
async function sendRuleToChat({ title, breadcrumb, pageRef, html }) {
  const rightMeta = [breadcrumb, pageRef].filter(Boolean).join(" · ");
  const content = `
    <div class="lancer-cc-chat-card">
      <div class="lancer-cc-chat-header">
        <span class="lancer-cc-chat-badge">C/C // REGRA</span>
        ${rightMeta ? `<span class="lancer-cc-chat-crumb">${escapeHtml(rightMeta)}</span>` : ""}
      </div>
      <div class="lancer-cc-chat-title">${escapeHtml(title)}</div>
      <div class="lancer-cc-chat-body">${html}</div>
    </div>
  `;

  await ChatMessage.create({
    content,
    speaker: ChatMessage.getSpeaker()
  });
}

function getClientSetting(key, fallback) {
  try {
    return game.settings.get(MODULE_ID, key);
  } catch {
    try {
      const raw = localStorage.getItem(`${MODULE_ID}.${key}`);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
}

function setClientSetting(key, value) {
  try {
    game.settings.set(MODULE_ID, key, value);
  } catch {
    try {
      localStorage.setItem(`${MODULE_ID}.${key}`, JSON.stringify(value));
    } catch {
      // ignora erro de quota
    }
  }
}

/**
 * Cria o controlador de UI conectado ao ambiente Foundry.
 */
function buildUiController(index, locale, onLocaleChanged) {
  return new CompendioUI({
    index,
    locale,
    enrichHTML: enrichFoundryHtml,
    onSendToChat: sendRuleToChat,
    onOpenJournal: null,
    onToggleLocale: async (nextLocale) => {
      setClientSetting("locale", nextLocale);
      await onLocaleChanged(nextLocale);
    },
    getTheme: () => getClientSetting("theme", "light"),
    setTheme: (theme) => setClientSetting("theme", theme),
    getFontScale: () => getClientSetting("fontScale", 115),
    setFontScale: (scale) => setClientSetting("fontScale", scale),
    getFavorites: () => getClientSetting("favorites", []),
    setFavorites: (favs) => setClientSetting("favorites", favs),
    canViewGM: true
  });
}

/**
 * Aplica comandos de navegação inicial (busca, página ou atalho) sobre o controlador montado.
 */
function applyPendingAction(uiController, action) {
  if (!uiController || !action) return;
  if (action.query) {
    uiController.focusSearch(action.query);
  } else if (action.shortcutId) {
    uiController.openShortcut(action.shortcutId);
  } else if (action.journalId) {
    uiController.openPageByIds(action.journalId, action.pageId, action.topicId ?? null);
  }
}

/**
 * Cria a instância da janela usando ApplicationV2 (v12/v13) ou Application (v11).
 */
function createWindowInstance() {
  const AppV2 = foundry?.applications?.api?.ApplicationV2;

  if (AppV2) {
    class LancerCompendioAppV2 extends AppV2 {
      static DEFAULT_OPTIONS = {
        id: "lancer-cc-compendio",
        classes: ["lancer-cc-window"],
        tag: "div",
        position: {
          width: Math.min(1140, Math.max(760, window.innerWidth - 120)),
          height: Math.min(760, Math.max(540, window.innerHeight - 100))
        },
        window: {
          title: "C/C // Compêndio — Lancer SRD & Dados",
          icon: "fa-solid fa-book-open",
          resizable: true,
          minimizable: true
        }
      };

      constructor(options = {}) {
        super(options);
        this._ui = null;
        this._pendingAction = null;
      }

      setPendingAction(action) {
        this._pendingAction = action;
        if (this.rendered && this._ui) {
          applyPendingAction(this._ui, action);
          this._pendingAction = null;
        }
      }

      async _renderHTML() {
        const wrapper = document.createElement("div");
        wrapper.className = "lancer-cc-mount";

        try {
          const locale = getActiveLocale();
          const index = await getCompendioIndex(locale);
          const prevState = this._ui
            ? {
                pageKey: this._ui.state.activePageKey,
                query: this._ui.state.query
              }
            : null;

          if (this._ui) this._ui.destroy();
          this._ui = buildUiController(index, locale, async () => {
            await this.render({ force: true });
          });
          this._ui.mount(wrapper);

          if (this._pendingAction) {
            applyPendingAction(this._ui, this._pendingAction);
            this._pendingAction = null;
          } else if (prevState?.query) {
            this._ui.focusSearch(prevState.query);
          } else if (prevState?.pageKey) {
            this._ui.openPage(prevState.pageKey, { pushHistory: false });
          }
        } catch (err) {
          console.error("Lancer Compêndio | Erro ao carregar dados:", err);
          wrapper.innerHTML = `
            <div class="lancer-cc-error">
              <h3>Falha ao carregar o Compêndio</h3>
              <p>${escapeHtml(err.message || String(err))}</p>
            </div>
          `;
        }

        return wrapper;
      }

      _replaceHTML(result, content) {
        content.replaceChildren(result);
        Hooks.callAll("lancerCompendio.toggle", true);
      }

      _onClose(options) {
        super._onClose?.(options);
        if (this._ui) {
          this._ui.destroy();
          this._ui = null;
        }
        Hooks.callAll("lancerCompendio.toggle", false);
      }
    }

    return new LancerCompendioAppV2();
  }

  // Fallback para Foundry VTT v11 (Application clássico)
  class LancerCompendioAppV1 extends Application {
    static get defaultOptions() {
      return foundry.utils.mergeObject(super.defaultOptions, {
        id: "lancer-cc-compendio",
        title: "C/C // Compêndio — Lancer SRD & Dados",
        classes: ["lancer-cc-window", "lancer-cc-v1"],
        width: Math.min(1140, Math.max(760, window.innerWidth - 120)),
        height: Math.min(760, Math.max(540, window.innerHeight - 100)),
        resizable: true,
        minimizable: true
      });
    }

    constructor(options = {}) {
      super(options);
      this._ui = null;
      this._pendingAction = null;
    }

    setPendingAction(action) {
      this._pendingAction = action;
      if (this.rendered && this._ui) {
        applyPendingAction(this._ui, action);
        this._pendingAction = null;
      }
    }

    async _renderInner() {
      const mount = document.createElement("div");
      mount.className = "lancer-cc-mount";
      try {
        const locale = getActiveLocale();
        const index = await getCompendioIndex(locale);
        if (this._ui) this._ui.destroy();
        this._ui = buildUiController(index, locale, async () => {
          await this.render(true);
        });
        this._ui.mount(mount);

        if (this._pendingAction) {
          applyPendingAction(this._ui, this._pendingAction);
          this._pendingAction = null;
        }
      } catch (err) {
        console.error("Lancer Compêndio | Erro ao carregar dados:", err);
        mount.innerHTML = `<div class="lancer-cc-error"><h3>Falha ao carregar o Compêndio</h3><p>${escapeHtml(err.message || String(err))}</p></div>`;
      }
      return globalThis.jQuery ? globalThis.jQuery(mount) : mount;
    }

    async _render(...args) {
      const res = await super._render(...args);
      Hooks.callAll("lancerCompendio.toggle", true);
      return res;
    }

    async close(options) {
      if (this._ui) {
        this._ui.destroy();
        this._ui = null;
      }
      const res = await super.close(options);
      Hooks.callAll("lancerCompendio.toggle", false);
      return res;
    }
  }

  return new LancerCompendioAppV1();
}

/**
 * Abre (ou traz para frente) a janela de Referência de Regras.
 */
export async function openCompendio(options = {}) {
  if (!singletonWindow) {
    singletonWindow = createWindowInstance();
  }

  const hasAction = Boolean(options.query || options.journalId || options.shortcutId);
  if (hasAction) {
    singletonWindow.setPendingAction(options);
  }

  if (singletonWindow.rendered) {
    if (typeof singletonWindow.bringToFront === "function") {
      singletonWindow.bringToFront();
    } else if (typeof singletonWindow.bringToTop === "function") {
      singletonWindow.bringToTop();
    }
    if (singletonWindow.minimized && typeof singletonWindow.maximize === "function") {
      await singletonWindow.maximize();
    }
    return singletonWindow;
  }

  await singletonWindow.render({ force: true });
  return singletonWindow;
}

/**
 * Retorna se a janela do Compêndio está atualmente aberta.
 */
export function isCompendioOpen() {
  return Boolean(singletonWindow?.rendered);
}

/**
 * Alterna (abre/fecha) a janela de Referência de Regras.
 */
export async function toggleCompendio() {
  if (singletonWindow?.rendered) {
    await singletonWindow.close();
    return null;
  }
  return openCompendio();
}
