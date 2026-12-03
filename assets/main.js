(function(){
var BP=900;
var toggle=document.querySelector('.hamburger');var menu=document.getElementById('mobmenu');
function setMenu(open){if(!menu)return;menu.classList.toggle('open',open);if(toggle)toggle.setAttribute('aria-expanded',open?'true':'false');document.documentElement.style.overflow=open?'hidden':'';}
if(toggle)toggle.addEventListener('click',function(){setMenu(!menu.classList.contains('open'));});
if(menu){var cl=menu.querySelector('.mm-close');if(cl)cl.addEventListener('click',function(){setMenu(false);});menu.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false);});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);document.querySelectorAll('.has-drop.open').forEach(function(d){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false');});}});
document.querySelectorAll('.has-drop>button').forEach(function(b){b.addEventListener('click',function(){var p=b.parentNode;var o=!p.classList.contains('open');document.querySelectorAll('.has-drop.open').forEach(function(d){d.classList.remove('open');});p.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('click',function(e){if(!e.target.closest('.has-drop')){document.querySelectorAll('.has-drop.open').forEach(function(d){d.classList.remove('open');});}});
if(window.matchMedia){window.matchMedia('(min-width:'+(BP+1)+'px)').addEventListener('change',function(m){if(m.matches)setMenu(false);});}
})();
