(() => {
  const links = [...document.querySelectorAll('.grid-container a, .galleria-incipit .disegno a')];
  if (!links.length || !window.HTMLDialogElement) return;
  document.head.insertAdjacentHTML('beforeend', `<style>
    html:has(#visore[open]) {overflow:hidden}
    #visore::backdrop {background:#000}
    #visore {position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;margin:0;padding:0;border:0;background:#000;color:white;overflow:hidden}
    #visore[open] {display:grid;place-items:center;grid-template-rows:minmax(0,1fr) auto}
    #visore img {display:block;max-width:100%;max-height:100%;object-fit:contain;touch-action:pan-y pinch-zoom}
    #visore nav {display:flex;align-items:center;justify-content:center;gap:14px;padding:8px 0 max(8px,env(safe-area-inset-bottom))}
    #visore button {background:#161616;color:white!important;border:1px solid #444!important;border-radius:50%;box-shadow:none;padding:0;width:46px;height:46px;line-height:1;font-size:26px;cursor:pointer}
    #visore button:focus-visible {outline:2px solid white}
    #visore span {color:white;font-size:16px;min-width:76px;text-align:center}
  </style>`);
  const viewer = document.createElement('dialog');
  viewer.id = 'visore';
  viewer.setAttribute('aria-label','Immagine ingrandita');
  viewer.innerHTML = '<img alt=""><nav><button aria-label="Precedente">‹</button><span aria-live="polite"></span><button aria-label="Successiva">›</button><button autofocus aria-label="Chiudi">×</button></nav>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const [prev,next,close] = viewer.querySelectorAll('button');
  let current = 0, start = null;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    viewer.querySelector('span').textContent = (current + 1) + ' / ' + links.length;
  }
  links.forEach((link,i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  close.onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  };
  viewer.ontouchstart = e => {start = e.touches.length === 1 ? e.touches[0] : null;};
  viewer.ontouchend = e => {
    if (!start || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(55,Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
    start = null;
  };
})();
