/**
 * Lancer — Livro Básico: Controlador de UI da Janela de Referência de Regras
 * Inspirado no C/C - Compêndio (https://compcon.app/srd), 100% DOM nativo (sem jQuery),
 * compatível com Foundry VTT v11, v12 e v13.
 */

import {
  QUICK_SHORTCUTS,
  SEARCH_CATEGORIES,
  escapeHtml,
  preparePageHtml,
  stripHtml
} from "./search-index.js";

const POPULAR_SEARCHES = [
  "Agarrar",
  "Cobertura",
  "Dano de Estrutura",
  "Superaquecimento",
  "Atordoado",
  "Travado em Mira",
  "Sobrecarga",
  "Invisível",
  "Queimadura",
  "Retaliar",
  "Suportar",
  "Recesso"
];

/**
 * Ícones SVG oficiais dos 5 fabricantes (modelo COMP/CON).
 */
const MANUFACTURER_NAV = [
  {
    id: "gms",
    color: "#8b2b2f",
    pageKey: "comp-frames:frames-gms",
    labelPt: "Sistemas Massivos Gerais",
    labelEn: "General Massive Systems",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 780.5 24 24" class="cc-nav-svg"><path d="M10.468,792.449l-4.811-8.564c-0.045-0.08-0.129-0.129-0.221-0.129H-4.651c-0.194,0-0.315,0.208-0.22,0.377l4.666,8.252c0.044,0.078,0.043,0.175-0.002,0.252l-4.818,8.228c-0.099,0.168,0.023,0.38,0.218,0.38H5.285c0.089,0,0.172-0.047,0.218-0.124l4.963-8.419C10.511,792.624,10.512,792.527,10.468,792.449z"></path><path d="M-5.967,786.217l-3.5,6.19c-0.044,0.078-0.043,0.174,0.002,0.252l3.5,5.976c0.13,0.223,0.471,0.131,0.471-0.127v-12.166C-5.494,786.081-5.839,785.99-5.967,786.217z"></path></svg>`
  },
  {
    id: "ips-n",
    color: "#224c94",
    pageKey: "comp-frames:frames-ips-n",
    labelPt: "EIP-Estrela do Norte",
    labelEn: "IPS-Northstar",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" class="cc-nav-svg"><path d="M1034.48,549.02L711.86,602.8c-6.67,1.09-9.87,8.83-5.94,14.31l62.17,87.03c3.69,5.17,11.43,5.14,14.99-0.12c12.3-18.17,22.61-37.79,30.64-58.53c1.6-4.15,6.02-6.48,10.36-5.55l53.61,11.26c5.43,1.14,8.61,6.84,6.72,12.06c-14.87,41.58-37.07,79.66-65.01,112.72l76.63,107.29c6.02,8.42-4.34,18.78-12.74,12.76l-107.31-76.63c-32.97,27.87-70.95,50.02-112.41,64.91c-5.36,1.92-11.18-1.48-12.13-7.13l-9.07-54.43c-0.7-4.2,1.58-8.39,5.55-9.97c19.87-7.88,38.67-17.88,56.13-29.72c5.24-3.54,5.26-11.28,0.12-14.97l-87.06-62.17c-5.48-3.93-13.22-0.73-14.31,5.94l-53.78,322.62c-0.85,5.09-4.95,7.64-9.02,7.64c-4.08,0-8.17-2.55-9.02-7.64l-53.75-322.62c-1.12-6.67-8.83-9.87-14.34-5.94l-87.06,62.17c-5.14,3.69-5.12,11.43,0.12,14.97c17.47,11.84,36.29,21.83,56.13,29.72c3.98,1.58,6.26,5.77,5.55,9.97l-9.07,54.43c-0.95,5.65-6.77,9.05-12.13,7.13c-41.46-14.89-79.44-37.04-112.41-64.91l-107.29,76.63c-8.42,6.02-18.78-4.34-12.76-12.76l76.63-107.29c-27.94-33.06-50.14-71.15-65.01-112.72c-1.89-5.22,1.29-10.92,6.72-12.06l53.61-11.26c4.34-0.92,8.76,1.41,10.36,5.55c8.03,20.74,18.34,40.36,30.64,58.53c3.57,5.26,11.3,5.29,14.99,0.12l62.17-87.03c3.93-5.48,0.73-13.22-5.94-14.31L45.52,549.02c-10.19-1.7-10.19-16.35,0-18.05l322.62-53.78c6.67-1.09,9.87-8.83,5.94-14.31l-62.17-87.03c-3.69-5.17-11.43-5.14-14.99,0.12c-12.98,19.16-23.72,39.9-31.92,61.9c-1.53,4.1-5.75,6.48-10.04,5.77l-54.26-9.05c-5.58-0.92-8.98-6.65-7.16-12.01c14.87-43.86,37.82-83.95,67.07-118.57l-76.63-107.29c-6.02-8.42,4.34-18.78,12.76-12.76l107.29,76.63c32.31-27.34,69.45-49.15,109.93-64.01c5.39-1.99,11.26,1.43,12.2,7.08l9.1,54.55c0.68,4.2-1.58,8.34-5.51,9.95c-23.04,9.39-44.66,21.61-64.38,36.26l97.51,69.64c5.51,3.93,13.22,0.73,14.34-5.94l53.75-322.62c0.85-5.09,4.95-7.64,9.02-7.64c4.08,0,8.17,2.55,9.02,7.64l53.78,322.62c1.09,6.67,8.83,9.87,14.31,5.94l97.51-69.64c-19.72-14.65-41.33-26.88-64.38-36.26c-3.93-1.6-6.19-5.75-5.51-9.95l9.1-54.55c0.95-5.65,6.82-9.07,12.2-7.08c40.49,14.87,77.62,36.68,109.93,64.01l107.31-76.63c8.39-6.02,18.75,4.34,12.74,12.76l-76.63,107.29c29.25,34.61,52.23,74.71,67.07,118.57c1.82,5.36-1.58,11.09-7.16,12.01l-54.26,9.05c-4.29,0.7-8.51-1.67-10.04-5.77c-8.2-22-18.94-42.74-31.92-61.9c-3.57-5.26-11.3-5.29-14.99-0.12l-62.17,87.03c-3.93,5.48-0.73,13.22,5.94,14.31l322.62,53.78C1044.67,532.67,1044.67,547.33,1034.48,549.02z"></path></svg>`
  },
  {
    id: "ssc",
    color: "#ad802d",
    pageKey: "comp-frames:frames-ssc",
    labelPt: "Smith-Shimano Corp",
    labelEn: "Smith-Shimano Corpro",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 780.5 24 24" class="cc-nav-svg"><path d="M-7.345,788.32c0,0,1.064,1.818,2.1,2.093l4.569,1.212c0.165,0.044,0.315-0.107,0.271-0.273l-1.228-4.577c-0.009-0.034-0.019-0.069-0.03-0.104c-0.326-1.064-1.335-1.776-2.455-1.776h-4.765c-0.177,0-0.292,0.186-0.211,0.342C-8.293,786.801-7.345,788.32-7.345,788.32z"></path><path d="M-2.024,784.257c0.719,0.539,1.247,1.31,1.492,2.222l0.812,3.026c0.03,0.112,0.126,0.166,0.221,0.164c0.094,0.002,0.19-0.052,0.221-0.164l0.812-3.026c0.245-0.912,0.772-1.683,1.492-2.222c0.083-0.062,0.108-0.176,0.058-0.265c0-0.001,0-0.001-0.001-0.002c-0.533-0.931-1.49-1.487-2.56-1.49l0,0c-0.007,0-0.014,0.001-0.021,0.001c-0.007,0-0.014-0.001-0.021-0.001l0,0c-1.07,0.003-2.027,0.56-2.56,1.49c0,0.001,0,0.001-0.001,0.002C-2.133,784.081-2.107,784.195-2.024,784.257z"></path><path d="M-8.015,795.061c0.001,0,0.001,0.001,0.001,0.001c0.09,0.051,0.203,0.024,0.265-0.058c0.537-0.722,1.306-1.25,2.215-1.496l3.018-0.813c0.074-0.02,0.124-0.067,0.147-0.126h0.018c0-0.015-0.001-0.029-0.005-0.044c0.002-0.008,0.002-0.016,0.002-0.023h-0.001c-0.001-0.004,0-0.009-0.001-0.012c0.002-0.015,0.004-0.03,0.004-0.045h-0.018c-0.024-0.058-0.074-0.105-0.147-0.125l-3.021-0.802c-0.912-0.241-1.682-0.768-2.222-1.486c-0.062-0.082-0.175-0.108-0.264-0.057c-0.001,0-0.001,0.001-0.002,0.001c-0.9,0.523-1.448,1.447-1.475,2.484H-9.5c0,0.014,0,0.027,0,0.041h0c0,0.013,0,0.025,0,0.038c0,0.015,0,0.029,0,0.044h0.002c0.014,0.504,0.152,0.98,0.394,1.396C-8.85,794.42-8.479,794.793-8.015,795.061z"></path><path d="M-1.609,798.234l1.208-4.582c0.044-0.165-0.107-0.316-0.272-0.272l-4.564,1.23c-1.029,0.278-2.087,2.09-2.087,2.09s-0.926,1.506-1.716,3.064c-0.08,0.156,0.035,0.342,0.212,0.342h4.759c1.111,0,2.113-0.71,2.432-1.77C-1.628,798.303-1.618,798.269-1.609,798.234z"></path><path d="M2.632,786.775l-1.227,4.576c-0.044,0.166,0.106,0.317,0.271,0.273l4.569-1.212c1.035-0.273,2.099-2.093,2.099-2.093s0.948-1.52,1.748-3.083c0.08-0.157-0.035-0.343-0.211-0.343H5.116c-1.119,0-2.129,0.712-2.455,1.777C2.651,786.706,2.641,786.74,2.632,786.775z"></path><path d="M10.499,792.5c0.001-0.014,0.001-0.027,0.001-0.041h-0.001c-0.027-1.037-0.574-1.961-1.475-2.484c0,0-0.001-0.001-0.002-0.001c-0.089-0.051-0.202-0.025-0.264,0.057c-0.541,0.72-1.311,1.245-2.222,1.487l-3.021,0.801c-0.074,0.021-0.123,0.067-0.147,0.125H3.35c0,0.016,0.001,0.03,0.004,0.045c-0.001,0.004,0,0.008-0.001,0.012H3.352c0,0.008,0,0.016,0.002,0.023c-0.003,0.015-0.004,0.029-0.004,0.045h0.018c0.024,0.058,0.073,0.105,0.147,0.126l3.018,0.813c0.91,0.245,1.678,0.773,2.215,1.495c0.062,0.083,0.174,0.109,0.265,0.058c0.001,0,0.001-0.001,0.001-0.001c0.464-0.267,0.835-0.64,1.09-1.081c0.241-0.416,0.379-0.893,0.394-1.396H10.5c0-0.015,0-0.029-0.001-0.044C10.5,792.525,10.5,792.512,10.499,792.5L10.499,792.5L10.499,792.5z"></path><path d="M2.991,800.754c-0.717-0.542-1.242-1.314-1.483-2.228l-0.799-3.029c-0.026-0.102-0.107-0.156-0.192-0.164v-0.001c-0.006-0.001-0.011,0-0.017,0c-0.006,0-0.011-0.001-0.017,0v0.001c-0.085,0.008-0.166,0.063-0.192,0.164l-0.799,3.029c-0.241,0.913-0.765,1.686-1.483,2.228c-0.082,0.063-0.107,0.176-0.056,0.265c0,0.001,0,0.001,0.001,0.002c0.53,0.918,1.474,1.468,2.529,1.479v0.001c0.006,0,0.011-0.001,0.017-0.001c0.005,0,0.011,0.001,0.017,0.001v-0.001c1.055-0.011,1.999-0.561,2.529-1.479c0-0.001,0-0.001,0.001-0.002C3.098,800.93,3.072,800.815,2.991,800.754z"></path><path d="M8.325,796.7c0,0-1.058-1.812-2.087-2.09l-4.564-1.23c-0.165-0.044-0.316,0.107-0.272,0.272l1.208,4.582c0.009,0.034,0.019,0.068,0.029,0.103c0.319,1.06,1.321,1.77,2.433,1.77h4.759c0.176,0,0.292-0.185,0.212-0.342C9.251,798.206,8.325,796.7,8.325,796.7z"></path></svg>`
  },
  {
    id: "horus",
    color: "#2f6c42",
    pageKey: "comp-frames:frames-horus",
    labelPt: "HÓRUS",
    labelEn: "HORUS",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 780.5 24 24" class="cc-nav-svg"><path d="M10.324,786.327c-2.063-0.548-4.024-1.431-5.804-2.615l-0.211-0.141c-0.4-0.267-0.822-0.487-1.258-0.66c-0.196-0.079-0.39,0.127-0.298,0.317c0.176,0.367,0.265,0.785,0.238,1.226c-0.074,1.238-1.074,2.248-2.314,2.333c-1.458,0.101-2.672-1.051-2.672-2.485c0-0.382,0.086-0.744,0.241-1.067c0.092-0.194-0.097-0.403-0.296-0.323c-0.436,0.173-0.857,0.394-1.257,0.66l-0.211,0.141c-1.779,1.185-3.741,2.067-5.804,2.615c-0.225,0.06-0.238,0.372-0.019,0.448c0.831,0.29,2.835,1.206,4.307,1.894c1.107,0.518,1.969,1.442,2.406,2.582c0.875,2.284,2.35,8.381,2.916,10.773c0.057,0.242,0.402,0.241,0.458-0.001c0.56-2.391,2.02-8.479,2.888-10.764c0.435-1.146,1.299-2.075,2.41-2.594c1.471-0.687,3.471-1.602,4.3-1.891C10.562,786.699,10.549,786.387,10.324,786.327z"></path><path d="M-0.678,783.97c0,0.65,0.527,1.177,1.178,1.177s1.179-0.526,1.179-1.177c0-0.332-0.139-0.632-0.361-0.846c-0.212-0.204-0.5-0.33-0.817-0.33c-0.318,0-0.606,0.126-0.818,0.33C-0.54,783.338-0.678,783.638-0.678,783.97z"></path></svg>`
  },
  {
    id: "ha",
    color: "#684470",
    pageKey: "comp-frames:frames-ha",
    labelPt: "Arsenal Harrison",
    labelEn: "Harrison Armory",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 780.5 24 24" class="cc-nav-svg"><path d="M4.771,797.647v-4.659c0-0.008-0.001-0.017-0.002-0.024c0-0.002,0-0.004,0-0.006c-0.001-0.013-0.004-0.026-0.009-0.039c-0.001-0.003-0.002-0.007-0.003-0.01c-0.005-0.014-0.01-0.026-0.017-0.039l0,0l0,0c-0.007-0.012-0.015-0.022-0.024-0.033c-0.002-0.003-0.004-0.006-0.007-0.009c-0.009-0.01-0.019-0.019-0.029-0.027c-0.001-0.001-0.003-0.002-0.005-0.003c-0.007-0.005-0.013-0.01-0.02-0.014l-4.035-2.329c-0.073-0.042-0.163-0.042-0.235,0l-4.035,2.329c-0.007,0.004-0.014,0.009-0.02,0.014c-0.001,0.001-0.003,0.002-0.005,0.003c-0.011,0.009-0.02,0.018-0.029,0.027c-0.002,0.003-0.005,0.006-0.007,0.009c-0.009,0.01-0.017,0.021-0.024,0.033l0,0l0,0c-0.007,0.013-0.013,0.025-0.018,0.039c-0.001,0.003-0.002,0.007-0.003,0.01c-0.004,0.013-0.007,0.025-0.009,0.039c0,0.002,0,0.004,0,0.006c0,0.008-0.001,0.017-0.001,0.024v4.659c0,0.084,0.045,0.162,0.118,0.204l4.035,2.33c0.007,0.004,0.015,0.007,0.022,0.011c0.001,0.001,0.003,0.002,0.005,0.003c0.013,0.005,0.025,0.009,0.038,0.012c0.003,0,0.007,0.001,0.01,0.002c0.014,0.002,0.028,0.004,0.042,0.004c0.014,0,0.028-0.002,0.042-0.004c0.004-0.001,0.007-0.002,0.01-0.002c0.013-0.003,0.026-0.007,0.039-0.012c0.002-0.001,0.003-0.002,0.005-0.003c0.007-0.004,0.015-0.007,0.022-0.011l4.035-2.33C4.726,797.81,4.771,797.732,4.771,797.647z"></path><path d="M-1.077,800.752l-3.917-2.262v-4.523c0-0.106-0.071-0.2-0.174-0.228s-0.211,0.018-0.265,0.109l-4.035,6.989c-0.042,0.073-0.042,0.163,0,0.235c0.042,0.073,0.12,0.118,0.204,0.118h8.07c0.106,0,0.2-0.072,0.228-0.175C-0.939,800.914-0.984,800.806-1.077,800.752z"></path><path d="M-3.417,791.235l3.917-2.262l3.917,2.263c0.037,0.021,0.078,0.031,0.118,0.031c0.061,0,0.121-0.023,0.167-0.069c0.075-0.075,0.091-0.191,0.038-0.283l-4.035-6.989c-0.042-0.073-0.12-0.118-0.204-0.118c-0.084,0-0.162,0.045-0.204,0.118l-4.035,6.988c-0.054,0.093-0.038,0.209,0.037,0.284S-3.51,791.289-3.417,791.235z"></path><path d="M10.469,800.838l-4.035-6.988c-0.054-0.093-0.162-0.138-0.265-0.11c-0.103,0.028-0.175,0.121-0.175,0.228v4.523l-3.917,2.262c-0.092,0.054-0.137,0.162-0.109,0.265c0.027,0.104,0.121,0.175,0.227,0.175h8.07c0.084,0,0.162-0.045,0.204-0.117C10.511,801.001,10.511,800.911,10.469,800.838z"></path></svg>`
  }
];

