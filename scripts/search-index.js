/**
 * Lancer — Livro Básico: Motor de Indexação e Busca
 * Indexa todas as entradas, páginas e subtópicos (headings) do compêndio
 * para busca instantânea estilo COMP/CON (compcon.app/srd).
 */

export const MODULE_ID = "lancer-livro-basico-journals";

/**
 * Metadados visuais e categorização das seções do Compêndio (lancer-data + compcon-locales).
 */
export const SECTION_META = {
  "srd-basics": {
    code: "SRD-0",
    shortName: "Fundamentos",
    category: "geral",
    icon: "fa-solid fa-rocket",
    accent: "#991e2a",
    summary: "Regras de Ouro, testes, Precisão/Dificuldade, Brio, jogo narrativo, pilotos e mechas."
  },
  "srd-combat": {
    code: "SRD-1",
    shortName: "Combate de Mechas",
    category: "combate",
    icon: "fa-solid fa-crosshairs",
    accent: "#b71c1c",
    summary: "Turnos, movimento, voo, ataques, cobertura, dano, ações, desgaste e tabelas."
  },
  "ref-core": {
    code: "REF",
    shortName: "Ações, Estados e Tags",
    category: "referencia",
    icon: "fa-solid fa-bolt",
    accent: "#c62828",
    summary: "Referência rápida de todas as ações, estados, condições, tabelas, tags e glossário."
  },
  "comp-frames": {
    code: "CHASSI",
    shortName: "Fabricantes e Chassis",
    category: "chassis",
    icon: "fa-solid fa-robot",
    accent: "#6a1b9a",
    summary: "Todos os 51 chassis oficiais (Livro Básico + 7 expansões) com atributos, traços e núcleos."
  },
  "comp-equipment": {
    code: "EQUIP",
    shortName: "Armas, Sistemas e Bônus",
    category: "equipamento",
    icon: "fa-solid fa-microchip",
    accent: "#1565c0",
    summary: "Armas, sistemas, equipamentos exóticos e integrados, modificações e bônus de núcleo."
  },
  "comp-pilot": {
    code: "PILOTO",
    shortName: "Piloto e Talentos",
    category: "piloto",
    icon: "fa-solid fa-user-astronaut",
    accent: "#00796b",
    summary: "40 talentos (níveis I–III), 12 Vínculos (Bonds), gatilhos de perícia, antecedentes e equipamentos."
  },
  "ref-missions": {
    code: "MISSÃO",
    shortName: "Recesso e Missões",
    category: "missoes",
    icon: "fa-solid fa-map-location-dot",
    accent: "#e65100",
    summary: "Ações de recesso, reservas, sitreps de combate, ambientes e modelos de PNJ."
  }
};

export const SEARCH_CATEGORIES = [
  { id: "all", label: "Tudo" },
  { id: "combate", label: "Combate" },
  { id: "referencia", label: "Ações & Tags" },
  { id: "chassis", label: "Chassis" },
  { id: "equipamento", label: "Armas & Sistemas" },
  { id: "piloto", label: "Piloto & Talentos" },
  { id: "missoes", label: "Missões & Recesso" },
  { id: "geral", label: "Fundamentos" }
];

/**
 * Atalhos curados de referência rápida para mesa (estilo C/C - SRD).
 */
export const QUICK_SHORTCUTS = [
  {
    id: "ref-combate",
    label: "Ações Rápidas",
    group: "Ações",
    icon: "fa-solid fa-forward",
    journalId: "ref-core",
    pageId: "ref-actions-quick"
  },
  {
    id: "acoes-completas",
    label: "Ações Completas",
    group: "Ações",
    icon: "fa-solid fa-angles-right",
    journalId: "ref-core",
    pageId: "ref-actions-full"
  },
  {
    id: "reacoes",
    label: "Reações & Livres",
    group: "Ações",
    icon: "fa-solid fa-bolt-lightning",
    journalId: "ref-core",
    pageId: "ref-actions-reactions"
  },
  {
    id: "acoes-pnj",
    label: "Ações de PNJ",
    group: "Ações",
    icon: "fa-solid fa-skull",
    journalId: "ref-core",
    pageId: "ref-actions-npc"
  },
  {
    id: "estados",
    label: "Estados e Condições",
    group: "Combate",
    icon: "fa-solid fa-triangle-exclamation",
    journalId: "ref-core",
    pageId: "ref-statuses"
  },
  {
    id: "cobertura",
    label: "Ataques & Cobertura",
    group: "Combate",
    icon: "fa-solid fa-shield",
    journalId: "srd-combat",
    pageId: "combat-attacks"
  },
  {
    id: "movimento",
    label: "Movimento & Voo",
    group: "Combate",
    icon: "fa-solid fa-person-running",
    journalId: "srd-combat",
    pageId: "combat-movement"
  },
  {
    id: "tabelas",
    label: "Estrutura & Superaquecimento",
    group: "Desgaste",
    icon: "fa-solid fa-fire",
    journalId: "ref-core",
    pageId: "ref-tables"
  },
  {
    id: "tags-equipamento",
    label: "Tags de Armas e Equipamento",
    group: "Compêndio",
    icon: "fa-solid fa-tags",
    journalId: "ref-core",
    pageId: "ref-tags"
  },
  {
    id: "chassis-gms",
    label: "Chassis (GMS)",
    group: "Compêndio",
    icon: "fa-solid fa-robot",
    journalId: "comp-frames",
    pageId: "frames-gms"
  },
  {
    id: "talentos",
    label: "Talentos",
    group: "Piloto",
    icon: "fa-solid fa-star",
    journalId: "comp-pilot",
    pageId: "pilot-talents"
  },
  {
    id: "vinculos",
    label: "Vínculos (Bonds)",
    group: "Piloto",
    icon: "fa-solid fa-handshake",
    journalId: "comp-pilot",
    pageId: "pilot-bonds"
  },
  {
    id: "gatilhos",
    label: "Gatilhos de Perícia",
    group: "Piloto",
    icon: "fa-solid fa-list-check",
    journalId: "comp-pilot",
    pageId: "pilot-skills"
  },
  {
    id: "armas-exoticas",
    label: "Armas Exóticas",
    group: "Compêndio",
    icon: "fa-solid fa-meteor",
    journalId: "comp-equipment",
    pageId: "weapons-exotic"
  },
  {
    id: "bonus-nucleo",
    label: "Bônus de Núcleo",
    group: "Compêndio",
    icon: "fa-solid fa-gem",
    journalId: "comp-equipment",
    pageId: "core-bonuses"
  },
  {
    id: "regras-ouro",
    label: "Regras de Ouro & Precisão",
    group: "Básico",
    icon: "fa-solid fa-scale-balanced",
    journalId: "srd-basics",
    pageId: "srd-basics-core"
  },
  {
    id: "recesso",
    label: "Ações de Recesso",
    group: "Missões",
    icon: "fa-solid fa-mug-hot",
    journalId: "ref-missions",
    pageId: "missions-downtime"
  }
];

