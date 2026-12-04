/**
 * Lancer — C/C Compêndio: Carregador de Dados Oficiais
 * Consome diretamente os JSONs de `massif-press/lancer-data` e as traduções
 * de `massif-press/compcon-locales` (pt_BR + en), montando seções e páginas
 * estruturadas para o motor de busca e leitor estilo COMP/CON.
 */

import { MODULE_ID, escapeHtml } from "./search-index.js";

/**
 * Paleta oficial de cores por fabricante.
 */
export const MANUFACTURER_COLORS = {
  GMS: "#8b2b2f",
  "IPS-N": "#224c94",
  SSC: "#ad802d",
  HORUS: "#2f6c42",
  HA: "#684470"
};

/**
 * Expansões oficiais Massif Press empacotadas em `data/expansions/<id>/`
 * com suas respectivas traduções `pt_BR` de `compcon-locales`.
 */
export const EXPANSIONS = [
  {
    id: "long-rim-data",
    shortLabel: "Long Rim",
    namePt: "The Long Rim",
    nameEn: "The Long Rim",
    files: ["actions", "frames", "mods", "systems", "talents", "weapons"]
  },
  {
    id: "osr-data",
    shortLabel: "OSR",
    namePt: "Operation Solstice Rain",
    nameEn: "Operation Solstice Rain",
    files: ["environments", "frames", "reserves", "systems", "talents", "weapons"]
  },
  {
    id: "ssmr-data",
    shortLabel: "SSMR",
    namePt: "Siren's Song, A Mountain's Remorse",
    nameEn: "Siren's Song, A Mountain's Remorse",
    files: ["frames", "pilot_gear", "reserves", "systems", "talents", "weapons"]
  },
  {
    id: "sotw-data",
    shortLabel: "SotW",
    namePt: "Shadow of the Wolf",
    nameEn: "Shadow of the Wolf",
    files: ["backgrounds", "bonds", "frames", "npc_features", "pilot_gear", "systems"]
  },
  {
    id: "wallflower-data",
    shortLabel: "Wallflower",
    namePt: "No Room for a Wallflower",
    nameEn: "No Room for a Wallflower",
    files: ["frames", "pilot_gear", "reserves", "systems", "talents", "weapons"]
  },
  {
    id: "dustgrave-data",
    shortLabel: "Dustgrave",
    namePt: "Dustgrave",
    nameEn: "Dustgrave",
    files: [
      "core_bonuses",
      "environments",
      "frames",
      "npc_features",
      "npc_templates",
      "pilot_gear",
      "reserves",
      "systems",
      "talents",
      "weapons"
    ]
  },
  {
    id: "ktb-data",
    shortLabel: "KTB",
    namePt: "Karrakin Trade Baronies",
    nameEn: "Karrakin Trade Baronies",
    files: ["bonds", "frames", "statuses", "systems", "tags", "talents", "weapons"]
  }
];

function mfrColorOf(source) {
  return MANUFACTURER_COLORS[String(source || "").toUpperCase()] ?? null;
}

function mfrPillHtml(source, label = source) {
  const srcUpper = String(source || "").toUpperCase();
  if (srcUpper === "EXOTIC") {
    return `<span class="cc-meta-pill is-exotic">${escapeHtml(label)}</span>`;
  }
  const color = mfrColorOf(source);
  if (!color) return `<span class="cc-meta-pill is-accent">${escapeHtml(label)}</span>`;
  return `<span class="cc-meta-pill is-mfr" style="--mfr-color: ${color}">${escapeHtml(label)}</span>`;
}

function expPillHtml(item) {
  if (!item?._expansion) return "";
  return `<span class="cc-meta-pill is-expansion">${escapeHtml(item._expansion)}</span>`;
}

// ==================== Resolução de Localização (compatível com compcon-locales) ====================

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "x";
}

const TOP_FIELDS = {
  actions: ["name", "terse", "detail", "trigger"],
  backgrounds: ["name", "description"],
  core_bonuses: ["name", "description", "effect", "mounted_effect"],
  downtime_actions: ["name", "terse", "detail"],
  environments: ["name", "description"],
  frames: ["name", "description"],
  manufacturers: ["name", "description", "quote"],
  mods: ["name", "description", "effect"],
  npc_features: ["name", "description", "effect", "trigger"],
  npc_templates: ["name", "description", "tactics"],
  pilot_gear: ["name", "description", "effect"],
  reserves: ["name", "description"],
  sitreps: ["name", "description", "pcVictory", "enemyVictory", "noVictory", "objective", "deployment", "controlZone", "extraction"],
  skills: ["name", "description", "detail"],
  statuses: ["name", "terse", "effects"],
  systems: ["name", "description", "effect"],
  tables: ["title", "description"],
  tags: ["name", "description"],
  talents: ["name", "terse", "description"],
  weapons: ["name", "description", "effect"]
};

const ARRAY_CONTAINERS = {
  traits: "trait",
  ranks: "rank",
  profiles: "profile",
  actions: "action",
  active_actions: "active_action",
  passive_actions: "passive_action",
  active_effects: "active_effect",
  passive_effects: "passive_effect",
  deployables: "deployable",
  active_deployables: "active_deployable",
  synergies: "synergy",
  active_synergies: "active_synergy",
  passive_synergies: "passive_synergy",
  ammo: "ammo",
  add_special: "special",
  counters: "counter",
  active_counters: "counter"
};

const SINGLE_CONTAINERS = {
  core_system: "core_system",
  bonus_damage: "bonus_damage",
  table: "table"
};

const EFFECT_FIELDS = ["on_attack", "on_hit", "on_crit", "on_miss"];

const EMIT_FIELDS = [
  "name",
  "description",
  "terse",
  "detail",
  "effect",
  "trigger",
  "active_name",
  "active_effect",
  "passive_name",
  "passive_effect"
];

function applyFields(obj, prefix, fields, dict) {
  if (!obj || typeof obj !== "object") return;
  for (const f of fields) {
    const k = `${prefix}.${f}`;
    if (dict[k] != null && String(dict[k]).trim()) {
      if (obj[f] && typeof obj[f] === "object" && "detail" in obj[f]) {
        obj[f] = { ...obj[f], detail: dict[k] };
      } else {
        obj[f] = dict[k];
      }
    }
  }
}

function walkNestedLocalize(obj, prefix, dict) {
  if (!obj || typeof obj !== "object") return;

  for (const key in SINGLE_CONTAINERS) {
    const v = obj[key];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const p = `${prefix}.${SINGLE_CONTAINERS[key]}`;
      applyFields(v, p, EMIT_FIELDS, dict);
      walkNestedLocalize(v, p, dict);
    }
  }

  const seen = new Map();
  for (const key in ARRAY_CONTAINERS) {
    const arr = obj[key];
    if (!Array.isArray(arr)) continue;
    arr.forEach((el, idx) => {
      if (!el || typeof el !== "object") return;
      let p;
      if (el.id != null) {
        p = String(el.id);
      } else {
        const base = el.name ? `${ARRAY_CONTAINERS[key]}_${slug(el.name)}` : `${ARRAY_CONTAINERS[key]}_${idx}`;
        const n = seen.get(base) || 0;
        seen.set(base, n + 1);
        p = `${prefix}.${n ? `${base}_${n + 1}` : base}`;
      }
      applyFields(el, p, EMIT_FIELDS, dict);
      // Ações aninhadas que usam `effect` como `detail` no arquivo de locale
      if (key.endsWith("actions") && !el.detail && dict[`${p}.detail`]) {
        el.effect = dict[`${p}.detail`];
      }
      walkNestedLocalize(el, p, dict);
    });
  }

  for (const key of EFFECT_FIELDS) {
    const v = obj[key];
    if (v == null) continue;
    const p = `${prefix}.${key}`;
    if (typeof v === "string") {
      if (dict[`${p}.detail`]) obj[key] = dict[`${p}.detail`];
    } else if (typeof v === "object" && !Array.isArray(v)) {
      applyFields(v, p, EMIT_FIELDS, dict);
      walkNestedLocalize(v, p, dict);
    }
  }
}

function localizeTable(table, dict) {
  const copy = structuredClone(table);
  applyFields(copy, copy.id, TOP_FIELDS.tables, dict);
  if (Array.isArray(copy.results)) {
    copy.results = copy.results.map((row) => {
      const r = { ...row };
      const s = row.title ? slug(row.title) : "x";
      const rowPrefix = `${copy.id}.row_${s === "x" ? `${row.min}_${row.max}` : s}`;
      if (dict[`${rowPrefix}.title`]) r.title = dict[`${rowPrefix}.title`];
      if (dict[`${rowPrefix}.result`]) r.result = dict[`${rowPrefix}.result`];
      return r;
    });
  }
  return copy;
}

