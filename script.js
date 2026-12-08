const $=s=>document.querySelector(s);const $$=s=>document.querySelectorAll(s);
$('#print').addEventListener('click',()=>window.print());
$('#theme').addEventListener('click',()=>document.body.classList.toggle('light'));
$('#font').addEventListener('click',()=>document.body.classList.toggle('bigfont'));
$('#hamb').addEventListener('click',()=>$('#navlinks').classList.toggle('open'));
$$('#navlinks a').forEach(a=>a.addEventListener('click',()=>$('#navlinks').classList.remove('open')));
$('#search').addEventListener('input',e=>{let q=e.target.value.trim().toLowerCase(),n=0;$$('.topic').forEach(c=>{let show=(c.innerText+' '+c.dataset.key).toLowerCase().includes(q);c.style.display=show?'flex':'none';if(show)n++});$('#noResults').hidden=n>0});
window.addEventListener('scroll',()=>{let max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(max>0?scrollY/max*100:0)+'%'});
