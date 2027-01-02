{
/* ARSIV: okuduklarımız · SECKI: dosyalarımız için seçtiklerimiz · GUNDEM: konular */
const {ARSIV,SECKI,GUNDEM}=window.SUZGEC, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const AY='Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const AD={OKU:'Oku',İZLE:'İzle',DİNLE:'Dinle'}, CIZ={OKU:'<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>',İZLE:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M10 9v6l5-3z"/>',DİNLE:'<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>'};
const duz=s=>s.replace(/[İI]/g,'i').toLowerCase().replace(/[çğıöşüâîû]/g,h=>'cgiosuaiu'['çğıöşüâîû'.indexOf(h)]).replace(/[^a-z0-9]+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"]/g,h=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[h]));
const BOS=new Set('ve ile icin bir bu su o da de mi mu ne neden nasil nedir kim var yok hakkinda ilgili konusunda uzerine en iyi bana bul oner onerir misin istiyorum merak ediyorum vaktim zamanim vakit dakikam dakika dk dakikada saat saatim saatlik dakikalik sadece yalniz seyler sey kadar kac olacak oldu'.split(' '));
const TURSOZ={video:'İZLE',videolar:'İZLE',izle:'İZLE',izlemek:'İZLE',podcast:'DİNLE',dinle:'DİNLE',dinlemek:'DİNLE',yazi:'OKU',makale:'OKU',oku:'OKU',okumak:'OKU'};
for(const x of [...ARSIV,...SECKI]){x.ka=duz(x.a||'').split(' ');x.kb=duz(x.b+' '+x.y).split(' ');x.kn=duz(x.n).split(' ')}
const uyar=(w,s)=>s===w||(w.length>2&&s.startsWith(w))||(w.length>5&&s.length>4&&w.startsWith(s));
const puan=(x,k)=>{let t=0,n=0,ana=0;for(const w of k){const a=x.ka.some(s=>uyar(w,s)),b=x.kb.some(s=>uyar(w,s)),c=x.kn.some(s=>uyar(w,s));if(a||b||c)n++;if(a||b)ana++;t+=(a?3:0)+(b?3:0)+(c?1:0)}return{t,n,ana}};
/* "enflasyon, 20 dakikam var" → konu, süre, tür */
const coz=m=>{let q=duz(m),dk=0,tur='';q=q.replace(/yarim saat\w*/,()=>{dk=30;return' '}).replace(/(\d+|bir|iki) saat\w*/,(_,n)=>{dk=60*({bir:1,iki:2}[n]||+n);return' '}).replace(/(\d+) ?(dk|dakika)\w*/,(_,n)=>{dk=+n;return' '});
const k=[];for(const w of q.split(' ')){if(TURSOZ[w])tur=TURSOZ[w];else if(w.length>1&&!BOS.has(w))k.push(w)}return{k,dk,tur}};
const benzer=(x,l)=>{const s=new Set(x.kb.filter(w=>w.length>3));return l.some(y=>{const o=y.kb.filter(w=>s.has(w)).length;return o>=3&&o/Math.min(s.size,new Set(y.kb).size||1)>.55})};
const bul=(k,havuz,kesin)=>{if(!k.length)return{l:[],yakin:false};const p=havuz.map(x=>[puan(x,k),x]);let l=p.filter(([q])=>q.n===k.length&&q.ana),yakin=false;if(!kesin&&l.length<3&&k.length>1){const e=p.filter(([q,x])=>q.ana>=Math.ceil(k.length/2)&&!l.some(y=>y[1]===x));if(e.length){e.forEach(([q])=>q.t-=9);yakin=!l.length;l=[...l,...e]}}
return{yakin,l:l.map(([q,x])=>[q.t/k.length+(x.p||4)*1.1+(x.g?Date.parse(x.g)/864e5/60%100*.02:0)+(x.l==='TR'||x.l==='Türkçe'?.6:0),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])}};
/* aynı yayın ve aynı haber üst üste gelmesin */
const sirala=l=>{const o=[],ert=[];for(const x of l){if(benzer(x,o)){ert.push(x);continue}o.push(x)}const r=[],b=[...o];while(b.length){const son=r.slice(-3).map(x=>x.y);let i=b.findIndex(x=>!son.includes(x.y));if(i<0||i>8)i=0;r.push(b.splice(i,1)[0])}return[...r,...ert]};
const st={dk:0,tur:'',tr:true,k:[],soz:'',gor:8,tohum:0};
const trMi=x=>!st.tr||x.l==='TR'||x.l==='Türkçe';
const gunu=t=>{if(!t)return'';const[,a,g]=t.split('-');return`${+g} ${AY[a-1]}`};
const kart=x=>`<article class="secki"><div class="tur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${CIZ[x.t]}</svg><span>${AD[x.t]}${x.d?`<small>${x.d} dakika</small>`:''}</span></div><div class="govde"><h3><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.b)}</a></h3><p class="kim">${[esc(x.y),gunu(x.g),x.s?esc(x.s[0].toLocaleUpperCase('tr')+x.s.slice(1)):'',x.l==='EN'?'İngilizce':x.l&&!['TR','Türkçe'].includes(x.l)?esc(x.l):''].filter(Boolean).join(' · ')}${x.e?' <span class="etiket">ücretli</span>':''}</p>${x.ds?`<p class="neden">${esc(x.n)}</p>`:`<p class="kim">Konu: ${esc(x.n)}</p>`}${x.ds?`<a class="nereden" href="${esc(x.du)}" target="_blank" rel="noopener">${esc(x.ds)}</a>`:''}</div></article>`;
const sayim=l=>{const n=[['OKU','yazı'],['İZLE','video'],['DİNLE','podcast']].map(([t,a])=>[l.filter(x=>x.t===t).length,a]).filter(x=>x[0]).map(x=>x.join(' '));return n.length>1?n.slice(0,-1).join(', ')+' ve '+n.at(-1):n[0]||''};
/* vakte sığan paket: yalnız okuduğumuz, izlediğimiz, dinlediğimiz; konu uyumu, süre, farklı tür ve farklı yayın */
const paket=(s,a,dk)=>{const h=[...s,...a].filter(x=>x.d&&x.d<=dk&&!x.e&&(x.p||4)>=3&&!/döküm/.test(x.s||'')&&(!st.k.length||puan(x,st.k).ana===st.k.length)).slice(0,40);if(!h.length)return[];let r=st.tohum*7919+11,iyi=[],p=-1;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
for(let i=0;i<300;i++){const k=h.map((x,j)=>[rnd()+j*.035,x]).sort((m,n)=>m[0]-n[0]);let t=0;const l=[];for(const[,x]of k)if(l.length<4&&t+x.d<=dk&&!l.some(y=>y.y===x.y)&&!benzer(x,l)){t+=x.d;l.push(x)}
const q=t/dk+.25*new Set(l.map(x=>x.t)).size+.06*new Set(l.map(x=>x.y)).size-.012*l.reduce((m,x)=>m+h.indexOf(x),0)+.1*l.filter(x=>x.ds).length;if(q>p){p=q;iyi=l}}return iyi};
const blok=(id,ust,acik,l,son='')=>{const b=$('#'+id);b.hidden=!l.length&&!son;b.innerHTML=b.hidden?'':`<h2>${ust}</h2>${acik?`<p class="acik">${acik}</p>`:''}${l.map(kart).join('')}${son}`};
const ciz=()=>{const uy=x=>(!st.tur||x.t===st.tur)&&trMi(x);let s,a,yakin=false;
if(st.k.length){const S=bul(st.k,SECKI.filter(uy),st.kesin),A=bul(st.k,ARSIV.filter(uy),st.kesin);yakin=A.yakin;s=S.yakin&&!A.yakin?[]:S.l;a=sirala(A.yakin&&s.length?[]:A.l)}else{s=SECKI.filter(uy);a=ARSIV.filter(x=>uy(x)&&x.p>=4)}
const ad=esc(st.soz),P=st.dk?paket(s,a,st.dk):[];
blok('paket',st.dk?(P.length?`${sayim(P)}, toplam ${P.reduce((t,x)=>t+x.d,0)} dakika`:`${st.dk} dakikaya sığanı bulamadık`):'',P.length?'':'Aşağıdakiler daha uzun ya da süresini bilmiyoruz.',P,st.dk?(P.length?'<button class="dugme" id="baska">Başka bir seçki</button>':' '):'');
if(!st.k.length){blok('secti','','',[]);blok('okuduk','','',[]);$('#bos').hidden=true;return}
const kalan=x=>!P.includes(x);s=s.filter(kalan).slice(0,5);a=a.filter(kalan);
blok('secti','Bizim seçtiklerimiz','Dosyalarımız için en iyi anlatan diye seçtik.',s);
const g=a.slice(0,st.gor);blok('okuduk',yakin?'Tam karşılığı yok, yakın olanlar':`“${ad}” için ${P.length||s.length?'diğer ':''}okuduklarımız`,a.length?`${sayim(a)}. Videonun yalnız dökümünü okuduysak yanında yazıyor. Görüşler yayınların kendisine ait.`:'',g,a.length>st.gor?`<button class="dugme" id="daha">${Math.min(8,a.length-st.gor)} tane daha göster</button>`:'');
const bos=$('#bos');bos.hidden=!!(P.length||s.length||a.length);if(!bos.hidden){const t=st.tr&&st.k.length&&bul(st.k,ARSIV.filter(x=>!st.tur||x.t===st.tur)).l.length;
bos.innerHTML=`<h2>“${ad}” için henüz bir şey okumadık</h2><p class="acik">${t?`Türkçesi yok ama başka dilde ${t} kaynak var.`:'Aramayı kaydetmiyoruz. Başka bir sözle dene ya da gündemden bir konu seç.'}</p>${t?'<button class="dugme" id="hepdil">Bütün dilleri göster</button>':'<a class="dugme" href="#gundem">Gündeme dön</a>'}`}};
const bas=()=>{$$('[data-dk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dk===st.dk));$$('[data-tur]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tur===st.tur));$('#tr').checked=st.tr};
const ara=(m,git=true,kesin=false)=>{const c=coz(m);st.kesin=kesin;st.k=c.k;st.soz=c.k.length?m.replace(/[,.]?\s*(yarım|\d+|bir|iki)\s*(dk|dakika|saat)\S*(\s*(var|vaktim|zamanım))*/iu,'').replace(/(^|\s)(video|videolar|podcast|yazı|makale)(?=\s|$)/giu,'').trim()||c.k.join(' '):'';if(c.dk)st.dk=c.dk;if(c.tur)st.tur=c.tur;st.gor=8;st.tohum=0;bas();ciz();if(git)$('#sonuc').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
/* gündem: konuya dokununca arşiv açılır, karşılığı yoksa açıkça yazar */
const yerYaz=y=>{const g=y.filter(x=>x.startsWith('Google ')).map(x=>x.slice(7)),d=y.filter(x=>!x.startsWith('Google '));return[g.length?`Google’da ${g.length>3?g.slice(0,2).join(', ')+` ve ${g.length-2} ülke daha`:g.join(', ')}`:'',...d].filter(Boolean).join(' · ')};
for(const b of ['tr','dunya']){const l=GUNDEM.konular.filter(x=>x.bolge===b).map(x=>({...x,say:x.ara?bul(duz(x.ara).split(' '),ARSIV.filter(trMi),true).l.length||bul(duz(x.ara).split(' '),ARSIV,true).l.length:0})).sort((x,y)=>!!y.say-!!x.say);let yok=0;for(let i=0;i<l.length;i++)if(!l[i].say&&++yok>3)l.splice(i--,1);
$('#g-'+b).innerHTML=l.map(x=>x.say?`<li><button type="button" data-ara="${esc(x.ara)}"><span><b>${esc(x.ad)}</b><small>${esc(yerYaz(x.yer))}</small></span><span class="say">${x.say} kaynak</span></button></li>`:`<li><div class="yok"><span><b>${esc(x.ad)}</b><small>${esc(yerYaz(x.yer))}</small></span><small>henüz okumadık</small></div></li>`).join('')}
const z=GUNDEM.zaman;$('#gzaman').textContent=`Son güncelleme ${gunu(z.slice(0,10))} ${z.slice(11,16).replace(':','.')}. Kaynak: ${GUNDEM.kaynak.join(', ')}.`;
$('#toplam').textContent=`${(ARSIV.length+SECKI.length).toLocaleString('tr')} yazı, video ve podcast`;
document.addEventListener('click',o=>{const b=o.target.closest('button');if(!b)return;const d=b.dataset;
if(d.dk!==undefined){st.dk=+d.dk;st.tohum=0;bas();ciz()}else if(d.tur!==undefined){st.tur=d.tur;bas();ciz()}
else if(d.ara){$('#soru').value=d.ara;const ing=!bul(duz(d.ara).split(' '),ARSIV.filter(trMi),!!b.closest('.gundem')).l.length;if(ing)st.tr=false;ara(d.ara,true,!!b.closest('.gundem'))}
else if(b.id==='baska'){st.tohum++;ciz()}else if(b.id==='daha'){st.gor+=8;ciz()}else if(b.id==='hepdil'){st.tr=false;bas();ciz()}});
$('#tr').addEventListener('change',o=>{st.tr=o.target.checked;ciz()});
$('#form').addEventListener('submit',o=>{o.preventDefault();$('#soru').blur();ara($('#soru').value)});
let bekle;$('#soru').addEventListener('input',()=>{clearTimeout(bekle);bekle=setTimeout(()=>ara($('#soru').value,false),250)});
window.SUZGEC_DENE={coz,bul,ARSIV,st,paket};bas();ciz()
}
