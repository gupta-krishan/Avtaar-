'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const PAL=['#B4433F','#C97B3A','#C6A15B','#7E9A5B','#2F8F7A','#2E7FA8','#2B4FB8','#3B2A8F','#7A3C9E','#C25C8A','#F2EEE6','#9A9EB0','#4A4E63','#15112B','#145C47','#6E4426'];
const FAB={solid:['Solid',0],check:['Checked',80],stripe:['Striped',60],denim:['Denim',120],dots:['Polka dot',60],knit:['Piqué knit',60]};
const SH={tee:[[100,30],[60,45],[20,100],[55,122],[75,100],[75,310],[225,310],[225,100],[245,122],[280,100],[240,45],[200,30],[185,48],[150,58],[115,48]],
hood:[[100,40],[55,60],[15,150],[50,168],[75,120],[75,312],[225,312],[225,120],[250,168],[285,150],[245,60],[200,40],[185,62],[150,76],[115,62]],
pants:[[92,20],[208,20],[224,322],[162,322],[150,110],[138,322],[76,322]],
shorts:[[92,20],[208,20],[232,200],[160,200],[150,90],[140,200],[68,200]]};
const T={tee:{n:'T-shirt',p:499,sh:'tee',top:1},shirt:{n:'Shirt',p:899,sh:'hood',top:1,collar:1},polo:{n:'Polo',p:699,sh:'tee',top:1,collar:1},hoodie:{n:'Hoodie',p:1199,sh:'hood',top:1,hood:1},
joggers:{n:'Joggers',p:899,sh:'pants'},trousers:{n:'Trousers',p:999,sh:'pants'},jeans:{n:'Jeans',p:1299,sh:'pants',jeans:1},pyjama:{n:'Pyjama pant',p:699,sh:'pants'},shorts:{n:'Shorts',p:599,sh:'shorts'}};
const SETS={'tee+joggers':['T-shirt + Joggers','tee','joggers'],'hoodie+joggers':['Hoodie + Joggers','hoodie','joggers'],'shirt+trousers':['Shirt + Trousers','shirt','trousers'],'tee+jeans':['T-shirt + Jeans','tee','jeans'],pyjama:['Pyjama set','shirt','pyjama'],coord:['Co-ord (Tee + Shorts)','tee','shorts']};
const METH={DTF:[150,'Full colour, photo friendly, soft feel.'],'Screen print':[100,'Flat colours, best for bulk runs.'],Embroidery:[250,'Stitched logos and text. No gradients.'],Vinyl:[120,'Crisp single-colour names and numbers.']};
const STK={none:'',star:'<path d="M0-22 6-7 22-7 9 3 14 19 0 10-14 19-9 3-22-7-6-7Z"/>',bolt:'<path d="M4-24-14 4H-2L-6 24 14-6H2Z"/>',heart:'<path d="M0 18C-30-2-14-24 0-10 14-24 30-2 0 18Z"/>',ring:'<circle r="18" fill="none" stroke-width="6" stroke="currentColor"/>'};
const SZ=['XS','S','M','L','XL','2XL'];
const S={tab:'single',g:'tee',set:'tee+joggers',fit:'Regular',fab:'check',c:'#3B2A8F',fabB:'solid',cb:'#15112B',tgt:'top',text:'Avtaar',ink:'#C6A15B',stk:'star',side:'front',sc:100,y:0,sync:true,m:'DTF',mode:'3d',pt:'pStyle',qty:{M:1},qtyB:{M:1},cart:[]};