function localizeBond(bond, dict) {
  const copy = structuredClone(bond);
  const id = copy.id;
  if (!id) return copy;

  if (dict[`${id}.name`]) copy.name = dict[`${id}.name`];
  if (Array.isArray(copy.major_ideals)) {
    copy.major_ideals = copy.major_ideals.map((v, i) => dict[`${id}.major_ideal_${i}`] || v);
  }
  if (Array.isArray(copy.minor_ideals)) {
    copy.minor_ideals = copy.minor_ideals.map((v, i) => dict[`${id}.minor_ideal_${i}`] || v);
  }
  if (Array.isArray(copy.questions)) {
    copy.questions = copy.questions.map((q, i) => ({
      ...q,
      question: dict[`${id}.question_${i}`] || q.question,
      options: Array.isArray(q.options)
        ? q.options.map((opt, j) => dict[`${id}.question_${i}_option_${j}`] || opt)
        : q.options
    }));
  }
  if (Array.isArray(copy.powers)) {
    copy.powers = copy.powers.map((p) => {
      const next = { ...p };
      const prefix = `${id}.power_${slug(p.name)}`;
      for (const f of ["name", "description", "frequency", "prerequisite"]) {
        if (dict[`${prefix}.${f}`] && String(dict[`${prefix}.${f}`]).trim()) {
          next[f] = dict[`${prefix}.${f}`];
        }
      }
      return next;
    });
  }
  return copy;
}

function localizeCollection(collectionName, items, dict) {
  if (!Array.isArray(items)) return [];
  if (!dict || Object.keys(dict).length === 0) return items;

  if (collectionName === "tables") {
    return items.map((t) => localizeTable(t, dict));
  }
  if (collectionName === "bonds") {
    return items.map((b) => localizeBond(b, dict));
  }

  const fields = TOP_FIELDS[collectionName] ?? ["name", "description"];
  return items.map((raw) => {
    const item = structuredClone(raw);
    if (item.id != null) {
      applyFields(item, String(item.id), fields, dict);
      walkNestedLocalize(item, String(item.id), dict);
    }
    return item;
  });
}

// ==================== Dicionários de Rótulos (PT-BR / EN) ====================

const LABELS = {
  pt_BR: {
    activation: {
      Quick: "Ação Rápida",
      Full: "Ação Completa",
      Free: "Ação Livre",
      Reaction: "Reação",
      Protocol: "Protocolo",
      Invade: "Invadir",
      "Quick Tech": "Programar Rápido",
      "Full Tech": "Programar Completo",
      Downtime: "Recesso",
      Move: "Movimento"
    },
    mount: {
      Auxiliary: "Auxiliar",
      Main: "Principal",
      Heavy: "Pesada",
      Superheavy: "Superpesada",
      "Aux/Aux": "Aux/Aux",
      Flex: "Flexível",
      "Main/Aux": "Principal/Aux"
    },
    weaponType: {
      Melee: "Corpo a Corpo",
      CQB: "CQR",
      Rifle: "Fuzil",
      Cannon: "Canhão",
      Launcher: "Lançador",
      Nexus: "Nexo"
    },
    damageType: {
      Kinetic: "Cinético",
      Explosive: "Explosivo",
      Energy: "Energético",
      Burn: "Queimadura",
      Heat: "Calor",
      Variable: "Variável"
    },
    rangeType: {
      Range: "Alcance",
      Threat: "Ameaça",
      Line: "Linha",
      Cone: "Cone",
      Blast: "Explosão",
      Burst: "Emanação",
      Thrown: "Arremesso"
    },
    systemType: {
      AI: "IA",
      Deployable: "Implantável",
      Drone: "Drone",
      Flight: "Voo",
      Mod: "Modificação",
      Shield: "Escudo",
      System: "Sistema",
      Tech: "Tecnológico"
    },
    pilotGearType: {
      Armor: "Armadura de Piloto",
      Weapon: "Arma de Piloto",
      Gear: "Equipamento de Piloto"
    },
    statusType: {
      Status: "Estado",
      Condition: "Condição"
    },
    mechType: {
      Artillery: "Artilharia",
      Balanced: "Equilibrado",
      Controller: "Controlador",
      Defender: "Defensor",
      Striker: "Atacante",
      Support: "Suporte"
    },
    ui: {
      trigger: "Gatilho",
      effect: "Efeito",
      description: "Descrição",
      license: "Licença",
      mounts: "Encaixes",
      traits: "Traços do Chassi",
      coreSystem: "Sistema de Núcleo",
      passive: "Passivo",
      active: "Ativo",
      rank: "Nível",
      sp: "PS",
      size: "TAM",
      armor: "ARM",
      hp: "PV",
      evasion: "EVA",
      edef: "DEF-E",
      heatcap: "CAL",
      repcap: "REP",
      sensors: "SEN",
      techAttack: "ATQ TEC",
      save: "SALV",
      speed: "VEL",
      pcVictory: "Vitória dos PJs",
      enemyVictory: "Vitória Inimiga",
      noVictory: "Sem Vencedor",
      deployment: "Posicionamento",
      controlZone: "Zona de Controle",
      objective: "Objetivo",
      extraction: "Extração",
      roll: "Rolagem",
      result: "Resultado",
      pilotOnly: "Piloto",
      mechOnly: "Mecha",
      npcOnly: "PNJ",
      allowedTypes: "Tipos permitidos",
      coreBonus: "Bônus de Núcleo",
      onAttack: "Ao Atacar",
      onHit: "Ao Acertar",
      onCrit: "No Crítico",
      onMiss: "Ao Errar",
      variant: "Variante",
      exotic: "Exótico",
      integrated: "Integrado",
      majorIdeals: "Ideais Maiores",
      minorIdeals: "Ideais Menores",
      bondQuestions: "Perguntas do Vínculo",
      veteranPower: "Poder de Veterano",
      masterPower: "Poder de Mestre",
      prerequisite: "Pré-requisito",
      tactics: "Táticas",
      npcBaseFeatures: "Recursos Base",
      npcOptionalFeatures: "Recursos Opcionais",
      npcStandaloneFeatures: "Recursos Adicionais de PNJ"
    }
  },
  en: {
    activation: {},
    mount: {},
    weaponType: {},
    damageType: {},
    rangeType: {},
    systemType: {},
    pilotGearType: {
      Armor: "Pilot Armor",
      Weapon: "Pilot Weapon",
      Gear: "Pilot Gear"
    },
    statusType: {
      Status: "Status",
      Condition: "Condition"
    },
    mechType: {},
    ui: {
      trigger: "Trigger",
      effect: "Effect",
      description: "Description",
      license: "License",
      mounts: "Mounts",
      traits: "Frame Traits",
      coreSystem: "Core System",
      passive: "Passive",
      active: "Active",
      rank: "Rank",
      sp: "SP",
      size: "SIZE",
      armor: "ARMOR",
      hp: "HP",
      evasion: "EVASION",
      edef: "E-DEF",
      heatcap: "HEATCAP",
      repcap: "REPCAP",
      sensors: "SENSORS",
      techAttack: "TECH ATK",
      save: "SAVE",
      speed: "SPEED",
      pcVictory: "PC Victory",
      enemyVictory: "Enemy Victory",
      noVictory: "No Victory",
      deployment: "Deployment",
      controlZone: "Control Zone",
      objective: "Objective",
      extraction: "Extraction",
      roll: "Roll",
      result: "Result",
      pilotOnly: "Pilot",
      mechOnly: "Mech",
      npcOnly: "NPC",
      allowedTypes: "Allowed Types",
      coreBonus: "Core Bonus",
      onAttack: "On Attack",
      onHit: "On Hit",
      onCrit: "On Crit",
      onMiss: "On Miss",
      variant: "Variant",
      exotic: "Exotic",
      integrated: "Integrated",
      majorIdeals: "Major Ideals",
      minorIdeals: "Minor Ideals",
      bondQuestions: "Bond Questions",
      veteranPower: "Veteran Power",
      masterPower: "Master Power",
      prerequisite: "Prerequisite",
      tactics: "Tactics",
      npcBaseFeatures: "Base Features",
      npcOptionalFeatures: "Optional Features",
      npcStandaloneFeatures: "Additional NPC Features"
    }
  }
};

