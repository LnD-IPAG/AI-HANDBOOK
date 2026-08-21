/* ============================================================
   AI HANDBOOK IPAG — LOGIC (không cần sửa để cập nhật nội dung)
   Nội dung nằm ở content/content.js
   ============================================================ */
(function () {
  var L = window.LIBRARY || {};
  var IC = {
    download: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
    copy:     '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    eye:      '<svg class="ic" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    ext:      '<svg class="ic" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    chev:     '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'
  };
  function actIcon(t){ return t==='download'?IC.download : t==='copy'?IC.copy : IC.eye; }
  function esc(s){ return (s==null?'':String(s)); }
  function enc(s){ return encodeURIComponent(s==null?'':String(s)); }

  /* ---------- FOUNDATION ---------- */
  function renderFoundation(){
    var f = L.foundation; if(!f) return;
    document.getElementById('foundation-intro').innerHTML = f.intro;
    var g = document.getElementById('foundation-grid'); g.innerHTML = '';
    f.layers.forEach(function(ly){
      var tools = ly.tools.map(function(t){
        return '<div class="layer-tool-row"><span class="tname">'+esc(t.name)+'</span><span class="tpath">'+esc(t.path)+'</span></div>';
      }).join('');
      g.insertAdjacentHTML('beforeend',
        '<div class="layer-box">'+
          '<div class="layer-head"><span class="layer-num">'+ly.n+'</span><h4>'+esc(ly.title)+'</h4><span class="layer-tag">'+esc(ly.tag)+'</span></div>'+
          '<div class="layer-why">'+ly.why+'</div>'+
          '<div class="layer-figure"><img src="'+esc(ly.img)+'" alt="'+esc(ly.title)+'" loading="lazy"></div>'+
          '<div class="layer-tools"><div class="tt-hd">Chỗ cài trên từng tool</div>'+tools+'</div>'+
        '</div>');
    });
    document.getElementById('foundation-note').innerHTML = f.note;
  }

  /* ---------- TEMPLATE: category accordion + item accordion (tên + ">" mở chi tiết) ---------- */
  function renderTemplate(){
    var t = L.template; if(!t) return;
    document.getElementById('template-intro').innerHTML = t.intro;
    var wrap = document.getElementById('template-cats'); wrap.innerHTML = '';
    t.categories.forEach(function(cat){
      var items = cat.items.map(function(it){
        var acts = it.actions.map(function(a){
          if(a.type==='copy')    return '<button class="btn btn-primary" data-copy="'+enc(it.body||'')+'">'+IC.copy+esc(a.label)+'</button>';
          if(a.type==='preview') return '<button class="btn btn-ghost" data-preview="1" data-title="'+enc(it.title)+'" data-body="'+enc(it.body||'')+'">'+IC.eye+esc(a.label)+'</button>';
          var dl = a.href ? ' href="'+esc(a.href)+'" download' : ' href="#"';
          return '<a class="btn btn-primary"'+dl+'>'+IC.download+esc(a.label)+'</a>';
        }).join('');
        return '<div class="tpl-item">'+
            '<div class="tpl-item-head js-item-toggle">'+IC.chev+'<h4>'+esc(it.title)+'</h4><span class="code">'+esc(it.code)+'</span></div>'+
            '<div class="tpl-item-body">'+
              '<div class="tpl-purpose">'+esc(it.purpose)+'</div>'+
              '<div class="tpl-when"><b>Khi nào dùng:</b> '+esc(it.when)+'</div>'+
              '<div class="tpl-actions">'+acts+'</div>'+
            '</div></div>';
      }).join('');
      wrap.insertAdjacentHTML('beforeend',
        '<div class="tpl-cat'+(cat.open?' open':'')+'">'+
          '<div class="tpl-cat-head js-cat-toggle">'+IC.chev+'<span class="cat-name">'+esc(cat.name)+'</span><span class="cat-count">'+cat.items.length+' mục</span></div>'+
          '<div class="tpl-cat-body"><div class="tpl-cat-sub">'+esc(cat.sub)+'</div>'+items+'</div>'+
        '</div>');
    });
    document.getElementById('template-note').innerHTML = t.note;
  }

  /* ---------- WORKFLOW ---------- */
  function renderWorkflow(){
    document.getElementById('workflow-intro').innerHTML = L.workflowsIntro || '';
    var sw = document.getElementById('wf-switch'); sw.innerHTML='';
    var box = document.getElementById('wf-box'); box.innerHTML='';
    (L.workflows||[]).forEach(function(w, i){
      sw.insertAdjacentHTML('beforeend','<button class="wf-btn'+(i===0?' active':'')+'" data-wf="'+w.id+'">'+esc(w.tab)+'</button>');
      var steps = w.steps.map(function(s, idx){
        var connector = idx>0 ? '<div class="connector"></div>' : '';
        return connector+
          '<div class="stage"><div class="stage-n">'+s.n+'</div><div class="stage-body">'+
            '<h4>'+esc(s.title)+'</h4><div class="desc">'+esc(s.desc)+'</div>'+
            '<div class="stage-meta">'+
              '<span class="chip chip-skill"><span class="k">skill</span> '+s.skill+'</span>'+
              '<span class="chip chip-ai"><span class="k">ai</span> '+esc(s.ai)+'</span>'+
              '<span class="chip chip-out"><span class="k">output</span> '+esc(s.output)+'</span>'+
            '</div></div></div>';
      }).join('');
      box.insertAdjacentHTML('beforeend',
        '<div class="wf'+(i===0?' active':'')+'" id="'+w.id+'">'+
          '<div class="wf-title">'+esc(w.title)+'</div><div class="wf-sub">'+w.sub+'</div>'+
          '<div class="wf-flow">'+steps+'</div>'+
          '<div class="wf-note">'+w.note+'</div>'+
        '</div>');
    });
  }

  /* ---------- RESOURCES ---------- */
  function renderResources(){
    var r = L.resources; if(!r) return;
    document.getElementById('resources-intro').innerHTML = r.intro;
    var wrap = document.getElementById('resources-list'); wrap.innerHTML='';
    r.items.forEach(function(it){
      var access = it.url
        ? '<a class="res-access" href="'+esc(it.url)+'" target="_blank" rel="noopener">'+IC.ext+'Truy cập tại đây</a>'
        : '<span class="res-access disabled">'+IC.ext+'Chưa có link</span>';
      wrap.insertAdjacentHTML('beforeend',
        '<div class="res-card"><div class="res-level"><span class="lvl '+esc(it.lvlClass)+'">'+esc(it.level)+'</span></div>'+
        '<div class="res-body"><h4>'+esc(it.title)+'</h4><div class="chan">'+esc(it.chan)+'</div>'+
        '<p>'+esc(it.desc)+'</p><div class="goal"><b>Mục tiêu:</b> '+esc(it.goal)+'</div>'+access+'</div></div>');
    });
    document.getElementById('resources-note').innerHTML = r.note;
  }

  /* ---------- ROUTER ---------- */
  var titles = {home:'Trang chủ',mindset:'Mindset AI cốt lõi',foundation:'Nền tảng vận hành',template:'Kho Template',workflow:'Workflow',security:'Bảo mật dữ liệu',aiclinic:'AI Clinic',resources:'Tài nguyên'};
  function go(v){
    document.querySelectorAll('.view').forEach(function(s){s.classList.remove('active');});
    var el = document.getElementById('v-'+v); if(el) el.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(function(i){ i.classList.toggle('active', i.getAttribute('data-view')===v); });
    var t = document.getElementById('tbTitle'); if(t) t.textContent = titles[v]||'';
    var srch = document.getElementById('tbSearch');
    if(srch){
      var inp = srch.querySelector('input');
      if(v==='template'){ srch.style.display=''; if(inp) inp.value=''; renderTemplate(); }
      else { srch.style.display='none'; if(inp) inp.value=''; }
    }
    if(window.innerWidth<=720) document.getElementById('app').classList.remove('mobile-open');
    window.scrollTo(0,0);
  }

  /* ---------- SEARCH (chỉ trong Kho Template) ---------- */
  function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d'); }
  function applyFilter(q){
    if(!q){ renderTemplate(); return; }
    document.querySelectorAll('#template-cats .tpl-cat').forEach(function(cat){
      var any=false;
      cat.querySelectorAll('.tpl-item').forEach(function(it){
        var txt=norm(it.querySelector('h4').textContent+' '+it.querySelector('.code').textContent);
        var m=txt.indexOf(q)>-1; it.style.display=m?'':'none'; if(m) any=true;
      });
      cat.style.display=any?'':'none';
      cat.classList.toggle('open', any);
    });
  }
  function setupSearch(){
    var srch=document.getElementById('tbSearch'); if(!srch) return;
    var inp=srch.querySelector('input'); if(!inp) return;
    inp.addEventListener('input', function(){ applyFilter(norm(this.value.trim())); });
  }

  /* ---------- MENU TOGGLE ---------- */
  function setupMenu(){
    var app = document.getElementById('app');
    var burger = document.getElementById('burger');
    var backdrop = document.getElementById('backdrop');
    burger.addEventListener('click', function(){
      if(window.innerWidth<=720){ app.classList.toggle('mobile-open'); }
      else { app.classList.toggle('collapsed'); }
    });
    if(backdrop) backdrop.addEventListener('click', function(){ app.classList.remove('mobile-open'); });
  }

  /* ---------- MODAL ---------- */
  function openModal(title, body){
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPre').textContent = body;
    document.getElementById('modalCopy').setAttribute('data-copy', encodeURIComponent(body));
    document.getElementById('modal').classList.add('open');
  }
  function closeModal(){ document.getElementById('modal').classList.remove('open'); }

  function doCopy(btn){
    var txt = decodeURIComponent(btn.getAttribute('data-copy')||'');
    var done = function(){ var o=btn.innerHTML; btn.textContent='✓ Đã chép'; setTimeout(function(){btn.innerHTML=o;},1300); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done, function(){fallbackCopy(txt);done();}); }
    else { fallbackCopy(txt); done(); }
  }
  function fallbackCopy(txt){ var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(e){} document.body.removeChild(ta); }

  /* ---------- INTERACTIONS (delegation) ---------- */
  function setupInteractions(){
    document.addEventListener('click', function(e){
      var catH = e.target.closest('.js-cat-toggle');
      if(catH){ catH.parentElement.classList.toggle('open'); return; }
      var itH = e.target.closest('.js-item-toggle');
      if(itH){ itH.parentElement.classList.toggle('open'); return; }
      var wfBtn = e.target.closest('.wf-btn');
      if(wfBtn){
        document.querySelectorAll('.wf-btn').forEach(function(x){x.classList.remove('active');});
        document.querySelectorAll('.wf').forEach(function(x){x.classList.remove('active');});
        wfBtn.classList.add('active');
        var w=document.getElementById(wfBtn.getAttribute('data-wf')); if(w) w.classList.add('active');
        return;
      }
      var prev = e.target.closest('[data-preview]');
      if(prev){ openModal(decodeURIComponent(prev.getAttribute('data-title')), decodeURIComponent(prev.getAttribute('data-body'))); return; }
      var copyBtn = e.target.closest('[data-copy]');
      if(copyBtn){ doCopy(copyBtn); return; }
      if(e.target.closest('.mclose') || e.target.id==='modal'){ closeModal(); return; }
      var nav = e.target.closest('[data-view]');
      if(nav){ e.preventDefault(); go(nav.getAttribute('data-view')); return; }
    });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeModal(); });
  }

  document.addEventListener('DOMContentLoaded', function(){
    renderFoundation(); renderTemplate(); renderWorkflow(); renderResources();
    setupMenu(); setupInteractions(); setupSearch();
    go('home');
  });
})();