function shade(h,a){const n=parseInt(h.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(a<0?x*(1+a):x+(255-x)*a)));return'#'+[n>>16,(n>>8)&255,n&255].map(f).map(x=>x.toString(16).padStart(2,'0')).join('')}
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*((n>>8)&255)+.114*(n&255))/255};
function pat(id,f,c){const d=shade(c,-.4),l=shade(c,.55),o=`<pattern id="${id}" patternUnits="userSpaceOnUse"`;
 return{check:`${o} width="26" height="26"><rect width="26" height="26" fill="${c}"/><rect width="26" height="13" fill="${d}" opacity=".45"/><rect width="13" height="26" fill="${d}" opacity=".45"/><path d="M0 0H26M0 0V26" stroke="${l}" opacity=".6"/></pattern>`,
stripe:`${o} width="18" height="18"><rect width="18" height="18" fill="${c}"/><rect width="7" height="18" fill="${l}" opacity=".75"/></pattern>`,
denim:`${o} width="5" height="5"><rect width="5" height="5" fill="${c}"/><path d="M0 5L5 0" stroke="${d}" opacity=".55"/><path d="M0 2H5" stroke="${l}" opacity=".3"/></pattern>`,
dots:`${o} width="18" height="18"><rect width="18" height="18" fill="${c}"/><circle cx="9" cy="9" r="3" fill="${l}"/></pattern>`,
knit:`${o} width="6" height="6"><rect width="6" height="6" fill="${c}"/><path d="M0 3Q1.5 0 3 3T6 3" fill="none" stroke="${d}" opacity=".4"/></pattern>`}[f]||''}
function art(b){const t=S.text.slice(0,b?8:18),k=S.sc/100,A=b?{x:98,y:70,w:44,h:110}:{x:105,y:80,w:90,h:110},cx=A.x+A.w/2,cy=A.y+A.h/2+S.y*(b?.4:1);
 const st=S.stk!='none'?`<g transform="translate(${cx} ${cy-(b?10:20)}) scale(${k*(b?.6:1)})" fill="${S.ink}" color="${S.ink}">${STK[S.stk]}</g>`:'';
 const fs=(b?9:t.length>9?15:20)*k;
 return st+(t?`<text x="${cx}" y="${cy+(b?26:34)*k}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${fs}" fill="${S.ink}">${esc(t)}</text>`:'')}