function tr(dict, key) {
  return dict?.[key] ?? key ?? "";
}

function formatTagChips(tags, tagMap) {
  if (!Array.isArray(tags) || tags.length === 0) return "";
  const chips = tags
    .map((t) => {
      const def = tagMap.get(t.id);
      const rawName = def?.name ?? t.id;
      const label = t.val != null ? rawName.replace(/\{VAL\}/g, String(t.val)) : rawName.replace(/\s*\{VAL\}/g, "");
      const desc = def?.description
        ? def.description.replace(/\{VAL\}/g, String(t.val ?? "X")).replace(/<[^>]+>/g, "")
        : "";
      return `<span class="cc-tag-chip" title="${escapeHtml(desc)}">${escapeHtml(label)}</span>`;
    })
    .join("");
  return `<div class="cc-tag-row">${chips}</div>`;
}

function formatRange(ranges, L) {
  if (!Array.isArray(ranges) || ranges.length === 0) return "";
  return ranges
    .map((r) => `${tr(L.rangeType, r.type)} ${r.val}`)
    .join(" · ");
}

function formatDamage(damages, L) {
  if (!Array.isArray(damages) || damages.length === 0) return "";
  return damages
    .map((d) => `${d.val} ${tr(L.damageType, d.type)}`)
    .join(" + ");
}

function formatLicense(item, L) {
  if (!item.source && !item.license) return "";
  if (String(item.source || "").toUpperCase() === "EXOTIC") return L.ui.exotic;
  if (item.source === "GMS" || item.license === "GMS") return "GMS";
  const lic = item.license ?? item.source;
  const ll = item.license_level != null ? ` LL${item.license_level}` : "";
  return `${item.source && item.source !== lic ? `${item.source} · ` : ""}${lic}${ll}`;
}

function formatTableHtml(table, L) {
  const rows = (table.results ?? [])
    .map((r) => {
      const rollLabel = r.min === r.max ? String(r.min) : `${r.min}–${r.max}`;
      return `<tr>
        <td class="cc-tbl-roll"><strong>${escapeHtml(rollLabel)}</strong></td>
        <td class="cc-tbl-title"><strong>${escapeHtml(r.title ?? "")}</strong></td>
        <td>${r.result ?? ""}</td>
      </tr>`;
    })
    .join("");

  return `
    <h3>${escapeHtml(table.title)}</h3>
    ${table.description ? `<div class="cc-item-desc">${table.description}</div>` : ""}
    <table class="cc-data-table">
      <thead>
        <tr>
          <th>${escapeHtml(table.die || L.ui.roll)}</th>
          <th>${escapeHtml(L.ui.result)}</th>
          <th>${escapeHtml(L.ui.effect)}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

// ==================== Construção das Páginas SRD (compcon-locales/lancer-srd) ====================

function sortSrdIds(ids) {
  return [...ids].sort((a, b) => {
    const pa = a.split("_");
    const pb = b.split("_");
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      if (pa[i] === undefined) return -1;
      if (pb[i] === undefined) return 1;
      const na = Number(pa[i]);
      const nb = Number(pb[i]);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) {
        if (na !== nb) return na - nb;
      } else if (pa[i] !== pb[i]) {
        return pa[i].localeCompare(pb[i]);
      }
    }
    return 0;
  });
}

function renderSrdGroupHtml(prefix, srdDict, srdFallback) {
  const ids = new Set();
  for (const key of Object.keys(srdFallback)) {
    const id = key.split(".")[0];
    if (id === prefix || id.startsWith(`${prefix}_`)) {
      ids.add(id);
    }
  }

  const sorted = sortSrdIds(ids);
  const chunks = [];
  for (const id of sorted) {
    const title = srdDict[`${id}.title`] || srdFallback[`${id}.title`] || "";
    const content = srdDict[`${id}.content`] || srdFallback[`${id}.content`] || "";
    if (!title && !content) continue;
    const depth = id.split("_").length;
    const tag = depth <= 2 ? "h3" : "h4";
    if (title) chunks.push(`<${tag}>${escapeHtml(title.trim())}</${tag}>`);
    if (content) chunks.push(`<div class="cc-srd-block">${content}</div>`);
  }
  return chunks.join("\n");
}

// ==================== Construção das Páginas Estruturadas (lancer-data) ====================

function isNpcAction(act) {
  return /_npc\b/i.test(act?.id || "") || Boolean(act?.npc);
}

function buildActionsPage(actions, L, filterFn) {
  const list = actions.filter(filterFn);
  return list
    .map((act) => {
      const actLabel = tr(L.activation, act.activation);
      const pills = [
        actLabel ? `<span class="cc-meta-pill is-accent">${escapeHtml(actLabel)}</span>` : "",
        act.pilot ? `<span class="cc-meta-pill">${escapeHtml(L.ui.pilotOnly)}</span>` : "",
        isNpcAction(act) ? `<span class="cc-meta-pill">${escapeHtml(L.ui.npcOnly)}</span>` : "",
        expPillHtml(act)
      ]
        .filter(Boolean)
        .join("");

      return `
        <h3>${escapeHtml(act.name)}</h3>
        ${pills ? `<div class="cc-meta-strip">${pills}</div>` : ""}
        ${act.terse ? `<p class="cc-terse"><em>${escapeHtml(act.terse)}</em></p>` : ""}
        ${act.trigger ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.trigger)}:</strong> ${act.trigger}</div>` : ""}
        ${act.detail ? `<div class="cc-item-detail">${act.detail}</div>` : ""}
      `;
    })
    .join("\n");
}

function buildStatusesPage(statuses, L, typeFilter) {
  const list = statuses.filter((s) => !typeFilter || s.type === typeFilter);
  return list
    .map((st) => {
      const typeLabel = tr(L.statusType, st.type);
      const excl =
        st.exclusive === "Mech"
          ? L.ui.mechOnly
          : st.exclusive === "Pilot"
            ? L.ui.pilotOnly
            : "";
      return `
        <h3>${escapeHtml(st.name)}</h3>
        <div class="cc-meta-strip">
          <span class="cc-meta-pill is-accent">${escapeHtml(typeLabel)}</span>
          ${excl ? `<span class="cc-meta-pill">${escapeHtml(excl)}</span>` : ""}
          ${expPillHtml(st)}
        </div>
        ${st.terse ? `<p class="cc-terse"><em>${escapeHtml(st.terse)}</em></p>` : ""}
        ${st.effects ? `<div class="cc-item-detail">${st.effects}</div>` : ""}
      `;
    })
    .join("\n");
}

function buildTagsPage(tags) {
  const sorted = [...tags]
    .filter((t) => !t.hidden)
    .sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));

  return sorted
    .map((t) => {
      const cleanName = (t.name || t.id).replace(/\{VAL\}/g, "X");
      const cleanDesc = (t.description || "").replace(/\{VAL\}/g, "X");
      return `
        <h3>${escapeHtml(cleanName)}</h3>
        ${t._expansion ? `<div class="cc-meta-strip">${expPillHtml(t)}</div>` : ""}
        <div class="cc-item-detail"><p>${cleanDesc}</p></div>
      `;
    })
    .join("\n");
}

function buildGlossaryPage(glossary) {
  const sorted = [...glossary].sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));
  return sorted
    .map(
      (g) => `
      <h3>${escapeHtml(g.name)}</h3>
      <div class="cc-item-detail"><p>${g.description ?? ""}</p></div>
    `
    )
    .join("\n");
}

function formatSubActionsHtml(actions, L) {
  if (!Array.isArray(actions) || actions.length === 0) return "";
  return actions
    .map(
      (a) => `
      <div class="cc-sub-card">
        <strong>${escapeHtml(a.name ?? "")}</strong>
        ${a.activation ? `<span class="cc-meta-pill is-accent">${escapeHtml(tr(L.activation, a.activation))}</span>` : ""}
        ${a.trigger ? `<div><em>${escapeHtml(L.ui.trigger)}:</em> ${a.trigger}</div>` : ""}
        <div>${a.detail ?? a.effect ?? ""}</div>
      </div>
    `
    )
    .join("");
}

function formatSubDeployablesHtml(deployables) {
  if (!Array.isArray(deployables) || deployables.length === 0) return "";
  return deployables
    .map(
      (d) => `
      <div class="cc-sub-card">
        <strong>${escapeHtml(d.name ?? "")}</strong>
        ${d.type ? `<span class="cc-meta-pill">${escapeHtml(d.type)}</span>` : ""}
        <div>${d.detail ?? ""}</div>
      </div>
    `
    )
    .join("");
}

