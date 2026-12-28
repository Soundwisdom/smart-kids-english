// Offline support, and an Install button on the start page where the browser allows it.
{
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  let ask = null;
  const ios = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const draw = () => {
    const foot = document.querySelector('.foot');
    if (!foot || installed || foot.querySelector('.install')) return;
    if (ask) {
      const b = document.createElement('button');
      b.className = 'go install'; b.textContent = 'Install the app';
      b.onclick = async () => { const a = ask; ask = null; b.remove(); await a.prompt(); };
      foot.append(b);
    } else if (ios) {
      const p = document.createElement('p');
      p.className = 'install'; p.textContent = 'To install: tap Share, then Add to Home Screen.';
      foot.append(p);
    }
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', () => { ask = null; document.querySelector('.install')?.remove(); });
  new MutationObserver(draw).observe(document.getElementById('app'), { childList: true });
  draw();
}