let U=0;
function gsvg(k,fab,c,o){const t=T[k],id='p'+(U++),d='M'+SH[t.sh].map(p=>p.join(' ')).join('L')+'Z',f=fab=='solid'?c:`url(#${id})`,ln=shade(c,-.4),fr=o.side!='back';let s='';
 if(t.hood)s+=`<path d="M105 42Q150-16 195 42L186 68Q150 86 114 68Z" fill="${f}" stroke="#0003"/>`;
 s+=`<path d="${d}" fill="${f}" stroke="#0004" stroke-width="1.3"/>`;
 if(t.top){if(t.collar&&fr)s+=`<path d="M118 31L150 74L182 31L168 26Q150 42 132 26Z" fill="${shade(c,.6)}" stroke="#0004"/><path d="M150 74V200" stroke="${ln}"/><circle cx="150" cy="100" r="2.5" fill="${ln}"/><circle cx="150" cy="140" r="2.5" fill="${ln}"/>`;
  else s+=`<path d="M115 48Q150 ${fr?66:56} 185 48" fill="none" stroke="${ln}" stroke-width="3"/>`;
  if(t.hood&&fr)s+=`<path d="M138 78V122M162 78V122" stroke="#fff" stroke-width="2.5"/><path d="M104 225H196L204 275H96Z" fill="none" stroke="${ln}"/>`}
 else{s+=`<path d="M92 34H208" stroke="${ln}" stroke-width="2.5"/>`;if(t.jeans)s+=`<path d="M92 40H208" stroke="#F4C56A" stroke-dasharray="3 3"/>`;if(k=='joggers')s+=`<path d="M76 300H138M162 300H224" stroke="${ln}" stroke-width="3"/>`}
 if(o.print){s+=art(!t.top);if(o.guides){const A=t.top?[105,80,90,110]:[98,70,44,110];s+=`<rect x="${A[0]}" y="${A[1]}" width="${A[2]}" height="${A[3]}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4" rx="4"/>`}}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340"><defs>${fab=='solid'?'':pat(id,fab,c)}</defs>${s}</svg>`}
function pieces(){const[,tk,bk]=SETS[S.set];return S.tab=='set'?[{k:tk,fab:S.fab,c:S.c,pr:1},{k:bk,fab:S.fabB,c:S.cb,pr:S.sync}]:[{k:S.g,fab:S.fab,c:S.c,pr:1}]}
const sv=(p,side,g)=>gsvg(p.k,p.fab,p.c,{side,guides:g,print:p.pr&&(T[p.k].top||side=='front')&&(!T[p.k].top||side==S.side)});
const chips=(a,cur,key)=>a.map(([v,l])=>`<button class="chip ${cur==v?'on':''}" data-a="${key}" data-v="${v}">${l}</button>`).join('');
const pal=(cur,key)=>PAL.map(h=>`<button class="sw ${cur.toLowerCase()==h.toLowerCase()?'on':''}" style="background:${h}" aria-label="${h}" data-a="${key}" data-v="${h}"></button>`).join('')+`<input type="color" id="${key=='col'?'custom':'customInk'}" value="${cur}" aria-label="Custom colour">`;
const A={tab:v=>{S.tab=v;S.tgt='top'},g:v=>S.g=v,fit:v=>S.fit=v,fab:v=>S[S.tgt=='bot'&&S.tab=='set'?'fabB':'fab']=v,col:v=>S[S.tgt=='bot'&&S.tab=='set'?'cb':'c']=v,ink:v=>S.ink=v,stk:v=>S.stk=v,m:v=>S.m=v,side:v=>S.side=v,mode:v=>{S.mode=v;setTimeout(resize3d,0)},tgt:v=>S.tgt=v,pt:v=>S.pt=v};
function warns(){const w=[],top=S.c;if(Math.abs(lum(top)-lum(S.ink))<.28)w.push('Low contrast: this print colour is hard to see on the cloth. Try another print colour.');
 if(S.m=='Embroidery'&&S.stk=='ring')w.push('Embroidery works best with filled shapes and few colours.');if(S.sc>140)w.push('Large print: keep it inside the dashed print area.');
 if(S.fab!='solid'&&S.m=='Vinyl')w.push('Vinyl on textured cloth can look uneven. DTF is safer here.');
 return w.length?w.map(x=>`<div class="warn">${x}</div>`).join(''):'<div class="warn ok">Looks good. The print reads clearly on this cloth.</div>'}
function totals(){const set=S.tab=='set',[,tk,bk]=SETS[S.set],q=SZ.reduce((a,s)=>a+(+S.qty[s]||0),0),bq=set?SZ.reduce((a,s)=>a+(+S.qtyB[s]||0),0):0,tp=set?tk:S.g,m=METH[S.m][0];
 const base=T[tp].p*q,bb=set?T[bk].p*bq:0,fab=FAB[S.fab][1]*q+(set?FAB[S.fabB][1]*bq:0),pr=m*q+(set&&S.sync?m*bq:0),gross=base+bb+fab+pr,pcs=Math.max(q,bq),tier=pcs>=25?.15:pcs>=10?.1:pcs>=5?.05:0,bulk=Math.round(gross*tier),sd=set?Math.round((gross-bulk)*.1):0;
 return{set,tp,bk,q,bq,base,bb,fab,pr,bulk,tier,sd,total:gross-bulk-sd}}
function bill(){const t=totals(),f=n=>'₹'+n.toLocaleString('en-IN'),L=(a,b)=>`<div class="line"><span>${a}</span><span>${b}</span></div>`;
 $('#bill').innerHTML=L(`${T[t.tp].n} × ${t.q}`,f(t.base))+(t.set?L(`${T[t.bk].n} × ${t.bq}`,f(t.bb)):'')+(t.fab?L('Fabric',f(t.fab)):'')+L(`Print (${S.m})`,f(t.pr))+(t.bulk?L(`Bulk ${t.tier*100}%`,'-'+f(t.bulk)):'')+(t.sd?L('Set discount 10%','-'+f(t.sd)):'')+`<div class="line total"><span>Total</span><span>${f(t.total)}</span></div>`;return t}
function render(){const set=S.tab=='set';
 $('#tS').classList.toggle('on',!set);$('#tP').classList.toggle('on',set);
 $('#pt').innerHTML=[['pStyle','Style'],['pFab','Fabric'],['pArt','Art'],['pPrint','Print']].map(([v,l])=>`<button class="${S.pt==v?'on':''}" data-a="pt" data-v="${v}">${l}</button>`).join('');
 ['pStyle','pFab','pArt','pPrint'].forEach(id=>$('#'+id).hidden=S.pt!=id);
 $('#stSingle').hidden=set;$('#stSet').hidden=!set;$('#tgtW').hidden=!set;$('#syncW').hidden=!set;$('#szBW').hidden=!set;
 $('#cG').innerHTML=chips(['tee','shirt','polo','hoodie'].map(k=>[k,T[k].n]),S.g,'g');$('#setSel').innerHTML=Object.keys(SETS).map(k=>`<option value="${k}" ${k==S.set?'selected':''}>${SETS[k][0]}</option>`).join('');
 $('#cFit').innerHTML=chips(['Regular','Oversized','Slim'].map(x=>[x,x]),S.fit,'fit');
 $('#cTgt').innerHTML=chips([['top','Top'],['bot','Bottom']],S.tgt,'tgt');
 const bot=set&&S.tgt=='bot';$('#cFab').innerHTML=chips(Object.entries(FAB).map(([k,v])=>[k,v[0]]),bot?S.fabB:S.fab,'fab');
 $('#cCol').innerHTML=pal(bot?S.cb:S.c,'col');$('#cInk').innerHTML=pal(S.ink,'ink');
 $('#cStk').innerHTML=chips(Object.keys(STK).map(k=>[k,k=='none'?'None':k[0].toUpperCase()+k.slice(1)]),S.stk,'stk');
 $('#cM').innerHTML=chips(Object.keys(METH).map(k=>[k,k]),S.m,'m');$('#mD').textContent=METH[S.m][1]+' +₹'+METH[S.m][0]+' per piece.';
 $('#cSide').innerHTML=chips([['front','Front'],['back','Back']],S.side,'side');
 $('#cMode').innerHTML=chips([['3d','3D view'],['2d','2D flat']],S.mode,'mode');
 $('#three').hidden=S.mode!='3d';$('#two').hidden=S.mode!='2d';$('#hint').hidden=S.mode!='3d';
 $('#two').className=set?'pair':'';$('#two').innerHTML=pieces().map(p=>`<div>${sv(p,S.side,1)}</div>`).join('');
 $('#warns').innerHTML=warns();bill();if(S.mode=='3d')sched3d()}
/* 3D */
let R,sc,cam,G3,bt=0,ry=.5,rx=-.08,drag=0,idle=0,px=0,py=0,tm;
function init3d(){if(R||!window.THREE)return;R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,2));$('#three').appendChild(R.domElement);
 sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,10,5000);sc.add(new THREE.HemisphereLight(0xffffff,0x8a7ad0,.85));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(250,350,500);sc.add(dl);
 const c=R.domElement;c.style.touchAction='pan-y';
 c.addEventListener('pointerdown',e=>{drag=1;px=e.clientX;py=e.clientY;c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-px)*.01;rx=Math.max(-.5,Math.min(.5,rx+(e.clientY-py)*.004));px=e.clientX;py=e.clientY;idle=0});
 c.addEventListener('pointerup',()=>{drag=0;idle=0});
 (function loop(){requestAnimationFrame(loop);if($('#three').hidden||$('#studio').hidden||!G3)return;if(!drag&&++idle>120)ry+=.008;G3.rotation.set(rx,ry,0);R.render(sc,cam)})();resize3d()}
