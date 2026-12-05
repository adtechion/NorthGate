(function(){
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  var panels=[].slice.call(document.querySelectorAll('[role=tabpanel]'));
  function show(id,focus,push){
    var found=false;
    tabs.forEach(function(t){
      var on=t.getAttribute('aria-controls')===id;
      if(on)found=true;
      t.setAttribute('aria-selected',on);
      t.tabIndex=on?0:-1;
      if(on){t.scrollIntoView({block:'nearest',inline:'center'});if(focus)t.focus();}
    });
    if(!found)return show('home',false,false);
    panels.forEach(function(p){p.classList.toggle('active',p.id===id)});
    if(push){try{history.replaceState(null,'','#'+id)}catch(e){}}
    var top=document.querySelector('.tabs').offsetTop;
    if(window.scrollY>top)window.scrollTo({top:top,behavior:'auto'});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(t.getAttribute('aria-controls'),false,true)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=tabs.length-1;
      if(n!==null){e.preventDefault();show(tabs[n].getAttribute('aria-controls'),true,true)}
    });
  });
  window.addEventListener('hashchange',function(){show(location.hash.slice(1)||'home',false,false)});
  show(location.hash.slice(1)||'home',false,false);
  document.getElementById('yr').textContent=new Date().getFullYear();
})();