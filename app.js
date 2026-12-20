(function(){
  'use strict';
  var V = window.DATA.videos, S = window.DATA.sections;
  var SECNAME = {}; S.forEach(function(s){ SECNAME[s.k] = s.n; });
  var BYSEC = {};
  S.forEach(function(s){ BYSEC[s.k] = V.filter(function(v){ return v.s === s.k; }); });

  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.5-4.6-7.5-9.4A4.3 4.3 0 0 1 12 8.3a4.3 4.3 0 0 1 7.5 2.6c0 4.8-7.5 9.4-7.5 9.4Z"/></svg>';
  var ICON = {
    quran:'<path d="M12 6.6C10 4.9 7.4 4.3 4.5 4.5v13c2.9-.2 5.5.4 7.5 2.1 2-1.7 4.6-2.3 7.5-2.1v-13C16.6 4.3 14 4.9 12 6.6Z"/><path d="M12 6.6v13"/>',
    dua:'<path d="M12 20.4s-6.9-4.3-6.9-8.6A3.9 3.9 0 0 1 12 9.2a3.9 3.9 0 0 1 6.9 2.6c0 4.3-6.9 8.6-6.9 8.6Z"/><path d="M12 3.1v2.3"/><path d="M7.9 4.2l1 1.7"/><path d="M16.1 4.2l-1 1.7"/>',
    hadith:'<path d="M4.6 6.4h14.8v9.2h-7.9l-4 3v-3H4.6z"/><path d="M8.4 10h7.2M8.4 12.6h4.6"/>',
    sira:'<path d="M12 3.4c1.7 1.7 2.5 3.1 2.5 4.5h-5c0-1.4.8-2.8 2.5-4.5Z"/><path d="M6.2 20v-7.4h11.6V20"/><path d="M4 20h16"/><path d="M12 16.4v-3.8"/>',
    prophets:'<path d="M15.2 4.2a8 8 0 1 0 0 15.6 6.4 6.4 0 0 1 0-15.6Z"/><path d="M18.6 8.2l.7 1.6 1.7.2-1.3 1.2.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.2 1.7-.2z"/>',
    tafsir:'<path d="M5 5.2h6.4v13.6H5z"/><path d="M11.4 5.2H16"/><circle cx="16.4" cy="13.6" r="3.2"/><path d="M18.8 16l2 2"/>',
    asma:'<path d="M12 3.4l2.3 3.6 4.2-1.2-1.2 4.2 3.6 2.3-3.6 2.3 1.2 4.2-4.2-1.2L12 20.9l-2.3-3.6-4.2 1.2 1.2-4.2L3.1 12l3.6-2.3-1.2-4.2 4.2 1.2z"/>',
    adhkar:'<path d="M3.6 17.5h16.8"/><path d="M6.6 17.5a5.4 5.4 0 0 1 10.8 0"/><path d="M12 4.2v3.2"/><path d="M5.4 7.6l2.2 2.2"/><path d="M18.6 7.6l-2.2 2.2"/>',
    sahaba:'<path d="M12 3.6l7 2.4v6c0 4.2-3 7.1-7 8.6-4-1.5-7-4.4-7-8.6v-6z"/><path d="M9.2 12l2 2 3.6-3.8"/>',
    qasas:'<path d="M6.6 4.6h11.2v12.6h-8.1l-3.1 2.6z"/><path d="M9.4 8.6h5.6M9.4 11.4h4"/>',
    salah:'<path d="M12 3.8c3 4.1 5.1 6.3 5.1 9.1a5.1 5.1 0 0 1-10.2 0c0-2.8 2.1-5 5.1-9.1Z"/><path d="M9.6 13.6c.2 1.4 1.2 2.2 2.4 2.2"/>',
    khutba:'<path d="M6.2 20V8.6h11.6V20"/><path d="M4 20h16"/><path d="M9.2 12h5.6M9.2 15.6h5.6"/>'
  };
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n){ return String(n).replace(/[0-9]/g, function(d){ return AR[+d]; }); }
  function fmt(sec){ var m=Math.floor(sec/60), s=sec%60; return m+':'+(s<10?'0':'')+s; }

  var EH = '<svg class="eh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.5-4.6-7.5-9.4A4.3 4.3 0 0 1 12 8.3a4.3 4.3 0 0 1 7.5 2.6c0 4.8-7.5 9.4-7.5 9.4Z"/></svg>';
  var MOON = '<svg class="eh" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.6 3.9a8.4 8.4 0 1 0 0 16.2 6.7 6.7 0 0 1 0-16.2Z"/></svg>';
  function rich(s){
    return esc(s).replace(/\u{1F90D}|\u{1F932}|\u2764\uFE0F?/gu, EH).replace(/\u{1F319}/gu, MOON);
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  // ---- favourites (saved on the device) ----
  var KEY='arih_fav_v1';
  var favSet = new Set();
  try{ JSON.parse(localStorage.getItem(KEY)||'[]').forEach(function(id){ favSet.add(id); }); }catch(e){}
  function saveFav(){ try{ localStorage.setItem(KEY, JSON.stringify(Array.from(favSet))); }catch(e){} }

  // ---- search normalisation ----
  function norm(s){
    return String(s)
      .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
      .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ة/g,'ه')
      .replace(/[٠-٩]/g, function(d){ return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .toLowerCase().trim();
  }
  var SEARCHIDX = V.map(function(v){ return { v:v, n: norm(v.t + ' ' + (v.c||'')) }; });

  var app = document.getElementById('app');
  var qEl = document.getElementById('q');
  var qClear = document.getElementById('qclear');
  var state = { q:'' };

  function cardHTML(v, showSect){
    var fav = favSet.has(v.i);
    var url = 'https://www.youtube.com/watch?v='+v.i;
    var tag = showSect ? '<span class="tagline">'+esc(SECNAME[v.s]||'')+'</span>' : '';
    return '<article class="card" data-id="'+v.i+'">'
      + '<a class="thumb" href="'+url+'" target="_blank" rel="noopener">'
      + '<img loading="lazy" decoding="async" src="https://i.ytimg.com/vi/'+v.i+'/mqdefault.jpg" alt="">'
      + (v.d ? '<span class="dur">'+fmt(v.d)+'</span>' : '')
      + '</a>'
      + '<div class="meta">'
      + '<a class="ttl" href="'+url+'" target="_blank" rel="noopener">'+rich(v.t)+'</a>'
      + tag
      + (v.c ? '<p class="cap">'+rich(v.c)+'</p>' : '')
      + '<div class="row">'
      + (v.c && v.c.length > 110 ? '<button class="more" type="button" data-more>المزيد</button>' : '')
      + '<button class="heart'+(fav?' on':'')+'" type="button" data-fav aria-label="المفضلة" aria-pressed="'+fav+'">'+HEART+'</button>'
      + '</div></div></article>';
  }
  function listHTML(arr, showSect){
    if(!arr.length) return emptyHTML();
    return '<div class="list">'+arr.map(function(v){ return cardHTML(v, showSect); }).join('')+'</div>';
  }
  function emptyHTML(msg){
    return '<div class="empty"><svg viewBox="0 0 24 24"><path d="M12 20.3s-7.5-4.6-7.5-9.4A4.3 4.3 0 0 1 12 8.3a4.3 4.3 0 0 1 7.5 2.6c0 4.8-7.5 9.4-7.5 9.4Z"/></svg>'
      + '<div>'+(msg||'مفيش حاجة هنا لسه.')+'</div></div>';
  }

  function viewHome(){
    var total = V.length;
    var html = '<section class="hero"><h1>أهلًا بيك</h1><p>'+ar(total)+' فيديو من قناة أرح قلبك — اختار قسم وابدأ.</p></section><div class="grid">';
    S.forEach(function(s){
      var n = BYSEC[s.k].length;
      html += '<a class="sect" href="#/s/'+s.k+'">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON[s.k]||ICON.quran)+'</svg>'
        + '<span class="nm">'+esc(s.n)+'</span>'
        + '<span class="ct">'+ar(n)+' فيديو</span></a>';
    });
    html += '</div>';
    app.innerHTML = html;
  }
  function viewSection(k){
    var arr = BYSEC[k]||[];
    if(!arr.length){ app.innerHTML = emptyHTML(); return; }
    app.innerHTML = '<div class="shead">'
      + '<a class="back" href="#/" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></a>'
      + '<div><h2>'+esc(SECNAME[k])+'</h2><div class="ct">'+ar(arr.length)+' فيديو</div></div></div>'
      + listHTML(arr, false);
    window.scrollTo(0,0);
  }
  function viewFav(){
    var arr = V.filter(function(v){ return favSet.has(v.i); });
    app.innerHTML = '<div class="shead"><a class="back" href="#/" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></a>'
      + '<div><h2>المفضلة</h2><div class="ct">'+ar(arr.length)+' فيديو محفوظ</div></div></div>'
      + (arr.length ? listHTML(arr, true) : emptyHTML('لسه مفيش فيديوهات في المفضلة. دوس على القلب جنب أي فيديو وهيتحفظ هنا.'));
  }
  function viewAbout(){
    app.innerHTML = '<div class="about">'
      + '<img src="icon-512.png" alt="أرح قلبك">'
      + '<h2>أرح قلبك</h2>'
      + '<div class="abox"><h3>إيه هو التطبيق؟</h3><p>تطبيق بيجمع كل اللي بينزل على قناة «أرح قلبك» على يوتيوب، مقسّم أقسام: قرآن، أدعية، أحاديث، السيرة النبوية، قصص الأنبياء، تفسير، وغيرها. تختار القسم، تشوف الفيديوهات بصورها وكابشنها، وتدوس تفتح الفيديو على يوتيوب.</p></div>'
      + '<div class="abox"><h3>مجاني بالكامل</h3><p>التطبيق مجاني، مفيش فيه إعلانات ولا اشتراك ولا تسجيل. المفضلة بتتحفظ على تليفونك انت بس.</p></div>'
      + '<div class="links">'
      + '<a href="https://www.youtube.com/@arihqalbak_official" target="_blank" rel="noopener">قناة أرح قلبك على يوتيوب <span>↗</span></a>'
      + '<a href="https://www.facebook.com/share/18ZBAasryh/" target="_blank" rel="noopener">صفحة أرح قلبك على فيسبوك <span>↗</span></a>'
      + '</div>'
      + '<p class="foot">كل الفيديوهات من قناة أرح قلبك على يوتيوب.<br>الإصدار ١٫١</p>'
      + '</div>';
    window.scrollTo(0,0);
  }
  function viewSearch(q){
    var n = norm(q);
    var hits = SEARCHIDX.filter(function(x){ return x.n.indexOf(n) !== -1; }).map(function(x){ return x.v; });
    app.innerHTML = '<div class="shead"><div><h2>بحث: '+esc(q)+'</h2><div class="ct">'+ar(hits.length)+' نتيجة</div></div></div>'
      + (hits.length ? listHTML(hits, true) : emptyHTML('مفيش نتائج بالكلمة دي. جرّب كلمة تانية.'));
    window.scrollTo(0,0);
  }

  function route(){
    var h = location.hash.replace(/^#\/?/, '');
    if(h.indexOf('q/') === 0){
      var term = decodeURIComponent(h.slice(2));
      qEl.value = term; qClear.hidden = !term; state.q = term;
      viewSearch(term); return;
    }
    if(state.q){ state.q = ''; qEl.value = ''; qClear.hidden = true; }
    if(!h){ viewHome(); return; }
    if(h.indexOf('s/') === 0){ viewSection(h.slice(2)); return; }
    if(h === 'fav'){ viewFav(); return; }
    if(h === 'about'){ viewAbout(); return; }
    viewHome();
  }
  window.addEventListener('hashchange', route);

  // interactions
  app.addEventListener('click', function(e){
    var more = e.target.closest('[data-more]');
    if(more){
      var card = more.closest('.card');
      card.classList.toggle('open');
      more.textContent = card.classList.contains('open') ? 'أقل' : 'المزيد';
      e.preventDefault(); return;
    }
    var favBtn = e.target.closest('[data-fav]');
    if(favBtn){
      var id = favBtn.closest('.card').getAttribute('data-id');
      if(favSet.has(id)){ favSet.delete(id); favBtn.classList.remove('on'); favBtn.setAttribute('aria-pressed','false'); }
      else { favSet.add(id); favBtn.classList.add('on'); favBtn.setAttribute('aria-pressed','true'); }
      saveFav();
      if(location.hash === '#/fav'){ viewFav(); }
      e.preventDefault(); return;
    }
  });

  var t;
  qEl.addEventListener('input', function(){
    clearTimeout(t);
    var val = qEl.value.trim();
    qClear.hidden = !val;
    t = setTimeout(function(){
      state.q = val;
      if(val) viewSearch(val); else route();
    }, 110);
  });
  qClear.addEventListener('click', function(){
    qEl.value=''; state.q=''; qClear.hidden=true; route();
  });

  // install prompt
  var deferred = null, bar = document.getElementById('installbar');
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); deferred = e;
    if(!window.matchMedia('(display-mode: standalone)').matches) bar.hidden = false;
  });
  document.getElementById('installbtn').addEventListener('click', function(){
    if(!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function(){ bar.hidden = true; deferred = null; });
  });
  window.addEventListener('appinstalled', function(){ bar.hidden = true; });

  // service worker
  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }

  route();
})();
