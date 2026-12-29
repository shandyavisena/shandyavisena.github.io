(() => {
  const toggle = document.getElementById("languageToggle");
  const year = document.getElementById("year");
  let language = "en";
  if (year) year.textContent = new Date().getFullYear();

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    const names={'Photo 1':'Foto 1','Photo 2':'Foto 2','Professional focus':'Fokus profesional','Professional values':'Nilai pribadi','Shandy Avisena home':'Beranda Shandy Avisena','Slide progress':'Posisi halaman','Technical publications':'Publikasi teknis','Euclid truck photos':'Foto truk Euclid','Electric-drive haul truck photo gallery':'Galeri foto truk tambang listrik','Enlarged technical carousel':'Publikasi teknis diperbesar'};
    document.querySelectorAll('[aria-label]').forEach(el=>{
      const en=el.dataset.originalLabel||el.getAttribute('aria-label');
      if(names[en]){el.dataset.originalLabel=en;el.setAttribute('aria-label',next==='id'?names[en]:en)}
    });
    document.querySelectorAll("[data-en][data-id]").forEach((element) => {
      const value = element.getAttribute(next === "id" ? "data-id" : "data-en");
      if (value !== null) element.innerHTML = value;
    });
    document.querySelectorAll('img[data-original]').forEach(img=>{
      const src=img.dataset.original;
      img.src=next==='id'?src:src.replace('carousels/','carousels-en/');
      img.alt=next==='id'?img.dataset.originalAlt:img.dataset.englishAlt;
    });
    document.querySelectorAll('.publication-topic').forEach(el=>document.getElementById(el.getAttribute('aria-controls')).setAttribute('aria-label',el.querySelector('strong').textContent));
    const motion=document.querySelector('.atom-motion');
    motion.setAttribute('aria-label',motion.querySelector('.motion-text').textContent);
    document.querySelectorAll('.publication-panel').forEach(panel=>{
      panel.querySelector('.publication-current-title').textContent=panel.querySelector('.publication-topic[aria-pressed=true] strong').textContent;
    });
    if (toggle) {
      toggle.innerHTML = '<b>EN</b><b>ID</b>';
      toggle.setAttribute("aria-label", next === "en" ? "Switch language to Indonesian" : "Ganti bahasa ke Inggris");
    }
    try { localStorage.setItem("portfolio-language", next); } catch (_) {}
  }

  let start,swipe=0;
toggle.onpointerdown=e=>{start=e.clientX;toggle.setPointerCapture(e.pointerId)};
toggle.onpointerup=e=>{if(Math.abs(e.clientX-start)>12){swipe=Date.now();setLanguage(e.clientX>start?'id':'en')}};
toggle.onclick=e=>{if(Date.now()-swipe>350)setLanguage(e.target.tagName==='B'?e.target.textContent.toLowerCase():(language==='en'?'id':'en'))};
setLanguage('en');
})();

(() => {
  const stage = document.querySelector('.atom-stage');
  const control = document.querySelector('.atom-motion');
  if (stage && control) {
    control.addEventListener('click', () => {
      const paused = stage.classList.toggle('is-paused');
      control.setAttribute('aria-pressed', String(paused));
      control.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
      control.querySelector('.motion-icon').textContent = paused ? '▶' : 'Ⅱ';
      const label = control.querySelector('.motion-text');
      label.dataset.en = paused ? 'Resume' : 'Pause';
      label.dataset.id = paused ? 'Lanjutkan' : 'Jeda';
      label.textContent = label.dataset[document.documentElement.lang === 'id' ? 'id' : 'en'];
      control.setAttribute('aria-label',label.textContent);
    });
  }
  const cv = document.querySelector('.cv-download');
  if(cv){
    document.addEventListener('click',e=>{if(!cv.contains(e.target))cv.open=false});
    cv.addEventListener('keydown',e=>{if(e.key==='Escape'){cv.open=false;cv.querySelector('summary').focus()}});
  }
})();