/**
 * Normaliza texto em português removendo acentos, caracteres de controle e maiúsculas.
 * @param {string} str
 * @returns {string}
 */
export function normalizeText(str) {
  if (!str) return "";
  return String(str)
    .replace(/\x08/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Remove tags HTML mantendo espaços legíveis entre blocos.
 * @param {string} html
 * @returns {string}
 */
export function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/\x08/g, "")
    .replace(/<\/(p|div|h[1-6]|li|tr|blockquote|hr)>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Escapa caracteres especiais para HTML.
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Escapa caracteres especiais para RegExp.
 * @param {string} str
 * @returns {string}
 */
export function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Constrói uma expressão regular que aceita variações com ou sem acento em português.
 * @param {string} term Termo já normalizado (sem acentos, minúsculo)
 * @returns {string}
 */
export function accentInsensitivePattern(term) {
  const map = {
    a: "[aáàâãä]",
    e: "[eéèêë]",
    i: "[iíìîï]",
    o: "[oóòôõö]",
    u: "[uúùûü]",
    c: "[cç]",
    n: "[nñ]"
  };
  let out = "";
  for (const ch of term) {
    if (map[ch]) out += map[ch];
    else out += escapeRegex(ch);
  }
  return out;
}

/**
 * Extrai tópicos (blocos iniciados por headings h1-h6) do HTML bruto de uma página.
 * Também atribui IDs determinísticos (`topic-0`, `topic-1`, ...) que correspondem
 * exatamente aos atributos `id` inseridos por `preparePageHtml`.
 *
 * @param {string} rawHtml
 * @returns {Array<{id: string, title: string, normTitle: string, pageRef: string, text: string, normText: string, html: string}>}
 */
export function extractPageTopics(rawHtml) {
  const cleaned = String(rawHtml || "").replace(/\x08/g, "");
  const headingRegex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const pageRefRegex = /<p[^>]*class=["'][^"']*lancer-page-ref[^"']*["'][^>]*>([\s\S]*?)<\/p>/gi;

  // Mapeia referências de página por offset para associar cada tópico ao número da página
  const pageRefs = [];
  let pm;
  while ((pm = pageRefRegex.exec(cleaned)) !== null) {
    const label = stripHtml(pm[1]);
    const pageNumMatch = label.match(/(?:p\.|página)\s*(\d+)/i);
    pageRefs.push({
      index: pm.index,
      label: pageNumMatch ? `p. ${pageNumMatch[1]}` : label
    });
  }

  const getPageRefAt = (offset) => {
    let ref = "";
    for (const pr of pageRefs) {
      if (pr.index <= offset) ref = pr.label;
      else break;
    }
    return ref;
  };

  const matches = [];
  let m;
  while ((m = headingRegex.exec(cleaned)) !== null) {
    const title = stripHtml(m[2]);
    matches.push({
      start: m.index,
      end: m.index + m[0].length,
      level: Number(m[1]),
      title
    });
  }

  const topics = [];
  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextStart = i + 1 < matches.length ? matches[i + 1].start : cleaned.length;
    const bodyHtml = cleaned.slice(cur.end, nextStart);
    const bodyText = stripHtml(bodyHtml);

    topics.push({
      id: `cc-topic-${i}`,
      index: i,
      level: cur.level,
      title: cur.title,
      normTitle: normalizeText(cur.title),
      pageRef: getPageRefAt(cur.start),
      text: bodyText,
      normText: normalizeText(bodyText),
      html: cleaned.slice(cur.start, nextStart)
    });
  }

  return topics;
}

/**
 * Formata o HTML da página para renderização limpa no leitor estilo COMP/CON:
 * - Remove caracteres `\b` residuais da extração do PDF
 * - Injeta âncoras `id="cc-topic-N"` e ações rápidas (chat/favorito) em cada heading
 * - Transforma parágrafos iniciados com `⬣` em itens estilizados com marcador hexagonal
 * - Aplica destaque `<mark class="cc-search-mark">` seguro fora de tags HTML se houver termos de busca
 *
 * @param {string} rawHtml
 * @param {object} [options]
 * @param {string[]} [options.highlightTerms]
 * @param {Set<string>} [options.favoriteTopicKeys]
 * @param {string} [options.pageKey]
 * @returns {string}
 */
export function preparePageHtml(rawHtml, options = {}) {
  const { highlightTerms = [], favoriteTopicKeys = null, pageKey = "" } = options;
  let html = String(rawHtml || "").replace(/\x08/g, "");

  // 1. Injeta IDs e barra de micro-ações nos headings (sincronizado com extractPageTopics)
  let topicIdx = 0;
  html = html.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi, (full, level, attrs, inner) => {
    const id = `cc-topic-${topicIdx}`;
    const cleanTitle = stripHtml(inner);
    const favKey = pageKey ? `${pageKey}#${id}` : "";
    const isFav = favoriteTopicKeys?.has(favKey);
    topicIdx++;

    // Evita poluir cabeçalhos minúsculos ou puramente numéricos com botões
    const showActions = cleanTitle.length >= 3 && !/^\d+$/.test(cleanTitle);
    const actionsHtml = showActions
      ? `<span class="cc-heading-actions" data-topic-id="${id}">
          <button type="button" class="cc-micro-btn" data-action="send-topic-chat" data-topic-id="${id}" title="Enviar este trecho para o Chat">
            <i class="fa-solid fa-comment-dots"></i>
          </button>
          <button type="button" class="cc-micro-btn ${isFav ? "is-active" : ""}" data-action="toggle-topic-fav" data-topic-id="${id}" title="${isFav ? "Remover dos favoritos" : "Favoritar tópico"}">
            <i class="${isFav ? "fa-solid" : "fa-regular"} fa-star"></i>
          </button>
        </span>`
      : "";

    let mergedAttrs = attrs || "";
    if (/\bclass=["']([^"']*)["']/i.test(mergedAttrs)) {
      mergedAttrs = mergedAttrs.replace(/\bclass=["']([^"']*)["']/i, 'class="$1 cc-rule-heading"');
    } else {
      mergedAttrs += ' class="cc-rule-heading"';
    }

    return `<h${level}${mergedAttrs} id="${id}" data-topic-id="${id}"><span class="cc-heading-text">${inner}</span>${actionsHtml}</h${level}>`;
  });

  // 2. Converte marcadores hexagonais `⬣` no início de parágrafos em blocos estilizados
  html = html.replace(/<p(\s[^>]*)?>\s*⬣\s*([\s\S]*?)<\/p>/gi, (full, attrs = "", inner) => {
    // Destaca o rótulo antes de ":" quando houver (ex.: "Agarrar: Tente agarrar...")
    const formatted = inner.replace(/^([^<:]{2,48}):\s*/, '<strong class="cc-hex-lead">$1:</strong> ');
    return `<p${attrs} class="cc-hex-item"><span class="cc-hex-bullet" aria-hidden="true">⬣</span><span class="cc-hex-body">${formatted}</span></p>`;
  });

  // 3. Agrupa cada <h3> e seus elementos seguintes (.cc-meta-strip, .cc-terse, .cc-item-detail etc.) dentro de um <div class="cc-entry-card">
  html = wrapEntriesInCards(html);

  // 4. Aplica highlight de termos de busca apenas em nós de texto (nunca dentro de tags/atributos)
  const validTerms = highlightTerms
    .map((t) => normalizeText(t))
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);

  if (validTerms.length > 0) {
    const pattern = validTerms.map(accentInsensitivePattern).join("|");
    const regex = new RegExp(`(${pattern})`, "gi");
    html = highlightOutsideTags(html, regex);
  }

  return html;
}

