
document.querySelectorAll('[data-menu-btn]').forEach(function(b){
  b.addEventListener('click',function(){
    var t=document.querySelector(b.getAttribute('data-menu-btn'));
    var open=t.classList.toggle('open');
    b.setAttribute('aria-expanded',open);
    document.body.classList.toggle('menu-open',open);
  });
});
document.querySelectorAll('.drawer a,.fsmenu a').forEach(function(a){
  a.addEventListener('click',function(){
    document.querySelectorAll('.drawer.open,.fsmenu.open').forEach(function(d){d.classList.remove('open')});
    document.body.classList.remove('menu-open');
  });
});
document.querySelectorAll('[data-quote-form]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f);
    var msg='Hello Sport Uniforms 360, I would like a quote. Sport: '+(d.get('sport')||'')+'. What we need: '+(d.get('need')||'')+'. Team colours: '+(d.get('colours')||'')+'. '+(d.get('notes')||'');
    window.open('https://wa.me/14067438678?text='+encodeURIComponent(msg),'_blank');
  });
});
/* Measured-height animation for FAQ + expanding details, both directions.
   JS-off fallback: native <details> toggling still works untouched. */
document.querySelectorAll('details[data-hanim]').forEach(function(det){
  var summary=det.querySelector('summary');
  var body=det.querySelector('.faq-body,.det');
  if(!summary||!body){return;}
  var busy=false;
  function cleanup(){
    body.style.height='';body.style.transition='';body.style.overflow='';busy=false;
  }
  summary.addEventListener('click',function(e){
    e.preventDefault();
    if(busy){return;}
    busy=true;
    if(!det.open){
      det.open=true;
      body.style.overflow='hidden';
      body.style.height='0px';
      var target=body.scrollHeight;
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          body.style.transition='height .34s ease';
          body.style.height=target+'px';
        });
      });
      setTimeout(cleanup,380);
    }else{
      body.style.overflow='hidden';
      body.style.height=body.scrollHeight+'px';
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          body.style.transition='height .34s ease';
          body.style.height='0px';
        });
      });
      setTimeout(function(){det.open=false;cleanup();},380);
    }
  });
});
