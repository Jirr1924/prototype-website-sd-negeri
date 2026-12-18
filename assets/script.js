// SD Negeri 1 Sakra — scripts (dipisah dari index.html)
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
document.querySelectorAll('.gallery button, .dok-photo').forEach(function(btn){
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

// Direktori guru & staf: cari + saring
var staffSearch=document.getElementById('staffSearch'),
    staffCount=document.getElementById('staffCount'),
    staffEmpty=document.getElementById('staffEmpty'),
    staffPeople=Array.prototype.slice.call(document.querySelectorAll('[data-group]')),
    staffGroups=Array.prototype.slice.call(document.querySelectorAll('[data-group-wrap]')),
    staffFilter='semua';
function applyStaffFilter(){
  var q=(staffSearch.value||'').trim().toLowerCase(),shown=0;
  staffPeople.forEach(function(person){
    var matchFilter=staffFilter==='semua'||person.dataset.group===staffFilter;
    var matchSearch=!q||(person.dataset.search||'').indexOf(q)>-1;
    var visible=matchFilter&&matchSearch;
    person.hidden=!visible;
    if(visible)shown++;
  });
  staffGroups.forEach(function(group){
    var anyVisible=staffPeople.some(function(person){
      return person.dataset.group===group.dataset.groupWrap&&!person.hidden;
    });
    group.hidden=!anyVisible;
  });
  staffCount.textContent='Menampilkan '+shown+' dari '+staffPeople.length+' orang';
  staffEmpty.hidden=shown>0;
}
document.querySelectorAll('.filter-chip:not(.dok-chip)').forEach(function(chip){
  chip.addEventListener('click',function(){
    document.querySelectorAll('.filter-chip:not(.dok-chip)').forEach(function(c){c.setAttribute('aria-pressed','false')});
    chip.setAttribute('aria-pressed','true');
    staffFilter=chip.dataset.filter;
    applyStaffFilter();
  });
});
staffSearch.addEventListener('input',applyStaffFilter);


// Halaman Dokumentasi Kegiatan (tampilan terpisah via #dokumentasi)
// Klik tautan ditangani langsung di sini, tidak hanya mengandalkan
// event hashchange — di dalam webview/iframe aplikasi, klik anchor
// #dokumentasi bisa tidak memicu hashchange sehingga halaman tidak berpindah.
var pageHome=document.getElementById('pageHome'),pageDok=document.getElementById('dokumentasi');
function showDok(){
  pageDok.hidden=false;
  pageHome.hidden=true;
  document.title='Dokumentasi Kegiatan — SD Negeri 1 Sakra';
  // Lompat seketika ke atas (tanpa smooth) agar terasa benar-benar berpindah halaman
  try{window.scrollTo({top:0,left:0,behavior:'instant'});}
  catch(e){window.scrollTo(0,0);}
}
function showHome(){
  pageDok.hidden=true;
  pageHome.hidden=false;
  document.title='SD Negeri 1 Sakra — Lombok Timur, NTB';
}
function setHash(hash){
  try{history.pushState(null,'',hash);}
  catch(e){try{location.hash=hash;}catch(e2){}}
}
function routePage(){
  if(location.hash==='#dokumentasi'){showDok();}
  else{
    showHome();
    if(location.hash&&location.hash.length>1){
      var target=document.querySelector(location.hash);
      if(target)setTimeout(function(){target.scrollIntoView();},0);
    }
  }
}
document.addEventListener('click',function(e){
  var a=(e.target&&e.target.closest)?e.target.closest('a[href^="#"]'):null;
  if(!a)return;
  var hash=a.getAttribute('href');
  if(hash==='#dokumentasi'){
    e.preventDefault();
    showDok();
    setHash(hash);
  }else if(hash&&hash.length>1){
    var target=document.querySelector(hash);
    if(target){
      e.preventDefault();
      showHome();
      setHash(hash);
      setTimeout(function(){target.scrollIntoView();},0);
    }
  }
});
window.addEventListener('hashchange',routePage);
window.addEventListener('popstate',routePage);
routePage();

// Saringan kategori dokumentasi
var dokCards=Array.prototype.slice.call(document.querySelectorAll('.dok-card')),
    dokCount=document.getElementById('dokCount'),dokEmpty=document.getElementById('dokEmpty');
document.querySelectorAll('.dok-chip').forEach(function(chip){
  chip.addEventListener('click',function(){
    document.querySelectorAll('.dok-chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
    chip.setAttribute('aria-pressed','true');
    var f=chip.dataset.dokFilter,shown=0;
    dokCards.forEach(function(card){
      var visible=f==='semua'||card.dataset.cat===f;
      card.hidden=!visible;
      if(visible)shown++;
    });
    dokCount.textContent='Menampilkan '+shown+' foto dokumentasi';
    dokEmpty.hidden=shown>0;
  });
});