/**
 * Agrupa cada bloco iniciado por `<h3 ...>...</h3>` junto com seu conteúdo
 * (`.cc-meta-strip`, `.cc-terse`, `.cc-item-detail`, `.cc-tag-row`, `.cc-stat-grid`, etc.)
 * dentro de um `<div class="cc-entry-card" data-topic-id="...">`.
 * Encerra o card automaticamente antes do próximo `<h3>`, `<h2>` ou `<hr>`.
 *
 * @param {string} html
 * @returns {string}
 */
function wrapEntriesInCards(html) {
  const boundaryRegex = /(<h3\b[^>]*>[\s\S]*?<\/h3>|<h2\b[^>]*>[\s\S]*?<\/h2>|<hr\b[^>]*\/?>)/gi;
  const segments = html.split(boundaryRegex);
  if (segments.length <= 1) return html;

  const out = [];
  let inCard = false;

  const closeCard = () => {
    if (!inCard) return;
    out.push("</div></div>");
    inCard = false;
  };

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (!seg) continue;

    if (/^<h3\b/i.test(seg)) {
      closeCard();
      const idMatch = seg.match(/\bdata-topic-id=["']([^"']+)["']/i);
      const topicAttr = idMatch ? ` data-topic-id="${idMatch[1]}"` : "";
      out.push(`<div class="cc-entry-card"${topicAttr}>${seg}<div class="cc-entry-body">`);
      inCard = true;
    } else if (/^<(?:h2|hr)\b/i.test(seg)) {
      closeCard();
      out.push(seg);
    } else {
      out.push(seg);
    }
  }

  closeCard();
  return out.join("");
}

/**
 * Aplica `<mark class="cc-search-mark">` apenas em texto fora de tags HTML e fora de `.cc-heading-actions`.
 * @param {string} html
 * @param {RegExp} regex
 * @returns {string}
 */
function highlightOutsideTags(html, regex) {
  const parts = html.split(/(<[^>]+>)/g);
  let insideActions = 0;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;

    if (part.startsWith("<")) {
      if (/^<span[^>]*class=["'][^"']*cc-heading-actions/i.test(part)) {
        insideActions++;
      } else if (insideActions > 0 && /^<span\b/i.test(part)) {
        insideActions++;
      } else if (insideActions > 0 && /^<\/span>/i.test(part)) {
        insideActions--;
      }
      continue;
    }

    if (insideActions === 0) {
      parts[i] = part.replace(regex, '<mark class="cc-search-mark">$1</mark>');
    }
  }

  return parts.join("");
}

/**
 * Divide texto já normalizado em tokens alfanuméricos (>= 2 caracteres).
 * @param {string} normStr
 * @returns {string[]}
 */
export function tokenizeWords(normStr) {
  if (!normStr) return [];
  const matches = normStr.match(/[a-z0-9]{2,}/g);
  return matches ?? [];
}

/**
 * Distância máxima de edição permitida proporcional ao tamanho do termo,
 * evitando ruído excessivo em palavras muito curtas.
 * @param {number} len
 * @returns {number}
 */
export function maxEditDistanceFor(len) {
  if (len <= 2) return 0;
  if (len <= 4) return 1;
  if (len <= 8) return 2;
  return 3;
}

/**
 * Calcula a Distância de Damerau-Levenshtein (inserção, remoção, substituição e
 * transposição adjacente) com corte antecipado quando excede `maxDistance`.
 *
 * @param {string} a
 * @param {string} b
 * @param {number} [maxDistance=Infinity]
 * @returns {number} Distância exata ou `maxDistance + 1` se ultrapassar o limite.
 */
