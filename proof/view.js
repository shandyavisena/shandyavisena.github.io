(()=>{
const q=s=>document.querySelector(s),box=q('#sheet'),canvas=q('#sheet .canvas'),pic=q('#scan'),lang=()=>document.documentElement.lang==='id'?'id':'en',t=(a,b)=>lang()==='id'?b:a;
let page,key,start;
function link(){q('#paperlink').href='https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/proof/article-'+lang()+'.pdf';q('#paperlink').download='Avisena-Quadrotor-'+lang().toUpperCase()+'.pdf'}
new MutationObserver(link).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});link();
function zoom(on){canvas.classList.toggle('large',on);canvas.scrollTo(0,0);q('#size').textContent=on?t('Fit','Pas'):t('Zoom +','Perbesar +')}
function show(){
 const paper=key==='paper',name=paper?t('AVITEC · English translation','AVITEC · Naskah asli'):q('[data-show="'+key+'"] strong').textContent;
 q('#sheetname').textContent=name;
 pic.src='https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/proof/'+(paper?lang()+'-'+String(page).padStart(2,'0'):key)+'.webp';
 pic.alt=name+(paper?' · '+page:'');q('#sheet a').href=paper?q('#paperlink').href:pic.src;
 for(const el of box.querySelectorAll('#prev,#next,output'))el.hidden=!paper;
 q('#prev').disabled=page===1;q('#next').disabled=page===16;
 q('#prev').ariaLabel=t('Previous page','Halaman sebelumnya');q('#next').ariaLabel=t('Next page','Halaman berikutnya');
 q('#sheet output').textContent=page+' / 16';zoom(false);
}
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{key=b.dataset.show;page=1;show();box.showModal()});
const move=n=>{if(key==='paper'&&page+n>=1&&page+n<=16){page+=n;show()}};
q('#prev').onclick=()=>move(-1);q('#next').onclick=()=>move(1);q('#dismiss').onclick=()=>box.close();q('#size').onclick=()=>zoom(!canvas.classList.contains('large'));
box.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
canvas.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
canvas.ontouchend=e=>{if(!start||canvas.classList.contains('large'))return;let x=start.clientX-e.changedTouches[0].clientX;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(start.clientY-e.changedTouches[0].clientY))move(Math.sign(x));start=null};
})();
