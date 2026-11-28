(function(){
  var S = window.SITE;
  var $ = function(id){return document.getElementById(id)};

  // ---- language: English by default, Japanese on request (the choice is remembered) ----
  var LANG = "en"; try{ if(localStorage.getItem("lang")==="ja") LANG = "ja"; }catch(e){}
  var UI = {
    en:{start:"Start",clickStart:"click to start",home:"Home",myWork:"My work",aboutMe:"About me",workWithMe:"Work with me",
      lead:"Commissions, collaborations, or just a hello \u2014 tell me what you have in mind \u2728",
      fName:"NAME",fType:"TYPE OF REQUEST",fMsg:"MESSAGE",send:"Send message",select:"Select...",all:"All",
      rights:"All artwork rights reserved by the artist.",credit:"Credits",creditBy:"Website by",creditName:"IROHA MINTO (Minato Hiro)",soon:"coming soon",empty:"No works in this category yet.",hi:"hi!",
      prev:"Previous",next:"Next",close:"Close",
      eName:"Please enter your name.",eType:"Please choose a type of request.",eMsg:"Please write your message.",
      check:"Please check the highlighted fields.",
      noEndpoint:"This form isn't connected yet. Opening your mail app so you can send it from there (your own address is added automatically). If nothing opens, please DM on X instead.",
      sending:"Sending...",thanks:"Thank you! Your message has been sent.",fail:"Sorry, something went wrong. Please try again or DM on X.",
      tipHome:"To Home",tipWork:"To My work",tipAbout:"To About me",tipContact:"To Work with me",langBtn:"\u65E5\u672C\u8A9E"},
    ja:{start:"\u30B9\u30BF\u30FC\u30C8",clickStart:"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u958B\u59CB",home:"\u30DB\u30FC\u30E0",myWork:"\u4F5C\u54C1",aboutMe:"\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB",workWithMe:"\u3054\u4F9D\u983C",
      lead:"\u30A4\u30E9\u30B9\u30C8\u306E\u3054\u4F9D\u983C\u3001\u30B3\u30E9\u30DC\u3001\u3084\u3055\u3057\u3044\u3054\u6328\u62F6\u3082\u6B53\u8FCE\u3067\u3059\u3002\u4F55\u3067\u3082\u6C17\u8EFD\u306B\u3069\u3046\u305E \u2728",
      fName:"\u304A\u540D\u524D",fType:"\u3054\u4F9D\u983C\u306E\u7A2E\u985E",fMsg:"\u30E1\u30C3\u30BB\u30FC\u30B8",send:"\u9001\u4FE1\u3059\u308B",select:"\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u2026",all:"\u3059\u3079\u3066",
      credit:"\u30AF\u30EC\u30B8\u30C3\u30C8",creditBy:"\u30B5\u30A4\u30C8\u5236\u4F5C",creditName:"\u30A4\u30ED\u30CF\u30DF\u30F3\u30C8\uFF08\u6E4A\u97F3\u30D2\u30ED\uFF09",rights:"\u4F5C\u54C1\u306E\u8457\u4F5C\u6A29\u306F\u3059\u3079\u3066\u4F5C\u8005\u306B\u5E30\u5C5E\u3057\u307E\u3059\u3002",soon:"\u8FD1\u65E5\u516C\u958B",empty:"\u3053\u306E\u30AB\u30C6\u30B4\u30EA\u306E\u4F5C\u54C1\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",hi:"\u3084\u3042\uFF01",
      prev:"\u524D\u3078",next:"\u6B21\u3078",close:"\u9589\u3058\u308B",
      eName:"\u304A\u540D\u524D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",eType:"\u3054\u4F9D\u983C\u306E\u7A2E\u985E\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",eMsg:"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      check:"\u8D64\u3044\u8868\u793A\u306E\u9805\u76EE\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      noEndpoint:"\u3053\u306E\u30D5\u30A9\u30FC\u30E0\u306F\u307E\u3060\u9001\u4FE1\u5148\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u30E1\u30FC\u30EB\u30A2\u30D7\u30EA\u3092\u958B\u304D\u307E\u3059\u306E\u3067\u3001\u305D\u3053\u304B\u3089\u9001\u4FE1\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u3042\u306A\u305F\u306E\u30A2\u30C9\u30EC\u30B9\u306F\u81EA\u52D5\u3067\u5165\u308A\u307E\u3059\uFF09\u3002\u958B\u304B\u306A\u3044\u5834\u5408\u306F\u3001X\u306EDM\u3067\u304A\u9023\u7D61\u304F\u3060\u3055\u3044\u3002",
      sending:"\u9001\u4FE1\u4E2D\u2026",thanks:"\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\uFF01\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002",fail:"\u7533\u3057\u8A33\u3042\u308A\u307E\u305B\u3093\u3001\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u3044\u305F\u3060\u304F\u304B\u3001X\u306EDM\u3067\u304A\u9023\u7D61\u304F\u3060\u3055\u3044\u3002",
      tipHome:"\u30DB\u30FC\u30E0\u3078",tipWork:"\u30AE\u30E3\u30E9\u30EA\u30FC\u3078",tipAbout:"\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3078",tipContact:"\u3054\u4F9D\u983C\u3078",langBtn:"EN"}
  };
  function t(k){ return (UI[LANG] && UI[LANG][k]) || UI.en[k] || k; }
  function J(f){ return (LANG==="ja" && S.ja && S.ja[f]!=null) ? S.ja[f] : S[f]; }
  function catName(c){ return (LANG==="ja" && S.ja && S.ja.categories && S.ja.categories[c]) || c; }
  function typeName(c){ return (LANG==="ja" && S.ja && S.ja.contactTypes && S.ja.contactTypes[c]) || c; }
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

  // Placeholder names ("Untitled 01") are never shown: use "Plate NN" until a real title is set.
  function plate(w){ var n = (S.artworks||[]).indexOf(w) + 1; return "Plate " + ("0"+n).slice(-2); }
  function nameOf(w){ return (!w.title || /^untitled/i.test(w.title.trim())) ? plate(w) : w.title; }

  // ---- image warm-up: load full-size artworks quietly so the loading/cut-in screens never wait ----
  var ready = {};
  function warm(w, cb){
    if(!w.image || ready[w.image]){ if(cb) cb(); return; }
    var im = new Image(); im.decoding = "async";
    im.onload = im.onerror = function(){ ready[w.image] = true; if(cb) cb(); };
    im.src = w.image;
  }
  function warmAll(){
    var q = (S.artworks||[]).filter(function(w){return w.image}).sort(function(){return Math.random()-.5}).slice(0,14), run = 0; // cap: a big gallery must not download everything in the background
    (function next(){
      if(!q.length) return;
      if(run >= 2){ setTimeout(next, 250); return; }
      run++; warm(q.shift(), function(){ run--; });
      setTimeout(next, 120);
    })();
  }
  // start right away: the opening takes a while, so most images are ready by the time Start is pressed
  setTimeout(warmAll, 300);

  // ---- opening (Start screen) ----
  $("iTitle").textContent = S.name + " portfolio";
  var seen = false;
  try { seen = sessionStorage.getItem("seen") === "1"; } catch(e){}
  // The opening always leads to the home screen, even if the URL points at another page.
  if(!seen && location.hash && location.hash !== "#home"){
    try{ history.replaceState(null,"",location.pathname+location.search+"#home"); }catch(e){ location.hash = "#home"; }
  }
  function introPops(){
    var pool=(S.artworks||[]).filter(function(w){return w.thumb||w.image});
    if(!pool.length || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var box=$("introArts"), active=[], deck=[];
    function nextIdx(){
      // shuffled deck so every artwork appears once before any repeats; never one that is on screen now
      for(var guard=0; guard<2; guard++){
        if(!deck.length){ deck = pool.map(function(_,i){return i}).sort(function(){return Math.random()-.5}); }
        for(var d=0; d<deck.length; d++){
          if(!active.some(function(p){return p.i===deck[d]})) return deck.splice(d,1)[0];
        }
        deck = [];
      }
      return -1;
    }
    function hits(a,b,m){ return a.x < b.x+b.w+m && a.x+a.w+m > b.x && a.y < b.y+b.h+m && a.y+a.h+m > b.y; }
    function spawn(){
      if($("intro").classList.contains("off") || $("intro").style.display==="none"){ clearInterval(timer); return; }
      var W=window.innerWidth, H=window.innerHeight, narrow = W < 720;
      var size = narrow ? 50+Math.random()*30 : 66+Math.random()*44, h = size*1.45, tries=0, r=null;
      // keep clear of the title block in the middle
      var keep = narrow ? {x:0,y:H*.24,w:W,h:H*.46} : {x:W*.10,y:H*.14,w:W*.70,h:H*.58};
      while(tries++ < 120){
        var c = {x: 8+Math.random()*(W-size-16), y: 8+Math.random()*(H-h-16), w:size+16, h:h+16};
        if(hits(c,keep,0)) continue;
        if(active.some(function(p){return hits(c,p,10)})) continue;
        r=c; break;
      }
      if(!r) return;
      var i = nextIdx(); if(i<0) return;
      var w=pool[i], rec={i:i,x:r.x,y:r.y,w:r.w,h:r.h};
      var el=document.createElement("div"); el.className="ipop";
      el.style.cssText="left:"+Math.round(r.x)+"px;top:"+Math.round(r.y)+"px;width:"+Math.round(size)+"px;--rot:"+(Math.random()*12-6).toFixed(1)+"deg;animation-duration:"+(3600+Math.random()*1400)+"ms";
      el.innerHTML='<img src="'+esc(w.thumb||w.image)+'" alt="">';
      box.appendChild(el); active.push(rec);
      setTimeout(function(){ el.remove(); active.splice(active.indexOf(rec),1); }, 5200);
    }
    // keep about 8 on screen at all times (a new one is added whenever there is room)
    var TARGET = 8;
    var timer=setInterval(function(){ if(active.length < TARGET) spawn(); }, 240);
    for(var k=0;k<TARGET;k++) setTimeout(spawn, k*140);
  }
  if(!seen) introPops();
  function playCutIn(){
    var pool = (S.artworks||[]).filter(function(w){return w.image});
    if(!pool.length || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var rdy = pool.filter(function(x){return ready[x.image]}); if(rdy.length) pool = rdy;
    var w = pool[Math.floor(Math.random()*pool.length)], ci = $("cutin");
    $("ciImg").src = (ready[w.image] || !w.thumb) ? w.image : w.thumb; if(!ready[w.image]) warm(w, function(){ $("ciImg").src = w.image; }); $("ciName").textContent = S.name; $("ciTitle").textContent = nameOf(w) + (w.category ? " \u00B7 " + catName(w.category) : "");
    ci.className = ""; void ci.offsetWidth; ci.className = "on";
    var end = function(){ ci.className = ""; ci.onclick = null; };
    ci.onclick = end; setTimeout(end, 2900);
  }
  var introClosed = false, lastLoad = 0;
  function closeIntro(){
    if(introClosed) return; introClosed = true;
    if(location.hash && location.hash !== "#home"){ skipRoute = true; location.hash = "#home"; }
    $("intro").classList.add("off");
    // after the opening: one NOW LOADING screen (it already shows a random artwork)
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(calm){ show("home"); } else { loadingScreen("home"); }
    document.body.classList.remove("lock");
    try { sessionStorage.setItem("seen","1"); } catch(e){}
    setTimeout(function(){ $("intro").style.display = "none"; }, 700);
  }
  if(seen){ $("intro").style.display = "none"; document.body.classList.remove("lock"); }
  else { $("start").addEventListener("click", closeIntro); try{ $("start").focus(); }catch(e){} }

  // ---- social embeds (loaded only when My work is opened, once) ----
  var embedsDone = false;
  function addScript(src){ var s=document.createElement("script"); s.async=true; s.src=src; s.charset="utf-8"; document.body.appendChild(s); }
  function loadEmbeds(){
    if(embedsDone) return; embedsDone = true;
    var E = S.embeds || {}, html = "", x = S.links.filter(function(l){return /x\.com|twitter\.com/.test(l.url||"")})[0];
    var needX = false, needIG = false;
    if(E.xTimeline && x){
      html += '<h3>Latest from X</h3><a class="twitter-timeline" data-theme="dark" data-chrome="noheader nofooter transparent" data-height="640" data-dnt="true" href="'+esc(x.url.replace("x.com","twitter.com"))+'">Posts by '+esc(x.handle||"")+'</a>';
      needX = true;
    }
    (E.xPosts||[]).forEach(function(u){ html += '<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true"><a href="'+esc(u.replace("x.com","twitter.com"))+'"></a></blockquote>'; needX = true; });
    (E.instagramPosts||[]).forEach(function(u){ html += '<blockquote class="instagram-media" data-instgrm-permalink="'+esc(u)+'" data-instgrm-version="14"></blockquote>'; needIG = true; });
    if(!html) return;
    $("embeds").hidden = false; $("embeds").innerHTML = html + '<p class="embed-note">Posts are shown by X / Instagram and open on their sites.</p>';
    if(needX) addScript("https://platform.twitter.com/widgets.js");
    if(needIG) addScript("https://www.instagram.com/embed.js");
  }

  // ---- apply language to everything on the page ----
  function applyLang(){
    document.documentElement.lang = LANG;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i]"), function(el){ el.textContent = t(el.getAttribute("data-i")); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-ia]"), function(el){ el.setAttribute("aria-label", t(el.getAttribute("data-ia"))); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function(el){ el.textContent = t("langBtn"); el.setAttribute("lang", LANG==="ja" ? "en" : "ja"); });
    $("slogan").textContent = J("slogan");
    $("small").textContent = J("smallText");
    $("iSub").textContent = J("introSub");
    document.title = S.name + " | " + J("role");
    renderMenu(); renderAbout(); renderFilters(); renderWork(); renderTypes();
    $("note").textContent = ""; Array.prototype.forEach.call(document.querySelectorAll(".err"), function(e){ e.textContent = ""; });
    if($("lb").classList.contains("on")) showLB(lbIdx);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function(b){
    b.addEventListener("click", function(){
      LANG = (LANG==="ja") ? "en" : "ja";
      try{ localStorage.setItem("lang", LANG); }catch(e){}
      applyLang();
    });
  });

  // ---- screens: one at a time, switched by the URL hash ----
  var screens = ["home","work","about","contact"];
  function show(h){
    screens.forEach(function(s){ $(s).classList.toggle("on", s === h); });
    document.body.classList.toggle("sub", h !== "home");
    document.querySelectorAll(".hnav a").forEach(function(x){ x.classList.toggle("cur", x.getAttribute("data-p")===h); });
    window.scrollTo(0,0);
    if(h==="work"){ loadEmbeds(); revealCards(); }
  }
  var routed = false, loadT = null, busy = false, skipRoute = false;
  function tip(h){ return t({home:"tipHome",work:"tipWork",about:"tipAbout",contact:"tipContact"}[h]); }
  function pick(n){
    var pool=(S.artworks||[]).filter(function(w){return w.image && ready[w.image]}), out=[];
    if(pool.length < n) pool=(S.artworks||[]).filter(function(w){return w.image});
    while(pool.length && out.length<n){ out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); }
    return out;
  }
  function loadingScreen(h, done){
    var ld=$("loading"), p=pick(3);
    if(!p.length){ show(h); if(done) done(); return; }
    busy = true; lastLoad = Date.now();
    var rom=["I","II","III","IV","V","VI","VII","VIII","IX","X"];
    if(ready[p[0].image] || !p[0].thumb){ $("ldImg").src=p[0].image; } else { $("ldImg").src=p[0].thumb; warm(p[0], (function(w){ return function(){ if($("loading").className==="on") $("ldImg").src=w.image; }; })(p[0])); }
    $("ldEx").textContent=tip(h);
    $("ldTitle").textContent=nameOf(p[0]);
    $("ldMeta").innerHTML=esc(S.name)+(p[0].year?", "+esc(p[0].year):"")+"<br>"+esc(catName(p[0].category||"Illustration"));
    $("ldMini").innerHTML=p.slice(1).map(function(w,i){return '<figure><img src="'+esc(w.thumb||w.image)+'" alt=""><figcaption>'+rom[i+1]+'. '+esc(nameOf(w))+'</figcaption></figure>'}).join("");
    $("ldCap").innerHTML='NOW LOADING<span class="dots"><i>.</i><i>.</i><i>.</i></span>';
    ld.className=""; void ld.offsetWidth; ld.className="on";
    var t0=Date.now(), DUR=2600, swapped=false;
    (function tick(){
      var k=Math.min(1,(Date.now()-t0)/DUR), v=Math.round(100*(1-Math.pow(1-k,2.2)));
      $("ldFill").style.width=v+"%"; $("ldPct").textContent=("00"+v).slice(-3);
      if(k>=.85 && !swapped){ swapped=true; show(h); }
      if(k<1){ loadT=requestAnimationFrame(tick); }
      else { ld.className="out"; setTimeout(function(){ ld.className=""; busy=false; if(done) done(); },380); }
    })();
  }
  $("loading").addEventListener("click",function(){ /* tap to wait; no skip so the page always swaps under cover */ });
  function route(){
    if(skipRoute){ skipRoute = false; return; }
    if(busy && Date.now() - lastLoad < 4000) return; // never restart a loading that is already running
    var h = (location.hash || "#home").slice(1);
    if(screens.indexOf(h) < 0) h = "home";
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!routed || calm || busy){ routed = true; if(busy){ cancelAnimationFrame(loadT); busy=false; $("loading").className=""; } show(h); return; }
    loadingScreen(h);
  }
  window.addEventListener("hashchange", route);
  route();

  // ---- static text ----
  $("logo").textContent = S.name.toUpperCase();

  $("foot").textContent = S.name;
  $("year").textContent = new Date().getFullYear();

  function renderMenu(){
    var menu = [[t("myWork"),"#work","\u{1F3A8}"],[t("aboutMe"),"#about","\u{1F338}"],[t("workWithMe"),"#contact","\u{1F48C}"]];
    $("menu").innerHTML = menu.map(function(m,i){return '<a class="m'+i+'" href="'+m[1]+'"><b class="ico">'+m[2]+'</b>'+esc(m[0])+'<span>→</span></a>'}).join("");
    if(S.avatar) $("mascot").innerHTML = '<img src="'+esc(S.avatar)+'" alt=""><i>'+esc(t("hi"))+'</i>';
  }

  // ---- playful extras: floating doodles + click sparkles ----
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bits = ["\u2726","\u2661","\u273F","\u2605","\u2727","\u2740","\u2665"], cols = ["#ff8fb8","#ff4d6d","#ffd966","#8fe3d0","#c9a7ff"], dd = "";
  for(var k=0;k<16;k++){
    dd += '<span style="left:'+Math.round(Math.random()*96)+'%;font-size:'+(14+Math.round(Math.random()*26))+'px;color:'+cols[k%cols.length]+';animation-duration:'+(14+Math.round(Math.random()*18))+'s;animation-delay:-'+Math.round(Math.random()*30)+'s">'+bits[k%bits.length]+'</span>';
  }
  $("doodles").innerHTML = dd;
  if(!calm) document.addEventListener("pointerdown",function(e){
    for(var n=0;n<8;n++){
      var s=document.createElement("span"); s.className="spark"; s.textContent=bits[n%bits.length];
      var ang=Math.PI*2*n/8+Math.random()*.5, dist=40+Math.random()*40;
      s.style.left=e.clientX+"px"; s.style.top=e.clientY+"px"; s.style.color=cols[n%cols.length];
      s.style.setProperty("--dx",Math.cos(ang)*dist+"px"); s.style.setProperty("--dy",Math.sin(ang)*dist+"px");
      document.body.appendChild(s); setTimeout((function(el){return function(){el.remove()}})(s),800);
    }
  });

  // ---- about ----
  function renderAbout(){
    $("aboutText").innerHTML = J("about").map(function(p){return "<p>"+esc(p)+"</p>"}).join("");
    if(S.avatar) $("avatar").innerHTML = '<img src="'+esc(S.avatar)+'" alt="'+esc(S.name)+'">';
    $("aLinks").innerHTML = S.links.map(function(l){
      if(l.url){
        return '<a class="lbox" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'<small>'+esc(l.handle||'')+'</small></a>';
      }
      return '<div class="lbox off">'+esc(l.label)+'<small>'+esc(t("soon"))+'</small></div>';
    }).join("");
  }

  // ---- My work gallery ----
  var lastFocus = null;
  function card(a,i){
    var label = a.alt || nameOf(a);
    var small = a.thumb || a.image; // small image for the grid, full image for the lightbox
    var th = small ? '<img loading="lazy" decoding="async" src="'+esc(small)+'" alt="'+esc(label)+'">' : '<div class="ph">'+esc(nameOf(a))+'</div>';
    var tag = a.sample ? '<span class="tag">SAMPLE</span>' : '';
    return '<div class="art" tabindex="0" role="button" aria-label="'+esc(label)+'" data-i="'+i+'"><div class="thumb">'+th+'</div>'+tag+'<div class="cap">'+esc(nameOf(a))+(a.category?'<span class="cc">'+esc(catName(a.category))+'</span>':'')+'</div></div>';
  }
  var lbList = [], lbIdx = 0;
  function showLB(i){
    lbIdx = (i + lbList.length) % lbList.length;
    var a = lbList[lbIdx];
    $("lbBox").innerHTML = (a.image?'<img class="lb-img" src="'+esc(a.image)+'" alt="'+esc(a.alt||nameOf(a))+'">':'<div class="ph"></div>')
      + '<p>'+esc(nameOf(a))+(a.category?' \u00B7 '+esc(catName(a.category)):'')+(a.year?' \u00B7 '+esc(a.year):'')+'</p>';
    $("lbCount").textContent = (lbIdx+1) + " / " + lbList.length;
    var multi = lbList.length > 1; $("lbPrev").style.display = $("lbNext").style.display = multi ? "" : "none";
    $("lb").style.setProperty("--bg", a.image ? "url('"+a.image+"')" : "none");
    $("lb").classList.add("on");
    document.body.classList.add("lock");
  }
  function closeLB(){
    $("lb").classList.remove("on");
    if(!$("intro") || $("intro").style.display==="none" || $("intro").classList.contains("off")) document.body.classList.remove("lock");
    if(lastFocus){ try{ lastFocus.focus({preventScroll:true}); }catch(e){} lastFocus=null; }
  }
  var current = "All";
  function visible(){
    return S.artworks.filter(function(a){return current==="All"||a.category===current});
  }
  function renderFilters(){
    var cats = S.categories.concat(["All"]);
    $("filters").innerHTML = cats.map(function(c){
      return '<button type="button" class="chip'+(c===current?' on':'')+'" aria-pressed="'+(c===current)+'" data-c="'+esc(c)+'">'+esc(c==="All"?t("all"):catName(c))+'</button>';
    }).join("");
  }
  function renderWork(){
    var list = visible();
    $("grid").innerHTML = list.length ? list.map(card).join("") : '<p class="empty">'+esc(t("empty"))+'</p>';
    revealCards();
  }
  $("filters").addEventListener("click",function(e){
    var b=e.target.closest(".chip"); if(!b) return;
    current=b.getAttribute("data-c"); renderFilters(); renderWork();
  });
  function open(el){ lastFocus=el; lbList=visible(); showLB(+el.getAttribute("data-i")); }
  $("grid").addEventListener("click",function(e){
    var c=e.target.closest(".art"); if(c) open(c);
  });
  $("grid").addEventListener("keydown",function(e){
    if(e.key!=="Enter" && e.key!==" ") return;
    var c=e.target.closest(".art"); if(!c) return;
    e.preventDefault(); open(c);
  });
  $("lb").addEventListener("click",function(e){ if(e.target.closest(".lb-nav,.lb-x")) return; closeLB(); });
  $("lbX").addEventListener("click",closeLB);
  $("lbPrev").addEventListener("click",function(e){ e.stopPropagation(); showLB(lbIdx-1); });
  $("lbNext").addEventListener("click",function(e){ e.stopPropagation(); showLB(lbIdx+1); });
  document.addEventListener("keydown",function(e){
    if(!$("lb").classList.contains("on")) return;
    if(e.key==="Escape") closeLB(); else if(e.key==="ArrowLeft") showLB(lbIdx-1); else if(e.key==="ArrowRight") showLB(lbIdx+1);
  });
  var tx = null;
  $("lb").addEventListener("touchstart",function(e){ tx = e.touches[0].clientX; },{passive:true});
  $("lb").addEventListener("touchend",function(e){
    if(tx===null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if(Math.abs(dx) > 50){ showLB(lbIdx + (dx < 0 ? 1 : -1)); }
  });

  // ---- gallery: pop-in on scroll + 3D tilt on hover ----
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  },{threshold:.08}) : null;
  // Cards are always visible (no scroll-observer needed): they just play a short pop-in animation when drawn.
  function revealCards(){
    var n = 0;
    $("grid").querySelectorAll(".art").forEach(function(el){
      el.style.setProperty("--n", n++ % 8);
      el.classList.add("in");
    });
  }
  $("grid").addEventListener("pointermove",function(e){
    if(e.pointerType!=="mouse") return;
    var c = e.target.closest(".art"); if(!c) return;
    var r = c.getBoundingClientRect(), px = (e.clientX-r.left)/r.width-.5, py = (e.clientY-r.top)/r.height-.5;
    c.style.setProperty("--rx", (-py*10).toFixed(1)+"deg"); c.style.setProperty("--ry", (px*12).toFixed(1)+"deg");
    c.style.setProperty("--gx", Math.round((px+.5)*100)+"%"); c.style.setProperty("--gy", Math.round((py+.5)*100)+"%");
  });
  $("grid").addEventListener("pointerout",function(e){
    var c = e.target.closest(".art"); if(!c) return;
    c.style.removeProperty("--rx"); c.style.removeProperty("--ry");
  });
  renderFilters(); renderWork();

  // ---- contact ----
  function renderTypes(){
    var cur = $("ft").value;
    $("ft").innerHTML = '<option value="">'+esc(t("select"))+'</option>' + (S.contactTypes||["Other"]).map(function(c){return '<option value="'+esc(c)+'">'+esc(typeName(c))+'</option>'}).join("");
    $("ft").value = cur;
  }
  var fields = [["fn","en","eName"],["ft","et","eType"],["fm","em","eMsg"]];
  function validate(){
    var ok = true, first = null;
    fields.forEach(function(f){
      var el=$(f[0]), bad = !el.value.trim() || (el.type==="email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      $(f[1]).textContent = bad ? t(f[2]) : "";
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if(bad){ ok=false; if(!first) first=el; }
    });
    if(first) first.focus();
    return ok;
  }
  fields.forEach(function(f){ $(f[0]).addEventListener("input",function(){ $(f[1]).textContent=""; $(f[0]).setAttribute("aria-invalid","false"); }); });
  $("form").addEventListener("submit",function(e){
    e.preventDefault();
    var note=$("note");
    if(!validate()){ note.textContent=t("check"); return; }
    var data={name:$("fn").value.trim(),type:$("ft").value,message:$("fm").value.trim()};
    if(!S.contactEndpoint){
      // Not connected to a sending service yet: be honest, open the visitor's mail app instead.
      note.textContent=t("noEndpoint");
      var body=data.message+"\n\n— "+data.name;
      location.href="mailto:"+S.contactEmail+"?subject="+encodeURIComponent("["+data.type+"] Message from "+data.name)+"&body="+encodeURIComponent(body);
      return;
    }
    note.textContent=t("sending");
    fetch(S.contactEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})
      .then(function(r){if(!r.ok)throw 0;note.textContent=t("thanks");$("form").reset()})
      .catch(function(){note.textContent=t("fail")});
  });
  applyLang();
})();