export function levenshteinDistance(a, b, maxDistance = Infinity) {
  if (a === b) return 0;
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB <= maxDistance ? lenB : maxDistance + 1;
  if (lenB === 0) return lenA <= maxDistance ? lenA : maxDistance + 1;

  if (Math.abs(lenA - lenB) > maxDistance) {
    return maxDistance + 1;
  }

  let prevPrev = new Int32Array(lenB + 1);
  let prev = new Int32Array(lenB + 1);
  let curr = new Int32Array(lenB + 1);

  for (let j = 0; j <= lenB; j++) prev[j] = j;

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let rowMin = i;
    const chA = a.charCodeAt(i - 1);

    for (let j = 1; j <= lenB; j++) {
      const chB = b.charCodeAt(j - 1);
      const cost = chA === chB ? 0 : 1;

      let val = prev[j] + 1; // remoção
      const ins = curr[j - 1] + 1; // inserção
      if (ins < val) val = ins;
      const sub = prev[j - 1] + cost; // substituição
      if (sub < val) val = sub;

      // Transposição adjacente (ex.: "cobertuar" -> "cobertura")
      if (
        i > 1 &&
        j > 1 &&
        chA === b.charCodeAt(j - 2) &&
        a.charCodeAt(i - 2) === chB
      ) {
        const trans = prevPrev[j - 2] + 1;
        if (trans < val) val = trans;
      }

      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }

    if (rowMin > maxDistance) {
      return maxDistance + 1;
    }

    const tmp = prevPrev;
    prevPrev = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[lenB];
}

/**
 * Pontua correspondência fuzzy por subsequência ordenada (útil para abreviações
 * como "estrtura" -> "estrutura" ou "sobrecrg" -> "sobrecarga").
 * Retorna 0 se não for subsequência compacta, ou valor em (0, 1].
 *
 * @param {string} query
 * @param {string} target
 * @returns {number}
 */
export function fuzzySubsequenceScore(query, target) {
  if (!query || !target || query.length > target.length) return 0;
  if (target.includes(query)) return 1;

  let qi = 0;
  let firstMatch = -1;
  let lastMatch = -1;
  let consecutive = 0;
  let maxConsecutive = 0;

  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target.charCodeAt(ti) === query.charCodeAt(qi)) {
      if (firstMatch === -1) firstMatch = ti;
      if (lastMatch === ti - 1) {
        consecutive++;
      } else {
        consecutive = 1;
      }
      if (consecutive > maxConsecutive) maxConsecutive = consecutive;
      lastMatch = ti;
      qi++;
    }
  }

  if (qi < query.length) return 0;

  const span = lastMatch - firstMatch + 1;
  const density = query.length / span;
  const coverage = query.length / target.length;
  if (density < 0.55 || coverage < 0.45) return 0;

  const startBonus = firstMatch === 0 ? 0.12 : 0;
  const streakBonus = (maxConsecutive / query.length) * 0.15;
  return Math.min(0.92, density * 0.5 + coverage * 0.3 + startBonus + streakBonus);
}

/**
 * Avalia correspondência fuzzy (exata, Levenshtein ou subsequência) entre uma
 * consulta e um texto alvo normalizado (usado na busca e no filtro "Nesta Página").
 *
 * @param {string} normQuery
 * @param {string} normTarget
 * @returns {number} Pontuação em [0, 1] (0 = sem correspondência)
 */
export function fuzzyMatchText(normQuery, normTarget) {
  if (!normQuery || !normTarget) return 0;
  if (normTarget.includes(normQuery)) return 1;

  const qTokens = tokenizeWords(normQuery);
  const tTokens = tokenizeWords(normTarget);
  if (qTokens.length === 0 || tTokens.length === 0) return 0;

  let totalSim = 0;
  for (const qt of qTokens) {
    let best = 0;
    const maxDist = maxEditDistanceFor(qt.length);

    for (const tt of tTokens) {
      if (tt === qt) {
        best = 1;
        break;
      }
      if (tt.startsWith(qt)) {
        if (0.9 > best) best = 0.9;
        continue;
      }
      if (maxDist > 0) {
        const dist = levenshteinDistance(qt, tt, maxDist);
        if (dist <= maxDist) {
          const sim = 1 - dist / Math.max(qt.length, tt.length);
          if (sim >= 0.62 && sim > best) best = sim;
        }
      }
      if (best < 0.7 && qt.length >= 4) {
        const sub = fuzzySubsequenceScore(qt, tt);
        if (sub > best) best = sub;
      }
    }

    if (best === 0) return 0;
    totalSim += best;
  }

  return totalSim / qTokens.length;
}

/**
 * Índice em memória de todas as seções, páginas e tópicos do Livro Básico,
 * com vocabulário invertido e suporte a busca fuzzy / Distância de Levenshtein.
 */
export class CompendioSearchIndex {
  constructor() {
    /** @type {Array<object>} */
    this.journals = [];
    /** @type {Map<string, object>} */
    this.journalMap = new Map();
    /** @type {Map<string, object>} */
    this.pageMap = new Map();
    /** @type {Array<object>} */
    this.pages = [];
    /** @type {Array<object>} */
    this.topics = [];
    /** @type {Map<string, {topics: Set<number>, titleTopics: Set<number>, freq: number, inHeading: boolean}>} */
    this.vocabStats = new Map();
    /** @type {Map<number, string[]>} */
    this.vocabByLength = new Map();
    this.ready = false;
  }

