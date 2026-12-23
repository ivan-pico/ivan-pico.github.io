/* Google Analytics solo con consentimiento, y aviso de cookies discreto. */
(function(){
  var ID='G-Z20NY9303X',KEY='cookies';
  var TXT={
    es:{msg:'Uso cookies de analítica para saber qué se visita.',ok:'Aceptar',no:'Rechazar'},
    en:{msg:'I use analytics cookies to see what gets visited.',ok:'Accept',no:'Decline'}
  };
  function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function load(){
    if(window.gtag)return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments);};
    gtag('js',new Date());gtag('config',ID);
    var s=document.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(s);
  }
  function lang(){return get('lang')==='en'?'en':'es';}
  var bar;
  function text(){
    if(!bar)return;var t=TXT[lang()];
    bar.querySelector('span').textContent=t.msg;
    bar.querySelector('.ck-ok').textContent=t.ok;
    bar.querySelector('.ck-no').textContent=t.no;
  }
  function show(){
    if(bar)return;
    bar=document.createElement('div');bar.className='cookie-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Cookies');
    bar.innerHTML='<span></span><button type="button" class="ck-no"></button><button type="button" class="ck-ok"></button>';
    text();document.body.appendChild(bar);
    bar.querySelector('.ck-ok').addEventListener('click',function(){set(KEY,'yes');hide();load();});
    bar.querySelector('.ck-no').addEventListener('click',function(){set(KEY,'no');hide();});
  }
  function hide(){if(bar){bar.remove();bar=null;}}
  var st=document.createElement('style');
  st.textContent='.cookie-bar{position:fixed;left:12px;bottom:12px;z-index:50;max-width:340px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;background:#fff;color:#333;border:1px solid #ddd;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.08);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'+
    '.cookie-bar span{flex:1 1 100%}.cookie-bar button{border:1px solid #ccc;background:#fff;color:#333;border-radius:6px;padding:4px 10px;font:inherit;cursor:pointer}'+
    '.cookie-bar .ck-ok{background:#111;border-color:#111;color:#fff}.cookie-link{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}';
  document.head.appendChild(st);
  var c=get(KEY);
  if(c==='yes')load();else if(c!=='no')show();
  document.querySelectorAll('.language-selector').forEach(function(s){s.addEventListener('change',function(){setTimeout(text,0);});});
  document.querySelectorAll('.cookie-link').forEach(function(a){a.addEventListener('click',function(){show();});});
})();
