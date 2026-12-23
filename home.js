(function(){
  var T={es:document.title,en:'Ivan Picó | Technical Project Manager'};
  var meta=document.querySelector('meta[name="description"]'),D={es:meta.content,en:'Ivan Picó - Technical Project Manager leveraging AI-driven automation to streamline PM tasks, increase productivity, and design AI-powered workflows.'};
  var maps=[['data-en',null],['data-en-alt','alt'],['data-en-label','aria-label']];
  maps.forEach(function(m){document.querySelectorAll('['+m[0]+']').forEach(function(e){e._es=m[1]?e.getAttribute(m[1]):e.textContent;});});
  function setLang(l){
    document.documentElement.lang=l;document.title=T[l];meta.content=D[l];
    maps.forEach(function(m){document.querySelectorAll('['+m[0]+']').forEach(function(e){var v=l==='en'?e.getAttribute(m[0]):e._es;if(m[1])e.setAttribute(m[1],v);else e.textContent=v;});});
  }
  var saved='es';try{saved=localStorage.getItem('lang')==='en'?'en':'es';}catch(e){}
  document.querySelectorAll('.language-selector').forEach(function(s){s.value=saved;s.addEventListener('change',function(){setLang(s.value);document.querySelectorAll('.language-selector').forEach(function(o){o.value=s.value;});try{localStorage.setItem('lang',s.value);}catch(e){}});});
  if(saved==='en')setLang('en');
  var b=document.querySelector('.menu-btn'),n=document.getElementById('menu');
  if(b){
    var close=function(){n.classList.remove('open');b.setAttribute('aria-expanded','false');};
    b.addEventListener('click',function(){b.setAttribute('aria-expanded',String(n.classList.toggle('open')));});
    n.addEventListener('click',function(e){if(e.target.closest('a'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){close();b.focus();}});
  }
})();

(function(){
  var dlg=document.querySelector('.lightbox');
  if(!dlg||!dlg.showModal)return;
  var img=dlg.appendChild(document.createElement('img'));img.alt='';
  document.querySelectorAll('.shot-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.querySelector('img');
      img.src=b.getAttribute('data-full');img.alt=t.alt;
      dlg.showModal();
    });
  });
  dlg.addEventListener('click',function(e){if(e.target!==img)dlg.close();});
  dlg.addEventListener('close',function(){img.removeAttribute('src');});
})();

(function(){
  var w=document.querySelector('.info-wrap');
  if(!w)return;
  var b=w.querySelector('.info-btn');
  b.addEventListener('click',function(e){e.stopPropagation();b.setAttribute('aria-expanded',String(w.classList.toggle('open')));});
  document.addEventListener('click',function(){w.classList.remove('open');b.setAttribute('aria-expanded','false');});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){w.classList.remove('open');b.setAttribute('aria-expanded','false');}});
})();
