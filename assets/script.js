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
document.querySelectorAll('.filter-chip').forEach(function(chip){
  chip.addEventListener('click',function(){
    document.querySelectorAll('.filter-chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
    chip.setAttribute('aria-pressed','true');
    staffFilter=chip.dataset.filter;
    applyStaffFilter();
  });
});
staffSearch.addEventListener('input',applyStaffFilter);

