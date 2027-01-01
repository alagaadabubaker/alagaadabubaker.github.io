{
  const root = document.documentElement, button = document.getElementById('lang');
  const texts = [...document.querySelectorAll('[data-en]')], images = [...document.querySelectorAll('[data-alt]')];
  for (const el of texts) el.dataset.ar = el.textContent;
  for (const el of images) el.dataset.arAlt = el.alt;

  function show(lang) {
    const en = lang === 'en';
    root.lang = lang; root.dir = en ? 'ltr' : 'rtl';
    for (const el of texts) el.textContent = en ? el.dataset.en : el.dataset.ar;
    for (const el of images) el.alt = en ? el.dataset.alt : el.dataset.arAlt;
    button.textContent = en ? 'العربية' : 'English';
    button.lang = en ? 'ar' : 'en';
    try { localStorage.setItem('lang', lang); } catch {}
  }
  button.addEventListener('click', () => show(root.lang === 'en' ? 'ar' : 'en'));
  let saved; try { saved = localStorage.getItem('lang'); } catch {}
  if (saved === 'en') show('en');

  // Only one reel plays at a time.
  const reels = [...document.querySelectorAll('.reels video')];
  for (const v of reels) v.addEventListener('play', () => reels.forEach(o => o !== v && o.pause()));

  // The silent clip in the first screen.
  const loop = document.getElementById('loop');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) loop.play().catch(() => {});
}