export class CompendioUI {
  /**
   * @param {object} options
   * @param {import("./search-index.js").CompendioSearchIndex} options.index
   * @param {(html: string) => Promise<string>} [options.enrichHTML]
   * @param {(payload: {title: string, breadcrumb: string, pageRef: string, html: string}) => Promise<void>} [options.onSendToChat]
   * @param {(journalId: string, pageId: string) => void} [options.onOpenJournal]
   * @param {() => string} [options.getTheme]
   * @param {(theme: string) => void} [options.setTheme]
   * @param {() => Array<object>} [options.getFavorites]
   * @param {(favs: Array<object>) => void} [options.setFavorites]
   * @param {boolean} [options.canViewGM=true]
   */
  constructor(options) {
    this.index = options.index;
    this.enrichHTML = options.enrichHTML ?? (async (html) => html);
    this.onSendToChat = options.onSendToChat ?? null;
    this.onOpenJournal = options.onOpenJournal ?? null;
    this.getThemeFn = options.getTheme ?? (() => "light");
    this.setThemeFn = options.setTheme ?? (() => {});
    this.getFontScaleFn = options.getFontScale ?? (() => 115);
    this.setFontScaleFn = options.setFontScale ?? (() => {});
    this.getFavoritesFn = options.getFavorites ?? (() => []);
    this.setFavoritesFn = options.setFavorites ?? (() => {});
    this.locale = options.locale ?? "pt_BR";
    this.onToggleLocale = options.onToggleLocale ?? null;
    this.canViewGM = options.canViewGM ?? true;

    /** @type {HTMLElement|null} */
    this.root = null;
    this.state = {
      view: "home", // "home" | "section" | "mechs" | "search" | "page"
      sidebarTab: "sections", // "sections" | "shortcuts" | "favorites"
      sidebarCollapsed: false,
      theme: this.getThemeFn() || "light",
      fontScale: this._clampFontScale(this.getFontScaleFn()),
      query: "",
      searchCategory: "all",
      searchResults: [],
      searchCounts: { all: 0 },
      searchDidYouMean: null,
      searchResolvedTerms: [],
      selectedResultIdx: -1,
      activeSectionId: null,
      mechsMfrFilter: "all",
      expandedMechId: null,
      activePageKey: null,
      activeTopicId: null,
      activeHighlightTerms: [],
      activeMatchIdx: 0,
      history: [],
      historyPos: -1
    };

    this._searchDebounce = null;
    this._renderToken = 0;
    this._favorites = this._loadFavorites();
    this._boundKeydown = this._onKeydown.bind(this);
  }