function buildFrameBodyHtml(f, mfrId, L) {
  const s = f.stats ?? {};
  const roles = (f.mechtype ?? []).map((r) => tr(L.mechType, r)).join(" / ");
  const mounts = (f.mounts ?? []).map((m) => tr(L.mount, m)).join(" · ");
  const traitsHtml = (f.traits ?? [])
    .map(
      (trItem) => `
      <div class="cc-sub-card">
        <strong>${escapeHtml(trItem.name)}</strong>
        <div>${trItem.description ?? ""}</div>
        ${formatSubActionsHtml(trItem.actions, L)}
        ${formatSubDeployablesHtml(trItem.deployables)}
      </div>
    `
    )
    .join("");

  const cs = f.core_system;
  const coreHtml = cs
    ? `
    <div class="cc-core-system">
      <div class="cc-core-header">${escapeHtml(L.ui.coreSystem)}: <strong>${escapeHtml(cs.name ?? "")}</strong></div>
      ${cs.description ? `<p class="cc-flavor">${cs.description}</p>` : ""}
      ${cs.passive_effect ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.passive)}${cs.passive_name ? ` — ${escapeHtml(cs.passive_name)}` : ""}:</strong> ${cs.passive_effect}</div>` : ""}
      ${formatSubActionsHtml(cs.passive_actions, L)}
      ${cs.active_effect ? `<div class="cc-callout is-active-core"><strong>${escapeHtml(L.ui.active)}${cs.active_name ? ` — ${escapeHtml(cs.active_name)}` : ""}:</strong> ${cs.active_effect}</div>` : ""}
      ${formatSubActionsHtml(cs.active_actions, L)}
      ${formatSubDeployablesHtml(cs.deployables)}
      ${formatSubDeployablesHtml(cs.active_deployables)}
    </div>
  `
    : "";

  return `
    <div class="cc-meta-strip">
      ${mfrPillHtml(mfrId)}
      ${f.variant ? `<span class="cc-meta-pill">${escapeHtml(L.ui.variant)}: ${escapeHtml(f.variant)}</span>` : ""}
      ${roles ? `<span class="cc-meta-pill">${escapeHtml(roles)}</span>` : ""}
      ${mounts ? `<span class="cc-meta-pill">${escapeHtml(L.ui.mounts)}: ${escapeHtml(mounts)}</span>` : ""}
      ${expPillHtml(f)}
    </div>
    <div class="cc-stat-grid">
      <div class="cc-stat"><span>${L.ui.size}</span><strong>${s.size ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.armor}</span><strong>${s.armor ?? 0}</strong></div>
      <div class="cc-stat"><span>${L.ui.hp}</span><strong>${s.hp ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.evasion}</span><strong>${s.evasion ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.edef}</span><strong>${s.edef ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.heatcap}</span><strong>${s.heatcap ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.repcap}</span><strong>${s.repcap ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.sensors}</span><strong>${s.sensors ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.techAttack}</span><strong>${s.tech_attack >= 0 ? `+${s.tech_attack}` : s.tech_attack ?? 0}</strong></div>
      <div class="cc-stat"><span>${L.ui.save}</span><strong>${s.save ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.speed}</span><strong>${s.speed ?? "-"}</strong></div>
      <div class="cc-stat"><span>${L.ui.sp}</span><strong>${s.sp ?? "-"}</strong></div>
    </div>
    ${traitsHtml ? `<div class="cc-traits-block"><div class="cc-sub-label">${escapeHtml(L.ui.traits)}</div>${traitsHtml}</div>` : ""}
    ${coreHtml}
    ${f.description ? `<details class="cc-lore-details"><summary>${escapeHtml(L.ui.description)}</summary><div class="cc-flavor">${f.description}</div></details>` : ""}
  `;
}

function buildManufacturerFramesPage(mfr, frames, L) {
  const mfrFrames = frames
    .filter((f) => f.source === mfr.id)
    .sort((a, b) => (a.license_level ?? 0) - (b.license_level ?? 0) || a.name.localeCompare(b.name));

  const headerHtml = `
    ${mfr.quote ? `<blockquote class="cc-quote-box">${mfr.quote}</blockquote>` : ""}
    ${mfr.description ? `<div class="cc-item-desc">${mfr.description}</div>` : ""}
  `;

  const framesHtml = mfrFrames
    .map((f) => `<h3>${escapeHtml(f.name)}</h3>\n${buildFrameBodyHtml(f, mfr.id, L)}`)
    .join("\n");

  return headerHtml + framesHtml;
}

function buildWeaponsPage(weapons, tagMap, L, sourceFilter) {
  const pred =
    typeof sourceFilter === "function"
      ? sourceFilter
      : sourceFilter
        ? (w) => w.source === sourceFilter
        : () => true;
  const list = weapons
    .filter(pred)
    .sort((a, b) => (a.license ?? "").localeCompare(b.license ?? "") || (a.license_level ?? 0) - (b.license_level ?? 0) || a.name.localeCompare(b.name));

  return list
    .map((w) => {
      const rangeStr = formatRange(w.range, L);
      const dmgStr = formatDamage(w.damage, L);
      const licStr = formatLicense(w, L);
      const profilesHtml = Array.isArray(w.profiles)
        ? w.profiles
            .map(
              (pr) => `
            <div class="cc-sub-card">
              <strong>${escapeHtml(pr.name)}</strong>
              <div class="cc-meta-strip">
                ${pr.range ? `<span class="cc-meta-pill">${escapeHtml(formatRange(pr.range, L))}</span>` : ""}
                ${pr.damage ? `<span class="cc-meta-pill is-accent">${escapeHtml(formatDamage(pr.damage, L))}</span>` : ""}
              </div>
              ${formatTagChips(pr.tags, tagMap)}
              ${pr.effect ? `<div>${pr.effect}</div>` : ""}
              ${pr.on_attack ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onAttack)}:</strong> ${typeof pr.on_attack === "string" ? pr.on_attack : pr.on_attack.detail ?? ""}</div>` : ""}
              ${pr.on_hit ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onHit)}:</strong> ${typeof pr.on_hit === "string" ? pr.on_hit : pr.on_hit.detail ?? ""}</div>` : ""}
              ${pr.on_crit ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onCrit)}:</strong> ${typeof pr.on_crit === "string" ? pr.on_crit : pr.on_crit.detail ?? ""}</div>` : ""}
              ${pr.on_miss ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onMiss)}:</strong> ${typeof pr.on_miss === "string" ? pr.on_miss : pr.on_miss.detail ?? ""}</div>` : ""}
            </div>
          `
            )
            .join("")
        : "";

      return `
        <h3>${escapeHtml(w.name)}</h3>
        <div class="cc-meta-strip">
          <span class="cc-meta-pill is-accent">${escapeHtml(tr(L.mount, w.mount))} ${escapeHtml(tr(L.weaponType, w.type))}</span>
          ${rangeStr ? `<span class="cc-meta-pill">${escapeHtml(rangeStr)}</span>` : ""}
          ${dmgStr ? `<span class="cc-meta-pill">${escapeHtml(dmgStr)}</span>` : ""}
          ${w.sp ? `<span class="cc-meta-pill">${w.sp} ${escapeHtml(L.ui.sp)}</span>` : ""}
          ${licStr ? mfrPillHtml(w.source, licStr) : ""}
          ${expPillHtml(w)}
        </div>
        ${formatTagChips(w.tags, tagMap)}
        ${w.effect ? `<div class="cc-item-detail">${w.effect}</div>` : ""}
        ${w.on_attack ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onAttack)}:</strong> ${typeof w.on_attack === "string" ? w.on_attack : w.on_attack.detail ?? ""}</div>` : ""}
        ${w.on_hit ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onHit)}:</strong> ${typeof w.on_hit === "string" ? w.on_hit : w.on_hit.detail ?? ""}</div>` : ""}
        ${w.on_crit ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onCrit)}:</strong> ${typeof w.on_crit === "string" ? w.on_crit : w.on_crit.detail ?? ""}</div>` : ""}
        ${w.on_miss ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.onMiss)}:</strong> ${typeof w.on_miss === "string" ? w.on_miss : w.on_miss.detail ?? ""}</div>` : ""}
        ${profilesHtml}
        ${w.description ? `<p class="cc-flavor">${w.description}</p>` : ""}
      `;
    })
    .join("\n");
}

function buildSystemsPage(systems, tagMap, L, sourceFilter) {
  const pred =
    typeof sourceFilter === "function"
      ? sourceFilter
      : sourceFilter
        ? (s) => s.source === sourceFilter
        : () => true;
  const list = systems
    .filter(pred)
    .sort((a, b) => (a.license ?? "").localeCompare(b.license ?? "") || (a.license_level ?? 0) - (b.license_level ?? 0) || a.name.localeCompare(b.name));

  return list
    .map((sys) => {
      const licStr = formatLicense(sys, L);
      const actionsHtml = (sys.actions ?? [])
        .map(
          (a) => `
          <div class="cc-sub-card">
            <strong>${escapeHtml(a.name ?? "")}</strong>
            ${a.activation ? `<span class="cc-meta-pill is-accent">${escapeHtml(tr(L.activation, a.activation))}</span>` : ""}
            ${a.trigger ? `<div><em>${escapeHtml(L.ui.trigger)}:</em> ${a.trigger}</div>` : ""}
            <div>${a.detail ?? a.effect ?? ""}</div>
          </div>
        `
        )
        .join("");

      const deployHtml = (sys.deployables ?? [])
        .map(
          (d) => `
          <div class="cc-sub-card">
            <strong>${escapeHtml(d.name ?? "")}</strong>
            ${d.type ? `<span class="cc-meta-pill">${escapeHtml(d.type)}</span>` : ""}
            <div>${d.detail ?? ""}</div>
          </div>
        `
        )
        .join("");

      return `
        <h3>${escapeHtml(sys.name)}</h3>
        <div class="cc-meta-strip">
          ${sys.type ? `<span class="cc-meta-pill is-accent">${escapeHtml(tr(L.systemType, sys.type))}</span>` : ""}
          ${sys.sp != null ? `<span class="cc-meta-pill">${sys.sp} ${escapeHtml(L.ui.sp)}</span>` : ""}
          ${licStr ? mfrPillHtml(sys.source, licStr) : ""}
          ${expPillHtml(sys)}
        </div>
        ${formatTagChips(sys.tags, tagMap)}
        ${sys.effect ? `<div class="cc-item-detail">${sys.effect}</div>` : ""}
        ${actionsHtml}
        ${deployHtml}
        ${sys.description ? `<p class="cc-flavor">${sys.description}</p>` : ""}
      `;
    })
    .join("\n");
}

function buildModsPage(mods, tagMap, L) {
  return mods
    .map((m) => {
      const licStr = formatLicense(m, L);
      const allowed = (m.allowed_types ?? []).map((t) => tr(L.weaponType, t)).join(", ");
      return `
        <h3>${escapeHtml(m.name)}</h3>
        <div class="cc-meta-strip">
          <span class="cc-meta-pill is-accent">${m.sp ?? 0} ${escapeHtml(L.ui.sp)}</span>
          ${allowed ? `<span class="cc-meta-pill">${escapeHtml(L.ui.allowedTypes)}: ${escapeHtml(allowed)}</span>` : ""}
          ${licStr ? mfrPillHtml(m.source, licStr) : ""}
          ${expPillHtml(m)}
        </div>
        ${formatTagChips(m.tags, tagMap)}
        ${m.effect ? `<div class="cc-item-detail">${m.effect}</div>` : ""}
        ${m.description ? `<p class="cc-flavor">${m.description}</p>` : ""}
      `;
    })
    .join("\n");
}

function buildCoreBonusesPage(coreBonuses, L) {
  return coreBonuses
    .map(
      (cb) => `
      <h3>${escapeHtml(cb.name)}</h3>
      <div class="cc-meta-strip">
        ${mfrPillHtml(cb.source)}
        <span class="cc-meta-pill">${escapeHtml(L.ui.coreBonus)}</span>
        ${expPillHtml(cb)}
      </div>
      ${cb.effect ? `<div class="cc-item-detail">${cb.effect}</div>` : ""}
      ${cb.mounted_effect ? `<div class="cc-callout">${cb.mounted_effect}</div>` : ""}
      ${cb.description ? `<p class="cc-flavor">${cb.description}</p>` : ""}
    `
    )
    .join("\n");
}

function buildTalentsPage(talents, L) {
  const sorted = [...talents].sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));
  return sorted
    .map((t) => {
      const introParts = [
        t.terse ? `<p class="cc-terse"><em>${escapeHtml(t.terse)}</em></p>` : "",
        t.description
          ? `<details class="cc-lore-details"><summary>${escapeHtml(L.ui.description)}</summary><div class="cc-flavor">${t.description}</div></details>`
          : ""
      ]
        .filter(Boolean)
        .join("");

      const ranksHtml = (t.ranks ?? [])
        .map((r, i) => {
          const roman = "I".repeat(i + 1);
          const rankLabel = `${L.ui.rank} ${roman}`;
          const rankTitle = r.name ? `${t.name} — ${rankLabel}: ${r.name}` : `${t.name} — ${rankLabel}`;
          return `
            <h3>${escapeHtml(rankTitle)}</h3>
            <div class="cc-item-detail">${r.description ?? ""}</div>
          `;
        })
        .join("\n");

      return `
        <h2 class="cc-talent-header">${escapeHtml(t.name)}</h2>
        ${introParts ? `<div class="cc-talent-intro">${introParts}</div>` : ""}
        ${ranksHtml}
      `;
    })
    .join("\n");
}

function buildSkillsPage(skills) {
  const sorted = [...skills].sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));
  return sorted
    .map(
      (sk) => `
      <h3>${escapeHtml(sk.name)}</h3>
      ${sk.description ? `<p class="cc-terse"><em>${escapeHtml(sk.description)}</em></p>` : ""}
      ${sk.detail ? `<div class="cc-item-detail">${sk.detail}</div>` : ""}
    `
    )
    .join("\n");
}

function buildBackgroundsPage(backgrounds) {
  const sorted = [...backgrounds].sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));
  return sorted
    .map(
      (bg) => `
      <h3>${escapeHtml(bg.name)}</h3>
      ${bg._expansion ? `<div class="cc-meta-strip">${expPillHtml(bg)}</div>` : ""}
      ${bg.description ? `<div class="cc-item-detail">${bg.description}</div>` : ""}
    `
    )
    .join("\n");
}

function buildBondsPage(bonds, L) {
  const sorted = [...bonds].sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"));
  return sorted
    .map((b) => {
      const majorHtml =
        Array.isArray(b.major_ideals) && b.major_ideals.length
          ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.majorIdeals)}</strong><ul class="cc-bond-list">${b.major_ideals.map((i) => `<li>${i}</li>`).join("")}</ul></div>`
          : "";
      const minorHtml =
        Array.isArray(b.minor_ideals) && b.minor_ideals.length
          ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.minorIdeals)}</strong><ul class="cc-bond-list">${b.minor_ideals.map((i) => `<li>${i}</li>`).join("")}</ul></div>`
          : "";
      const questionsHtml =
        Array.isArray(b.questions) && b.questions.length
          ? `<details class="cc-lore-details"><summary>${escapeHtml(L.ui.bondQuestions)}</summary>${b.questions
              .map(
                (q) =>
                  `<div class="cc-bond-question"><p><strong>${escapeHtml(q.question ?? "")}</strong></p>${
                    Array.isArray(q.options) && q.options.length
                      ? `<ul class="cc-bond-list">${q.options.map((o) => `<li>${o}</li>`).join("")}</ul>`
                      : ""
                  }</div>`
              )
              .join("")}</details>`
          : "";

      const powersHtml = (b.powers ?? [])
        .map((p) => {
          const pills = [
            p.master ? `<span class="cc-meta-pill is-accent">${escapeHtml(L.ui.masterPower)}</span>` : "",
            p.veteran ? `<span class="cc-meta-pill is-accent">${escapeHtml(L.ui.veteranPower)}</span>` : "",
            p.frequency ? `<span class="cc-meta-pill">${escapeHtml(p.frequency)}</span>` : "",
            expPillHtml(b)
          ]
            .filter(Boolean)
            .join("");

          return `
            <h3>${escapeHtml(b.name)} — ${escapeHtml(p.name ?? "")}</h3>
            ${pills ? `<div class="cc-meta-strip">${pills}</div>` : ""}
            ${p.prerequisite ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.prerequisite)}:</strong> ${p.prerequisite}</div>` : ""}
            ${p.description ? `<div class="cc-item-detail">${p.description}</div>` : ""}
          `;
        })
        .join("\n");

      return `
        <h2 class="cc-talent-header">${escapeHtml(b.name)}</h2>
        <div class="cc-talent-intro">
          ${b._expansion ? `<div class="cc-meta-strip">${expPillHtml(b)}</div>` : ""}
          ${majorHtml}
          ${minorHtml}
          ${questionsHtml}
        </div>
        ${powersHtml}
      `;
    })
    .join("\n");
}