function resize3d(){if(!R)return;const el=$('#three'),w=el.clientWidth,h=el.clientHeight;if(!w)return;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
const sched3d=()=>{clearTimeout(tm);tm=setTimeout(build3d,120)};
const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
async function tex(p,side){const i=await load(sv(p,side,0)),c=document.createElement('canvas');c.width=600;c.height=680;c.getContext('2d').drawImage(i,0,0,600,680);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.repeat.set(1/300,1/340);t.offset.set(.5,.5);return t}
async function build3d(){if(!R)return;const my=++bt,ps=pieces(),set=ps.length>1,tx=await Promise.all(ps.flatMap(p=>[tex(p,'front'),tex(p,'back')]));if(my!=bt)return;
 if(G3){sc.remove(G3);G3.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.map)o.material.map.dispose()})}
 G3=new THREE.Group();
 ps.forEach((p,i)=>{const sh=new THREE.Shape();SH[T[p.k].sh].forEach((q,j)=>j?sh.lineTo(q[0]-150,170-q[1]):sh.moveTo(q[0]-150,170-q[1]));
  const g=new THREE.Group(),body=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:20,bevelEnabled:true,bevelThickness:9,bevelSize:6,bevelSegments:5,curveSegments:1}),new THREE.MeshStandardMaterial({color:p.c,roughness:.95}));body.position.z=-10;g.add(body);
  const gm=new THREE.ShapeGeometry(sh);[0,1].forEach(s=>{const m=new THREE.Mesh(gm,new THREE.MeshStandardMaterial({map:tx[i*2+s],roughness:.95}));m.position.z=s?-19.5:19.5;if(s)m.rotation.y=Math.PI;g.add(m)});
  g.position.y=set?(i?-115:160):0;G3.add(g)});
 const fl=new THREE.Mesh(new THREE.CircleGeometry(170,40),new THREE.MeshBasicMaterial({color:0x1d1a4d,transparent:true,opacity:.14}));fl.rotation.x=-Math.PI/2;fl.scale.set(1.1,.5,1);fl.position.y=set?-275:-170;G3.add(fl);
 G3.position.y=set?-16:0;sc.add(G3);cam.position.set(0,0,set?1050:620);cam.lookAt(0,0,0)}
