# Lancer — C/C Compêndio de Regras para Foundry VTT

Módulo para **Foundry VTT (v11, v12 e v13)** que oferece uma **janela interativa de referência de regras com barra de pesquisa** inspirada no [C/C - Compêndio (COMP/CON)](https://compcon.app/srd), alimentada diretamente pelos dados oficiais de **[massif-press/lancer-data](https://github.com/massif-press/lancer-data)** e pelas traduções de **[massif-press/compcon-locales](https://github.com/massif-press/compcon-locales)** (sem necessidade de packs de Journal).

## Recursos

- **Fonte Oficial (`lancer-data` + 7 Expansões + `compcon-locales`)**: inclui todo o SRD de regras (`lancer-srd`) e todas as coleções estruturadas do Livro Básico e das 7 expansões oficiais — **51 Chassis** (incluindo variantes), armas e sistemas de fabricantes + **Exóticos e Integrados**, Modificações, Bônus de Núcleo, **40 Talentos**, **12 Vínculos (Bonds)**, Gatilhos, Antecedentes, Equipamentos de Piloto, Ações (incluindo Ações de PNJ), Estados e Condições, Tags, Tabelas de Estrutura/Superaquecimento, Glossário, Recesso, Reservas, Sitreps, Ambientes e Modelos/Recursos de PNJ.
- **Expansões Oficiais Integradas (com tradução `pt_BR` de `compcon-locales`)**:
  - [The Long Rim (`long-rim-data`)](https://github.com/massif-press/long-rim-data)
  - [Operation Solstice Rain (`osr-data`)](https://github.com/massif-press/osr-data)
  - [Siren's Song, A Mountain's Remorse (`ssmr-data`)](https://github.com/massif-press/ssmr-data)
  - [Shadow of the Wolf (`sotw-data`)](https://github.com/massif-press/sotw-data)
  - [No Room for a Wallflower (`wallflower-data`)](https://github.com/massif-press/wallflower-data)
  - [Dustgrave (`dustgrave-data`)](https://github.com/massif-press/dustgrave-data)
  - [Field Guide to the Karrakin Trade Baronies (`ktb-data`)](https://github.com/massif-press/ktb-data)
- **Português (BR) e Inglês (`PT / EN`)**: traduzido automaticamente via `compcon-locales` (`pt_BR`), com botão na barra superior e configuração do cliente para alternar entre **Português (Brasil)** e **Inglês original**.
- **Busca Instantânea Fuzzy + Levenshtein**: pesquise qualquer regra, ação, estado, condição, talento, chassi, arma, sistema ou tag — com tolerância a acentos, correção aproximada via **Distância de Damerau-Levenshtein** e subsequência fuzzy (ex.: `cobertuar`, `agrarar`, `baragem`, `estrtura`), sugestão *"Você quis dizer..."*, filtro por categoria, trechos destacados e navegação por teclado (`↑`/`↓`/`Enter`).
- **Cards Estruturados estilo COMP/CON**: blocos de atributos para chassis, tags com descrição ao passar o mouse, níveis I–III de talentos, tabelas formatadas de Estrutura/Superaquecimento e envio de trechos para o **Chat** do Foundry.
- **Ícone Nativo na Barra Esquerda**: botão no padrão nativo do Foundry (`#scene-controls-layers`), sempre visível independente da camada ativa, além de atalho `Ctrl + Shift + L` e favoritos salvos.

## Como Abrir no Foundry VTT

1. **Barra Lateral Esquerda**: clique no ícone de livro (`fa-book-open` — **C/C // Compêndio de Regras**) em `#scene-controls-layers`.
2. **Abas de Diários / Compêndios**: clique no botão **C/C // Referência de Regras**.
3. **Atalho de Teclado**: pressione `Ctrl + Shift + L` (customizável em *Configurar Controles*).
4. **Macro / API**:
   ```js
   LancerCompendio.open();
   LancerCompendio.search("agarrar");
   LancerCompendio.openQuickRef();
   ```

## Atalhos de Teclado dentro da Janela

- `/` ou `Ctrl + K`: foca a barra de pesquisa
- `↑` / `↓` + `Enter`: navega e abre resultados da busca
- `Esc`: limpa a pesquisa
- `Alt + ←` / `Alt + →`: volta ou avança no histórico de leitura

## Instalação

### Via URL de Manifesto (Recomendado)

1. No Foundry VTT, acesse **Add-on Modules** → **Install Module**.
2. Cole a URL de manifesto abaixo em **Manifest URL**:
   ```
   https://github.com/LPfontes/lancer-compendium-browser/releases/latest/download/module.json
   ```
3. Clique em **Install** e ative **Lancer — C/C Compêndio de Regras (SRD & Dados)** em **Gerenciar Módulos**.

### Instalação Manual

1. Copie a pasta do módulo para o diretório de módulos do Foundry VTT:
   - Windows: `%LOCALAPPDATA%/FoundryVTT/Data/modules/`
   - Linux/macOS: `<FoundryUserData>/Data/modules/`
2. Reinicie o Foundry VTT e ative **Lancer — C/C Compêndio de Regras (SRD & Dados)** em **Gerenciar Módulos**.

## Estrutura de Dados (`data/`)

- `data/lancer-data/*.json` — dados base do repositório oficial `massif-press/lancer-data`
- `data/expansions/<expansão>/*.json` — dados oficiais das 7 expansões Massif Press (`long-rim-data`, `osr-data`, `ssmr-data`, `sotw-data`, `wallflower-data`, `dustgrave-data`, `ktb-data`)
- `data/compcon-locales/<pacote>/pt_BR.json` — traduções PT-BR dos itens de `lancer-data` e de cada uma das 7 expansões
- `data/compcon-locales/lancer-srd/pt_BR.json` e `en.json` — texto completo do SRD de regras do COMP/CON
- `data/compcon-locales/ui/pt_BR.json` — traduções de interface do COMP/CON