  /**
   * Constrói o índice a partir dos documentos `JournalEntry` (Foundry ou JSON bruto).
   * @param {Array<object>} rawJournals
   * @param {object} [options]
   * @param {boolean} [options.includeGMOnly=true]
   */
  build(rawJournals, options = {}) {
    const { includeGMOnly = true } = options;
    this.journals = [];
    this.journalMap.clear();
    this.pageMap.clear();
    this.pages = [];
    this.topics = [];
    this.vocabStats.clear();
    this.vocabByLength.clear();

    const sortedJournals = [...rawJournals].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

    for (const jDoc of sortedJournals) {
      const journalId = jDoc.id ?? jDoc._id;
      const meta = SECTION_META[journalId] ?? {
        code: "SEC",
        shortName: jDoc.name,
        category: "geral",
        icon: "fa-solid fa-book",
        accent: "#991e2a",
        summary: ""
      };

      if (meta.isGMOnly && !includeGMOnly) continue;

      // Suporta tanto Foundry Collection (`jDoc.pages.contents`) quanto Array JSON (`jDoc.pages`)
      const rawPages = Array.isArray(jDoc.pages)
        ? jDoc.pages
        : Array.from(jDoc.pages?.values?.() ?? jDoc.pages ?? []);

      const sortedPages = rawPages.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

      const journalEntry = {
        id: journalId,
        name: jDoc.name,
        normName: normalizeText(jDoc.name),
        sort: jDoc.sort ?? 0,
        code: meta.code,
        shortName: meta.shortName,
        category: meta.category,
        icon: meta.icon,
        accent: meta.accent,
        summary: meta.summary,
        isGMOnly: Boolean(meta.isGMOnly),
        framesCatalog: jDoc.framesCatalog ?? null,
        pages: []
      };

      for (const pDoc of sortedPages) {
        const pageId = pDoc.id ?? pDoc._id;
        const rawHtml = pDoc.text?.content ?? "";
        const plainText = stripHtml(rawHtml);
        const topics = extractPageTopics(rawHtml);
        const pageRangeMatch = pDoc.name.match(/\((p\.\s*[\d–-]+)\)/i);
        const pageRange = pageRangeMatch ? pageRangeMatch[1] : "";
        const cleanPageName = pDoc.name.replace(/\s*\(p\.\s*[\d–-]+\)\s*$/i, "").trim();
        const normPageName = normalizeText(cleanPageName);

        const pageAccent = pDoc.accent || meta.accent;

        const pageEntry = {
          id: pageId,
          key: `${journalId}:${pageId}`,
          journalId,
          journalName: jDoc.name,
          journalShortName: meta.shortName,
          sectionCode: meta.code,
          category: meta.category,
          accent: pageAccent,
          hasCustomAccent: Boolean(pDoc.accent),
          isGMOnly: Boolean(meta.isGMOnly),
          name: pDoc.name,
          cleanName: cleanPageName,
          pageRange,
          normName: normalizeText(pDoc.name),
          normCleanName: normPageName,
          titleTokens: tokenizeWords(normPageName),
          rawHtml,
          plainText,
          normText: normalizeText(plainText),
          topics,
          prevKey: null,
          nextKey: null
        };

        journalEntry.pages.push(pageEntry);
        this.pages.push(pageEntry);
        this.pageMap.set(pageEntry.key, pageEntry);

        for (const t of topics) {
          if (!t.title) continue;
          const topicIdx = this.topics.length;
          const titleTokens = tokenizeWords(t.normTitle);
          const bodyTokens = tokenizeWords(t.normText);

          this.topics.push({
            topicId: t.id,
            title: t.title,
            normTitle: t.normTitle,
            titleTokens,
            pageRef: t.pageRef || pageRange,
            text: t.text,
            normText: t.normText,
            pageKey: pageEntry.key,
            pageId,
            pageName: cleanPageName,
            normPageName,
            journalId,
            journalName: jDoc.name,
            journalShortName: meta.shortName,
            sectionCode: meta.code,
            category: meta.category,
            accent: pageAccent,
            isGMOnly: Boolean(meta.isGMOnly)
          });

          // Popula vocabulário invertido para expansão fuzzy O(vocab_bucket)
          for (const w of titleTokens) {
            this._registerVocabWord(w, topicIdx, true);
          }
          for (const w of bodyTokens) {
            this._registerVocabWord(w, topicIdx, false);
          }
          for (const w of pageEntry.titleTokens) {
            this._registerVocabWord(w, topicIdx, true);
          }
        }
      }

      this.journals.push(journalEntry);
      this.journalMap.set(journalId, journalEntry);
    }

    // Organiza vocabulário em buckets por tamanho para busca Levenshtein ultra-rápida
    for (const word of this.vocabStats.keys()) {
      const len = word.length;
      if (!this.vocabByLength.has(len)) this.vocabByLength.set(len, []);
      this.vocabByLength.get(len).push(word);
    }

    // Encadeia navegação Anterior / Próxima página
    for (let i = 0; i < this.pages.length; i++) {
      this.pages[i].prevKey = i > 0 ? this.pages[i - 1].key : null;
      this.pages[i].nextKey = i + 1 < this.pages.length ? this.pages[i + 1].key : null;
    }

    this.ready = true;
    return this;
  }

  _registerVocabWord(word, topicIdx, isHeading) {
    let entry = this.vocabStats.get(word);
    if (!entry) {
      entry = {
        topics: new Set(),
        titleTopics: new Set(),
        freq: 0,
        inHeading: false
      };
      this.vocabStats.set(word, entry);
    }
    entry.topics.add(topicIdx);
    entry.freq++;
    if (isHeading) {
      entry.titleTopics.add(topicIdx);
      entry.inHeading = true;
    }
  }