function buildNpcTemplatesPage(templates, features, L) {
  const featById = new Map(features.map((f) => [f.id, f]));
  const usedIds = new Set();

  const renderFeatCard = (feat) => {
    if (!feat) return "";
    usedIds.add(feat.id);
    return `
      <div class="cc-sub-card">
        <strong>${escapeHtml(feat.name ?? feat.id)}</strong>
        ${feat.type ? `<span class="cc-meta-pill">${escapeHtml(feat.type)}</span>` : ""}
        ${feat.trigger ? `<div><em>${escapeHtml(L.ui.trigger)}:</em> ${feat.trigger}</div>` : ""}
        ${feat.effect ? `<div>${feat.effect}</div>` : ""}
        ${!feat.effect && feat.description ? `<div>${feat.description}</div>` : ""}
      </div>
    `;
  };

  const templatesHtml = [...templates]
    .sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt"))
    .map((tpl) => {
      const baseHtml = (tpl.base_features ?? []).map((id) => renderFeatCard(featById.get(id))).join("");
      const optHtml = (tpl.optional_features ?? []).map((id) => renderFeatCard(featById.get(id))).join("");
      return `
        <h3>${escapeHtml(tpl.name)}</h3>
        ${tpl._expansion ? `<div class="cc-meta-strip"><span class="cc-meta-pill is-accent">${escapeHtml(L.ui.npcOnly)}</span>${expPillHtml(tpl)}</div>` : ""}
        ${tpl.description ? `<div class="cc-item-detail">${tpl.description}</div>` : ""}
        ${tpl.tactics ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.tactics)}:</strong> ${tpl.tactics}</div>` : ""}
        ${baseHtml ? `<div class="cc-sub-label">${escapeHtml(L.ui.npcBaseFeatures)}</div>${baseHtml}` : ""}
        ${optHtml ? `<div class="cc-sub-label">${escapeHtml(L.ui.npcOptionalFeatures)}</div>${optHtml}` : ""}
      `;
    })
    .join("\n");

  const standalone = features.filter((f) => !usedIds.has(f.id));
  const standaloneHtml = standalone.length
    ? `<hr /><h2>${escapeHtml(L.ui.npcStandaloneFeatures)}</h2>` +
      standalone
        .map(
          (f) => `
          <h3>${escapeHtml(f.name ?? f.id)}</h3>
          <div class="cc-meta-strip">
            <span class="cc-meta-pill is-accent">${escapeHtml(L.ui.npcOnly)}</span>
            ${f.type ? `<span class="cc-meta-pill">${escapeHtml(f.type)}</span>` : ""}
            ${expPillHtml(f)}
          </div>
          ${f.trigger ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.trigger)}:</strong> ${f.trigger}</div>` : ""}
          ${f.effect ? `<div class="cc-item-detail">${f.effect}</div>` : ""}
          ${f.description ? `<p class="cc-flavor">${f.description}</p>` : ""}
        `
        )
        .join("\n")
    : "";

  return templatesHtml + standaloneHtml;
}

