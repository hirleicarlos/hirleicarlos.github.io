# Hirlei Carlos - Portfólio Profissional e Currículo Automatizado

![Status](https://img.shields.io/badge/status-ativo-success)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20Python-blue)
![PDF Engine](https://img.shields.io/badge/PDF-WeasyPrint-orange)
![Hospedagem](https://img.shields.io/badge/hosting-GitHub%20Pages-black)
![Redesign](https://img.shields.io/badge/redesign-2026-red)

---

## 📌 Visão Geral

Este repositório contém:

- 🌐 Site profissional estático — completamente redesenhado em 2026
- ✍️ Arquivo público da newsletter DEV & Versos com 39 edições publicadas com capa
- 🧭 Home com 5 frentes de atuação em destaque: Sistema OCB, Bellumi, Engenharia Joomla, Educação & Docência e Docker Development Server
- 🧩 Grade `Projetos & Ecossistemas` com 8 cards: Bellumi, DB Sync IDE, CRM Belventos, Agendari, Lanner Especialidades, Pousada Licor de Caju, Exame Rápido e ICAP
- 📄 Currículo online (HTML) com sistema de geração de PDF automatizado
- 🖨 Motor de geração de PDF via Python + WeasyPrint
- 🧠 Ordenação semântica de seções via classes `pdfN`
- 🚀 Hospedagem via GitHub Pages
- 🐳 Desenvolvimento local pelo Docker Desktop integrado ao Ubuntu/WSL

O projeto separa completamente:

- **Camada de apresentação Web** — HTML + CSS responsivo
- **Camada de impressão (PDF)** — template isolado + CSS de impressão
- **Camada de processamento** — Python + BeautifulSoup

---

## 🧭 Mapa Atual do Conteúdo

| Área | Conteúdo |
|------|----------|
| Home — Destaques & Atuação | 5 frentes principais do portfólio: Sistema OCB, Bellumi, Engenharia Joomla, Educação & Docência e Docker Development Server |
| Home — Projetos & Ecossistemas | 8 cards para manter a página inicial objetiva: Bellumi, DB Sync IDE, CRM Belventos, Agendari, Lanner Especialidades, Pousada Licor de Caju, Exame Rápido e ICAP |
| Página de cases | Visão completa com atuação atual, produtos autorais, laboratório técnico, cases em produção, experiência corporativa e educação |
| Bellumi | Ecossistema digital e de marca do empreendimento de família: site Joomla em desenvolvimento, [Cardápio Digital](https://bellumieventos.com.br/cardapio/), [Cartão Digital](https://social.bellumieventos.com.br/), identidade visual, logo, artes, cartões, panfleto, cardápio PDF, SEO local, WhatsApp e presença social |
| Lanner Especialidades | [Site Joomla em produção](https://lannerespecialidadesmed.com.br/), [cartão digital](https://lannerespecialidadesmed.com.br/links.html), SEO, configuração de e-mail profissional, criação de logo e assinatura digital |
| Educação & Docência | Frente própria, separada da experiência corporativa, com UFG, Anhanguera, Projeção, UNIDESC, UEG, IESB e UNISABER |

---

## 📁 Estrutura do Projeto

```
hirleicarlos-github-io/
│
├── index.html                              ← Home
├── CNAME                                   ← Domínio personalizado do GitHub Pages
├── gerar-cv.bat                            ← Atalho Windows para geração do currículo
│
├── html/
│   ├── projects.html                       ← Cases & Atuação
│   ├── resume.html                         ← Currículo (fonte do PDF)
│   ├── articles.html                       ← Newsletter & Artigos
│   ├── dev-versos-10-2026-inp.html         ← Página local de leitura do artigo sobre INP
│   ├── sistemaocb.html                     ← Case: Sistema OCB
│   ├── bellumi.html                        ← Case: Ecossistema Digital Bellumi
│   ├── cmsjoomla.html                      ← Case: Engenharia Joomla
│   ├── projetos/
│   │   └── tpl-hc-carlix.html              ← Produto Joomla: template HC Carlix
│   └── ufg.html                            ← Case: UFG
│
├── joomla/
│   ├── hc-igpulse/
│   │   └── index.html                      ← Produto Joomla: HC IgPulse
│   ├── whatsapp-button/
│   │   └── index.html                      ← Produto Joomla: WhatsApp Button
│   ├── hc-social-media/
│   │   └── index.html                      ← Produto Joomla: HC Social Media
│   └── hc-image-optimizer/
│       └── index.html                      ← Produto Joomla: HC Image Optimizer
│
├── assets/
│   ├── css/
│   │   ├── variaveis.css                   ← Tokens globais de design
│   │   ├── global.css                      ← Reset, navbar, footer, botões, tags
│   │   ├── home.css                        ← Exclusivo da home
│   │   ├── projects.css                    ← Exclusivo de Cases & Atuação
│   │   ├── resume.css                      ← Exclusivo do currículo
│   │   ├── articles.css                    ← Exclusivo de artigos
│   │   ├── subpage.css                     ← Compartilhado: sistemaocb, bellumi, cmsjoomla, ufg
│   │   └── joomla-product.css              ← Páginas individuais de produtos Joomla
│   ├── js/
│   │   ├── articles.js                     ← Busca, anos e paginação do catálogo
│   │   ├── nav.js                          ← Navbar responsiva
│   │   ├── main.js
│   │   └── masonry.js
│   ├── img/
│   │   ├── site/                           ← favicon.ico, favicon.svg, icon_hirlei.svg, logo_hirlei.svg
│   │   ├── case/                           ← Imagens e capturas dos projetos (.webp/.png)
│   │   ├── artigos/                        ← Capas DEV & Versos #1–#39 (.png)
│   │   ├── hirlei.jpg                      ← Foto do perfil
│   │   └── social.png                      ← Imagem Open Graph (1200×630)
│   └── file/
│       ├── Curriculo_Hirlei_Carlos_RH.pdf  ← Versão fixa (atualizada com --latest)
│       └── Curriculo_Hirlei_Carlos_RH_YYYYMMDD_HHMM.pdf  ← Versionado por data/hora
│
├── automacao/
│   └── cv/
│       ├── scripts/
│       │   └── build_cv.py                 ← Script Python de geração do PDF
│       ├── templates/
│       │   ├── cv-print.html               ← Template de impressão
│       │   └── .tmp/cv-rendered.html       ← HTML intermediário (gerado automaticamente)
│       └── styles/
│           └── cv-print.css                ← CSS exclusivo para PDF
│
└── updates/
    ├── mod_hc_socialmedia.xml                  ← Update server: módulo HC Mídias Sociais
    ├── mod_hc_igpulse.xml                     ← Update server: módulo HC IgPulse
    ├── pkg_hcimageoptimizer.xml               ← Update server: pacote HC Image Optimizer
    ├── plg_media-action_hcimageoptimizer.xml  ← Update server: integração do Gerenciador de Mídia
    ├── plg_system_btnwhatsapp.xml             ← Update server: plugin WhatsApp flutuante
    ├── plg_system_hcimageoptimizer.xml        ← Update server: plugin HC Image Optimizer
    └── tpl_hc_carlix.xml                      ← Update server: template HC Carlix
```

---

## 🐳 Desenvolvimento Local

O repositório Git atual está em:

```text
/home/hirleicarlos/projetos/meg-load/hirleicarlos-github-io
```

No Windows e no GitHub Desktop, use:

```text
\\wsl.localhost\Ubuntu\home\hirleicarlos\projetos\meg-load\hirleicarlos-github-io
```

Repositório remoto:

```text
https://github.com/hirleicarlos/hirleicarlos.github.io.git
```

O ambiente local é fornecido pelo projeto `/home/hirleicarlos/docker-server`, executado via Docker Compose dentro do Ubuntu/WSL.

| Ambiente | URL | Arquitetura |
|----------|-----|-------------|
| Apache | `https://hirleicarlos-github-io.1.localhost/` | HAProxy → Apache + PHP-FPM ativo 8.3/8.4/8.5 |
| Nginx | `https://hirleicarlos-github-io.2.localhost/` | HAProxy → Nginx → PHP-FPM ativo 8.3/8.4/8.5 |
| Produção | `https://hirleicarlos.com.br/` | GitHub Pages |

O Nginx não passa pelo Apache. Os dois ambientes usam as portas padrão 80/443 do HAProxy, portanto não é necessário informar portas nas URLs. O Docker Development Server mantém PHP 8.3, 8.4 e 8.5 separados para execução conforme a necessidade de cada cliente ou projeto.

Subir ou conferir o ambiente pelo Ubuntu/WSL:

```bash
cd /home/hirleicarlos/docker-server
docker compose config
docker compose up -d
docker compose ps
```

Subir pelo PowerShell:

```powershell
wsl -d Ubuntu --cd /home/hirleicarlos/docker-server -- docker compose up -d
```

---

## 🎨 Design System — variaveis.css

Todos os arquivos CSS importam `variaveis.css` como fonte única de tokens.

### Marca

| Token | Valor |
|-------|-------|
| `--red` | `#C41E20` |
| `--red-dark` | `#8B1010` |
| `--red-bg` | `rgba(196, 30, 32, 0.07)` |
| `--red-border` | `rgba(196, 30, 32, 0.20)` |
| `--red-shadow` | `0 8px 24px rgba(196, 30, 32, 0.22)` |

### Neutros

| Token | Valor |
|-------|-------|
| `--bg` | `#F5F4F0` |
| `--bg2` | `#ECEAE5` |
| `--white` | `#FFFFFF` |
| `--dark` | `#0F0F0F` |
| `--dark2` | `#1C1C1C` |

### Texto

| Token | Valor |
|-------|-------|
| `--text` | `#111111` |
| `--text2` | `#333333` |
| `--muted` | `#6B6B6B` |
| `--muted2` | `#9E9E9E` |

### Bordas

| Token | Valor |
|-------|-------|
| `--border` | `rgba(0, 0, 0, 0.08)` |
| `--border2` | `rgba(0, 0, 0, 0.14)` |
| `--border3` | `rgba(0, 0, 0, 0.24)` |

### Tipografia

| Token | Valor |
|-------|-------|
| `--font-title` | `'Roboto'` — títulos, labels, nav |
| `--font-body` | `'Inter'` — corpo, parágrafos |
| `--fw-light` | `300` |
| `--fw-regular` | `400` |
| `--fw-medium` | `500` |
| `--fw-semi` | `600` |
| `--fw-bold` | `700` |
| `--fw-black` | `900` |

### Escala tipográfica

| Token | Valor |
|-------|-------|
| `--text-xs` | `11px` |
| `--text-sm` | `12px` |
| `--text-base` | `14px` |
| `--text-md` | `15px` |
| `--text-lg` | `17px` |
| `--text-xl` | `20px` |
| `--text-2xl` | `clamp(20px, 2.2vw, 26px)` |
| `--text-3xl` | `clamp(26px, 3.2vw, 40px)` |
| `--text-hero` | `clamp(36px, 5vw, 58px)` |

### Border radius

| Token | Valor |
|-------|-------|
| `--r-xs` | `6px` |
| `--r-sm` | `10px` |
| `--r` | `14px` |
| `--r-lg` | `20px` |
| `--r-xl` | `28px` |

### Layout

| Token | Valor |
|-------|-------|
| `--maxw` | `1320px` |
| `--nav-h` | `62px` |

---

## 📄 Páginas — Estrutura de Seções

### `index.html` — Home

| Seção | Título |
|-------|--------|
| Hero | Desenvolvedor Full Stack Sênior |
| Tech strip | PHP · Joomla · Requisitos · Laravel · Docker · MySQL |
| `section--white` | Destaques & Atuação — 5 frentes |
| `section--alt` | Projetos & Ecossistemas — 8 cards |
| `section--white` | Stack & Proficiência |
| `section--alt` | Stack Tecnológica |
| `section--white` | Ferramentas & Ambiente |
| `section--alt` | Engenharia & Práticas |
| `section--white` | DEV & Versos |
| Contato | Pronto para o próximo desafio |

### `html/projects.html` — Cases & Atuação

| Seção | Título |
|-------|--------|
| `section--white` | Resumo do Portfólio |
| `section--alt` | Atuação, Ecossistemas & Stack |
| `section--white` | Produtos Autorais & Laboratório Técnico |
| `section--white` | Projetos Isolados |
| `section--alt` | Experiência Corporativa |
| `section--white` | Educação & Docência |
| `section--white` | Mais Informações |

A página `projects.html` mantém a visão completa do portfólio. A seção `Experiência Corporativa` lista somente empresas e atuações técnicas, enquanto `Educação & Docência` fica em seção própria para acompanhar a lógica do currículo.

### `html/bellumi.html` — Ecossistema Digital Bellumi

| Seção | Título |
|-------|--------|
| `section--white` | Um ecossistema em construção real |
| `section--alt` | Responsabilidade técnica, criativa e operacional |
| `section--white` | O que já existe no ecossistema |
| `section--alt` | Identidade visual aplicada ao negócio |
| `section--white` | Pontos de contato da Bellumi |
| `section--alt` | Crescimento planejado do ecossistema |

### `html/resume.html` — Currículo

| Seção | Título |
|-------|--------|
| Hero | Hirlei Carlos Pereira de Araújo |
| `section--white` | Resumo Profissional |
| `section--alt` | Resumo de Experiência |
| `section--white` | Experiência Profissional |
| `section--alt` | Formação & Habilidades |
| `section--white` | Cursos / Conhecimentos |

### `html/articles.html` — Newsletter & Artigos

O menu principal mantém o rótulo **Artigos**. As três identificações editoriais usam a classe `.page-hero__eyebrow`.

| Identificação | Título | Conteúdo |
|---------------|--------|----------|
| Conteúdo | Newsletter & Artigos | Apresentação da DEV & Versos, logotipo, tags e link para o LinkedIn |
| Acervo | Artigos publicados | Busca, filtro por ano, contador, grade de artigos e paginação |
| Editorial | Por trás das edições | Texto autoral e tags institucionais |

A busca combina título e descrição com o ano selecionado e ignora acentos e diferenças entre maiúsculas e minúsculas. A grade exibe três colunas no desktop, duas no tablet e uma no celular.

### Como adicionar edições em 2027 e nos anos seguintes

1. Salve a capa em `assets/img/artigos/`, por exemplo `DEV_&_Versos_N_2027.png`.
2. Em `html/articles.html`, copie um `article.art-card` para o início de `.articles-grid`. Informe a data real em `data-published="AAAA-MM-DD"` e a identificação oficial em `.art-card__meta-item` no formato `Edição N/2027`. Preserve a numeração histórica.
3. Atualize a capa, o texto alternativo, o título, a descrição e o link. Informe as dimensões originais da capa em `width` e `height` e mantenha `loading="lazy"`. Deixe `art-card--featured` e o selo “Mais recente” somente na publicação mais nova. Mantenha a ordem decrescente no HTML para leitura sem JavaScript.
4. Confira a busca, o novo ano e o contador. Atualize os destaques da home e a tabela abaixo.

`assets/js/articles.js` lê os cards, seleciona automaticamente o ano mais recente com publicações e exibe 12 resultados por página. A paginação indica a página atual e o total entre os controles de primeira, anterior, próxima e última página. O botão **Limpar filtros** aparece quando há uma busca ou um ano que restringe o acervo. Ele limpa a busca e seleciona **Todos**. A ordenação usa data e edição. Para edições antigas sem data completa confirmada, usa o ano e o número da edição. Sem JavaScript, o arquivo inteiro permanece disponível.

### Newsletter DEV & Versos

A home apresenta a newsletter e as três edições mais recentes. A página `html/articles.html` mantém o arquivo completo em ordem decrescente.

| Edição | Tema | Publicação |
|--------|------|------------|
| #39/2026 | Laravel além do PHP: PHP, Rust e Go escrevendo a mesma API | 14/12/2026 — [LinkedIn](https://pt.linkedin.com/pulse/dev-versos-392026-laravel-al%C3%A9m-do-php-rust-e-go-mesma-hirlei-carlos-nqc6f) |
| #38/2026 | O sistema que ninguém usa: quando a tecnologia certa resolve o problema errado | 07/12/2026 — [LinkedIn](https://pt.linkedin.com/pulse/dev-versos-382026-o-sistema-que-ningu%C3%A9m-usa-quando-pereira-de-ara%C3%BAjo-qb63f) |
| #37/2026 | Júnior, pleno e sênior: o que realmente separa os níveis | 30/11/2026 — [LinkedIn](https://pt.linkedin.com/pulse/dev-versos-372026-j%C3%BAnior-pleno-e-s%C3%AAnior-o-que-separa-hirlei-carlos-qenuf) |

As capas ficam em `assets/img/artigos/`, usando o padrão `DEV_&_Versos_N_2026.png`.

### `html/sistemaocb.html` — Sistema OCB

| Seção | Título |
|-------|--------|
| `section--white` | O Ecossistema |
| `section--alt` | Núcleo do Ecossistema |
| `section--white` | Portais Estaduais |

### `html/cmsjoomla.html` — Engenharia Joomla

| Seção | Título |
|-------|--------|
| `section--white` | Engenharia Joomla |
| `section--alt` | Como eu organizo extensões |
| `section--white` | Open Source |
| `section--alt` | Projetos Corporativos (NDA) |
| `section--white` | Direção técnica |

### Páginas individuais de produtos Joomla

Todas usam o mesmo modelo visual em `assets/css/joomla-product.css` e a mesma sequência didática:

1. Hero com nome, proposta, download e links principais
2. Visão geral com resumo, estatísticas e âncoras
3. Uso com problema, público e casos de uso
4. Recursos reais da versão publicada
5. Capturas ou imagem pública disponível
6. Arquitetura com arquivos, camadas e requisitos
7. Instalação com quatro passos práticos
8. Release com versão, data e notas
9. Artigo publicado ou bloco preparado para artigo futuro
10. Links oficiais do produto

| Produto | Página local | Artigo ou publicação |
|---------|--------------|----------------------|
| HC Carlix | `html/projetos/tpl-hc-carlix.html` | [DEV & Versos #16/2026](https://www.linkedin.com/pulse/dev-versos-162026-hc-carlix-documento-de-apresenta%C3%A7%C3%A3o-hirlei-carlos-ela8f) |
| HC Image Optimizer | `joomla/hc-image-optimizer/index.html` | Artigo em preparação |
| HC IgPulse | `joomla/hc-igpulse/index.html` | Artigo em preparação |
| WhatsApp Button | `joomla/whatsapp-button/index.html` | [Artigo técnico no LinkedIn](https://www.linkedin.com/pulse/desenvolvi-um-plugin-de-bot%C3%A3o-whatsapp-para-joomla-4-hirlei-carlos-jqqif) |
| HC Social Media | `joomla/hc-social-media/index.html` | [Artigo técnico no LinkedIn](https://pt.linkedin.com/pulse/lancei-meu-novo-m%C3%B3dulo-para-joomla-456-hc-m%C3%ADdias-pereira-de-ara%C3%BAjo-3rcmf?trk=public_post_feed-article-content) |

Regra editorial: páginas com artigo publicado exibem capa, resumo e link oficial no bloco `artigos`. Páginas sem artigo publicado mantêm o ID `artigos` com bloco "Artigo em preparação", pronto para receber capa, resumo e link. Templates Joomla, como HC Carlix, não entram no JED; por isso não exibem botão, badge ou CTA de JED. Em templates, o hero deve preservar a imagem do produto ou a logo oficial; a capa do artigo fica reservada ao bloco de artigo relacionado.

Passo a passo para criar nova página de produto:

1. Copiar a estrutura de uma página existente que use `joomla-product.css`.
2. Atualizar `title`, `description`, canonical, Open Graph, Twitter Card e JSON-LD.
3. Trocar hero, estatísticas, cards de uso, recursos e arquitetura pelo conteúdo real do produto.
4. Manter os IDs padrão: `uso`, `recursos`, `galeria`, `arquitetura`, `instalacao`, `releases`, `artigos`.
5. Preencher instalação com comandos ou caminhos reais do Joomla, sem passos genéricos.
6. Apontar a release oficial e o download instalável.
7. Se houver artigo publicado, exibir capa, resumo e link oficial; se ainda não houver, manter bloco "Artigo em preparação".
8. Para templates Joomla, não adicionar JED; templates usam GitHub, release e artigo quando existir.
9. Validar links, imagens, alt text e navegação por âncoras.

### `html/ufg.html` — UFG

| Seção | Título |
|-------|--------|
| `section--white` | O Ecossistema UFG |
| `section--alt` | Stack e frentes de atuação |
| `section--white` | Capacidades e entregas |
| `section--alt` | Sites e sistemas |
| `section--white` | Portais Temáticos |

---

## 🏗 Arquitetura CSS — subpage.css e joomla-product.css

Grids disponíveis para as subpáginas:

| Classe | Colunas | Usado em |
|--------|---------|----------|
| `.proj-grid` | 3 colunas | sistemaocb, cmsjoomla |
| `.proj-grid--2` | 2 colunas | ufg — seção Stack |
| `.proj-grid--4` | 4 colunas | ufg — demais seções |
| `.states-grid` | 4 colunas | sistemaocb — portais estaduais |
| `.summary-stats` | 4 colunas | todas as subpáginas |

Componentes disponíveis para páginas individuais de produtos Joomla:

| Classe | Função | Usado em |
|--------|--------|----------|
| `.jproduct-hero__grid` | Hero com texto e imagem do produto | Carlix, IgPulse, WhatsApp Button, Social Media |
| `.jproduct-grid--2` / `.jproduct-grid--3` | Cards de uso, recursos e arquitetura | Todas as páginas de produto |
| `.jproduct-gallery` | Galeria de capturas reais | Carlix, IgPulse, WhatsApp Button, Social Media |
| `.jproduct-steps` | Passo a passo de instalação | Todas as páginas de produto |
| `.jproduct-release` | Bloco de versão publicada | Todas as páginas de produto |
| `.jproduct-article` | Artigo ou post com link publicado | Páginas com publicação vinculada |
| `.jproduct-cta` | Links oficiais finais | Todas as páginas de produto |

---

## 🖨 Sistema de PDF — Classes `pdfN`

O script lê `html/resume.html`, extrai os blocos marcados com `pdfN` e os injeta — ordenados numericamente — no template de impressão.

| Classe | Bloco extraído |
|--------|---------------|
| `pdf1` | `<header class="page-hero">` — nome, contato, título |
| `pdf2` | Resumo Profissional |
| `pdf3` | Competências Técnicas (dentro do `two-col`) |
| `pdf4` | Experiência Profissional |
| `pdf5` | Formação Acadêmica, Técnica e Idiomas (dentro do `two-col`) |
| `pdf6` | Cursos / Conhecimentos |

```html
<header class="page-hero pdf1">...</header>
<section class="section pdf2">...</section>
<section class="section pdf4">...</section>
<div class="two-col-card pdf5">...</div>
<div class="two-col-card pdf3">...</div>
<section class="section pdf6">...</section>
```

> A ordem das classes no HTML não importa. O script ordena numericamente por `N`.

---

## 🔄 Fluxo de Geração do PDF

```
html/resume.html
      │
      ▼
build_cv.py — BeautifulSoup
  ├─ extrai <header class="page-hero"> inteiro
  └─ extrai todos os blocos com classe pdfN do <main>
      │
      ▼
Ordenação numérica: pdf1 → pdf2 → pdf3 → ... → pdf6
      │
      ▼
Injeção no template: automacao/cv/templates/cv-print.html
      │
      ▼
HTML intermediário salvo em: automacao/cv/templates/.tmp/cv-rendered.html
      │
      ▼
Renderização via WeasyPrint + cv-print.css
      │
      ▼
assets/file/Curriculo_Hirlei_Carlos_RH_YYYYMMDD_HHMM.pdf
      │ (se --latest)
      ▼
assets/file/Curriculo_Hirlei_Carlos_RH.pdf  ← versão fixa atualizada
```

---

## ⚙️ Geração do PDF

### Requisitos

```bash
pip install weasyprint beautifulsoup4
```

- Python 3.10+
- WeasyPrint
- BeautifulSoup4

### Gerar com timestamp

```bash
python automacao/cv/scripts/build_cv.py
```

Saída: `assets/file/Curriculo_Hirlei_Carlos_RH_YYYYMMDD_HHMM.pdf`

### Gerar + atualizar versão fixa

```bash
python automacao/cv/scripts/build_cv.py --latest
```

Atualiza também: `assets/file/Curriculo_Hirlei_Carlos_RH.pdf`

No Windows, o atalho `gerar-cv.bat` executa o script pelo WSL usando o caminho atual do repositório.

### Parâmetros opcionais

| Parâmetro | Padrão | Descrição |
|-----------|--------|-----------|
| `--resume` | `html/resume.html` | Caminho do HTML fonte |
| `--template` | `automacao/cv/templates/cv-print.html` | Template de impressão |
| `--css` | `automacao/cv/styles/cv-print.css` | CSS de impressão |
| `--outdir` | `assets/file/` | Diretório de saída |
| `--prefix` | `Curriculo_Hirlei_Carlos_RH` | Prefixo do nome do arquivo |
| `--latest` | `False` | Atualiza também o arquivo fixo |

---

## 🔌 Extensões Joomla Open Source

Repositórios públicos com update server via XML em `updates/`:

| Extensão | Tipo | Repositório |
|----------|------|-------------|
| HC Carlix | Template Joomla 5/6 | [tpl_hc_carlix](https://github.com/hirleicarlos/tpl_hc_carlix) |
| HC IgPulse | Módulo Joomla 4/5/6 | [mod_hc_igpulse](https://github.com/hirleicarlos/mod_hc_igpulse) |
| HC Mídias Sociais | Módulo Joomla 4/5/6 | [mod_hc_socialmedia](https://github.com/hirleicarlos/mod_hc_socialmedia) |
| Botão WhatsApp | Plugin System Joomla | [plg_system_btnwhatsapp](https://github.com/hirleicarlos/plg_system_btnwhatsapp) |
| HC Image Optimizer | Pacote Joomla 5/6 | [hc-image-optimizer](https://github.com/hirleicarlos/hc-image-optimizer) |
| HC Image Optimizer Media Action | Plugin Media Action Joomla 5/6 | [hc-image-optimizer](https://github.com/hirleicarlos/hc-image-optimizer) |
| HC Image Optimizer System | Plugin System Joomla 5/6 | [hc-image-optimizer](https://github.com/hirleicarlos/hc-image-optimizer) |

---

## 🌐 Open Graph / Social Meta

Todas as páginas têm meta tags completas para redes sociais:

- `og:type`, `og:url`, `og:site_name`, `og:locale` (pt_BR)
- `og:title`, `og:description`
- `og:image` → imagem específica da página ou `assets/img/social.png` nas páginas gerais
- `twitter:card` → `summary_large_image`
- `apple-touch-icon`
- `favicon.ico` + `icon_hirlei.svg`

---

## 🚀 Hospedagem

```
https://hirleicarlos.com.br
```

Push para `main` → deploy automático via GitHub Pages.

---

## ✅ Validação

Verificar os dois servidores locais:

```bash
curl -k -I https://hirleicarlos-github-io.1.localhost/
curl -k -I https://hirleicarlos-github-io.2.localhost/
```

Verificar páginas individuais de produtos Joomla no ambiente `meg-load`:

```bash
curl -I http://meg-load.1.localhost/hirleicarlos-github-io/html/projetos/tpl-hc-carlix.html
curl -I http://meg-load.1.localhost/hirleicarlos-github-io/joomla/hc-igpulse/
curl -I http://meg-load.1.localhost/hirleicarlos-github-io/joomla/whatsapp-button/
curl -I http://meg-load.1.localhost/hirleicarlos-github-io/joomla/hc-social-media/
```

Validar o script de geração do currículo:

```bash
python3 -m py_compile automacao/cv/scripts/build_cv.py
```

---

## 🔒 Arquivos Locais Não Versionados

| Caminho | Motivo |
|---------|--------|
| `.idea/` e `.vscode/` | Configurações locais de IDE |
| `.venv/`, `venv/` e `__pycache__/` | Ambientes e cache Python |
| `antigo/` | Arquivos históricos fora da publicação atual |
| `*.zip` | Cópias e exportações locais |
| PDFs gerados com timestamp | Artefatos locais de currículo |

Certificados, chaves, bancos e volumes pertencem ao projeto `docker-server` e não devem ser adicionados a este repositório.

---

## 🧾 Princípios de Engenharia

| Princípio | Aplicação |
|-----------|-----------|
| Separação Web × Impressão | Layout Web não interfere no PDF |
| Fonte única de verdade | Todo conteúdo do PDF vem de `resume.html` |
| Ordenação semântica | Classes `pdfN` controlam ordem no PDF |
| CSS de impressão isolado | `cv-print.css` sem conflitos com o site |
| Versionamento automático | PDF gerado com data/hora em America/Sao_Paulo |
| Design system compartilhado | `variaveis.css` alimenta todos os arquivos CSS |
| CSS por escopo | Cada página tem seu CSS específico |
| Modificadores de grid | `.proj-grid`, `.proj-grid--2`, `.proj-grid--4` |
| Modelo único de produto | Páginas Joomla repetem estrutura e mudam apenas conteúdo, imagens, release e artigo |

---

## 📬 Contato

- 🌐 Site: [hirleicarlos.com.br](https://hirleicarlos.com.br)
- 💼 LinkedIn: [linkedin.com/in/hirleicarlos](https://linkedin.com/in/hirleicarlos)
- 🐙 GitHub: [github.com/hirleicarlos](https://github.com/hirleicarlos)
- ✉️ E-mail: prof.hirleicarlos@gmail.com

---

© Hirlei Carlos<br>
Desenvolvedor Full Stack Sênior | PHP & Joomla | Sistemas Corporativos | Docker | Governo e Educação