document.querySelectorAll('.publication-panel').forEach(panel=>{
  const choices = [...panel.querySelectorAll('.publication-topic')];
  const tracks = [...panel.querySelectorAll('.publication-track')];
  const reader = panel.querySelector('.publication-reader');
  const mount = panel.querySelector('.publication-reader-mount');
  const dialog = panel.querySelector('.publication-dialog');
  const dialogMount = dialog.querySelector('.publication-dialog-mount');
  const enlarge = panel.querySelector('.publication-enlarge');
  const prev = panel.querySelector('.publication-prev');
  const next = panel.querySelector('.publication-next');
  const counter = panel.querySelector('.publication-counter');
  const progress = panel.querySelector('.publication-progress-bar');
  const title = panel.querySelector('.publication-current-title');
  let active = tracks[0], index = 0, frame = 0;
  function update() {
    if (!active.clientWidth) return;
    index = Math.max(0, Math.min(active.children.length - 1, Math.round(active.scrollLeft / active.clientWidth)));
    prev.disabled = index === 0;
    next.disabled = index === active.children.length - 1;
    counter.textContent = (index + 1) + ' / ' + active.children.length;
    progress.max = active.children.length;
    progress.value = index + 1;
  }
  function go(i, instant = false) {
    i = Math.max(0, Math.min(active.children.length - 1, i));
    active.scrollTo({left: i * active.clientWidth, behavior: instant || matchMedia('(max-width: 800px), (prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    index=i; update();
  }
  choices.forEach(choice => choice.addEventListener('click', () => {
    active = tracks.find(track => track.dataset.publication === choice.dataset.publication);
    choices.forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
    tracks.forEach(track => track.hidden = track !== active);
    title.textContent = choice.querySelector('strong').textContent;
    go(0, true);
    active.querySelectorAll("img").forEach((img,k)=>{if(k<3)img.loading="eager"});
  }));
  tracks.forEach(track => {
    track.addEventListener('scroll', () => {
      if (track !== active) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }, {passive: true});
    track.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        go(index + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });
  });
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  enlarge.addEventListener('click', () => {
    update();const page = index;
    cancelAnimationFrame(frame);dialogMount.appendChild(reader);
    dialog.showModal();
    go(page,true);
  });
  function restore() {
    if(dialog.open || reader.parentElement===mount)return;cancelAnimationFrame(frame);
    const page = index;
    mount.appendChild(reader);
    go(page,true);enlarge.focus({preventScroll:true});
  }
  dialog.querySelector('.publication-close').addEventListener('click', () => {update();dialog.close();restore()});
  dialog.addEventListener('close',restore);
  let lastWidth = 0;
  if ('ResizeObserver' in window) new ResizeObserver(() => {
    const width = active.clientWidth;
    if (width && width !== lastWidth) {lastWidth = width;go(index, true)}
  }).observe(reader);
  update();
});
(()=>{
 const stage=document.querySelector('.atom-stage'), scenes=[...stage.querySelectorAll('.scene')], reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)stage.querySelector('.atom-motion').click();
 if ('IntersectionObserver' in window) {
   new IntersectionObserver(([entry]) => {
     stage.classList.toggle('offscreen', !entry.isIntersecting);
   }).observe(stage);
 }
 let i=0;
 setInterval(()=>{
   if(document.hidden||stage.classList.contains('offscreen')||stage.classList.contains('is-paused'))return;
   scenes[i].classList.remove('show');i=(i+1)%scenes.length;scenes[i].classList.add('show')
 },7500);
})();
document.querySelectorAll('.section-switch').forEach(button=>{
 const body=document.getElementById(button.getAttribute('aria-controls'));
 const setOpen=open=>{body.hidden=!open;button.setAttribute('aria-expanded',String(open))};
 button.onclick=()=>setOpen(body.hidden);
 document.querySelectorAll('a[href="#'+button.parentElement.id+'"]').forEach(link=>link.addEventListener('click',()=>setOpen(true)));
});
function revealSection(){
 const anchor=document.getElementById(location.hash.slice(1));
 const section=anchor?.closest('main>section');
 const button=section?.querySelector('.section-switch');
 if(button?.getAttribute('aria-expanded')==='false') button.click();
}
window.addEventListener('hashchange',revealSection);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
 const s=document.getElementById(a.hash.slice(1))?.closest('main>section')?.querySelector('.section-switch');
 if(s?.getAttribute('aria-expanded')==='false')s.click();
}));
revealSection();

/* Reveal each block once. The page remains visible without animation support. */
(() => {
  if (!window.IntersectionObserver || !Element.prototype.animate || !window.matchMedia) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const running = new Set();
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.boundingClientRect.height) continue;
      const el = entry.target;
      observer.unobserve(el);
      if (reduced.matches || el.matches(':focus-within, :target') || entry.boundingClientRect.top < 0) continue;
      const mobile = innerWidth <= 700;
      const distance = mobile ? 9 : 20;
      const animation = el.animate([
        { opacity: mobile ? 0.38 : 0.18, transform: 'translateY(' + distance + 'px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: mobile ? 340 : 460, delay: Math.min(order++, mobile ? 1 : 3) * (mobile ? 35 : 55),
        easing: 'cubic-bezier(.2,.72,.22,1)', fill: 'backwards'
      });
      running.add(animation);
      animation.onfinish = animation.oncancel = () => running.delete(animation);
    }
  });
  const targets = [
    '.metrics', '.section-switch', '#body-about > *', '.timeline-item',
    '#body-projects > *', '.diagnosis', '.skill-block', '.publication-panel',
    '.education-panel', '.certifications-panel', '.cert-gallery', '.contact-inner'
  ];
  document.querySelectorAll(targets.join(',')).forEach(el => {
    const box = el.getBoundingClientRect();
    if (!box.height || box.top >= innerHeight) observer.observe(el);
  });
  const stop = () => {
    if (!reduced.matches) return;
    observer.disconnect();
    running.forEach(animation => animation.cancel());
  };
  if (reduced.addEventListener) reduced.addEventListener('change', stop);
  else reduced.addListener(stop);
})();
