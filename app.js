const menuButton=document.getElementById('menuBtn');
if(menuButton){
  menuButton.addEventListener('click',()=>document.getElementById('mainNav')?.classList.toggle('open'));
}

document.querySelectorAll('[data-size]').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('[data-size]').forEach(item=>item.classList.remove('chosen'));
    button.classList.add('chosen');
  });
});

// Product information now lives in data/products.json, not in a database.
async function loadProductDetails(){
  const itemName=new URLSearchParams(location.search).get('item');
  if(!itemName)return;
  try{
    const response=await fetch('data/products.json');
    if(!response.ok)throw new Error('Could not load the local product catalogue.');
    const products=await response.json();
    const product=products.find(entry=>entry.name===itemName);
    if(!product)return;
    const name=document.getElementById('detailName');
    const category=document.getElementById('detailCategory');
    const image=document.getElementById('detailImg');
    const description=document.getElementById('detailDesc');
    if(name)name.textContent=product.name;
    if(category)category.textContent=product.category+' collection';
    if(image){image.src=product.image;image.alt=product.name;}
    if(description)description.textContent=product.description+'. Ask the store about current availability, sizes and colours.';
  }catch(error){
    console.error('Vishakha product data:',error);
  }
}
loadProductDetails();

/* Traditional welcome + gentle motion */
(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const welcome=document.createElement('div');
  welcome.className='indian-welcome';
  welcome.setAttribute('role','dialog');
  welcome.setAttribute('aria-label','Vishakha Footwear welcome');
  welcome.innerHTML='<div class="welcome-frame"><div class="welcome-mandala" aria-hidden="true">❋</div><div class="welcome-namaste">नमस्ते</div><div class="welcome-sub">आपका हार्दिक स्वागत है</div><div class="welcome-shop">विशाखा फुटवियर में आपका स्वागत है</div><div class="welcome-rule"></div></div>';
  document.body.prepend(welcome);
  const seen=sessionStorage.getItem('vishakhaWelcomeSeen');
  if(seen){
    welcome.classList.add('is-gone');
  }else{
    sessionStorage.setItem('vishakhaWelcomeSeen','1');
    window.setTimeout(()=>welcome.classList.add('is-gone'),reduce?500:2600);
    window.setTimeout(()=>welcome.remove(),reduce?1400:3600);
  }
  document.body.classList.add('reveal-ready');
  const targets=document.querySelectorAll('main section, .product-card, footer .footer-grid > div');
  targets.forEach(element=>element.classList.add('reveal'));
  if('IntersectionObserver' in window&&!reduce){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
    targets.forEach(element=>observer.observe(element));
  }else{
    targets.forEach(element=>element.classList.add('is-visible'));
  }
})();

/* Heritage page-to-page transition */
(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  document.querySelectorAll('a[href]').forEach(link=>{
    const href=link.getAttribute('href');
    if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:')||link.target==='_blank')return;
    let url;
    try{url=new URL(href,location.href)}catch{return}
    if(url.origin!==location.origin||(url.pathname===location.pathname&&url.search===location.search))return;
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(()=>location.href=url.href,260);
    });
  });
})();