/* collection + home */
const PRE=[['single','tee','solid','#B4433F'],['single','shirt','check','#2B4FB8'],['single','polo','knit','#2F8F7A'],['single','hoodie','solid','#3B2A8F'],
['set','tee+joggers','stripe','#C6A15B','solid','#15112B'],['set','hoodie+joggers','solid','#3B2A8F','solid','#15112B'],['set','shirt+trousers','check','#B4433F','solid','#15112B'],['set','tee+jeans','solid','#F2EEE6','denim','#2B4FB8'],['set','pyjama','dots','#C25C8A','solid','#3B2A8F'],['set','coord','knit','#2F8F7A','knit','#2F8F7A']];
const BG=['#ECE8F5','#EFE6D2','#E4E0F0','#F1ECE0'];
const mini=(k,f,c)=>gsvg(k,f,c,{print:1,side:'front'});
function cards(){const mk=(a,i)=>{const set=a[0]=='set',[n,tk,bk]=set?SETS[a[1]]:[T[a[1]].n,a[1]],price=(set?T[tk].p+T[bk].p:T[a[1]].p)+FAB[a[2]][1]+(set?FAB[a[4]][1]:0)+150;
  const pic=set?mini(tk,a[2],a[3])+mini(bk,a[4],a[5]):mini(a[1],a[2],a[3]);
  return`<div class="card" style="background:${BG[i%4]}"><div class="pic">${pic}</div><h3>${n}</h3><p class="mut">${FAB[a[2]][0]}${set?' + '+FAB[a[4]][0]:''}</p><div class="row"><b>From ₹${Math.round(set?price*.9:price).toLocaleString('en-IN')}</b><button class="btn" data-pre="${PRE.indexOf(a)}">Customise</button></div></div>`};
 $('#gSingle').innerHTML=PRE.filter(a=>a[0]=='single').map(mk).join('');$('#gSets').innerHTML=PRE.filter(a=>a[0]=='set').map(mk).join('');
 $('#tiles').innerHTML=[['#EADFC6','tee','check','#3B2A8F'],['#15112B','hoodie','knit','#2B4FB8'],['#ECE8F5','polo','stripe','#B4433F']].map(a=>`<div class="tile" style="background:${a[0]}">${mini(a[1],a[2],a[3])}</div>`).join('')}
