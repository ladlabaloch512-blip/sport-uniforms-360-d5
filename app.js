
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
