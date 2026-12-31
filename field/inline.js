(()=>{
 const rows=document.querySelectorAll('#experience .xp details');
 for(const row of rows){
  row.addEventListener('toggle',()=>{
   if(!row.open)row.querySelectorAll('video').forEach(video=>video.pause());
  });
 }
 function openLinkedRow(){
  const id=location.hash.slice(1);
  const old={projects:'railq',publications:'vfd',about:'home'};
  const target=document.getElementById(old[id]||id);
  if(!target)return;
  const row=target.closest('details');
  if(row&&row.closest('#experience, #measurements')){
   const button=row.closest('main>section').querySelector('.section-switch');
   if(button?.getAttribute('aria-expanded')==='false')button.click();
   for(let d=row;d;d=d.parentElement?.closest("details"))d.open=true;
   requestAnimationFrame(()=>row.scrollIntoView({block:'start',behavior:'instant'}));
  }else if(id==='about')window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',openLinkedRow);
 openLinkedRow();
})();
