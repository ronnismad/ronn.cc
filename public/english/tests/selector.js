(() => {
  const bar = document.querySelector('.picker-nav');
  if (!bar) return;
  const tabs = [...bar.querySelectorAll('a[href^="#"]')];
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  bar.setAttribute('role', 'tablist');
  function select(index, updateHash) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (updateHash && location.hash !== tabs[index].hash) history.pushState(null, '', tabs[index].hash);
  }
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index, true);
    });
    tab.addEventListener('keydown', event => {
      const keys = {ArrowRight:(index+1)%tabs.length, ArrowLeft:(index-1+tabs.length)%tabs.length, Home:0, End:tabs.length-1};
      if (!(event.key in keys)) return;
      event.preventDefault();
      tabs[keys[event.key]].focus();
      select(keys[event.key], true);
    });
  });
  function fromHash() { select(Math.max(0,tabs.findIndex(tab=>tab.hash===location.hash)), false); }
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
