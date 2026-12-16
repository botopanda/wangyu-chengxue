'use strict';
const galleryLang={zh:'简体中文',ja:'日本語',en:'English',ms:'Bahasa Melayu'};
const galleryText={
 zh:{
  title:'网站设计对照',intro:'打开任一版，点顶部的编号就能换版。',copy:'复制对照链接',done:'链接已复制',manual:'选中并复制链接',language:'语言',preview:'预览方式',desktop:'电脑预览',phone:'手机预览',visit:'打开网站',read:'读 Amber 的信',home:'首页',name:'望屿承学',description:'马来西亚赴日升学私塾',
  names:['跨海画册','窗边课堂','海岸通学'],
  notes:['跟着手绘风插画，读私塾介绍、试做课堂练习。','从窗边的学习场景，走进课程与选校指南。','从海边车站出发，按自己的学历找升学路线。']
 },
 ja:{
  title:'ウェブデザインの比較',intro:'各サイトの上部にある番号で、デザインを切り替えられます。',copy:'比較ページのリンクをコピー',done:'コピーしました',manual:'リンクを選択してコピー',language:'言語',preview:'プレビューの表示',desktop:'パソコン',phone:'スマートフォン',visit:'サイトを見る',read:'Amberの手紙を読む',home:'ホーム',name:'望屿承学',description:'マレーシアから日本の大学へ',
  names:['海を渡る画集','窓辺の教室','海沿いの通学路'],
  notes:['イラストとともに塾の紹介を読み、練習問題に挑戦できます。','窓辺で学ぶ風景から、講座案内や志望校選びのガイドへ。','海辺の駅から出発。自分の学歴に合わせて進学ルートを探せます。']
 },
 en:{
  title:'Compare the three designs',intro:'Open a site and use the numbers at the top to switch designs.',copy:'Copy comparison link',done:'Link copied',manual:'Select and copy the link',language:'Language',preview:'Preview format',desktop:'Desktop',phone:'Mobile',visit:'Explore site',read:'Read Amber’s letter',home:'homepage',name:'望屿承学',description:'From Malaysia to university in Japan',
  names:['Across the sea','By the window','The coastal line'],
  notes:['Explore the school through illustrations and try a sample lesson.','Start at a window-side desk and browse courses and university guides.','Begin at a seaside station and find a path that fits your qualifications.']
 },
 ms:{
  title:'Bandingkan tiga reka bentuk',intro:'Buka laman dan pilih nombor di bahagian atas untuk beralih antara reka bentuk.',copy:'Salin pautan perbandingan',done:'Pautan disalin',manual:'Pilih dan salin pautan',language:'Bahasa',preview:'Jenis pratonton',desktop:'Komputer',phone:'Telefon',visit:'Buka laman',read:'Baca surat Amber',home:'laman utama',name:'望屿承学',description:'Dari Malaysia ke universiti di Jepun',
  names:['Merentasi laut','Di tepi tingkap','Laluan pesisir'],
  notes:['Kenali pusat tuisyen kami melalui ilustrasi dan cuba latihan contoh.','Mulakan di meja belajar di tepi tingkap. Terokai kursus dan panduan memilih universiti.','Dari stesen di tepi laut, cari laluan pengajian yang sesuai dengan kelayakan anda.']
 }
};
const svgArt={
 desktop:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5v-.6A1.4 1.4 0 0 0 13.6 3H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
 letter:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>'
};
function mark(key){return `<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${svgArt[key]}</svg>`}
function galleryBody(lang,mode){
 const c=galleryText[lang], phone=mode==='phone';
 function card(n){
   const home=n===1?'1/'+(lang==='ja'?'':lang+'.html'):n+'/#'+lang+'/home';
   const letter=n===1?home+'#founder':n+'/#'+lang+'/letter';
   const name=c.names[n-1],label=n+' · '+name;
   return `<article class="concept c${n}">
    <a class="screen" href="${home}" aria-label="${label} · ${c.home}" tabindex="-1">
     <img width="${phone?390:900}" height="${phone?844:600}" src="preview/${n}-${mode}-${lang}.webp" alt="${name} · ${c.home}" decoding="async">
    </a>
    <div class="info">
     <h2><span>0${n}</span>${name}</h2>
     <p>${c.notes[n-1]}</p>
     <div class="actions"><a class="visit" data-go="${n}" href="${home}" aria-label="${c.visit} · ${name}">${c.visit}${mark('arrow')}</a>
     <a class="letter" data-letter="${n}" href="${letter}" aria-label="${c.read} · ${name}">${mark('letter')}${c.read}</a></div>
    </div>
   </article>`
 }
 const langs=Object.entries(galleryLang).map(([k,label])=>`<a href="?lang=${k}&amp;view=${mode}" hreflang="${k}" lang="${k==='zh'?'zh-Hans':k}" data-lang="${k}" ${lang===k?'aria-current="page"':''}>${label}</a>`).join('');
 return `<header class="top"><div class="brand"><b lang="zh-Hans">${c.name}</b><span lang="en">Nozoshima</span></div>
 <nav aria-label="${c.language}" class="languages">${langs}</nav>
 <button class="copy" type="button">${mark('copy')}<span>${c.copy}</span></button></header>
 <main><div class="head"><div><h1>${c.title}</h1><p>${c.intro}</p></div>
 <div class="display" role="group" aria-label="${c.preview}">${['desktop','phone'].map(k=>`<button type="button" data-view="${k}" aria-pressed="${mode===k}">${mark(k)}${c[k]}</button>`).join('')}</div></div>
 <div class="photos ${mode}">${[1,2,3].map(card).join('')}</div></main>
 <footer><span>${c.description}</span><span lang="en">© 2026 Nozoshima</span></footer>
 <output aria-live="polite" class="notice"></output>
 <div class="manual" hidden><label for="share">${c.manual}</label><input id="share" readonly></div>`;
}
function startGallery(){
 const q=new URLSearchParams(location.search),lang=Object.prototype.hasOwnProperty.call(galleryText,q.get('lang'))?q.get('lang'):'zh',c=galleryText[lang];
 const mode=['desktop','phone'].includes(q.get('view'))?q.get('view'):matchMedia('(max-width:740px)').matches?'phone':'desktop';
 const main=document.querySelector('#gallery');
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;document.title=c.name+' Nozoshima · '+c.title;
 function render(m){
   main.innerHTML=galleryBody(lang,m);
   for(const btn of main.querySelectorAll('button[data-view]'))btn.addEventListener('click',()=>{
     const next=btn.dataset.view;if(next===m)return;
     const url=new URL(location.href);
     url.searchParams.set('view',next);history.replaceState(null,'',url);
     render(next);
     main.querySelector('[data-view="'+next+'"]').focus({preventScroll:true});
   });
   let timer;
   main.querySelector('.copy').addEventListener('click',async()=>{
     const url=new URL('./',location.href);
     if(lang!=='zh')url.searchParams.set('lang',lang);
     const output=main.querySelector('.notice'),manual=main.querySelector('.manual');
     try{await navigator.clipboard.writeText(url.href);manual.hidden=true;output.textContent=c.done;clearTimeout(timer);timer=setTimeout(()=>output.textContent='',2800)}
     catch{const input=manual.querySelector('input');input.value=url.href;manual.hidden=false;input.focus();input.select();input.onkeydown=e=>{if(e.key==='Escape'){manual.hidden=true;main.querySelector('.copy').focus()}};input.onblur=()=>{manual.hidden=true}}
   });
 }
 render(mode);
}
if(typeof document!=='undefined')startGallery();
