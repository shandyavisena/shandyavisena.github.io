(()=>{
const sen=[
['20221006_161931','Checking a rack-mounted UPS','Pemeriksaan UPS di rak perangkat'],
['20230531_144625','Measuring UPS battery voltage','Pengukuran tegangan baterai UPS'],
['20230420_142513','Schneider Electric Easy UPS 3S','Schneider Electric Easy UPS 3S'],
['20230422_095313','UPS power connections','Sambungan daya UPS'],
['20230328_144905','Ship-loading conveyor at the terminal','Konveyor pemuatan kapal di terminal'],
['20230420_140519','Coal handling area','Area penanganan batu bara']
].map(([id,...rest])=>['field/'+id+'.webp',...rest]);
const modal=document.querySelector('#xp-modal'),id=()=>document.documentElement.lang==='id',en=(a,b)=>id()?b:a;
modal.querySelector('button').onclick=()=>modal.close();
document.querySelectorAll('.xp').forEach((el,i)=>{
 const q=s=>el.querySelector(s),det=q('details'),frame=q('.xp-frame'),imgs=[...frame.querySelectorAll('img')],play=q('.xp-play');
 const list=i===2?sen:[[el.closest('article').querySelector('.job-image img').src,...(i===0?['Automated overhead crane for paper rolls','Crane otomatis untuk gulungan kertas']:['Maintenance team with Euclid haul truck 879','Tim pemeliharaan bersama truk Euclid 879'])]];
 let n=0,timer,visible=false,held=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,down,ignore=0,seq=0;
 const caption=()=>list[n][id()?2:1];
 function refresh(){
  q('.xp-caption').textContent=caption();frame.setAttribute('aria-label',en('Enlarge','Perbesar')+' · '+caption());
  if(!play)return;
  q('output').textContent=(n+1)+' / '+list.length;
  q('.xp-prev').ariaLabel=en('Previous photo','Foto sebelumnya');q('.xp-next').ariaLabel=en('Next photo','Foto berikutnya');
  play.textContent=paused?en('Play','Putar'):en('Pause','Jeda');
 }
 function reset(){clearTimeout(timer);if(play&&visible&&det.open&&!held&&!paused&&!document.hidden&&!document.querySelector('dialog[open]'))timer=setTimeout(()=>show(1),4000)}
 function show(step){
  const token=++seq;n=(n+step+list.length)%list.length;
  const next=imgs.find(x=>!x.classList.contains('active'));next.src=list[n][0];
  function paint(){if(token!==seq)return;imgs.forEach(x=>x.classList.toggle('active',x===next));refresh()}
  next.onload=paint;if(next.complete)paint();reset()
 }
 det.ontoggle=()=>{if(det.open&&!imgs[0].hasAttribute('src'))show(0);else reset()};
 new MutationObserver(refresh).observe(document.documentElement,{attributeFilter:['lang']});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;reset()}).observe(frame);
 document.addEventListener('visibilitychange',reset);
 document.addEventListener('close',reset,true);
 frame.onclick=()=>{if(Date.now()<ignore)return;modal.querySelector('img').src=list[n][0];modal.querySelector('img').alt=modal.querySelector('p').textContent=caption();modal.showModal();reset()};
 refresh();if(!play)return;
 play.onclick=()=>{paused=!paused;refresh();reset()};
 q('.xp-prev').onclick=()=>show(-1);q('.xp-next').onclick=()=>show(1);
 frame.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(e.key==='ArrowLeft'?-1:1)}};
 frame.onpointerdown=e=>{down=e;frame.setPointerCapture(e.pointerId);held=true;reset()};
 frame.onpointercancel=()=>{down=null;held=false;reset()};
 frame.onpointerup=e=>{held=false;if(down){const dx=e.clientX-down.clientX;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-down.clientY)){ignore=Date.now()+400;show(dx<0?1:-1)}}down=null;reset()};
});
})();
