try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme-v2')||'dark'}catch(e){}
const themeButton=document.getElementById('theme');
function labelTheme(){themeButton.setAttribute('aria-label',document.documentElement.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme');}
labelTheme();
themeButton.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme-v2',theme)}catch(e){}labelTheme();});
const sections=document.querySelectorAll('main>section[id]');
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{const active=a.getAttribute('href')==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-10% 0px -65% 0px'});
sections.forEach(section=>observer.observe(section));
