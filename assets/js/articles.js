(function () {
  'use strict';

  const pageSize = 12;
  const grid = document.querySelector('.articles-grid');
  const controls = document.querySelector('.article-filters');
  const search = controls.querySelector('input');
  const year = controls.querySelector('select');
  const clear = controls.querySelector('button');
  const status = document.querySelector('.article-count');
  const pagination = document.querySelector('.article-pages');

  function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  const articles = Array.from(grid.querySelectorAll('.art-card'), card => {
    const meta = card.querySelector('.art-card__meta-item').textContent;
    const [, edition, issueYear] = meta.match(/(\d+)\/(\d{4})/);
    const date = card.dataset.published;
    const title = card.querySelector('.art-card__title').textContent;
    const link = card.querySelector('.art-card__link');
    link.setAttribute('aria-label', link.textContent.trim() + ' — ' + title);
    const description = card.querySelector('.art-card__desc').textContent;
    return {
      card, date, edition: Number(edition),
      year: date ? date.slice(0, 4) : issueYear,
      text: normalize(title + ' ' + description)
    };
  });

  articles.sort((a, b) => {
    // Parte do acervo histórico informa apenas a edição e o ano.
    return b.year - a.year || (a.date && b.date && b.date.localeCompare(a.date)) || b.edition - a.edition;
  });
  for (const value of new Set(articles.map(article => article.year))) {
    year.add(new Option(value, value));
  }
  if (articles.length) year.value = articles[0].year;
  // Evita reinserir as capas quando o HTML já está na ordem de publicação.
  articles.forEach(({ card }, index) => {
    if (grid.children[index] !== card) grid.insertBefore(card, grid.children[index]);
  });

  const indicator = pagination.querySelector('[aria-current]');
  const buttons = pagination.querySelectorAll('button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      render(Number(button.value));
      status.focus({ preventScroll: true });
      status.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
  });

  function render(page = 1) {
    const term = normalize(search.value);
    // Com apenas um ano publicado, a seleção inicial já mostra o acervo inteiro.
    clear.hidden = !term && (!year.value || year.options.length <= 2);
    const results = articles.filter(article =>
      (!year.value || article.year === year.value) && article.text.includes(term)
    );
    const total = results.length;
    const pages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const visible = new Set(results.slice(start, start + pageSize));
    articles.forEach(article => { article.card.hidden = !visible.has(article); });

    if (!total) {
      status.textContent = 'Nenhum artigo encontrado. Tente outro termo ou altere o filtro.';
    } else if (pages === 1) {
      status.textContent = total === 1 ? '1 artigo encontrado.' : total + ' artigos encontrados.';
    } else {
      status.textContent = `Exibindo ${start + 1}–${start + visible.size} de ${total} artigos.`;
    }

    pagination.hidden = pages <= 1;
    if (pages <= 1) {
      status.removeAttribute('aria-description');
      return;
    }
    status.setAttribute('aria-description', `Página ${page} de ${pages}`);
    indicator.textContent = `${page} de ${pages}`;
    const targets = { first: 1, prev: Math.max(1, page - 1), next: Math.min(pages, page + 1), last: pages };
    buttons.forEach(button => {
      const target = targets[button.dataset.page];
      button.value = target;
      button.disabled = target === page;
    });
  }

  search.addEventListener('input', () => render());
  year.addEventListener('change', () => render());
  clear.addEventListener('click', () => {
    search.value = year.value = '';
    render();
    search.focus();
  });
  render();
  controls.hidden = status.hidden = false;
})();