document.addEventListener('click',e=>{const p=e.target.closest('[data-pre]');if(p){const a=PRE[+p.dataset.pre];S.tab=a[0];S.tgt='top';S.pt='pStyle';if(a[0]=='set'){S.set=a[1];S.fab=a[2];S.c=a[3];S.fabB=a[4];S.cb=a[5]}else{S.g=a[1];S.fab=a[2];S.c=a[3]}S.ink=lum(S.c)>.6?'#15112B':'#C6A15B';location.hash='#studio';return}
 if(e.target.id=='add'||e.target.id=='cartBtn'){if(e.target.id=='add'){S.cart.push(totals().total);$('#cartN').textContent=S.cart.length}toast(S.cart.length?`${S.cart.length} item(s) in cart · ₹${S.cart.reduce((a,b)=>a+b,0).toLocaleString('en-IN')}`:'Your cart is empty');return}
 const b=e.target.closest('[data-a]');if(!b)return;A[b.dataset.a](b.dataset.v);render()});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.q){S.qty[t.dataset.q]=Math.max(0,+t.value||0);return void bill()}if(t.dataset.qb){S.qtyB[t.dataset.qb]=Math.max(0,+t.value||0);return void bill()}
 if(t.id=='txt')S.text=t.value;else if(t.id=='scale')S.sc=+t.value;else if(t.id=='ypos')S.y=+t.value;else if(t.id=='sync')S.sync=t.checked;else if(t.id=='setSel')S.set=t.value;else if(t.id=='custom')A.col(t.value);else if(t.id=='customInk')S.ink=t.value;else return;
 if(t.type=='color'){clearTimeout(t._d);t._d=setTimeout(render,80)}else render()});
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2400)}
function route(){const h=(location.hash||'#home').slice(1),id=['home','collection','studio','faq'].includes(h)?h:'home';
 $$('.view').forEach(v=>v.hidden=v.id!=id);$$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+id));scrollTo(0,0);if(id=='studio'){init3d();render();resize3d()}}
addEventListener('hashchange',route);addEventListener('resize',resize3d);
$('#sz').innerHTML=SZ.map(s=>`<div><label>${s}</label><input type="number" min="0" data-q="${s}" value="${S.qty[s]||0}"></div>`).join('');
$('#szB').innerHTML=SZ.map(s=>`<div><label>${s}</label><input type="number" min="0" data-qb="${s}" value="${S.qtyB[s]||0}"></div>`).join('');
cards();route();

(function(){const i=$('#intro');let seen=0;try{seen=sessionStorage.getItem('avtaar')}catch(e){}
if(!i)return;if(seen||matchMedia('(prefers-reduced-motion:reduce)').matches){i.remove();return}
document.body.style.overflow='hidden';
const end=()=>{i.classList.add('out');document.body.style.overflow='';setTimeout(()=>i.remove(),1000);try{sessionStorage.setItem('avtaar',1)}catch(e){}};
const t=setTimeout(end,3200);$('#skip').onclick=()=>{clearTimeout(t);end()}})();
