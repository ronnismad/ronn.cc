(() => {
  const saved = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const controls = document.querySelector('.site-preferences');
  const select = controls?.querySelector('select');
  const toggle = controls?.querySelector('button');
  const labels = {
    en: ['Site language', 'Switch to light mode', 'Switch to dark mode', 'Appearance and language'],
    ru: ['Язык сайта', 'Включить светлую тему', 'Включить тёмную тему', 'Тема и язык'],
    zh: ['网站语言', '切换为浅色模式', '切换为深色模式', '外观和语言']
  };
  const supported = lang => Object.hasOwn(labels, lang);
  const requested = new URL(location.href).searchParams.get('lang');
  const preferred = supported(requested) ? requested : saved('ronn-language');
  const cache = new Map();
  let language = 'en';
  let dictionary = {};
  let request = 0;

  function syncControls() {
    const [name, lighten, darken, group] = labels[language];
    const light = document.documentElement.dataset.theme === 'light';
    select?.setAttribute('aria-label', name);
    controls?.setAttribute('aria-label', group);
    if (toggle) {
      toggle.title = light ? darken : lighten;
      toggle.setAttribute('aria-label', toggle.title);
      toggle.setAttribute('aria-pressed', String(light));
      toggle.querySelector('[data-theme-icon]').textContent = light ? '☾' : '☼';
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#dce1d5' : '#17191a');
  }

  const patterns = [
    [/^(\d+) milestones$/, n => language === 'ru' ? 'Этапы: ' + n : n + ' 个经历节点'],
    [/^(\d+) tracks?$/, n => language === 'ru' ? 'Записи: ' + n : n + ' 首曲目'],
    [/^(\d+) of (\d+) publication entries shown$/, (n,total) => language === 'ru'
      ? 'Показано ' + n + ' из ' + total + ' записей' : '显示 ' + total + ' 条文献中的 ' + n + ' 条'],
    [/^(Play|Pause) (.+)$/, (verb,name) => t(verb) + ' ' + name],
    [/^Copy citation for (.+)$/, name => t('Copy citation') + ' · ' + t(name)],
    [/^for (.+)$/, name => (language === 'ru' ? 'для ' : '：') + t(name)]
  ];
  function t(source) {
    if (language === 'en') return source;
    if (Object.hasOwn(dictionary, source)) return dictionary[source];
    for (const [pattern, format] of patterns) {
      const match = source.match(pattern);
      if (match) return format(...match.slice(1));
    }
    return source;
  }
  function translate(source) {
    return source.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_, before, text, after) =>
      before + t(text.replace(/\s+/g, ' ')) + after);
  }
  function translateLink(source) {
    if (language === 'en' || source.startsWith('#')) return source;
    try {
      const url = new URL(source, location.href);
      if (url.protocol === 'mailto:') {
        for (const field of ['subject','body']) {
          const value = url.searchParams.get(field);
          if (value) url.searchParams.set(field, value.split(/\r?\n/).map(t).join('\r\n'));
        }
        return url.href.replace(/\+/g, '%20');
      }
      if (url.origin === location.origin && !/\.[a-z0-9]+$/i.test(url.pathname)) {
        url.searchParams.set('lang', language);
        return url.pathname + url.search + url.hash;
      }
    } catch {}
    return source;
  }

  // A component may replace its own English text or label at any time.
  // Remember both the source and our last output, never translate a translation.
  const originals = new WeakMap();
  function update(node, key, value, format, write) {
    let records = originals.get(node);
    if (!records) { records = new Map(); originals.set(node, records); }
    const previous = records.get(key);
    const source = previous?.output === value ? previous.source : value;
    const output = format(source);
    if (value !== output) write(output);
    records.set(key, {source, output});
  }
  const attrs = ['aria-label','title','alt','data-label','href'];
  const skip = 'script,style,svg,code,pre,textarea,[translate="no"],.site-preferences,#time-current,#time-duration';
  function apply(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue.trim() && !node.parentElement?.closest(skip)) {
        update(node, 'text', node.nodeValue, translate, value => { node.nodeValue = value; });
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.tagName === 'OPTION' && !node.hasAttribute('value')) node.value = node.textContent;
    const excluded = node.closest(skip);
    for (const key of attrs) {
      if (!node.hasAttribute(key)) continue;
      if (key === 'href') {
        if (node.tagName !== 'A' || node.hasAttribute('download')) continue;
      } else if (excluded) continue;
      update(node, key, node.getAttribute(key), key === 'href' ? translateLink : translate,
        value => node.setAttribute(key, value));
    }
  }
  function applyTree(root) {
    apply(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) apply(walker.currentNode);
  }
  const observe = () => {
    if (language !== 'en') observer.observe(document.body, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attrs
    });
  };
  const observer = new MutationObserver(changes => {
    observer.disconnect();
    try {
      for (const change of changes) {
        if (!change.target.isConnected) continue;
        if (change.type === 'childList') {
          for (const node of change.addedNodes) if (node.isConnected) applyTree(node);
        } else apply(change.target);
      }
    } finally { observe(); }
  });
  function render() {
    observer.disconnect();
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    applyTree(document.body);
    const title = document.querySelector('title');
    if (title) update(title, 'title', title.textContent, t, value => { title.textContent = value; });
    const fields = 'meta[name="description"],meta[property="og:description"],meta[property="og:title"],meta[name="twitter:description"],meta[name="twitter:title"]';
    for (const meta of document.querySelectorAll(fields)) {
      update(meta, 'content', meta.content, t, value => { meta.content = value; });
    }
    observe();
  }

  async function choose(next, persist) {
    const sequence = ++request;
    if (select) select.value = next;
    select?.setCustomValidity('');
    if (next !== 'en' && !cache.has(next)) {
      try {
        const response = await fetch('/i18n/' + next + '.json?v=1');
        if (!response.ok) throw new Error('Language unavailable');
        cache.set(next, await response.json());
      } catch {
        if (sequence === request && select) {
          select.value = language;
          select.setCustomValidity(next === 'ru' ? 'Не удалось загрузить перевод. Попробуйте ещё раз.' : '翻译加载失败，请重试。');
          select.reportValidity();
        }
        return;
      }
    }
    if (sequence !== request) return;
    if (persist) {
      save('ronn-language', next);
      const url = new URL(location.href);
      if (next === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
    }
    if (language !== next) {
      language = next;
      dictionary = cache.get(next) || {};
      render();
    }
    syncControls();
  }
  select?.addEventListener('change', () => choose(select.value, true));
  toggle?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    save('ronn-theme', theme);
    syncControls();
  });
  syncControls();
  choose(supported(preferred) ? preferred : 'en', false);
})();
