(() => {
 const header=document.querySelector('.header'), menu=document.querySelector('.menu'), nav=document.querySelector('.nav');
 menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'×':'☰';});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
 const reveal=document.querySelectorAll('.section-meta,.manifesto-grid,.section-heading,.project,.capability-list article,.credential,.contact h2,.contact-bottom');
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 reveal.forEach(el=>{el.classList.add('reveal');io.observe(el);});
 addEventListener('scroll',()=>header.classList.toggle('compact',scrollY>35),{passive:true});
 const dot=document.querySelector('.cursor-dot');
 if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';});document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>dot.classList.add('large'));el.addEventListener('mouseleave',()=>dot.classList.remove('large'));});}
})();