function buildPilotGearPage(gear, tagMap, L) {
  return gear
    .map((g) => {
      const rangeStr = formatRange(g.range, L);
      const dmgStr = formatDamage(g.damage, L);
      return `
        <h3>${escapeHtml(g.name)}</h3>
        <div class="cc-meta-strip">
          <span class="cc-meta-pill is-accent">${escapeHtml(tr(L.pilotGearType, g.type))}</span>
          ${rangeStr ? `<span class="cc-meta-pill">${escapeHtml(rangeStr)}</span>` : ""}
          ${dmgStr ? `<span class="cc-meta-pill">${escapeHtml(dmgStr)}</span>` : ""}
          ${expPillHtml(g)}
        </div>
        ${formatTagChips(g.tags, tagMap)}
        ${g.effect ? `<div class="cc-item-detail">${g.effect}</div>` : ""}
        ${g.description ? `<p class="cc-flavor">${g.description}</p>` : ""}
      `;
    })
    .join("\n");
}

function buildDowntimePage(downtime, L) {
  return downtime
    .map(
      (dt) => `
      <h3>${escapeHtml(dt.name)}</h3>
      ${dt._expansion ? `<div class="cc-meta-strip">${expPillHtml(dt)}</div>` : ""}
      ${dt.terse ? `<p class="cc-terse"><em>${escapeHtml(dt.terse)}</em></p>` : ""}
      ${dt.detail ? `<div class="cc-item-detail">${dt.detail}</div>` : ""}
    `
    )
    .join("\n");
}

function buildReservesPage(reserves) {
  return reserves
    .map(
      (r) => `
      <h3>${escapeHtml(r.name)}</h3>
      <div class="cc-meta-strip">
        ${r.type ? `<span class="cc-meta-pill is-accent">${escapeHtml(r.type)}</span>` : ""}
        ${r.label && r.label !== r.type ? `<span class="cc-meta-pill">${escapeHtml(r.label)}</span>` : ""}
        ${expPillHtml(r)}
      </div>
      ${r.description ? `<div class="cc-item-detail">${r.description}</div>` : ""}
    `
    )
    .join("\n");
}

function buildSitrepsPage(sitreps, L) {
  return sitreps
    .map(
      (s) => `
      <h3>${escapeHtml(s.name)}</h3>
      ${s.description ? `<div class="cc-item-detail">${s.description}</div>` : ""}
      ${s.pcVictory ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.pcVictory)}:</strong> ${s.pcVictory}</div>` : ""}
      ${s.enemyVictory ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.enemyVictory)}:</strong> ${s.enemyVictory}</div>` : ""}
      ${s.noVictory ? `<div class="cc-callout"><strong>${escapeHtml(L.ui.noVictory)}:</strong> ${s.noVictory}</div>` : ""}
      ${s.deployment ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.deployment)}:</strong> ${s.deployment}</div>` : ""}
      ${s.controlZone ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.controlZone)}:</strong> ${s.controlZone}</div>` : ""}
      ${s.objective ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.objective)}:</strong> ${s.objective}</div>` : ""}
      ${s.extraction ? `<div class="cc-sub-card"><strong>${escapeHtml(L.ui.extraction)}:</strong> ${s.extraction}</div>` : ""}
    `
    )
    .join("\n");
}

function buildEnvironmentsPage(envs) {
  return envs
    .map(
      (e) => `
      <h3>${escapeHtml(e.name)}</h3>
      ${e._expansion ? `<div class="cc-meta-strip">${expPillHtml(e)}</div>` : ""}
      ${e.description ? `<div class="cc-item-detail">${e.description}</div>` : ""}
    `
    )
    .join("\n");
}

// ==================== Carregamento Principal ====================

async function defaultFetchJson(relPath) {
  const basePath = `modules/${MODULE_ID}/data/${relPath}`;
  const url = globalThis.foundry?.utils?.getRoute ? foundry.utils.getRoute(basePath) : basePath;
  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status} ao carregar ${url}`);
  }
  return resp.json();
}

/**
 * Carrega `lancer-data` e `compcon-locales`, aplica traduções (`pt_BR` ou `en`)
 * e devolve a estrutura de seções/páginas pronta para o `CompendioSearchIndex`.
 *
 * @param {object} [options]
 * @param {"pt_BR"|"en"} [options.locale="pt_BR"]
 * @param {(relPath: string) => Promise<any>} [options.readJson]
 */
