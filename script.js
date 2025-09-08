
document.getElementById('year').textContent = new Date().getFullYear();
const btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{menu.style.display=(menu.style.display==='flex'?'none':'flex');});
document.getElementById('contactForm').addEventListener('submit',()=>setTimeout(()=>alert('Thanks! We will be in touch.'),300));