  /**
   * Expande um termo normalizado no vocabulário usando correspondência exata,
   * prefixo/substring, Distância de Damerau-Levenshtein e subsequência fuzzy.
   *
   * @param {string} term
   * @returns {{term: string, hasExact: boolean, bestCorrection: string|null, expansions: Array<{word: string, sim: number, dist: number, isFuzzy: boolean}>}}
   */
  _expandTerm(term) {
    const expansions = new Map();
    const len = term.length;
    const maxDist = maxEditDistanceFor(len);

    // 1. Palavra exata no vocabulário
    const exactEntry = this.vocabStats.get(term);
    let hasExact = Boolean(exactEntry);
    if (exactEntry) {
      expansions.set(term, { word: term, sim: 1.0, dist: 0, isFuzzy: false });
    }

    // 2. Prefixos e substrings diretas no vocabulário (ex.: "sobrec" -> "sobrecarga")
    const minPrefixLen = len >= 3 ? len + 1 : len;
    const maxPrefixLen = len + 10;
    for (let l = minPrefixLen; l <= maxPrefixLen; l++) {
      const bucket = this.vocabByLength.get(l);
      if (!bucket) continue;
      for (const word of bucket) {
        if (word.startsWith(term)) {
          hasExact = true;
          const sim = Math.max(0.86, 0.96 - (l - len) * 0.015);
          if (!expansions.has(word) || expansions.get(word).sim < sim) {
            expansions.set(word, { word, sim, dist: 0, isFuzzy: false });
          }
        } else if (len >= 4 && word.includes(term)) {
          hasExact = true;
          const sim = 0.78;
          if (!expansions.has(word) || expansions.get(word).sim < sim) {
            expansions.set(word, { word, sim, dist: 0, isFuzzy: false });
          }
        }
      }
    }

    // 3. Distância de Damerau-Levenshtein apenas nos buckets de comprimento compatível
    const fuzzyHits = [];
    if (maxDist > 0) {
      const minLen = Math.max(2, len - maxDist);
      const maxLen = len + maxDist;

      for (let l = minLen; l <= maxLen; l++) {
        const bucket = this.vocabByLength.get(l);
        if (!bucket) continue;

        for (const word of bucket) {
          if (expansions.has(word)) continue;

          // Para palavras curtas (3-4 letras), evita falsos positivos exigindo mesma letra inicial ou transposição inicial
          if (len <= 4 && word[0] !== term[0] && !(word[0] === term[1] && word[1] === term[0])) {
            continue;
          }

          const dist = levenshteinDistance(term, word, maxDist);
          if (dist <= maxDist) {
            const sim = 1 - dist / Math.max(len, l);
            const minSim = len <= 4 ? 0.7 : 0.62;
            if (sim >= minSim) {
              const stat = this.vocabStats.get(word);
              fuzzyHits.push({
                word,
                sim,
                dist,
                isFuzzy: true,
                inHeading: stat?.inHeading ? 1 : 0,
                freq: stat?.freq ?? 0
              });
            }
          }
        }
      }
    }

    // 4. Fallback por subsequência fuzzy (ex.: "estrtura" -> "estrutura", "sbrg" -> "sobrecarga")
    if (!hasExact && fuzzyHits.length < 4 && len >= 4) {
      for (let l = len + 1; l <= len + 6; l++) {
        const bucket = this.vocabByLength.get(l);
        if (!bucket) continue;
        for (const word of bucket) {
          if (expansions.has(word)) continue;
          if (word[0] !== term[0]) continue;
          const subScore = fuzzySubsequenceScore(term, word);
          if (subScore >= 0.66) {
            const stat = this.vocabStats.get(word);
            fuzzyHits.push({
              word,
              sim: subScore * 0.9,
              dist: l - len,
              isFuzzy: true,
              inHeading: stat?.inHeading ? 1 : 0,
              freq: stat?.freq ?? 0
            });
          }
        }
      }
    }

    // Ordena os candidatos fuzzy: menor distância > maior similaridade > presente em headings > maior frequência
    fuzzyHits.sort(
      (a, b) =>
        a.dist - b.dist ||
        b.sim - a.sim ||
        b.inHeading - a.inHeading ||
        b.freq - a.freq
    );

    const maxFuzzyKeep = hasExact ? 8 : 22;
    for (const hit of fuzzyHits.slice(0, maxFuzzyKeep)) {
      expansions.set(hit.word, {
        word: hit.word,
        sim: hit.sim,
        dist: hit.dist,
        isFuzzy: true
      });
    }

    // Melhor sugestão de correção ortográfica ("Você quis dizer...")
    let bestCorrection = null;
    if (!hasExact && fuzzyHits.length > 0) {
      bestCorrection = fuzzyHits[0].word;
    }

    return {
      term,
      hasExact,
      bestCorrection,
      expansions: Array.from(expansions.values())
    };
  }

  /**
   * Busca um tópico específico por `journalId`, `pageId` e texto aproximado do heading.
   */
  resolveShortcut(shortcut) {
    const page = this.pageMap.get(`${shortcut.journalId}:${shortcut.pageId}`);
    if (!page) return null;
    if (!shortcut.headingMatch) return { page, topicId: null };

    const targetNorm = normalizeText(shortcut.headingMatch);
    const exact = page.topics.find((t) => t.normTitle === targetNorm);
    if (exact) return { page, topicId: exact.id };

    const partial = page.topics.find((t) => t.normTitle.includes(targetNorm));
    return { page, topicId: partial?.id ?? null };
  }