  _loadFavorites() {
    try {
      const list = this.getFavoritesFn();
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  _saveFavorites() {
    try {
      this.setFavoritesFn(this._favorites);
    } catch (err) {
      console.warn("Lancer Compêndio | Falha ao salvar favoritos:", err);
    }
  }

  _getFavoriteKeySet() {
    return new Set(this._favorites.map((f) => f.key));
  }

  /**
   * Monta toda a interface dentro do elemento raiz fornecido pelo Application/ApplicationV2.
   * @param {HTMLElement} container
   */
  mount(container) {
    this.root = document.createElement("div");
    this.root.className = `lancer-cc-app theme-${this.state.theme}`;
    this.root.innerHTML = this._buildShellHtml();

    container.replaceChildren(this.root);

    this._cacheRefs();
    this._applyFontScale(false);
    this._bindEvents();
    this._renderSidebar();
    this._renderMain();
    this._updateNavButtons();
  }

  destroy() {
    if (this._searchDebounce) clearTimeout(this._searchDebounce);
    if (this.root) {
      this.root.removeEventListener("keydown", this._boundKeydown);
    }
    this.root = null;
  }

  _buildShellHtml() {
    return `
      <header class="cc-topbar">
        <div class="cc-topbar-left">
          <button type="button" class="cc-icon-btn" data-action="toggle-sidebar" title="Alternar barra lateral">
            <i class="fa-solid fa-bars"></i>
          </button>
          <button type="button" class="cc-brand-btn" data-action="go-home" title="Voltar ao início do Compêndio">
            <span class="cc-brand-badge">C/C</span>
            <span class="cc-brand-text">
              <strong>COMPÊNDIO</strong>
              <small>LANCER · SRD &amp; DADOS</small>
            </span>
          </button>
          <div class="cc-history-nav">
            <button type="button" class="cc-icon-btn" data-action="nav-back" title="Voltar (Alt+←)" disabled>
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button type="button" class="cc-icon-btn" data-action="nav-forward" title="Avançar (Alt+→)" disabled>
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <div class="cc-search-wrap">
          <i class="fa-solid fa-magnifying-glass cc-search-icon"></i>
          <input
            type="search"
            class="cc-search-input"
            placeholder="Pesquisar regras, ações, estados, talentos, armas, PNJs..."
            aria-label="Pesquisar no Compêndio de Regras"
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="cc-kbd-hint" title="Atalho: / ou Ctrl+K">/</kbd>
          <button type="button" class="cc-search-clear" data-action="clear-search" title="Limpar busca (Esc)" hidden>
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="cc-topbar-right">
          ${
            this.onToggleLocale
              ? `<button type="button" class="cc-icon-btn cc-lang-btn" data-action="toggle-locale" title="Alternar idioma dos dados (Português BR / English)">
                  <span>${this.locale === "pt_BR" ? "PT" : "EN"}</span>
                </button>`
              : ""
          }
          <button type="button" class="cc-icon-btn" data-action="font-down" title="Diminuir fonte">
            <i class="fa-solid fa-font"></i><small>-</small>
          </button>
          <button type="button" class="cc-icon-btn" data-action="font-up" title="Aumentar fonte">
            <i class="fa-solid fa-font"></i><small>+</small>
          </button>
          <button type="button" class="cc-icon-btn" data-action="toggle-theme" title="Alternar tema (Claro GMS / Escuro Terminal)">
            <i class="fa-solid ${this.state.theme === "dark" ? "fa-sun" : "fa-moon"}"></i>
          </button>
        </div>
      </header>

      <div class="cc-body">
        <aside class="cc-sidebar">
          <nav class="cc-sidebar-tabs" role="tablist">
            <button type="button" class="cc-tab-btn is-active" data-sidebar-tab="sections" role="tab">
              <span>Seções</span>
            </button>
            <button type="button" class="cc-tab-btn" data-sidebar-tab="shortcuts" role="tab">
              <span>Atalhos</span>
            </button>
            <button type="button" class="cc-tab-btn" data-sidebar-tab="favorites" role="tab">
              <span>Favoritos</span>
              <span class="cc-fav-count" hidden>0</span>
            </button>
          </nav>
          <div class="cc-sidebar-content"></div>
        </aside>

        <button
          type="button"
          class="cc-sidebar-edge-toggle"
          data-action="toggle-sidebar"
          title="Fechar barra lateral"
          aria-label="Fechar barra lateral"
          aria-expanded="true"
        >
          <i class="fa-solid fa-chevron-left"></i>
        </button>

        <main class="cc-main">
          <div class="cc-main-inner"></div>
        </main>
      </div>
    `;
  }

  _cacheRefs() {
    this.$searchInput = this.root.querySelector(".cc-search-input");
    this.$searchClear = this.root.querySelector(".cc-search-clear");
    this.$kbdHint = this.root.querySelector(".cc-kbd-hint");
    this.$backBtn = this.root.querySelector('[data-action="nav-back"]');
    this.$forwardBtn = this.root.querySelector('[data-action="nav-forward"]');
    this.$fontDownBtn = this.root.querySelector('[data-action="font-down"]');
    this.$fontUpBtn = this.root.querySelector('[data-action="font-up"]');
    this.$themeBtn = this.root.querySelector('[data-action="toggle-theme"]');
    this.$sidebar = this.root.querySelector(".cc-sidebar");
    this.$sidebarEdgeBtn = this.root.querySelector(".cc-sidebar-edge-toggle");
    this.$sidebarTabs = this.root.querySelectorAll(".cc-tab-btn");
    this.$favCount = this.root.querySelector(".cc-fav-count");
    this.$sidebarContent = this.root.querySelector(".cc-sidebar-content");
    this.$main = this.root.querySelector(".cc-main");
    this.$mainInner = this.root.querySelector(".cc-main-inner");
  }

  _bindEvents() {
    this.root.addEventListener("keydown", this._boundKeydown);

    // Barra de pesquisa principal
    this.$searchInput.addEventListener("input", () => {
      const value = this.$searchInput.value;
      this._syncSearchChrome(value);
      if (this._searchDebounce) clearTimeout(this._searchDebounce);
      this._searchDebounce = setTimeout(() => {
        this.runSearch(value);
      }, 90);
    });

    this.$searchInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        this.clearSearch();
      } else if (ev.key === "ArrowDown" && this.state.view === "search") {
        ev.preventDefault();
        this._moveResultSelection(1);
      } else if (ev.key === "ArrowUp" && this.state.view === "search") {
        ev.preventDefault();
        this._moveResultSelection(-1);
      } else if (ev.key === "Enter" && this.state.view === "search") {
        ev.preventDefault();
        const idx = this.state.selectedResultIdx >= 0 ? this.state.selectedResultIdx : 0;
        const item = this.state.searchResults[idx];
        if (item) this._openSearchResult(item);
      }
    });

