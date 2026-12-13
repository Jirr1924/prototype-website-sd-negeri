// SD Negeri Cahaya Ilmu — prototype scripts (dipisah dari index.html)
// Menu mobile
var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
burger.addEventListener('click',function(){
  var open=menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Tutup menu':'Buka menu');
});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
  menu.classList.remove('open');burger.setAttribute('aria-expanded','false');
});});

// Tabs fase pembelajaran
document.querySelectorAll('.tab').forEach(function(tab){
  tab.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(t){t.setAttribute('aria-selected','false')});
    document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('active')});
    tab.setAttribute('aria-selected','true');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});

// Lightbox galeri
var lb=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
document.querySelectorAll('.gallery button').forEach(function(btn){
  btn.addEventListener('click',function(){
    var img=btn.querySelector('img');
    lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=btn.dataset.caption||'';
    lb.classList.add('open');
  });
});
function closeLb(){lb.classList.remove('open');lbImg.removeAttribute('src');}
document.getElementById('lbClose').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb();});

// Toast untuk nomor dummy
var toast=document.getElementById('toast'),toastTimer;
document.querySelectorAll('[data-wa]').forEach(function(b){
  b.addEventListener('click',function(){
    toast.textContent='Nomor WhatsApp masih dummy — nanti diganti nomor asli sekolah.';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toast.classList.remove('show')},3200);
  });
});
