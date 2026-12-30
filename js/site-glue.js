(() => {
  const steamLogo = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#18598c"/><g fill="none" stroke="white"><circle cx="31" cy="16" r="9" stroke-width="3"/><circle cx="31" cy="16" r="5" stroke-width="2"/><circle cx="17" cy="32" r="6" stroke-width="2"/><path d="M2 25l15 7M20 29l7-7" stroke-width="6" stroke-linecap="round"/></g></svg>';
  const logos = { steam: steamLogo };
  window.openGate = async (kind, done) => {
    if (!logos[kind]) return;
    const from = document.activeElement;
    window.metroGate.open(from, kind, logos[kind], done);
  };
  window.cinema = { active: false, label: text => text, toggle() {} };
  document.title = 'PS Launcher Simulator';
  addEventListener('DOMContentLoaded', note); if (document.readyState !== 'loading') setTimeout(note, 0);
  function note() {
    const status = document.querySelector('.offer-locker .locker-status');
    if (!status) return void setTimeout(note, 200);
    if (document.querySelector('.locker-note')) return;
    const p = document.createElement('p'); p.className = 'locker-note'; p.hidden = true;
    status.before(p);
    p.style.padding = '0 ' + getComputedStyle(status).paddingRight + ' 0 ' + getComputedStyle(status).paddingLeft;
    p.style.margin = '6px ' + getComputedStyle(status).marginRight + ' 0 ' + getComputedStyle(status).marginLeft;
  }
  const keys = { Escape: 'back', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  addEventListener('keydown', e => {
    if (!document.querySelector('.offer-locker[open]') || e.target.tagName === 'VIDEO') return;
    e.stopImmediatePropagation();
    if (keys[e.key]) { e.preventDefault(); window.metroGate.handle(keys[e.key]); }
  }, true);
})();
