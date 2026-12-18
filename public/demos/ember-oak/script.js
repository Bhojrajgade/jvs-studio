const header=document.querySelector(".site-header");
const menuToggle=document.querySelector(".menu-toggle");
const menuLinks=document.querySelectorAll(".mobile-menu a");

window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",window.scrollY>30),{passive:true});

menuToggle?.addEventListener("click",()=>{
  const open=document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded",String(open));
});

menuLinks.forEach(link=>link.addEventListener("click",()=>{
  document.body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded","false");
}));

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12,rootMargin:"0px 0px -40px"});

document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));


document.querySelector('.jvs-demo-cta-button')?.addEventListener('click',(event)=>{event.preventDefault();window.top.location.href='/contact';});

