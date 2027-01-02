{
const $=(s,k=document)=>k.querySelector(s), $$=(s,k=document)=>[...k.querySelectorAll(s)];
let sakli=[];try{sakli=JSON.parse(localStorage.getItem('suzgec-sakli')||'[]')}catch{}
let saat;const bildir=m=>{const b=$('#bildirim');b.textContent=m;b.className='ac';clearTimeout(saat);saat=setTimeout(()=>b.className='',3200)};
const isaretle=()=>$$('.sakla').forEach(b=>b.setAttribute('aria-pressed',sakli.includes(b.dataset.sakla)));
const sayim=l=>{const n=[['OKU','yazı'],['İZLE','video'],['DİNLE','podcast']].map(([t,a])=>[l.filter(s=>s.dataset.tur===t).length,a]).filter(x=>x[0]).map(x=>x.join(' '));return n.length>1?n.slice(0,-1).join(', ')+' ve '+n.at(-1):n[0]||''};

/* vakte göre seçki: süreyi en iyi dolduran, türü ve konusu karışık olan set */
const havuz=$('#havuz');
if(havuz){
const hepsi=$$('.secki',havuz.content), st={dk:30,tur:0};
const ciz=()=>{const tr=$('#yalniz-tr').checked,h=hepsi.filter(s=>+s.dataset.dk<=st.dk&&(!tr||s.dataset.dil==='Türkçe'));
let r=st.tur*7919+11,iyi=[],p=-1;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
for(let i=0;i<160;i++){const k=h.map(s=>[rnd(),s]).sort((a,b)=>a[0]-b[0]);let t=0;const l=[];for(const [,s] of k)if(l.length<3&&t+ +s.dataset.dk<=st.dk){t+=+s.dataset.dk;l.push(s)}
const q=t/st.dk+.3*new Set(l.map(s=>s.dataset.tur)).size+.12*new Set(l.map(s=>s.dataset.dosya)).size;if(q>p){p=q;iyi=l}}
const b=document.createElement('p');b.className='toplam';b.textContent=iyi.length?`${sayim(iyi)}, toplam ${iyi.reduce((a,s)=>a+ +s.dataset.dk,0)} dakika`:'Bu süreye sığan bir şey bulamadık.';
$('#vsonuc').replaceChildren(b,...iyi.map(s=>document.importNode(s,true)));isaretle();
$$('.sure [data-dk]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.dk===st.dk))};
$$('.sure [data-dk]').forEach(x=>x.addEventListener('click',()=>{st.dk=+x.dataset.dk;st.tur=0;ciz()}));
$('#baska').addEventListener('click',()=>{st.tur++;ciz()});$('#yalniz-tr').addEventListener('change',()=>{st.tur=0;ciz()});ciz()}

/* raf süzgeçleri */
const raf=$('#raf'), f={tur:'',dk:'',kanal:'',sakli:false};
const suz=()=>{const kucuk=s=>s.toLocaleLowerCase('tr'),q=kucuk($('#ara').value.trim()),l=[];
$$('.secki',raf).forEach(s=>{const d=s.dataset,on=(!f.tur||d.tur===f.tur)&&(!f.dk||+d.dk&&+d.dk<=+f.dk)&&(!f.kanal||d.kanal===f.kanal)&&(!f.sakli||sakli.includes($('.sakla',s).dataset.sakla))&&(!q||kucuk(d.ara).includes(q));s.hidden=!on;if(on)l.push(s)});
$('#rsayi').textContent=sayim(l);$('#rbos').hidden=!!l.length;$('#rbos').textContent=f.sakli?'Henüz bir şey saklamadın. Sağdaki işarete dokunduğun burada durur.':'Buna uyan bir şey yok. Süzgeçlerden birini kaldır.'};
if(raf){$$('[data-g] button').forEach(b=>b.addEventListener('click',()=>{f[b.parentNode.dataset.g]=b.dataset.v;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));suz()}));
$('#ara').addEventListener('input',suz);$('#sakladiklarim').addEventListener('click',o=>{f.sakli=!f.sakli;o.currentTarget.setAttribute('aria-pressed',f.sakli);suz()});suz()}
isaretle();

document.addEventListener('click',o=>{
const s=o.target.closest('.sakla');
if(s){const u=s.dataset.sakla,var_=sakli.includes(u);sakli=var_?sakli.filter(y=>y!==u):[...sakli,u];try{localStorage.setItem('suzgec-sakli',JSON.stringify(sakli))}catch{}isaretle();bildir(var_?'Saklananlardan çıktı.':'Saklandı. Rafta, Sakladıklarım’da durur.');if(raf&&f.sakli)suz()}
/* YouTube ancak okur videoyu başlatınca yüklenir */
const v=o.target.closest('[data-yt]');
if(v&&!o.metaKey&&!o.ctrlKey){o.preventDefault();const i=document.createElement('iframe');i.src=`https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&playsinline=1&rel=0`;i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;i.title='Video';i.referrerPolicy='strict-origin-when-cross-origin';v.replaceWith(i);i.focus()}
const g=o.target.closest('#gonder');
if(g&&navigator.share&&matchMedia('(pointer:coarse)').matches){o.preventDefault();navigator.share({title:g.dataset.ad,url:g.dataset.adres}).catch(()=>{})}});

const etkin=$('.kanallar [aria-current]');if(etkin){const k=etkin.parentNode;k.scrollLeft=etkin.offsetLeft-k.offsetLeft-18}
}