    // Delegação global de cliques na aplicação
    this.root.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-action], [data-sidebar-tab], [data-page-key], [data-shortcut-id], [data-search-chip], [data-result-index], [data-category], [data-open-section], [data-mech-mfr], [data-toggle-mech]");
      if (!btn) return;

      const action = btn.dataset.action;
      if (action) {
        this._handleAction(action, btn, ev);
        return;
      }

      if (btn.dataset.mechMfr) {
        this.state.mechsMfrFilter = btn.dataset.mechMfr;
        this._renderMain();
        return;
      }

      if (btn.dataset.toggleMech) {
        const mechId = btn.dataset.toggleMech;
        this.state.expandedMechId = this.state.expandedMechId === mechId ? null : mechId;
        this._syncExpandedMechPanels();
        return;
      }

      if (btn.dataset.sidebarTab) {
        this.state.sidebarTab = btn.dataset.sidebarTab;
        this._renderSidebar();
        return;
      }

      if (btn.dataset.openSection) {
        this.openSection(btn.dataset.openSection);
        return;
      }

      if (btn.dataset.pageKey) {
        const topicId = btn.dataset.topicId || null;
        this.openPage(btn.dataset.pageKey, { topicId, highlightTerms: [] });
        return;
      }

      if (btn.dataset.shortcutId) {
        this.openShortcut(btn.dataset.shortcutId);
        return;
      }

      if (btn.dataset.searchChip) {
        const term = btn.dataset.searchChip;
        this.focusSearch(term);
        return;
      }

      if (btn.dataset.category) {
        this.state.searchCategory = btn.dataset.category;
        this.runSearch(this.state.query, { force: true });
        return;
      }

      if (btn.dataset.resultIndex !== undefined) {
        const idx = Number(btn.dataset.resultIndex);
        const item = this.state.searchResults[idx];
        if (item) this._openSearchResult(item);
      }
    });

    // Busca do Hero Home
    this.root.addEventListener("input", (ev) => {
      if (ev.target.matches(".cc-hero-search-input")) {
        const val = ev.target.value;
        this.$searchInput.value = val;
        this._syncSearchChrome(val);
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        this._searchDebounce = setTimeout(() => {
          this.runSearch(val);
          if (val.trim().length >= 2) {
            this.$searchInput.focus();
            this.$searchInput.setSelectionRange(val.length, val.length);
          }
        }, 120);
      }
    });
  }

  _onKeydown(ev) {
    // Ctrl+K ou "/" foca a busca
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      this.$searchInput.focus();
      this.$searchInput.select();
      return;
    }

    if (ev.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
      ev.preventDefault();
      this.$searchInput.focus();
      this.$searchInput.select();
      return;
    }

    // Alt+Seta Esquerda/Direita para histórico
    if (ev.altKey && ev.key === "ArrowLeft") {
      ev.preventDefault();
      this._navigateHistory(-1);
    } else if (ev.altKey && ev.key === "ArrowRight") {
      ev.preventDefault();
      this._navigateHistory(1);
    }
  }

  _handleAction(action, btn) {
    switch (action) {
      case "go-home":
        this.goHome();
        break;
      case "open-mechs":
        this.openMechsList();
        break;
      case "nav-back":
        this._navigateHistory(-1);
        break;
      case "nav-forward":
        this._navigateHistory(1);
        break;
      case "clear-search":
        this.clearSearch();
        break;
      case "toggle-sidebar":
        this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
        this.$sidebar.classList.toggle("is-collapsed", this.state.sidebarCollapsed);
        if (this.$sidebarEdgeBtn) {
          const collapsed = this.state.sidebarCollapsed;
          const label = collapsed ? "Abrir barra lateral" : "Fechar barra lateral";
          this.$sidebarEdgeBtn.classList.toggle("is-collapsed", collapsed);
          this.$sidebarEdgeBtn.title = label;
          this.$sidebarEdgeBtn.setAttribute("aria-label", label);
          this.$sidebarEdgeBtn.setAttribute("aria-expanded", String(!collapsed));
          this.$sidebarEdgeBtn.innerHTML = `<i class="fa-solid fa-chevron-${collapsed ? "right" : "left"}"></i>`;
        }
        break;
      case "toggle-theme":
        this.state.theme = this.state.theme === "dark" ? "light" : "dark";
        this.root.classList.toggle("theme-dark", this.state.theme === "dark");
        this.root.classList.toggle("theme-light", this.state.theme === "light");
        this.$themeBtn.innerHTML = `<i class="fa-solid ${this.state.theme === "dark" ? "fa-sun" : "fa-moon"}"></i>`;
        this.setThemeFn(this.state.theme);
        break;
      case "toggle-locale":
        if (this.onToggleLocale) {
          this.onToggleLocale(this.locale === "pt_BR" ? "en" : "pt_BR");
        }
        break;
      case "font-up":
        this.state.fontScale = this._clampFontScale(this.state.fontScale + 10);
        this._applyFontScale(true);
        break;
      case "font-down":
        this.state.fontScale = this._clampFontScale(this.state.fontScale - 10);
        this._applyFontScale(true);
        break;
      case "toggle-page-fav":
        this._togglePageFavorite(this.state.activePageKey);
        break;
      case "toggle-topic-fav":
        this._toggleTopicFavorite(this.state.activePageKey, btn.dataset.topicId);
        break;
      case "remove-fav":
        this._removeFavorite(btn.dataset.favKey);
        break;
      case "send-page-chat":
        this._sendCurrentPageToChat();
        break;
      case "send-topic-chat":
        this._sendTopicToChat(btn.dataset.topicId);
        break;
      case "send-mech-chat":
        this._sendMechToChat(btn.dataset.mechId);
        break;
      case "open-original-journal": {
        const page = this.index.pageMap.get(this.state.activePageKey);
        if (page && this.onOpenJournal) this.onOpenJournal(page.journalId, page.id);
        break;
      }
      case "match-next":
        this._stepSearchMatch(1);
        break;
      case "match-prev":
        this._stepSearchMatch(-1);
        break;
      case "clear-highlights":
        this.state.activeHighlightTerms = [];
        this._renderMain();
        break;
      case "open-section":
        if (btn.dataset.journalId) {
          this.openSection(btn.dataset.journalId);
        }
        break;
      case "back-to-search":
        if (this.state.query.trim().length >= 2) {
          this.state.view = "search";
          this._renderMain();
        }
        break;
    }
  }

  _clampFontScale(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 115;
    return Math.max(80, Math.min(160, Math.round(num)));
  }

  _applyFontScale(persist = false) {
    if (!this.root) return;
    const scaleFactor = (this.state.fontScale / 100).toFixed(2);
    this.root.style.setProperty("--cc-font-scale", scaleFactor);
    this.root.dataset.fontScale = String(this.state.fontScale);

    if (this.$fontDownBtn) {
      this.$fontDownBtn.disabled = this.state.fontScale <= 80;
      this.$fontDownBtn.title = `Diminuir fonte (${this.state.fontScale}%)`;
    }
    if (this.$fontUpBtn) {
      this.$fontUpBtn.disabled = this.state.fontScale >= 160;
      this.$fontUpBtn.title = `Aumentar fonte (${this.state.fontScale}%)`;
    }
    if (persist) {
      this.setFontScaleFn(this.state.fontScale);
    }
  }

  // ==================== API Pública do Controlador ====================

  goHome(pushHistory = true) {
    this.state.view = "home";
    this.state.activeSectionId = null;
    this.state.activePageKey = null;
    this.state.activeTopicId = null;
    this.state.activeHighlightTerms = [];
    if (pushHistory) this._pushHistory({ view: "home" });
    this._renderSidebar();
    this._renderMain();
  }

  openSection(journalId, pushHistory = true) {
    const journal = this.index.journalMap.get(journalId);
    if (!journal) return;
    this.state.view = "section";
    this.state.activeSectionId = journal.id;
    this.state.activePageKey = null;
    this.state.activeTopicId = null;
    this.state.activeHighlightTerms = [];
    if (pushHistory) this._pushHistory({ view: "section", sectionId: journal.id });
    this._renderSidebar();
    this._renderMain();
  }

  openMechsList(pushHistory = true) {
    this.state.view = "mechs";
    this.state.activeSectionId = null;
    this.state.activePageKey = null;
    this.state.activeTopicId = null;
    this.state.activeHighlightTerms = [];
    if (pushHistory) this._pushHistory({ view: "mechs" });
    this._renderSidebar();
    this._renderMain();
  }

  focusSearch(initialQuery = "") {
    if (!this.root) return;
    if (initialQuery) {
      this.$searchInput.value = initialQuery;
      this._syncSearchChrome(initialQuery);
      this.runSearch(initialQuery, { force: true });
    }
    this.$searchInput.focus();
    this.$searchInput.select();
  }

  clearSearch() {
    this.state.query = "";
    this.state.searchCategory = "all";
    this.state.searchResults = [];
    this.state.selectedResultIdx = -1;
    if (this.$searchInput) {
      this.$searchInput.value = "";
      this._syncSearchChrome("");
    }
    if (this.state.activePageKey) {
      this.state.view = "page";
      this.state.activeHighlightTerms = [];
    } else if (this.state.activeSectionId) {
      this.state.view = "section";
    } else {
      this.state.view = "home";
    }
    this._renderMain();
  }

  runSearch(rawQuery, { force = false } = {}) {
    const trimmed = String(rawQuery || "").trim();
    this.state.query = rawQuery;

    if (trimmed.length < 2) {
      if (this.state.view === "search" || force) {
        this.state.view = this.state.activePageKey
          ? "page"
          : this.state.activeSectionId
            ? "section"
            : "home";
        this.state.searchResults = [];
        this._renderMain();
      }
      return;
    }

    const res = this.index.search(trimmed, {
      category: this.state.searchCategory,
      limit: 80
    });

    this.state.view = "search";
    this.state.searchResults = res.results;
    this.state.searchCounts = res.countsByCategory;
    this.state.searchTerms = res.terms;
    this.state.searchResolvedTerms = res.resolvedTerms ?? res.terms;
    this.state.searchDidYouMean = res.didYouMean ?? null;
    this.state.searchTotal = res.total;
    this.state.selectedResultIdx = res.results.length > 0 ? 0 : -1;
    this._renderMain();
  }

  openPage(pageKey, options = {}) {
    const {
      topicId = null,
      highlightTerms = [],
      pushHistory = true
    } = options;

    const page = this.index.pageMap.get(pageKey);
    if (!page) return;

    this.state.view = "page";
    this.state.activeSectionId = page.journalId;
    this.state.activePageKey = pageKey;
    this.state.activeTopicId = topicId;
    this.state.activeHighlightTerms = highlightTerms;
    this.state.activeMatchIdx = 0;

    if (pushHistory) {
      this._pushHistory({ view: "page", pageKey, topicId, highlightTerms });
    }

    this._renderSidebar();
    this._renderMain();
  }

  openPageByIds(journalId, pageId, topicId = null) {
    const key = `${journalId}:${pageId}`;
    if (this.index.pageMap.has(key)) {
      this.openPage(key, { topicId });
      return true;
    }
    const journal = this.index.journalMap.get(journalId);
    if (journal?.pages?.[0]) {
      this.openPage(journal.pages[0].key);
      return true;
    }
    return false;
  }

  openShortcut(shortcutId) {
    const sc = QUICK_SHORTCUTS.find((s) => s.id === shortcutId);
    if (!sc) return;
    const resolved = this.index.resolveShortcut(sc);
    if (resolved?.page) {
      this.openPage(resolved.page.key, { topicId: resolved.topicId });
    }
  }

  // ==================== Histórico ====================

  _pushHistory(entry) {
    const cur = this.state.history[this.state.historyPos];
    if (
      cur &&
      cur.view === entry.view &&
      cur.sectionId === entry.sectionId &&
      cur.pageKey === entry.pageKey &&
      cur.topicId === entry.topicId
    ) {
      return;
    }
    this.state.history = this.state.history.slice(0, this.state.historyPos + 1);
    this.state.history.push(entry);
    if (this.state.history.length > 50) this.state.history.shift();
    this.state.historyPos = this.state.history.length - 1;
    this._updateNavButtons();
  }

  _navigateHistory(delta) {
    const nextPos = this.state.historyPos + delta;
    if (nextPos < 0 || nextPos >= this.state.history.length) return;
    this.state.historyPos = nextPos;
    const entry = this.state.history[nextPos];
    this._updateNavButtons();

    if (entry.view === "home") {
      this.goHome(false);
    } else if (entry.view === "mechs") {
      this.openMechsList(false);
    } else if (entry.view === "section") {
      this.openSection(entry.sectionId, false);
    } else if (entry.view === "page") {
      this.openPage(entry.pageKey, {
        topicId: entry.topicId,
        highlightTerms: entry.highlightTerms ?? [],
        pushHistory: false
      });
    }
  }

  _updateNavButtons() {
    if (!this.$backBtn || !this.$forwardBtn) return;
    this.$backBtn.disabled = this.state.historyPos <= 0;
    this.$forwardBtn.disabled = this.state.historyPos >= this.state.history.length - 1;
  }

  _syncSearchChrome(val) {
    const hasVal = String(val || "").length > 0;
    if (this.$searchClear) this.$searchClear.hidden = !hasVal;
    if (this.$kbdHint) this.$kbdHint.hidden = hasVal;
  }

  // ==================== Renderização da Sidebar ====================

  _renderSidebar() {
    if (!this.$sidebarContent) return;

    this.$sidebarTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.sidebarTab === this.state.sidebarTab);
    });

    if (this.$favCount) {
      this.$favCount.textContent = String(this._favorites.length);
      this.$favCount.hidden = this._favorites.length === 0;
    }

    if (this.state.sidebarTab === "sections") {
      this.$sidebarContent.innerHTML = this._renderSectionsTreeHtml();
    } else if (this.state.sidebarTab === "shortcuts") {
      this.$sidebarContent.innerHTML = this._renderShortcutsHtml();
    } else {
      this.$sidebarContent.innerHTML = this._renderFavoritesHtml();
    }
  }

  _renderSectionsTreeHtml() {
    const isPt = this.locale === "pt_BR";
    const sectionItems = this.index.journals
      .map((j) => {
        const isActive =
          (this.state.view === "section" && this.state.activeSectionId === j.id) ||
          (this.state.view === "page" && this.state.activeSectionId === j.id);
        return `
          <button type="button" class="cc-nav-item cc-tree-section-btn ${isActive ? "is-active" : ""}" data-open-section="${j.id}" role="listitem">
            <span class="cc-nav-item-title">${escapeHtml(j.shortName)}</span>
          </button>
        `;
      })
      .join("");

    const mfrItems = MANUFACTURER_NAV.filter((m) => this.index.pageMap.has(m.pageKey))
      .map((m) => {
        const isActive = this.state.view === "page" && this.state.activePageKey === m.pageKey;
        const label = isPt ? m.labelPt : m.labelEn;
        return `
          <button type="button" class="cc-nav-item cc-nav-subitem cc-nav-mfr ${isActive ? "is-active" : ""}" style="--mfr-color: ${m.color}" data-page-key="${m.pageKey}" role="listitem">
            <span class="cc-nav-item-icon" aria-hidden="true">${m.svg}</span>
            <span class="cc-nav-item-title">${escapeHtml(label)}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="cc-nav-tree" role="list">
        <button type="button" class="cc-nav-item cc-tree-home ${this.state.view === "home" ? "is-active" : ""}" data-action="go-home" role="listitem">
          <span class="cc-nav-item-title">${isPt ? "Visão Geral" : "Overview"}</span>
        </button>

        <div class="cc-nav-divider"></div>
        <div class="cc-nav-group-label">${isPt ? "Referência" : "Reference"}</div>
        ${sectionItems}

        <div class="cc-nav-divider"></div>
        <div class="cc-nav-group-label">${isPt ? "Mechas e Fabricantes" : "Mechs & Manufacturers"}</div>
        <button type="button" class="cc-nav-item ${this.state.view === "mechs" ? "is-active" : ""}" data-action="open-mechs" role="listitem">
          <span class="cc-nav-item-title">${isPt ? "Mechas" : "Mechs"}</span>
        </button>
        ${mfrItems}
      </div>
    `;
  }

  _renderShortcutsHtml() {
    const groups = new Map();
    for (const sc of QUICK_SHORTCUTS) {
      if (!groups.has(sc.group)) groups.set(sc.group, []);
      groups.get(sc.group).push(sc);
    }

    let html = `<div class="cc-shortcuts-list">`;
    for (const [groupName, items] of groups.entries()) {
      html += `<div class="cc-shortcut-group">
        <div class="cc-shortcut-group-title">${escapeHtml(groupName)}</div>
        ${items
          .map(
            (sc) => `
          <button type="button" class="cc-shortcut-item" data-shortcut-id="${sc.id}">
            <span>${escapeHtml(sc.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>`;
    }
    html += `</div>`;
    return html;
  }

  _renderFavoritesHtml() {
    if (this._favorites.length === 0) {
      return `
        <div class="cc-empty-side">
          <p>Nenhum favorito salvo ainda.</p>
          <small>Clique na estrela em qualquer capítulo ou tópico de regra para fixá-lo aqui.</small>
        </div>
      `;
    }

    return `
      <div class="cc-fav-list">
        ${this._favorites
          .map(
            (fav) => `
          <div class="cc-fav-item">
            <button type="button" class="cc-fav-open" data-page-key="${escapeHtml(fav.pageKey)}" ${fav.topicId ? `data-topic-id="${escapeHtml(fav.topicId)}"` : ""}>
              <strong class="cc-fav-title">${escapeHtml(fav.title)}</strong>
              <small class="cc-fav-sub">${escapeHtml(fav.subtitle || "")}</small>
            </button>
            <button type="button" class="cc-fav-remove" data-action="remove-fav" data-fav-key="${escapeHtml(fav.key)}" title="Remover favorito">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ==================== Renderização da Área Principal ====================

  _renderMain() {
    if (!this.$mainInner) return;

    if (this.state.view === "home") {
      this._renderHomeView();
    } else if (this.state.view === "mechs") {
      this._renderMechsView();
    } else if (this.state.view === "section") {
      this._renderSectionView();
    } else if (this.state.view === "search") {
      this._renderSearchView();
    } else if (this.state.view === "page") {
      this._renderPageView();
    }
  }

  _renderMechsView() {
    const isPt = this.locale === "pt_BR";
    const sec = this.index.journalMap.get("comp-frames");
    const catalog = sec?.framesCatalog;
    if (!catalog) {
      this.goHome(false);
      return;
    }

    const svgByMfr = new Map(MANUFACTURER_NAV.map((m) => [m.id.toUpperCase(), m.svg]));
    const totalCount = catalog.reduce((acc, g) => acc + g.frames.length, 0);
    const activeFilter = this.state.mechsMfrFilter || "all";

    const filterItems = [
      { id: "all", label: isPt ? "Todos" : "All", color: null, count: totalCount },
      ...catalog.map((g) => ({
        id: g.id,
        label: g.id,
        color: g.accent,
        count: g.frames.length
      }))
    ];

    const filterHtml = filterItems
      .map((f) => {
        const isActive = activeFilter === f.id;
        const styleAttr = f.color ? `style="--mfr-filter-color: ${f.color}"` : "";
        return `
          <button
            type="button"
            class="cc-filter-pill cc-mfr-filter-pill ${isActive ? "is-active" : ""}"
            ${styleAttr}
            data-mech-mfr="${f.id}"
          >
            <span>${escapeHtml(f.label)}</span>
            <span class="cc-filter-count">${f.count}</span>
          </button>
        `;
      })
      .join("");

    const visibleGroups =
      activeFilter === "all" ? catalog : catalog.filter((g) => g.id === activeFilter);

    const groupsHtml = visibleGroups
      .map((group) => {
        const svg = svgByMfr.get(group.id.toUpperCase()) ?? "";
        const panelsHtml = group.frames
          .map((frame) => {
            const isOpen = this.state.expandedMechId === frame.id;
            const rolesHtml = (frame.roles ?? [])
              .map((role) => `<span class="cc-mech-role-chip">${escapeHtml(role)}</span>`)
              .join("");

            return `
              <div class="cc-mech-panel ${isOpen ? "is-open" : ""}" data-mech-panel="${escapeHtml(frame.id)}" style="--mfr-accent: ${group.accent}">
                <button
                  type="button"
                  class="cc-mech-panel-btn"
                  data-toggle-mech="${escapeHtml(frame.id)}"
                  aria-expanded="${String(isOpen)}"
                >
                  <div class="cc-mech-panel-overlay">
                    <div class="cc-mech-panel-titles">
                      <span class="cc-mech-overline">${escapeHtml(frame.source)}</span>
                      <span class="cc-mech-name">${escapeHtml(frame.name)}</span>
                    </div>
                    <div class="cc-mech-roles">${rolesHtml}</div>
                  </div>
                  ${
                    frame.imageUrl
                      ? `<div class="cc-mech-panel-img" style="background-image: url('${escapeHtml(frame.imageUrl)}'); background-position: right 6% top ${frame.yPos}%;"></div>`
                      : ""
                  }
                </button>
                <div class="cc-mech-panel-body" ${isOpen ? "" : "hidden"}>
                  <div class="cc-mech-panel-actions">
                    ${
                      this.onSendToChat
                        ? `<button type="button" class="cc-tool-btn" data-action="send-mech-chat" data-mech-id="${escapeHtml(frame.id)}">
                            <span>${isPt ? "Enviar ao Chat" : "Send to Chat"}</span>
                          </button>`
                        : ""
                    }
                    <button type="button" class="cc-tool-btn" data-page-key="${frame.pageKey}" data-topic-id="${frame.topicId}">
                      <span>${isPt ? "Abrir página do Fabricante" : "Open Manufacturer Page"}</span>
                    </button>
                  </div>
                  <div class="cc-prose">${frame.bodyHtml}</div>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <section class="cc-mfr-group" style="--mfr-accent: ${group.accent}">
            <div class="cc-mfr-banner-head">
              ${svg ? `<div class="cc-mfr-banner-logo" aria-label="${escapeHtml(group.name)}" role="img">${svg}</div>` : ""}
              <h2 class="cc-mfr-banner-title">${escapeHtml(group.name)}</h2>
            </div>
            <div class="cc-mech-panels">
              ${panelsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    this.$mainInner.innerHTML = `
      <div class="cc-home cc-mechs-screen">
        <div class="cc-filter-bar cc-mechs-filter-bar">${filterHtml}</div>
        ${groupsHtml}
      </div>
    `;
    this.$main.scrollTop = 0;
  }

  _syncExpandedMechPanels() {
    if (!this.$mainInner) return;
    this.$mainInner.querySelectorAll(".cc-mech-panel").forEach((panel) => {
      const id = panel.dataset.mechPanel;
      const isOpen = id === this.state.expandedMechId;
      panel.classList.toggle("is-open", isOpen);
      const btn = panel.querySelector(".cc-mech-panel-btn");
      const body = panel.querySelector(".cc-mech-panel-body");
      if (btn) btn.setAttribute("aria-expanded", String(isOpen));
      if (body) body.hidden = !isOpen;
    });
  }

  _sendMechToChat(mechId) {
    if (!this.onSendToChat) return;
    const catalog = this.index.journalMap.get("comp-frames")?.framesCatalog ?? [];
    for (const group of catalog) {
      const frame = group.frames.find((f) => f.id === mechId);
      if (frame) {
        this.onSendToChat({
          title: frame.name,
          breadcrumb: `${group.id} — ${group.name}`,
          pageRef: "",
          html: frame.bodyHtml
        });
        return;
      }
    }
  }

  _renderSectionView() {
    const journal = this.index.journalMap.get(this.state.activeSectionId);
    if (!journal) {
      this.goHome(false);
      return;
    }

    const tilesHtml = journal.pages
      .map(
        (p) => `
        <button
          type="button"
          class="cc-home-tile"
          style="--tile-accent: ${p.accent || journal.accent}"
          data-page-key="${p.key}"
        >
          <span class="cc-home-tile-label">${escapeHtml(p.cleanName)}</span>
        </button>
      `
      )
      .join("");

    this.$mainInner.innerHTML = `
      <div class="cc-home cc-section-screen">
        <header class="cc-section-screen-header" style="--sec-accent: ${journal.accent}">
          <div class="cc-section-screen-titles">
            <h1>${escapeHtml(journal.shortName)}</h1>
            ${journal.summary ? `<p>${escapeHtml(journal.summary)}</p>` : ""}
          </div>
        </header>
        <div class="cc-home-grid">
          ${tilesHtml}
        </div>
      </div>
    `;
    this.$main.scrollTop = 0;
  }

  _renderHomeView() {
    const isPt = this.locale === "pt_BR";
    const homeTiles = [
      {
        label: isPt ? "REFERÊNCIA RÁPIDA" : "QUICK REFERENCE",
        pageKey: "ref-core:ref-actions-quick"
      },
      {
        label: isPt ? "BÁSICO DE LANCER" : "THE BASICS",
        pageKey: "srd-basics:srd-basics-core"
      },
      {
        label: isPt ? "PILOTOS" : "PILOTS",
        pageKey: "srd-basics:srd-pilots"
      },
      {
        label: isPt ? "MECHAS" : "MECHS",
        pageKey: "srd-basics:srd-mechs"
      },
      {
        label: isPt ? "COMBATE" : "COMBAT",
        pageKey: "srd-combat:combat-overview"
      },
      {
        label: isPt ? "JOGO NARRATIVO" : "NARRATIVE PLAY",
        pageKey: "srd-basics:srd-narrative"
      },
      {
        label: isPt ? "ESTADOS E CONDIÇÕES" : "STATUSES & CONDITIONS",
        pageKey: "ref-core:ref-statuses"
      },
      {
        label: isPt ? "ESTRUTURA E CALOR" : "STRUCTURE & OVERHEATING",
        pageKey: "ref-core:ref-tables"
      },
      {
        label: isPt ? "FABRICANTES E CHASSIS" : "MANUFACTURERS & FRAMES",
        pageKey: "comp-frames:frames-gms"
      },
      {
        label: isPt ? "ARMAS, SISTEMAS E TAGS" : "WEAPONS, SYSTEMS & TAGS",
        pageKey: "ref-core:ref-tags"
      },
      {
        label: isPt ? "TALENTOS E GATILHOS" : "TALENTS & TRIGGERS",
        pageKey: "comp-pilot:pilot-talents"
      },
      {
        label: isPt ? "GLOSSÁRIO" : "GLOSSARY",
        pageKey: "ref-core:ref-glossary"
      }
    ];

    const tilesHtml = homeTiles
      .map(
        (tile) => `
        <button type="button" class="cc-home-tile" data-page-key="${tile.pageKey}">
          <span class="cc-home-tile-label">${escapeHtml(tile.label)}</span>
        </button>
      `
      )
      .join("");

    this.$mainInner.innerHTML = `
      <div class="cc-home">
        <div class="cc-home-grid">
          ${tilesHtml}
        </div>
      </div>
    `;
    this.$main.scrollTop = 0;
  }

  _renderSearchView() {
    const query = escapeHtml(this.state.query.trim());
    const results = this.state.searchResults;
    const counts = this.state.searchCounts ?? {};

    const filterPills = SEARCH_CATEGORIES.filter((c) => !c.isGMOnly || this.canViewGM)
      .map((cat) => {
        const count = counts[cat.id] ?? 0;
        const active = this.state.searchCategory === cat.id;
        return `
          <button
            type="button"
            class="cc-filter-pill ${active ? "is-active" : ""}"
            data-category="${cat.id}"
            ${count === 0 && cat.id !== "all" ? "disabled" : ""}
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="cc-filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    const resultsHtml =
      results.length > 0
        ? results
            .map(
              (item, idx) => `
            <article
              class="cc-result-card ${idx === this.state.selectedResultIdx ? "is-selected" : ""}"
              style="--res-accent: ${item.accent}"
              data-result-index="${idx}"
              tabindex="0"
            >
              <div class="cc-result-top">
                <span class="cc-result-crumb">${escapeHtml(item.breadcrumb)}</span>
                <span class="cc-result-meta-right">
                  ${item.isFuzzy ? `<span class="cc-fuzzy-badge" title="Correspondência aproximada (Levenshtein / Fuzzy)">~ aprox.</span>` : ""}
                  ${item.pageRef ? `<span class="cc-result-page">${escapeHtml(item.pageRef)}</span>` : ""}
                </span>
              </div>
              <h3 class="cc-result-title">${escapeHtml(item.title)}</h3>
              <p class="cc-result-snippet">${item.snippetHtml}</p>
            </article>
          `
            )
            .join("")
        : `
          <div class="cc-no-results">
            <h3>Nenhum resultado encontrado para "${query}"</h3>
            <p>Tente buscar termos mais curtos, sem plural ou remova o filtro de categoria.</p>
            <div class="cc-quick-pills">
              ${POPULAR_SEARCHES.slice(0, 6)
                .map((t) => `<button type="button" class="cc-quick-pill" data-search-chip="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
                .join("")}
            </div>
          </div>
        `;

    const didYouMeanHtml = this.state.searchDidYouMean
      ? `<div class="cc-did-you-mean">
          <span>Busca aproximada ativa — você quis dizer</span>
          <button type="button" class="cc-dym-btn" data-search-chip="${escapeHtml(this.state.searchDidYouMean)}">${escapeHtml(this.state.searchDidYouMean)}</button>
          <span>?</span>
        </div>`
      : "";

    this.$mainInner.innerHTML = `
      <div class="cc-search-view">
        <div class="cc-search-header">
          <div class="cc-search-summary">
            <h2>Resultados para <span class="cc-query-echo">"${query}"</span></h2>
            <span class="cc-result-total">${this.state.searchTotal ?? results.length} ${(this.state.searchTotal ?? results.length) === 1 ? "ocorrência" : "ocorrências"}</span>
          </div>
          ${didYouMeanHtml}
          <div class="cc-filter-bar">${filterPills}</div>
        </div>
        <div class="cc-results-list">${resultsHtml}</div>
      </div>
    `;
    this.$main.scrollTop = 0;
  }

  async _renderPageView() {
    const page = this.index.pageMap.get(this.state.activePageKey);
    if (!page) {
      this.goHome(false);
      return;
    }

    const token = ++this._renderToken;
    const favKeys = this._getFavoriteKeySet();
    const isPageFav = favKeys.has(page.key);

    const preparedHtml = preparePageHtml(page.rawHtml, {
      highlightTerms: this.state.activeHighlightTerms,
      favoriteTopicKeys: favKeys,
      pageKey: page.key
    });

    let enrichedHtml = preparedHtml;
    try {
      enrichedHtml = await this.enrichHTML(preparedHtml);
    } catch (err) {
      console.warn("Lancer Compêndio | enrichHTML falhou, usando HTML direto:", err);
    }

    // Cancela se o usuário já navegou para outra página enquanto enriquecia
    if (token !== this._renderToken || !this.$mainInner) return;

    const prevPage = page.prevKey ? this.index.pageMap.get(page.prevKey) : null;
    const nextPage = page.nextKey ? this.index.pageMap.get(page.nextKey) : null;

    const showBackToSearch = this.state.query.trim().length >= 2;
    const showMatchBar = this.state.activeHighlightTerms.length > 0;

    this.$mainInner.innerHTML = `
      <div class="cc-reader-layout">
        <article class="cc-reader-article">
          <div class="cc-reader-toolbar">
            <div class="cc-breadcrumbs">
              ${showBackToSearch ? `<button type="button" class="cc-back-search-btn" data-action="back-to-search">Resultados</button>` : ""}
              <button type="button" class="cc-crumb-section-btn" data-open-section="${page.journalId}" title="Ver todos os itens desta seção">
                <span class="cc-crumb-badge" style="--crumb-accent: ${page.accent}">${escapeHtml(page.sectionCode)}</span>
                <span class="cc-crumb-section">${escapeHtml(page.journalShortName)}</span>
              </button>
              <i class="fa-solid fa-chevron-right cc-crumb-sep"></i>
              <strong class="cc-crumb-page">${escapeHtml(page.cleanName)}</strong>
              ${page.pageRange ? `<span class="cc-page-pill">${escapeHtml(page.pageRange)}</span>` : ""}
            </div>
            <div class="cc-reader-actions">
              <button type="button" class="cc-tool-btn ${isPageFav ? "is-active" : ""}" data-action="toggle-page-fav" title="${isPageFav ? "Remover capítulo dos favoritos" : "Favoritar capítulo"}">
                <i class="${isPageFav ? "fa-solid" : "fa-regular"} fa-star"></i>
              </button>
              ${
                this.onSendToChat
                  ? `<button type="button" class="cc-tool-btn" data-action="send-page-chat" title="Enviar resumo deste capítulo ao Chat">
                      <span>Chat</span>
                    </button>`
                  : ""
              }
              ${
                this.onOpenJournal
                  ? `<button type="button" class="cc-tool-btn" data-action="open-original-journal" title="Abrir Journal original no Foundry">
                      <i class="fa-solid fa-up-right-from-square"></i>
                    </button>`
                  : ""
              }
            </div>
          </div>

          ${
            showMatchBar
              ? `
            <div class="cc-match-bar">
              <span class="cc-match-info">
                <span class="cc-match-counter">Destacando busca</span>
              </span>
              <div class="cc-match-controls">
                <button type="button" class="cc-match-btn" data-action="match-prev" title="Ocorrência anterior"><i class="fa-solid fa-chevron-up"></i></button>
                <button type="button" class="cc-match-btn" data-action="match-next" title="Próxima ocorrência"><i class="fa-solid fa-chevron-down"></i></button>
                <button type="button" class="cc-match-btn" data-action="clear-highlights" title="Limpar destaque"><i class="fa-solid fa-xmark"></i></button>
              </div>
            </div>
          `
              : ""
          }

          <div class="cc-reader-content ${page.hasCustomAccent ? "has-mfr-accent" : ""}" ${page.hasCustomAccent ? `style="--page-accent: ${page.accent}"` : ""}>
            <div class="cc-chapter-banner" style="--banner-accent: ${page.accent}">
              <span class="cc-chapter-eyebrow">${escapeHtml(page.journalName)}</span>
              <h1 class="cc-chapter-title">${escapeHtml(page.cleanName)}</h1>
            </div>
            <div class="cc-prose">${enrichedHtml}</div>
          </div>

          <footer class="cc-reader-footer">
            ${
              prevPage
                ? `<button type="button" class="cc-pager-btn is-prev" data-page-key="${prevPage.key}">
                    <span>
                      <small>Anterior</small>
                      <strong>${escapeHtml(prevPage.cleanName)}</strong>
                    </span>
                  </button>`
                : `<span></span>`
            }
            ${
              nextPage
                ? `<button type="button" class="cc-pager-btn is-next" data-page-key="${nextPage.key}">
                    <span>
                      <small>Próximo</small>
                      <strong>${escapeHtml(nextPage.cleanName)}</strong>
                    </span>
                  </button>`
                : `<span></span>`
            }
          </footer>
        </article>
      </div>
    `;

    // Atualiza contador de highlights e posiciona scroll
    const marks = Array.from(this.$mainInner.querySelectorAll("mark.cc-search-mark"));
    this._updateMatchCounter(marks);

    if (this.state.activeTopicId) {
      requestAnimationFrame(() => this._scrollToTopic(this.state.activeTopicId, true));
    } else if (marks.length > 0) {
      requestAnimationFrame(() => this._focusMatch(0));
    } else {
      const article = this.$mainInner.querySelector(".cc-reader-article");
      if (article) article.scrollTop = 0;
    }
  }

  // ==================== Helpers de Navegação, Busca e Favoritos ====================

  _moveResultSelection(delta) {
    const len = this.state.searchResults.length;
    if (len === 0) return;
    this.state.selectedResultIdx = (this.state.selectedResultIdx + delta + len) % len;
    const cards = this.$mainInner.querySelectorAll(".cc-result-card");
    cards.forEach((el, idx) => {
      const active = idx === this.state.selectedResultIdx;
      el.classList.toggle("is-selected", active);
      if (active) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  _openSearchResult(item) {
    this.openPage(item.pageKey, {
      topicId: item.topicId,
      highlightTerms: item.matchedTerms ?? this.state.searchResolvedTerms ?? this.state.searchTerms ?? []
    });
  }

  _scrollToTopic(topicId, flash = true) {
    if (!this.$mainInner || !topicId) return;
    const el = this.$mainInner.querySelector(`#${CSS.escape(topicId)}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    if (flash) {
      el.classList.remove("cc-flash");
      void el.offsetWidth;
      el.classList.add("cc-flash");
    }
  }

  _updateMatchCounter(marks) {
    const counter = this.$mainInner?.querySelector(".cc-match-counter");
    if (!counter) return;
    if (marks.length === 0) {
      counter.textContent = "0 ocorrências destacadas nesta página";
    } else {
      counter.textContent = `${this.state.activeMatchIdx + 1} / ${marks.length} ocorrências`;
    }
  }

  _stepSearchMatch(delta) {
    const marks = Array.from(this.$mainInner?.querySelectorAll("mark.cc-search-mark") ?? []);
    if (marks.length === 0) return;
    const next = (this.state.activeMatchIdx + delta + marks.length) % marks.length;
    this._focusMatch(next);
  }

  _focusMatch(idx) {
    const marks = Array.from(this.$mainInner?.querySelectorAll("mark.cc-search-mark") ?? []);
    if (marks.length === 0) return;
    marks.forEach((m) => m.classList.remove("is-current"));
    this.state.activeMatchIdx = Math.max(0, Math.min(idx, marks.length - 1));
    const target = marks[this.state.activeMatchIdx];
    target.classList.add("is-current");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    this._updateMatchCounter(marks);
  }

  _togglePageFavorite(pageKey) {
    const page = this.index.pageMap.get(pageKey);
    if (!page) return;
    const idx = this._favorites.findIndex((f) => f.key === page.key);
    if (idx >= 0) {
      this._favorites.splice(idx, 1);
    } else {
      this._favorites.unshift({
        key: page.key,
        pageKey: page.key,
        topicId: null,
        title: page.cleanName,
        subtitle: `${page.sectionCode} · ${page.journalShortName}`
      });
    }
    this._saveFavorites();
    this._renderSidebar();
    const starBtn = this.$mainInner?.querySelector('[data-action="toggle-page-fav"]');
    if (starBtn) {
      const active = idx < 0;
      starBtn.classList.toggle("is-active", active);
      starBtn.innerHTML = `<i class="${active ? "fa-solid" : "fa-regular"} fa-star"></i>`;
    }
  }

  _toggleTopicFavorite(pageKey, topicId) {
    const page = this.index.pageMap.get(pageKey);
    if (!page || !topicId) return;
    const topic = page.topics.find((t) => t.id === topicId);
    if (!topic) return;

    const key = `${page.key}#${topic.id}`;
    const idx = this._favorites.findIndex((f) => f.key === key);
    if (idx >= 0) {
      this._favorites.splice(idx, 1);
    } else {
      this._favorites.unshift({
        key,
        pageKey: page.key,
        topicId: topic.id,
        title: topic.title,
        subtitle: `${page.cleanName}${topic.pageRef ? ` (${topic.pageRef})` : ""}`
      });
    }
    this._saveFavorites();
    this._renderSidebar();

    const btn = this.$mainInner?.querySelector(`[data-action="toggle-topic-fav"][data-topic-id="${CSS.escape(topicId)}"]`);
    if (btn) {
      const active = idx < 0;
      btn.classList.toggle("is-active", active);
      btn.innerHTML = `<i class="${active ? "fa-solid" : "fa-regular"} fa-star"></i>`;
    }
  }

  _removeFavorite(favKey) {
    this._favorites = this._favorites.filter((f) => f.key !== favKey);
    this._saveFavorites();
    this._renderSidebar();
  }

  _sendCurrentPageToChat() {
    if (!this.onSendToChat) return;
    const page = this.index.pageMap.get(this.state.activePageKey);
    if (!page) return;
    const previewText = page.plainText.slice(0, 700) + (page.plainText.length > 700 ? "…" : "");
    this.onSendToChat({
      title: page.cleanName,
      breadcrumb: page.journalShortName,
      pageRef: page.pageRange,
      html: `<p>${escapeHtml(previewText)}</p>`
    });
  }

  _sendTopicToChat(topicId) {
    if (!this.onSendToChat) return;
    const page = this.index.pageMap.get(this.state.activePageKey);
    if (!page) return;
    const topic = page.topics.find((t) => t.id === topicId);
    if (!topic) return;

    // Remove o próprio <h3> duplicado do bloco para evitar título repetido no card do chat
    let bodyHtml = topic.html.replace(/^<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/i, "").trim();
    if (!bodyHtml || stripHtml(bodyHtml).length === 0) {
      bodyHtml = `<p>${escapeHtml(topic.title)}</p>`;
    } else if (bodyHtml.length > 2600) {
      bodyHtml = `<p>${escapeHtml(topic.text.slice(0, 950))}…</p>`;
    }

    this.onSendToChat({
      title: topic.title,
      breadcrumb: page.cleanName,
      pageRef: topic.pageRef || page.pageRange,
      html: bodyHtml
    });
  }
}