  /**
   * Executa busca full-text ranqueada com lógica fuzzy + Distância de Damerau-Levenshtein,
   * filtros de categoria, sugestão de correção ("Você quis dizer") e snippets destacados.
   *
   * @param {string} rawQuery
   * @param {object} [options]
   * @param {string} [options.category="all"]
   * @param {number} [options.limit=60]
   * @returns {{query: string, terms: string[], resolvedTerms: string[], didYouMean: string|null, hasFuzzyResults: boolean, total: number, countsByCategory: Record<string, number>, results: Array<object>}}
   */
  search(rawQuery, options = {}) {
    const { category = "all", limit = 60 } = options;
    const normQuery = normalizeText(rawQuery);
    if (!normQuery || normQuery.length < 2) {
      return {
        query: rawQuery,
        terms: [],
        resolvedTerms: [],
        didYouMean: null,
        hasFuzzyResults: false,
        total: 0,
        countsByCategory: { all: 0 },
        results: []
      };
    }

    const terms = tokenizeWords(normQuery);
    if (terms.length === 0) {
      return {
        query: rawQuery,
        terms: [],
        resolvedTerms: [],
        didYouMean: null,
        hasFuzzyResults: false,
        total: 0,
        countsByCategory: { all: 0 },
        results: []
      };
    }

    // 1. Expande cada termo da busca via índice invertido + Levenshtein
    const termPlans = terms.map((t) => this._expandTerm(t));

    // Monta sugestão "Você quis dizer..." quando algum termo foi corrigido via Levenshtein
    let anyCorrected = false;
    const correctedWords = termPlans.map((plan) => {
      if (!plan.hasExact && plan.bestCorrection) {
        anyCorrected = true;
        return plan.bestCorrection;
      }
      return plan.term;
    });
    const didYouMean = anyCorrected ? correctedWords.join(" ") : null;
    const correctedPhrase = didYouMean ? normalizeText(didYouMean) : normQuery;

    // 2. Coleta tópicos candidatos pelo índice invertido e registra melhor correspondência por termo
    /** @type {Map<number, {termMatches: Map<number, {sim: number, word: string, isFuzzy: boolean, inTitle: boolean}>}>} */
    const candidateMap = new Map();

    for (let tIdx = 0; tIdx < termPlans.length; tIdx++) {
      const plan = termPlans[tIdx];
      for (const exp of plan.expansions) {
        const stat = this.vocabStats.get(exp.word);
        if (!stat) continue;

        for (const topicIdx of stat.topics) {
          let rec = candidateMap.get(topicIdx);
          if (!rec) {
            rec = { termMatches: new Map() };
            candidateMap.set(topicIdx, rec);
          }
          const inTitle = stat.titleTopics.has(topicIdx);
          const prev = rec.termMatches.get(tIdx);
          // Prioriza maior similaridade e match em título
          const effectiveScore = exp.sim + (inTitle ? 0.08 : 0);
          const prevScore = prev ? prev.sim + (prev.inTitle ? 0.08 : 0) : -1;
          if (effectiveScore > prevScore) {
            rec.termMatches.set(tIdx, {
              sim: exp.sim,
              word: exp.word,
              isFuzzy: exp.isFuzzy,
              inTitle
            });
          }
        }
      }
    }

    // 3. Pontua candidatos (exatos + fuzzy)
    const fullMatches = [];
    const partialMatches = [];
    const seenTopicSignature = new Set();

    const queryMaxPhraseDist = maxEditDistanceFor(normQuery.length);

    for (const [topicIdx, rec] of candidateMap.entries()) {
      const topic = this.topics[topicIdx];
      const matchedCount = rec.termMatches.size;
      const isFullCoverage = matchedCount === terms.length;

      // Exige cobertura total para 1 termo ou pelo menos metade dos termos em consultas multi-palavra
      if (!isFullCoverage && (terms.length === 1 || matchedCount < Math.ceil(terms.length * 0.6))) {
        continue;
      }

      let score = 0;
      let usedFuzzy = false;
      const matchedWords = new Set();
      let titleSimSum = 0;
      let bodySimSum = 0;

      for (const match of rec.termMatches.values()) {
        if (match.isFuzzy) usedFuzzy = true;
        matchedWords.add(match.word);
        if (match.inTitle) titleSimSum += match.sim;
        bodySimSum += match.sim;
      }

      const avgSim = bodySimSum / terms.length;

      // Verificações exatas de frase no título e corpo
      const inTitleExact = topic.normTitle === normQuery;
      const inTitleStarts = topic.normTitle.startsWith(normQuery);
      const inTitlePhrase = topic.normTitle.includes(normQuery);
      const inPageTitle = topic.normPageName.includes(normQuery);
      const inTextPhrase = topic.normText.includes(normQuery);

      // Verificação de frase corrigida (ex.: "dano de estrtura" -> "dano de estrutura")
      const inTitleCorrected = !inTitlePhrase && didYouMean && topic.normTitle.includes(correctedPhrase);
      const inTextCorrected = !inTextPhrase && didYouMean && topic.normText.includes(correctedPhrase);

      if (inTitleExact) score += 165;
      else if (inTitleStarts) score += 120;
      else if (inTitlePhrase) score += 92;
      else if (inTitleCorrected) score += 76;
      else if (queryMaxPhraseDist > 0 && Math.abs(topic.normTitle.length - normQuery.length) <= queryMaxPhraseDist) {
        const titleDist = levenshteinDistance(normQuery, topic.normTitle, queryMaxPhraseDist);
        if (titleDist <= queryMaxPhraseDist) {
          const titlePhraseSim = 1 - titleDist / Math.max(normQuery.length, topic.normTitle.length);
          score += Math.round(125 * titlePhraseSim * titlePhraseSim);
          if (titleDist > 0) usedFuzzy = true;
        }
      }

      if (titleSimSum > 0) {
        const normTitleSim = titleSimSum / terms.length;
        const titleWeight = normTitleSim * normTitleSim;
        score += normTitleSim >= 0.9 ? 55 * titleWeight : titleSimSum * 18 * normTitleSim;
      }

      if (inPageTitle) score += 30;

      // Pontuação do corpo: frase exata ou frase corrigida + frequência + início definicional (⬣Termo:)
      const phraseToCount = inTextPhrase ? normQuery : inTextCorrected ? correctedPhrase : null;
      if (phraseToCount) {
        score += inTextPhrase ? 46 : 34;
        let occurrences = 0;
        let searchFrom = 0;
        while (occurrences < 10) {
          const pos = topic.normText.indexOf(phraseToCount, searchFrom);
          if (pos === -1) break;
          occurrences++;
          searchFrom = pos + phraseToCount.length;
        }
        score += Math.min(occurrences, 8) * (inTextPhrase ? 7 : 5);

        if (
          topic.normText.startsWith(phraseToCount) ||
          topic.normText.includes(`⬣${phraseToCount}:`) ||
          topic.normText.includes(`⬣ ${phraseToCount}:`)
        ) {
          score += inTextPhrase ? 32 : 24;
        }
      } else {
        // Frequência e destaque definicional das palavras fuzzy casadas no corpo
        for (const match of rec.termMatches.values()) {
          const w = match.word;
          let occ = 0;
          let pos = 0;
          while (occ < 6) {
            const idx = topic.normText.indexOf(w, pos);
            if (idx === -1) break;
            occ++;
            pos = idx + w.length;
          }
          score += Math.min(occ, 6) * 4.5 * match.sim;
          if (
            topic.normText.startsWith(w) ||
            topic.normText.includes(`⬣${w}:`) ||
            topic.normText.includes(`⬣ ${w}:`)
          ) {
            score += 24 * match.sim;
          }
        }
      }

      score += bodySimSum * 14;

      // Penalidade leve para resultados puramente fuzzy, garantindo que exatos venham sempre primeiro
      if (usedFuzzy) {
        score *= 0.72 + avgSim * 0.16;
      }

      // Penaliza entradas puramente do Sumário para priorizar o conteúdo real das regras
      if (topic.pageId === "h988zOEh8VsS0Uma") {
        score *= 0.22;
      }

      // Bonus se o tópico contém texto explicativo real; penaliza cabeçalhos vazios/quebrados
      if (topic.text.length > 40) score += 12;
      else if (topic.text.length < 15) score -= 45;

      if (!isFullCoverage) {
        score *= 0.48 * (matchedCount / terms.length);
      }

      if (score <= 5) continue;

      const sig = `${topic.pageKey}|${topic.normTitle}|${topic.text.slice(0, 60)}`;
      if (seenTopicSignature.has(sig)) continue;
      seenTopicSignature.add(sig);

      const highlightList = Array.from(new Set([...terms, ...matchedWords]));
      const resultObj = {
        type: "topic",
        score,
        isFuzzy: usedFuzzy,
        matchedTerms: highlightList,
        journalId: topic.journalId,
        pageId: topic.pageId,
        pageKey: topic.pageKey,
        topicId: topic.topicId,
        title: topic.title,
        breadcrumb: `${topic.sectionCode} · ${topic.journalShortName} › ${topic.pageName}`,
        pageRef: topic.pageRef,
        category: topic.category,
        accent: topic.accent,
        isGMOnly: topic.isGMOnly,
        snippetHtml: buildSnippetHtml(topic.text || topic.title, highlightList, phraseToCount || normQuery)
      };

      if (isFullCoverage) fullMatches.push(resultObj);
      else partialMatches.push(resultObj);
    }

    // 4. Páginas cujo título casa diretamente (exato ou fuzzy)
    for (const page of this.pages) {
      if (page.id === "h988zOEh8VsS0Uma") continue;
      const exactTitle = page.normName.includes(normQuery) || terms.every((t) => page.normName.includes(t));
      const fuzzyTitleSim = exactTitle ? 1 : fuzzyMatchText(normQuery, page.normCleanName);
      if (!exactTitle && fuzzyTitleSim < 0.7) continue;

      const highlightList = Array.from(new Set([...terms, ...correctedWords]));
      fullMatches.push({
        type: "page",
        score: exactTitle ? (page.normName.includes(normQuery) ? 132 : 88) : Math.round(92 * fuzzyTitleSim),
        isFuzzy: !exactTitle,
        matchedTerms: highlightList,
        journalId: page.journalId,
        pageId: page.id,
        pageKey: page.key,
        topicId: null,
        title: page.cleanName,
        breadcrumb: `${page.sectionCode} · ${page.journalShortName}`,
        pageRef: page.pageRange,
        category: page.category,
        accent: page.accent,
        isGMOnly: page.isGMOnly,
        snippetHtml: buildSnippetHtml(page.plainText, highlightList, correctedPhrase)
      });
    }

    // Usa matches parciais apenas como fallback quando há poucos resultados completos
    const candidates = fullMatches.length >= 5 ? fullMatches : [...fullMatches, ...partialMatches];
    candidates.sort((a, b) => b.score - a.score);

    const countsByCategory = { all: candidates.length };
    for (const item of candidates) {
      countsByCategory[item.category] = (countsByCategory[item.category] ?? 0) + 1;
    }

    const filtered = category === "all"
      ? candidates
      : candidates.filter((c) => c.category === category);

    const sliced = filtered.slice(0, limit);
    const resolvedTerms = Array.from(new Set([...terms, ...correctedWords]));
    const hasFuzzyResults = sliced.some((r) => r.isFuzzy);

    return {
      query: rawQuery,
      terms,
      resolvedTerms,
      didYouMean,
      hasFuzzyResults,
      total: filtered.length,
      countsByCategory,
      results: sliced
    };
  }
}