export async function loadLancerCompendioDocuments(options = {}) {
  const { locale = "pt_BR", readJson = defaultFetchJson } = options;
  const isPt = locale === "pt_BR";
  const L = isPt ? LABELS.pt_BR : LABELS.en;

  const dataFiles = [
    "actions",
    "backgrounds",
    "core_bonuses",
    "downtime_actions",
    "environments",
    "frames",
    "glossary",
    "manufacturers",
    "mods",
    "pilot_gear",
    "reserves",
    "sitreps",
    "skills",
    "statuses",
    "systems",
    "tables",
    "tags",
    "talents",
    "weapons"
  ];

  const [rawCollections, ldLocalePt, glossaryPt, srdEn, srdPt, loadedExpansions] = await Promise.all([
    Promise.all(dataFiles.map((name) => readJson(`lancer-data/${name}.json`))),
    isPt ? readJson("compcon-locales/lancer-data/pt_BR.json") : Promise.resolve({}),
    isPt ? readJson("compcon-locales/lancer-data/glossary_pt_BR.json") : Promise.resolve(null),
    readJson("compcon-locales/lancer-srd/en.json"),
    isPt ? readJson("compcon-locales/lancer-srd/pt_BR.json") : Promise.resolve({}),
    Promise.all(
      EXPANSIONS.map(async (exp) => {
        const [expFiles, expLocale] = await Promise.all([
          Promise.all(exp.files.map((f) => readJson(`expansions/${exp.id}/${f}.json`))),
          isPt ? readJson(`compcon-locales/${exp.id}/pt_BR.json`) : Promise.resolve({})
        ]);
        const collections = {};
        exp.files.forEach((f, idx) => {
          collections[f] = expFiles[idx];
        });
        return { exp, collections, localeDict: expLocale || {} };
      })
    )
  ]);

  const raw = {};
  dataFiles.forEach((name, i) => {
    raw[name] = rawCollections[i];
  });

  const dict = isPt ? ldLocalePt : {};
  const srdDict = isPt ? srdPt : srdEn;

  const dedupeById = (arr) => {
    const seen = new Set();
    return arr.filter((item) => {
      if (!item?.id) return true;
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  };

  const merged = {
    actions: localizeCollection("actions", raw.actions, dict),
    backgrounds: localizeCollection("backgrounds", raw.backgrounds, dict),
    bonds: [],
    core_bonuses: localizeCollection("core_bonuses", raw.core_bonuses, dict),
    downtime_actions: localizeCollection("downtime_actions", raw.downtime_actions, dict),
    environments: localizeCollection("environments", raw.environments, dict),
    frames: localizeCollection("frames", raw.frames, dict),
    manufacturers: localizeCollection("manufacturers", raw.manufacturers, dict),
    mods: localizeCollection("mods", raw.mods, dict),
    npc_features: [],
    npc_templates: [],
    pilot_gear: localizeCollection("pilot_gear", raw.pilot_gear, dict),
    reserves: localizeCollection("reserves", raw.reserves, dict),
    sitreps: localizeCollection("sitreps", raw.sitreps, dict),
    skills: localizeCollection("skills", raw.skills, dict),
    statuses: localizeCollection("statuses", raw.statuses, dict),
    systems: localizeCollection("systems", raw.systems, dict),
    tables: localizeCollection("tables", raw.tables, dict),
    tags: localizeCollection("tags", raw.tags, dict),
    talents: localizeCollection("talents", raw.talents, dict),
    weapons: localizeCollection("weapons", raw.weapons, dict)
  };

  for (const { exp, collections, localeDict } of loadedExpansions) {
    const combinedDict = isPt ? { ...dict, ...localeDict } : {};
    for (const [colName, items] of Object.entries(collections)) {
      if (!Array.isArray(items) || !(colName in merged)) continue;
      const localized = localizeCollection(colName, items, combinedDict).map((item) => ({
        ...item,
        _expansion: exp.shortLabel
      }));
      if (colName === "actions") {
        for (const act of localized) {
          if (act.activation === "Downtime") {
            merged.downtime_actions.push(act);
          } else {
            merged.actions.push(act);
          }
        }
      } else {
        merged[colName].push(...localized);
      }
    }
  }

  const actions = dedupeById(merged.actions);
  const backgrounds = dedupeById(merged.backgrounds);
  const bonds = dedupeById(merged.bonds);
  const coreBonuses = dedupeById(merged.core_bonuses);
  const downtime = dedupeById(merged.downtime_actions);
  const environments = dedupeById(merged.environments);
  const frames = dedupeById(merged.frames);
  const manufacturers = dedupeById(merged.manufacturers);
  const mods = dedupeById(merged.mods);
  const npcFeatures = dedupeById(merged.npc_features);
  const npcTemplates = dedupeById(merged.npc_templates);
  const pilotGear = dedupeById(merged.pilot_gear);
  const reserves = dedupeById(merged.reserves);
  const sitreps = dedupeById(merged.sitreps);
  const skills = dedupeById(merged.skills);
  const statuses = dedupeById(merged.statuses);
  const systems = dedupeById(merged.systems);
  const tables = dedupeById(merged.tables);
  const tags = dedupeById(merged.tags);
  const talents = dedupeById(merged.talents);
  const weapons = dedupeById(merged.weapons);
  const glossary = isPt && Array.isArray(glossaryPt) ? glossaryPt : raw.glossary ?? [];

  const tagMap = new Map(tags.map((t) => [t.id, t]));
  const mkPage = (id, name, content, sort, accent = null) => ({
    id,
    name,
    sort,
    accent,
    text: { content }
  });

  // 1. SRD — Regras Básicas
  const secSrdBasics = {
    id: "srd-basics",
    name: isPt ? "SRD — Fundamentos" : "SRD — The Basics",
    sort: 100000,
    pages: [
      mkPage("srd-basics-core", isPt ? "Regras de Ouro, Testes e Bônus" : "Golden Rules, Checks & Bonuses", renderSrdGroupHtml("basics", srdDict, srdEn), 100),
      mkPage("srd-narrative", isPt ? "Jogo Narrativo e Recesso" : "Narrative Play & Downtime", renderSrdGroupHtml("narrative_play", srdDict, srdEn), 200),
      mkPage("srd-pilots", isPt ? "Pilotos, Antecedentes e Gatilhos" : "Pilots, Backgrounds & Triggers", renderSrdGroupHtml("pilots", srdDict, srdEn), 300),
      mkPage("srd-mechs", isPt ? "Mechas, Perícias e Estrutura" : "Mechs, Skills & Structure", renderSrdGroupHtml("mechs", srdDict, srdEn), 400)
    ]
  };

  // 2. SRD — Combate de Mechas
  const structureTablesHtml = tables.map((t) => formatTableHtml(t, L)).join("\n");
  const secSrdCombat = {
    id: "srd-combat",
    name: isPt ? "SRD — Combate de Mechas" : "SRD — Mech Combat",
    sort: 200000,
    pages: [
      mkPage("combat-overview", isPt ? "Visão Geral, Turnos e Medidas" : "Overview, Turns & Measurements", renderSrdGroupHtml("combat_0", srdDict, srdEn), 100),
      mkPage("combat-movement", isPt ? "Movimento, Engajamento e Voo" : "Movement, Engagement & Flight", renderSrdGroupHtml("combat_1", srdDict, srdEn), 200),
      mkPage("combat-attacks", isPt ? "Ataques, Críticos, Áreas e Cobertura" : "Attacks, Crits, Areas & Cover", renderSrdGroupHtml("combat_2", srdDict, srdEn), 300),
      mkPage("combat-damage", isPt ? "Dano, Armadura, Queimadura e Calor" : "Damage, Armor, Burn & Heat", renderSrdGroupHtml("combat_3", srdDict, srdEn), 400),
      mkPage("combat-actions", isPt ? "Ações em Combate" : "Combat Actions", renderSrdGroupHtml("combat_4", srdDict, srdEn), 500),
      mkPage("combat-pilots", isPt ? "Pilotos no Combate de Mechas e PNHs" : "Pilots in Mech Combat & NHPs", renderSrdGroupHtml("combat_5", srdDict, srdEn), 600),
      mkPage("combat-attrition", isPt ? "Desgaste, Estrutura, Superaquecimento e Morte" : "Attrition, Structure, Overheating & Death", renderSrdGroupHtml("combat_7", srdDict, srdEn) + "\n" + structureTablesHtml, 700)
    ]
  };

  // 3. Referência Rápida: Ações, Estados, Tags, Tabelas e Glossário
  const secReference = {
    id: "ref-core",
    name: isPt ? "Referência — Ações, Estados e Tags" : "Reference — Actions, Statuses & Tags",
    sort: 300000,
    pages: [
      mkPage(
        "ref-actions-quick",
        isPt ? "Ações Rápidas e Invasões" : "Quick Actions & Invades",
        buildActionsPage(actions, L, (a) => !a.pilot && !isNpcAction(a) && ["Quick", "Quick Tech", "Invade"].includes(a.activation)),
        100
      ),
      mkPage(
        "ref-actions-full",
        isPt ? "Ações Completas" : "Full Actions",
        buildActionsPage(actions, L, (a) => !a.pilot && !isNpcAction(a) && ["Full", "Full Tech"].includes(a.activation)),
        200
      ),
      mkPage(
        "ref-actions-reactions",
        isPt ? "Reações, Ações Livres e Protocolos" : "Reactions, Free Actions & Protocols",
        buildActionsPage(actions, L, (a) => !a.pilot && !isNpcAction(a) && ["Reaction", "Free", "Protocol", "Move"].includes(a.activation)),
        300
      ),
      mkPage(
        "ref-actions-pilot",
        isPt ? "Ações de Piloto" : "Pilot Actions",
        buildActionsPage(actions, L, (a) => Boolean(a.pilot) && !isNpcAction(a)),
        400
      ),
      mkPage(
        "ref-actions-npc",
        isPt ? "Ações de PNJ" : "NPC Actions",
        buildActionsPage(actions, L, isNpcAction),
        450
      ),
      mkPage(
        "ref-statuses",
        isPt ? "Estados e Condições" : "Statuses & Conditions",
        `<h2>${isPt ? "Estados" : "Statuses"}</h2>` +
          buildStatusesPage(statuses, L, "Status") +
          `<hr /><h2>${isPt ? "Condições" : "Conditions"}</h2>` +
          buildStatusesPage(statuses, L, "Condition"),
        500
      ),
      mkPage("ref-tables", isPt ? "Estrutura e Superaquecimento" : "Structure & Overheating", structureTablesHtml, 600),
      mkPage("ref-tags", isPt ? "Tags de Armas e Equipamentos" : "Equipment & Weapon Tags", buildTagsPage(tags), 700),
      mkPage("ref-glossary", isPt ? "Glossário de Termos" : "Glossary", buildGlossaryPage(glossary), 800)
    ]
  };

  // 4. Chassis / Frames & Fabricantes
  const framesCatalog = manufacturers.map((mfr) => {
    const mfrId = mfr.id;
    const accent = mfrColorOf(mfrId) ?? "#8b2b2f";
    const pageId = `frames-${mfrId.toLowerCase()}`;
    const pageKey = `comp-frames:${pageId}`;
    const mfrFrames = frames
      .filter((f) => f.source === mfrId)
      .sort((a, b) => (a.license_level ?? 0) - (b.license_level ?? 0) || a.name.localeCompare(b.name));

    return {
      id: mfrId,
      name: mfr.name,
      accent,
      pageKey,
      frames: mfrFrames.map((f, idx) => ({
        id: f.id,
        name: f.name,
        source: mfrId,
        accent,
        roles: (f.mechtype ?? []).map((r) => tr(L.mechType, r)),
        imageUrl: f.image_url ?? "",
        yPos: f.y_pos ?? 25,
        pageKey,
        topicId: `cc-topic-${idx}`,
        bodyHtml: buildFrameBodyHtml(f, mfrId, L)
      }))
    };
  });

  const secFrames = {
    id: "comp-frames",
    name: isPt ? "Compêndio — Fabricantes e Chassis" : "Compendium — Manufacturers & Frames",
    sort: 400000,
    framesCatalog,
    pages: manufacturers.map((mfr, i) =>
      mkPage(
        `frames-${mfr.id.toLowerCase()}`,
        `${mfr.id} — ${mfr.name}`,
        buildManufacturerFramesPage(mfr, frames, L),
        (i + 1) * 100,
        mfrColorOf(mfr.id)
      )
    )
  };

  // 5. Armas, Sistemas, Mods & Bônus de Núcleo
  const mfrIds = manufacturers.map((m) => m.id);
  const mfrIdSet = new Set(mfrIds);
  const exoticWeaponsHtml =
    `<h2>${isPt ? "Armas Exóticas" : "Exotic Weapons"}</h2>` +
    buildWeaponsPage(weapons, tagMap, L, (w) => String(w.source || "").toUpperCase() === "EXOTIC") +
    `<hr /><h2>${isPt ? "Armas Integradas e de Talentos" : "Integrated & Talent Weapons"}</h2>` +
    buildWeaponsPage(weapons, tagMap, L, (w) => !mfrIdSet.has(w.source) && String(w.source || "").toUpperCase() !== "EXOTIC");

  const exoticSystemsHtml =
    `<h2>${isPt ? "Sistemas Exóticos" : "Exotic Systems"}</h2>` +
    buildSystemsPage(systems, tagMap, L, (s) => String(s.source || "").toUpperCase() === "EXOTIC") +
    `<hr /><h2>${isPt ? "Sistemas de Talentos e Integrados" : "Talent & Integrated Systems"}</h2>` +
    buildSystemsPage(systems, tagMap, L, (s) => !mfrIdSet.has(s.source) && String(s.source || "").toUpperCase() !== "EXOTIC");

  const secEquipment = {
    id: "comp-equipment",
    name: isPt ? "Compêndio — Armas, Sistemas e Bônus" : "Compendium — Weapons, Systems & Core Bonuses",
    sort: 500000,
    pages: [
      ...mfrIds.map((id, i) =>
        mkPage(`weapons-${id.toLowerCase()}`, `${isPt ? "Armas" : "Weapons"} — ${id}`, buildWeaponsPage(weapons, tagMap, L, id), (i + 1) * 100, mfrColorOf(id))
      ),
      mkPage(
        "weapons-exotic",
        isPt ? "Armas — Exóticas e Integradas" : "Weapons — Exotic & Integrated",
        exoticWeaponsHtml,
        900
      ),
      ...mfrIds.map((id, i) =>
        mkPage(`systems-${id.toLowerCase()}`, `${isPt ? "Sistemas" : "Systems"} — ${id}`, buildSystemsPage(systems, tagMap, L, id), 1000 + (i + 1) * 100, mfrColorOf(id))
      ),
      mkPage(
        "systems-exotic",
        isPt ? "Sistemas — Exóticos e de Talentos" : "Systems — Exotic & Talent",
        exoticSystemsHtml,
        1900
      ),
      mkPage("mods-all", isPt ? "Modificações de Arma" : "Weapon Mods", buildModsPage(mods, tagMap, L), 2000),
      mkPage("core-bonuses", isPt ? "Bônus de Núcleo" : "Core Bonuses", buildCoreBonusesPage(coreBonuses, L), 2100)
    ]
  };

  // 6. Piloto: Talentos, Vínculos, Gatilhos, Antecedentes e Equipamento
  const secPilot = {
    id: "comp-pilot",
    name: isPt ? "Compêndio — Piloto e Talentos" : "Compendium — Pilot & Talents",
    sort: 600000,
    pages: [
      mkPage("pilot-talents", isPt ? "Talentos" : "Talents", buildTalentsPage(talents, L), 100),
      mkPage("pilot-bonds", isPt ? "Vínculos (Bonds)" : "Bonds", buildBondsPage(bonds, L), 150),
      mkPage("pilot-skills", isPt ? "Gatilhos de Perícia" : "Skill Triggers", buildSkillsPage(skills), 200),
      mkPage("pilot-backgrounds", isPt ? "Antecedentes" : "Backgrounds", buildBackgroundsPage(backgrounds), 300),
      mkPage("pilot-gear", isPt ? "Equipamentos de Piloto" : "Pilot Gear", buildPilotGearPage(pilotGear, tagMap, L), 400)
    ]
  };

  // 7. Missões, Recesso, Reservas, Sitreps, Ambientes e Modelos de PNJ
  const secMissions = {
    id: "ref-missions",
    name: isPt ? "Missões — Recesso, Reservas e Sitreps" : "Missions — Downtime, Reserves & Sitreps",
    sort: 700000,
    pages: [
      mkPage("missions-downtime", isPt ? "Ações de Recesso" : "Downtime Actions", buildDowntimePage(downtime, L), 100),
      mkPage("missions-reserves", isPt ? "Reservas" : "Reserves", buildReservesPage(reserves), 200),
      mkPage("missions-sitreps", isPt ? "Sitreps (Missões de Combate)" : "Sitreps", buildSitrepsPage(sitreps, L), 300),
      mkPage("missions-environments", isPt ? "Ambientes" : "Environments", buildEnvironmentsPage(environments), 400),
      mkPage(
        "missions-npc-templates",
        isPt ? "Modelos e Recursos de PNJ" : "NPC Templates & Features",
        buildNpcTemplatesPage(npcTemplates, npcFeatures, L),
        500
      )
    ]
  };

  return [
    secSrdBasics,
    secSrdCombat,
    secReference,
    secFrames,
    secEquipment,
    secPilot,
    secMissions
  ];
}
