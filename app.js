const nav=document.getElementById('menuBtn');if(nav)nav.addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-size]').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen')}));const list=[["The Everyday Muse","Women","https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85","A refined everyday silhouette"],["Sculpted Step","Women","https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85","A statement for after hours"],["Soft Form","Women","https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=85","Easy comfort, considered lines"],["City Muse","Women","https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=85","A little lift for everyday"],["Modern Classic","Women","https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85","An effortless wardrobe staple"],["The Daily Runner","Men","https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85","A relaxed everyday essential"],["Street Standard","Men","https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85","Clean lines with a casual edge"],["Weekend Form","Men","https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=85","Easy style for off-duty days"],["The Minimalist","Men","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85","A fresh take on a classic"],["Everyday Pace","Men","https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85","Made for all-day movement"],["Little Explorer","Kids","https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85","For little adventures"],["Tiny Trend","Kids","https://images.unsplash.com/photo-1519238263530-99f8f4f6f4f4?auto=format&fit=crop&w=900&q=85","A playful everyday pair"],["Playground Days","Kids","https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85","Ready for busy little feet"],["First Steps","Kids","https://images.unsplash.com/photo-1519238263530-99f8f4f6f4f4?auto=format&fit=crop&w=900&q=85","Comfort for growing feet"],["Mini Move","Kids","https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85","Light, easy and playful"],["Active Form","Sports & Casual","https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85","Sport-inspired everyday style"],["Motion One","Sports & Casual","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85","A bold everyday trainer"],["Run Club","Sports & Casual","https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85","A comfortable active essential"],["Off-Duty Pace","Sports & Casual","https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85","Casual comfort, all day"],["Everyday Motion","Sports & Casual","https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85","Made to move with you"]];const item=new URLSearchParams(location.search).get('item');if(item){const p=list.find(x=>x[0]===item);if(p){document.getElementById('detailName').textContent=p[0];document.getElementById('detailCategory').textContent=p[1]+' collection';document.getElementById('detailImg').src=p[2];document.getElementById('detailDesc').textContent=p[3]+'. Ask the store about current availability, sizes and colours.'}}

/* Traditional welcome + gentle motion */
(()=> {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const welcome=document.createElement('div');
  welcome.className='indian-welcome';
  welcome.setAttribute('role','dialog');
  welcome.setAttribute('aria-label','Vishakha Footwear welcome');
  welcome.innerHTML='<div class="welcome-frame"><div class="welcome-mandala" aria-hidden="true">❋</div><div class="welcome-namaste">नमस्ते</div><div class="welcome-sub">आपका हार्दिक स्वागत है</div><div class="welcome-shop">विशाखा फुटवियर में आपका स्वागत है</div><div class="welcome-rule"></div></div>';
  document.body.prepend(welcome);
  const seen=sessionStorage.getItem('vishakhaWelcomeSeen');
  if(seen){welcome.classList.add('is-gone');}
  else{
    sessionStorage.setItem('vishakhaWelcomeSeen','1');
    window.setTimeout(()=>welcome.classList.add('is-gone'),reduce?500:2600);
    window.setTimeout(()=>welcome.remove(),reduce?1400:3600);
  }
  document.body.classList.add('reveal-ready');
  const targets=document.querySelectorAll('main section, .product-card, footer .footer-grid > div');
  targets.forEach(el=>el.classList.add('reveal'));
  if('IntersectionObserver' in window && !reduce){
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}
    }),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
    targets.forEach(el=>io.observe(el));
  }else targets.forEach(el=>el.classList.add('is-visible'));
})();


/* Heritage page-to-page transition */
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce)return;
 document.querySelectorAll('a[href]').forEach(link=>{
  const href=link.getAttribute('href');
  if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:')||link.target==='_blank')return;
  let url;try{url=new URL(href,location.href)}catch{return}
  if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search)return;
  link.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   document.body.classList.add('page-leaving');
   window.setTimeout(()=>location.href=url.href,260);
  });
 });
})();