/**
 * Gera um trecho contextual (~190 caracteres) ao redor da melhor ocorrência da busca,
 * já escapado em HTML e com `<mark>` nos termos encontrados.
 *
 * @param {string} text
 * @param {string[]} terms
 * @param {string} normQuery
 * @returns {string}
 */
export function buildSnippetHtml(text, terms, normQuery) {
  if (!text) return "";
  const clean = text.replace(/\s+/g, " ").trim();
  const norm = normalizeText(clean);

  // Tenta localizar a frase inteira primeiro, depois o primeiro termo
  let hitPos = norm.indexOf(normQuery);
  if (hitPos === -1) {
    for (const t of terms) {
      const idx = norm.indexOf(t);
      if (idx !== -1) {
        hitPos = idx;
        break;
      }
    }
  }

  const maxLen = 210;
  let start = 0;
  if (hitPos > 55) {
    start = Math.max(0, hitPos - 55);
    const spaceAhead = clean.indexOf(" ", start);
    if (spaceAhead !== -1 && spaceAhead - start < 20) start = spaceAhead + 1;
  }

  let end = Math.min(clean.length, start + maxLen);
  if (end < clean.length) {
    const lastSpace = clean.lastIndexOf(" ", end);
    if (lastSpace > start + 80) end = lastSpace;
  }

  let snippet = clean.slice(start, end);
  if (start > 0) snippet = "…" + snippet;
  if (end < clean.length) snippet = snippet + "…";

  const escaped = escapeHtml(snippet);
  const validTerms = [...terms].sort((a, b) => b.length - a.length);
  if (validTerms.length === 0) return escaped;

  const regex = new RegExp(`(${validTerms.map(accentInsensitivePattern).join("|")})`, "gi");
  return escaped.replace(regex, "<mark>$1</mark>");
}
