(()=>{
const sen=[
['20221006_161931','Checking a rack-mounted UPS','Pemeriksaan UPS di rak perangkat'],
['20230531_144625','Measuring UPS battery voltage','Pengukuran tegangan baterai UPS'],
['20230420_142513','Schneider Electric Easy UPS 3S','Schneider Electric Easy UPS 3S'],
['20230422_095313','UPS power connections','Sambungan daya UPS'],
['20230328_144905','Ship-loading conveyor at the terminal','Konveyor pemuatan kapal di terminal'],
['20230420_140519','Coal handling area','Area penanganan batu bara']
].map(([id,...rest])=>['https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/'+id+'.webp',...rest]);
const modal=document.querySelector('#xp-modal'),id=()=>document.documentElement.lang==='id',en=(a,b)=>id()?b:a;
const measurements={
 sen:{name:'SEN',items:[["panel","Testing an LV distribution panel at the circuit breakers","Pengujian pada MCB di panel distribusi tegangan rendah"],["voltage","AC voltage · Fluke 117 · 223.0 V","Tegangan AC · Fluke 117 · 223,0 V"],["rcd","RCD trip time · Kyoritsu 5406A · 17 ms","Waktu trip RCD · Kyoritsu 5406A · 17 ms"],["earth","Earth resistance · KEW 4105A · 2.24 Ω","Tahanan pembumian · KEW 4105A · 2,24 Ω"],["counter","ERITECH lightning event counter · 000000","Penghitung sambaran petir ERITECH · 000000"]]},
 kpc:{name:'KPC',items:[]},
 konecranes:{name:'Konecranes',items:[]}
};
for(const [key,{name,items}] of Object.entries(measurements)){
 if(!items.length) continue;
 const group=document.createElement('details'),summary=document.createElement('summary'),grid=document.createElement('div');
 group.id=key+'-tests';grid.className='measure-grid';
 const buttons=items.map(([file,english,indonesian])=>{
  const button=document.createElement('button'),photo=new Image(),label=document.createElement('span');
  button.type='button';photo.loading='lazy';photo.alt='';photo.src='field/'+key+'-'+file+'.webp';
  button.append(photo,label);grid.append(button);
  button.onclick=()=>{modal.querySelector('img').src=photo.src;modal.querySelector('img').alt=modal.querySelector('p').textContent=label.textContent;modal.showModal()};
  return ()=>{label.textContent=en(english,indonesian)};
 });
 function translateGroup(){
  summary.textContent=name+' · '+items.length+en(' photos',' foto');
  buttons.forEach(update=>update());
 }
 translateGroup();new MutationObserver(translateGroup).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 group.append(summary,grid);document.getElementById('measurements').append(group);
}
modal.querySelector('button').onclick=()=>modal.close();
document.querySelectorAll('#experience .xp').forEach((el,i)=>{
 const q=s=>el.querySelector(s),det=q('details'),frame=q('.xp-frame'),imgs=[...frame.querySelectorAll('img')],play=q('.xp-play');
 let list=i===2?sen:[[el.closest('article').querySelector('.job-image img').src,...(i===0?['Automated overhead crane for paper rolls','Crane otomatis untuk gulungan kertas']:['Maintenance team with Euclid haul truck 879','Tim pemeliharaan bersama truk Euclid 879'])]];
 if(i===0)list.push(...[["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-0.webp", "Gripper suspended from the crane", "Gripper tergantung pada crane"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-1.webp", "Paper roll gripper", "Gripper gulungan kertas"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-2.webp", "Gripper arm assembly", "Rakitan lengan gripper"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-3.webp", "Paper roll transfer", "Pemindahan gulungan kertas"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-4.webp", "Equipment marking dated 21 April 2026", "Penandaan pada peralatan bertanggal 21 April 2026"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-5.webp", "Hydraulic cylinder and hoses", "Silinder dan selang hidrolik"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-6.webp", "Gripper frame detail", "Detail rangka gripper"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-7.webp", "Control panel I/O modules", "Modul I/O panel kontrol"], ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-8.webp", "Circuit board inspection", "Pemeriksaan papan sirkuit"]]);
 if(i===0){
 const all=list;
 const photos=(rows,v=false)=>rows.map(([n,...r])=>[v?'https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/'+n+'.jpeg':'https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/IMG_'+n+'.webp',...r]);
 const groups=[
 ['Electrical & automation','Kelistrikan & otomasi',[all[8],all[9],all[5],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-fault-7184.webp", "ABB drive display showing fault 7184: brake resistor wiring", "Panel drive ABB menampilkan gangguan 7184 pada pengawatan resistor pengereman"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-drive-input.webp", "Three-phase power connections at the drive input", "Sambungan daya tiga fasa pada masukan drive"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-motor-terminals.webp", "Motor terminal box with brass links and protective earth conductor", "Kotak terminal motor dengan pelat penghubung kuningan dan kabel pembumian"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-shaft-encoder.webp", "TR-Electronic incremental encoder mounted on the shaft", "Encoder inkremental TR-Electronic yang terpasang pada poros"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-housing.webp", "Tools positioned on the housing fasteners", "Posisi kunci pada baut pengikat rumah komponen"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-encoder-coupling.webp", "Rotary encoder assembly and shaft coupling", "Rakitan encoder putar dan kopling poros"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/kc-cew582m.webp", "TR-Electronic CEW582M encoder with PROFINET interface", "Encoder TR-Electronic CEW582M dengan antarmuka PROFINET"]]],
 ['Hydraulics','Hidrolik',[all[6],...photos([
 [3403,'Cylinder rod and gland','Batang dan gland silinder'],
 [3405,'Hydraulic line and hose fittings','Pipa hidrolik dan sambungan selang'],
 [3406,'Reservoir level and temperature indicators','Indikator level dan suhu oli'],
 [3407,'Hydraulic oil cooler fins','Sirip pendingin oli hidrolik'],
 [3408,'Visible particles in the reservoir','Partikel yang terlihat di dalam tangki'],
 [3409,'Reservoir inspection near the pipe outlet','Inspeksi tangki di dekat ujung pipa'],
 [3410,'Internal pipe connections','Sambungan pipa di dalam tangki'],
 [3411,'Pipe routing inside the reservoir','Jalur pipa di dalam tangki'],
 [3412,'Reservoir floor and pipe opening','Dasar tangki dan ujung pipa']])]],
 ['Vacuum lifting','Sistem vakum',photos([[524,'Vacuum lifting head and seal rings','Kepala pengangkat vakum dan cincin seal'],[491,'Seal surface inspection','Pemeriksaan permukaan seal'],[530,'Central mandrel','Mandrel tengah'],[488,'Slack rope detection assembly','Mekanisme deteksi tali kendur'],[598,'Vacuum unit components','Komponen unit vakum']],true)],
 ['Mechanical','Mekanik',[all[3],all[7],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/UHJA0690.webp", "Bay 5 · Roller and retaining plate during maintenance", "Bay 5 · Rol dan pelat penahan saat perawatan"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/QKZL2840.webp", "Bay 4 · Lubrication at a pivot joint", "Bay 4 · Pelumasan pada sambungan pivot"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/ROKI2195.webp", "Bay 3 · Brake spring and torque scale. The label reads 2,100 Nm.", "Bay 3 · Pegas dan skala torsi rem. Label menunjukkan 2.100 Nm."],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/SASU0101.webp", "Bay 5 · Internal spline tooth surfaces", "Bay 5 · Permukaan gigi spline internal"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/SDAJ7354.webp", "Bay 2 · Mounting plate, fastener and threaded hole", "Bay 2 · Pelat dudukan, baut pengikat, dan lubang berulir"],
 ["https://shandyavisena-portofolio-site.acuteprawn34.chatgpt.site/field/SOKY5876.webp", "Bay 2 · Crane wheel tread and flange at the rail", "Bay 2 · Permukaan gelinding dan flensa roda crane pada rel"]]],
 ['Crane & gripper','Crane & gripper',[all[0],all[1],all[2],all[4]]]
 ];
 const bar=document.createElement('div');bar.className='categories';q('.xp-view').before(bar);
 groups.forEach(([a,b,items],j)=>{
 const btn=document.createElement('button');btn.type='button';btn.dataset.en=a;btn.dataset.id=b;btn.textContent=en(a,b);bar.append(btn);btn.setAttribute('aria-pressed',String(!j));
 btn.onclick=()=>{for(const c of bar.children)c.setAttribute('aria-pressed',String(c===btn));list=items;n=0;show(0);refresh()};
 });list=groups[0][2];
 }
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
 det.ontoggle=()=>{if(det.open&&!imgs.some(a=>a.hasAttribute('src')))show(0);else reset()};
 new MutationObserver(refresh).observe(document.documentElement,{attributeFilter:['lang']});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;reset()}).observe(frame);
 document.addEventListener('visibilitychange',reset);
 document.addEventListener('close',reset,true);
 frame.onclick=()=>{if(Date.now()<ignore)return;modal.querySelector('img').src=list[n][0];modal.querySelector('img').alt=modal.querySelector('p').textContent=caption();modal.showModal();reset()};
 if(det.open)show(0);refresh();if(!play)return;
 play.onclick=()=>{paused=!paused;refresh();reset()};
 q('.xp-prev').onclick=()=>show(-1);q('.xp-next').onclick=()=>show(1);
 frame.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(e.key==='ArrowLeft'?-1:1)}};
 frame.onpointerdown=e=>{down=e;frame.setPointerCapture(e.pointerId);held=true;reset()};
 frame.onpointercancel=()=>{down=null;held=false;reset()};
 frame.onpointerup=e=>{held=false;if(down){const dx=e.clientX-down.clientX;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-down.clientY)){ignore=Date.now()+400;show(dx<0?1:-1)}}down=null;reset()};
});
})();
