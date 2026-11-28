// Site editor for naginyata-art.github.io
// Talks directly to the GitHub API from this browser using a personal access key
// (a fine-grained token limited to this one repository, "Contents: read and write").
// The key is kept only in this browser (localStorage). Nothing is sent anywhere else.
(function () {
  "use strict";
  var REPO = "naginyata-art/naginyata-art.github.io", BRANCH = "main", API = "https://api.github.com";
  var app = document.getElementById("app"), outBtn = document.getElementById("out");
  var token = "", S = null, loadedText = "", screen = "login";

  // ---------- small helpers ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lsGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lsSet(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { } }
  function enc(s) { return btoa(unescape(encodeURIComponent(s))); }
  function dec(b) { return decodeURIComponent(escape(atob(String(b).replace(/\s/g, "")))); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function $(id) { return document.getElementById(id); }
  function msg(text, kind) { var m = $("msg"); if (m) { m.textContent = text || ""; m.className = "msg" + (kind ? " " + kind : ""); } }

  // ---------- GitHub API ----------
  function gh(path, opt) {
    opt = opt || {};
    var h = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    if (opt.body) h["Content-Type"] = "application/json";
    return fetch(API + path, { method: opt.method || "GET", cache: "no-store", headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) {
            var m;
            if (r.status === 401) m = "This key is not valid or has expired. Please sign out and sign in again.";
            else if (r.status === 403 && /rate limit/i.test(j.message || "")) m = j.message;
            else if (r.status === 403 || r.status === 404) m = "This key does not have permission to edit the site.";
            else m = j.message || ("Error " + r.status);
            var e = new Error(m); e.status = r.status; throw e;
          }
          return j;
        });
      });
  }
  function parse(txt) {
    var w = {};
    try { new Function("window", txt)(w); } catch (e) { throw new Error("Could not read data.js: " + e.message); }
    if (!w.SITE || !w.SITE.artworks) throw new Error("data.js looks unusual. Please ask the site builder.");
    return w.SITE;
  }
  function ser(site) {
    return "// Managed by the site editor (admin.html). It is safe to edit by hand too.\nwindow.SITE = " + JSON.stringify(site, null, 2) + ";\n";
  }
  function readData() {
    return gh("/repos/" + REPO + "/contents/data.js?ref=" + BRANCH + "&t=" + Date.now());
  }
  function readSite() {
    return readData().then(function (j) { loadedText = dec(j.content); S = parse(loadedText); });
  }
  function commitFiles(files, message) {
    var base, tree, entries = [];
    return gh("/repos/" + REPO + "/git/ref/heads/" + BRANCH)
      .then(function (r) { base = r.object.sha; return gh("/repos/" + REPO + "/git/commits/" + base); })
      .then(function (c) {
        tree = c.tree.sha;
        return files.reduce(function (p, f) {
          return p.then(function () {
            if (f.remove) { entries.push({ path: f.path, mode: "100644", type: "blob", sha: null }); return; }
            var body = f.b64 ? { content: f.b64, encoding: "base64" } : { content: f.text, encoding: "utf-8" };
            return gh("/repos/" + REPO + "/git/blobs", { method: "POST", body: body })
              .then(function (b) { entries.push({ path: f.path, mode: "100644", type: "blob", sha: b.sha }); });
          });
        }, Promise.resolve());
      })
      .then(function () { return gh("/repos/" + REPO + "/git/trees", { method: "POST", body: { base_tree: tree, tree: entries } }); })
      .then(function (t) { return gh("/repos/" + REPO + "/git/commits", { method: "POST", body: { message: message, tree: t.sha, parents: [base] } }); })
      .then(function (c) { return gh("/repos/" + REPO + "/git/refs/heads/" + BRANCH, { method: "PATCH", body: { sha: c.sha } }); });
  }
  // Save the working copy S (+ any extra files) as one commit. Refuses if data.js changed elsewhere meanwhile.
  function publish(extra, message) {
    return readData().then(function (j) {
      if (dec(j.content) !== loadedText) throw new Error("The site was changed somewhere else while you were editing. Go back to the menu and open this page again.");
      var text = ser(S);
      return commitFiles([{ path: "data.js", text: text }].concat(extra || []), message).then(function () { loadedText = text; });
    });
  }
  function run(btn, work) {
    btn.disabled = true; msg("Working...", "");
    return work().then(function () {
      msg("Published! The site updates in about a minute.", "ok");
    }).catch(function (e) {
      msg(e.message || String(e), "bad");
    }).then(function () { btn.disabled = false; });
  }
  function safeRemove(p) { return /^images\/(art|thumbs|profile)/.test(p || ""); }

  // ---------- images ----------
  function toBlob(canvas, type, q) { return new Promise(function (res) { canvas.toBlob(function (b) { res(b); }, type, q); }); }
  function convert(file, long, q, square) {
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (bm) {
      var w = bm.width, h = bm.height, sx = 0, sy = 0, sw = w, sh = h, cw, ch;
      if (square) { var m = Math.min(w, h); sx = (w - m) / 2; sy = (h - m) / 2; sw = sh = m; cw = ch = Math.min(long, m); }
      else { var k = Math.min(1, long / Math.max(w, h)); cw = Math.round(w * k); ch = Math.round(h * k); }
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      var x = c.getContext("2d"); x.drawImage(bm, sx, sy, sw, sh, 0, 0, cw, ch);
      return toBlob(c, "image/webp", q).then(function (b) {
        if (b && b.type === "image/webp") return { blob: b, ext: "webp" };
        // browser cannot write WebP: fall back to JPEG on white
        x.globalCompositeOperation = "destination-over"; x.fillStyle = "#fff"; x.fillRect(0, 0, cw, ch);
        return toBlob(c, "image/jpeg", Math.min(q + .05, .92)).then(function (j) { return { blob: j, ext: "jpg" }; });
      });
    });
  }
  function b64(blob) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(",")[1]); };
      r.onerror = function () { rej(new Error("Could not read the image.")); };
      r.readAsDataURL(blob);
    });
  }
  function newId(i) { return Date.now().toString(36) + (i || 0); }

  // ---------- screens ----------
  function setScreen(name) { screen = name; draw(); }
  function draw() {
    outBtn.hidden = (screen === "login");
    ({ login: vLogin, home: vHome, add: vAdd, works: vWorks, profile: vProfile })[screen]();
    window.scrollTo(0, 0);
  }
  function backBtn() { return '<button class="back" id="bk" type="button">&larr; Menu</button>'; }
  function bindBack() { $("bk").onclick = function () { setScreen("home"); }; }
  function guarded(name) {
    app.innerHTML = '<p class="muted">Loading the latest version of your site...</p>';
    readSite().then(function () { setScreen(name); }).catch(function (e) {
      app.innerHTML = backBtn() + '<p class="msg bad">' + esc(e.message) + "</p>"; bindBack();
    });
  }

  function vLogin() {
    app.innerHTML = '<h1>Sign in</h1><p class="muted">Paste the access key you were given. It stays only in this browser.</p>' +
      '<form class="card" id="f"><label for="k">Access key</label><input id="k" type="password" autocomplete="off" required>' +
      '<button class="btn" type="submit">Sign in</button><div class="msg" id="msg" role="status"></div></form>';
    $("f").onsubmit = function (e) {
      e.preventDefault();
      var v = $("k").value.trim(); if (!v) return;
      token = v; msg("Checking...", "");
      gh("/repos/" + REPO).then(function (r) {
        if (r.permissions && r.permissions.push === false) throw new Error("This key can only read the site, not edit it.");
        lsSet("nk", token); setScreen("home");
      }).catch(function (err) { token = ""; msg(err.message, "bad"); });
    };
  }

  function vHome() {
    app.innerHTML = '<h1>What would you like to do?</h1><p class="muted">Changes go live on your site in about a minute.</p>' +
      '<div class="tiles">' +
      '<button class="tile" data-go="add">Add artwork<small>Upload new images</small></button>' +
      '<button class="tile" data-go="works">Edit works<small>Rename, reorder, move or delete</small></button>' +
      '<button class="tile" data-go="profile">Profile &amp; links<small>About text, photo, social links</small></button>' +
      '<a class="tile" href="./" target="_blank" rel="noopener">View my site<small>Opens in a new tab</small></a></div>';
    Array.prototype.forEach.call(app.querySelectorAll("[data-go]"), function (b) { b.onclick = function () { guarded(b.getAttribute("data-go")); }; });
  }

  // ----- add artwork -----
  function vAdd() {
    var queue = [];
    var cats = (S.categories || []).map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
    app.innerHTML = backBtn() + "<h1>Add artwork</h1><p class=\"muted\">New works appear first in their category.</p>" +
      '<div class="card"><label for="cat">Category</label><select id="cat">' + cats + "</select>" +
      '<label for="fl">Images</label><input id="fl" type="file" accept="image/*" multiple>' +
      '<div id="q"></div><button class="btn" id="go" type="button" disabled>Publish</button><div class="msg" id="msg" role="status"></div></div>';
    bindBack();
    function renderQ() {
      $("q").innerHTML = queue.map(function (it, i) {
        return '<div class="row" style="grid-template-columns:64px 1fr auto"><img src="' + it.url + '" alt=""><div><input type="text" data-i="' + i + '" placeholder="Title (optional)" value="' + esc(it.title) + '"></div><button class="sm del" data-x="' + i + '" type="button">Remove</button></div>';
      }).join("");
      $("go").disabled = !queue.length;
    }
    $("fl").onchange = function () {
      Array.prototype.forEach.call(this.files, function (f) { queue.push({ file: f, title: "", url: URL.createObjectURL(f) }); });
      this.value = ""; renderQ();
    };
    $("q").oninput = function (e) { var i = e.target.getAttribute("data-i"); if (i != null) queue[+i].title = e.target.value; };
    $("q").onclick = function (e) { var x = e.target.getAttribute("data-x"); if (x != null) { queue.splice(+x, 1); renderQ(); } };
    $("go").onclick = function () {
      var btn = this, cat = $("cat").value, files = [], made = [], snapshot = clone(S);
      run(btn, function () {
        return queue.reduce(function (p, it, i) {
          return p.then(function () {
            msg("Preparing image " + (i + 1) + " of " + queue.length + "...", "");
            var id = newId(i);
            return convert(it.file, 1600, .82, false).then(function (L) {
              return convert(it.file, 600, .78, false).then(function (T) {
                return Promise.all([b64(L.blob), b64(T.blob)]).then(function (d) {
                  var pl = "images/art/" + id + "." + L.ext, pt = "images/thumbs/" + id + "." + T.ext;
                  files.push({ path: pl, b64: d[0] }, { path: pt, b64: d[1] });
                  made.push({ title: it.title.trim() || "Untitled", category: cat, image: pl, thumb: pt });
                });
              });
            });
          });
        }, Promise.resolve()).then(function () {
          msg("Publishing...", "");
          S.artworks = made.concat(S.artworks);
          return publish(files, "Add " + made.length + " artwork(s) via site editor");
        }).then(function () { queue = []; renderQ(); }, function (e) { S = snapshot; throw e; });
      });
    };
  }

  // ----- edit works -----
  function vWorks() {
    var W = clone(S.artworks).map(function (a, i) { a._k = i; return a; }), cats = S.categories || [];
    function isBlank(t) { return !t || /^untitled/i.test(String(t).trim()); }
    function byK(k) { return W.filter(function (a) { return a._k === +k; })[0]; }
    app.innerHTML = backBtn() + "<h1>Edit works</h1>" +
      '<p class="muted">Give each work a title, drag the <b>&#8942;&#8942;</b> handle to reorder (top = first on your site), or tick several to change them together. Nothing changes until you press Save.</p>' +
      '<div class="prog" id="prog"></div>' +
      '<div class="pick"><span class="muted">Select:</span><button class="sm" data-sel="all" type="button">All</button><button class="sm" data-sel="none" type="button">None</button><button class="sm" data-sel="blank" type="button">Untitled only</button>' +
      cats.map(function (c) { return '<button class="sm" data-selc="' + esc(c) + '" type="button">' + esc(c) + "</button>"; }).join("") + "</div>" +
      '<div class="card" id="list"></div>' +
      '<div class="bulk" id="bulk" hidden><b id="bn"></b><select id="bc" aria-label="Move to category"><option value="">Move to category&hellip;</option>' +
      cats.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("") + '</select><button class="sm" id="bapply" type="button">Apply</button>' +
      '<button class="sm" id="btop" type="button">To top</button><button class="sm" id="bbot" type="button">To bottom</button>' +
      '<button class="sm del" id="bdel" type="button">Delete</button><button class="sm" id="bclr" type="button">Clear</button></div>' +
      '<button class="btn" id="save" type="button">Save changes</button><div class="msg" id="msg" role="status"></div>';
    bindBack();
    function progress() {
      var live = W.filter(function (a) { return !a._del; }), done = live.filter(function (a) { return !isBlank(a.title); }).length;
      $("prog").innerHTML = '<span class="bar"><i style="width:' + (live.length ? Math.round(100 * done / live.length) : 0) + '%"></i></span><span>' + done + " of " + live.length + " works have a title</span>";
      var n = W.filter(function (a) { return a._sel; }).length;
      $("bulk").hidden = !n; $("bn").textContent = n + " selected";
    }
    function render() {
      $("list").innerHTML = W.map(function (a, i) {
        var opts = cats.map(function (c) { return "<option" + (c === a.category ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("");
        return '<div class="wrow' + (a._del ? " gone" : "") + (a._sel ? " sel" : "") + (isBlank(a.title) ? " need" : "") + '" data-k="' + a._k + '">' +
          '<button class="grip" type="button" aria-label="Drag to reorder">&#8942;&#8942;</button>' +
          '<label class="chk"><input type="checkbox" data-s="' + a._k + '"' + (a._sel ? " checked" : "") + ' aria-label="Select"></label>' +
          '<img src="' + esc(a.thumb || a.image || "") + '" alt="" loading="lazy">' +
          '<div class="t"><span class="no">Plate ' + ("0" + (i + 1)).slice(-2) + '</span><input class="ttl" type="text" data-t="' + a._k + '" placeholder="Add a title&hellip;" value="' + esc(isBlank(a.title) ? "" : a.title) + '" aria-label="Title"></div>' +
          '<div class="c"><select data-c="' + a._k + '" aria-label="Category">' + opts + "</select></div>" +
          '<div class="acts"><button class="sm" data-up="' + a._k + '" type="button"' + (i === 0 ? " disabled" : "") + ' aria-label="Move up">&uarr;</button>' +
          '<button class="sm" data-dn="' + a._k + '" type="button"' + (i === W.length - 1 ? " disabled" : "") + ' aria-label="Move down">&darr;</button>' +
          '<button class="sm del" data-d="' + a._k + '" type="button">' + (a._del ? "Undo" : "Delete") + "</button></div></div>";
      }).join("") || '<p class="muted">No works yet.</p>';
      progress();
    }
    render();
    var list = $("list");
    list.oninput = function (e) {
      var k = e.target.getAttribute("data-t"); if (k == null) return;
      var a = byK(k); a.title = e.target.value;
      e.target.closest(".wrow").classList.toggle("need", isBlank(a.title)); progress();
    };
    list.onchange = function (e) {
      var k = e.target.getAttribute("data-c"), s = e.target.getAttribute("data-s");
      if (k != null) byK(k).category = e.target.value;
      if (s != null) { byK(s)._sel = e.target.checked; e.target.closest(".wrow").classList.toggle("sel", e.target.checked); progress(); }
    };
    function swap(i, j) { var x = W[i]; W[i] = W[j]; W[j] = x; render(); }
    list.onclick = function (e) {
      var t = e.target, up = t.getAttribute("data-up"), dn = t.getAttribute("data-dn"), d = t.getAttribute("data-d");
      if (up != null) { var i = W.indexOf(byK(up)); if (i > 0) swap(i, i - 1); }
      else if (dn != null) { var j = W.indexOf(byK(dn)); if (j < W.length - 1) swap(j, j + 1); }
      else if (d != null) { var a = byK(d); a._del = !a._del; render(); }
    };
    // ---- drag to reorder (works with mouse and touch; the row follows the pointer, a gap shows where it will land) ----
    var drag = null;
    list.addEventListener("pointerdown", function (e) {
      var g = e.target.closest(".grip"); if (!g) return;
      e.preventDefault();
      var row = g.closest(".wrow"), r = row.getBoundingClientRect(), ph = document.createElement("div");
      ph.className = "wph"; ph.style.height = r.height + "px"; row.parentNode.insertBefore(ph, row);
      row.classList.add("drag"); row.style.cssText = "position:fixed;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px";
      drag = { row: row, ph: ph, off: e.clientY - r.top, y: e.clientY, timer: setInterval(function () {
        if (drag.y < 90) window.scrollBy(0, -16); else if (drag.y > window.innerHeight - 90) window.scrollBy(0, 16); else return;
        place();
      }, 16) };
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
    function place() {
      var rows = Array.prototype.filter.call(list.children, function (c) { return c !== drag.row && c !== drag.ph && c.classList.contains("wrow"); }), at = null;
      for (var i = 0; i < rows.length; i++) { var b = rows[i].getBoundingClientRect(); if (drag.y < b.top + b.height / 2) { at = rows[i]; break; } }
      list.insertBefore(drag.ph, at);
    }
    function mv(e) { if (!drag) return; drag.y = e.clientY; drag.row.style.top = (e.clientY - drag.off) + "px"; place(); }
    function up() {
      if (!drag) return;
      clearInterval(drag.timer);
      window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      list.insertBefore(drag.row, drag.ph); drag.ph.remove(); drag.row.style.cssText = ""; drag.row.classList.remove("drag");
      var keys = Array.prototype.map.call(list.querySelectorAll(".wrow"), function (r) { return +r.getAttribute("data-k"); });
      drag = null; W = keys.map(byK); render();
    }
    // ---- select + bulk actions ----
    function setSel(fn) { W.forEach(function (a) { a._sel = fn(a); }); render(); }
    app.querySelector(".pick").onclick = function (e) {
      var s = e.target.getAttribute("data-sel"), c = e.target.getAttribute("data-selc");
      if (s === "all") setSel(function () { return true; });
      else if (s === "none") setSel(function () { return false; });
      else if (s === "blank") setSel(function (a) { return isBlank(a.title); });
      else if (c != null) setSel(function (a) { return a.category === c; });
    };
    $("bapply").onclick = function () {
      var c = $("bc").value; if (!c) { msg("Choose a category first.", "bad"); return; }
      W.forEach(function (a) { if (a._sel) a.category = c; }); msg("", ""); render();
    };
    function toEnd(top) {
      var s = W.filter(function (a) { return a._sel; }), o = W.filter(function (a) { return !a._sel; });
      W = top ? s.concat(o) : o.concat(s); render();
    }
    $("btop").onclick = function () { toEnd(true); };
    $("bbot").onclick = function () { toEnd(false); };
    $("bdel").onclick = function () { W.forEach(function (a) { if (a._sel) a._del = true; }); render(); };
    $("bclr").onclick = function () { setSel(function () { return false; }); };
    $("save").onclick = function () {
      var btn = this, gone = W.filter(function (a) { return a._del; });
      if (gone.length && !confirm("Delete " + gone.length + " work(s) permanently?")) return;
      var snapshot = clone(S), rm = [];
      gone.forEach(function (a) { [a.image, a.thumb].forEach(function (p) { if (p && safeRemove(p)) rm.push({ path: p, remove: true }); }); });
      run(btn, function () {
        S.artworks = W.filter(function (a) { return !a._del; }).map(function (a) {
          var o = clone(a); delete o._del; delete o._sel; delete o._k; o.title = (o.title || "").trim() || "Untitled"; return o;
        });
        return publish(rm, "Edit works via site editor").then(function () {
          W = clone(S.artworks).map(function (a, i) { a._k = i; return a; }); render();
        }, function (e) { S = snapshot; throw e; });
      });
    };
  }

  // ----- profile & links -----
  function vProfile() {
    var links = clone(S.links || []), pick = null;
    app.innerHTML = backBtn() + "<h1>Profile &amp; links</h1>" +
      '<div class="card"><label>Photo</label><img class="ava" id="ava" alt="" src="' + esc(S.avatar || "") + '">' +
      '<div><input id="pf" type="file" accept="image/*"></div>' +
      '<label for="sl">Slogan (home page)</label><input id="sl" type="text" value="' + esc(S.slogan) + '">' +
      '<label for="sm">Small text (home page)</label><input id="sm" type="text" value="' + esc(S.smallText) + '">' +
      '<label for="is">Opening screen subtitle</label><input id="is" type="text" value="' + esc(S.introSub) + '">' +
      '<label for="ab">About me (leave a blank line between paragraphs)</label><textarea id="ab">' + esc((S.about || []).join("\n\n")) + "</textarea>" +
      '<label for="em">Contact email (receives messages from the form)</label><input id="em" type="email" value="' + esc(S.contactEmail) + '">' +
      '<label>Links</label><p class="muted">Leave the URL empty to show a box as &ldquo;coming soon&rdquo;.</p><div id="ls"></div>' +
      '<button class="sm" id="la" type="button" style="margin-top:10px">+ Add link</button></div>' +
      '<button class="btn" id="save" type="button">Save changes</button><div class="msg" id="msg" role="status"></div>';
    bindBack();
    function renderL() {
      $("ls").innerHTML = links.map(function (l, i) {
        return '<div class="lrow"><input type="text" data-k="label" data-i="' + i + '" placeholder="Name (e.g. Instagram)" value="' + esc(l.label) + '">' +
          '<input type="text" data-k="handle" data-i="' + i + '" placeholder="@handle (optional)" value="' + esc(l.handle) + '">' +
          '<input type="url" data-k="url" data-i="' + i + '" placeholder="https://..." value="' + esc(l.url) + '">' +
          '<button class="sm del" data-r="' + i + '" type="button">Remove</button></div>';
      }).join("");
    }
    renderL();
    $("ls").oninput = function (e) { var i = e.target.getAttribute("data-i"), k = e.target.getAttribute("data-k"); if (i != null && k) links[+i][k] = e.target.value; };
    $("ls").onclick = function (e) { var r = e.target.getAttribute("data-r"); if (r != null) { links.splice(+r, 1); renderL(); } };
    $("la").onclick = function () { links.push({ label: "", handle: "", url: "" }); renderL(); };
    $("pf").onchange = function () { pick = this.files[0] || null; if (pick) $("ava").src = URL.createObjectURL(pick); };
    $("save").onclick = function () {
      var btn = this, snapshot = clone(S), extra = [];
      for (var i = 0; i < links.length; i++) {
        var u = (links[i].url || "").trim();
        if (u && !/^https?:\/\//i.test(u)) { msg("Link " + (i + 1) + ": the URL must start with https://", "bad"); return; }
        if (!(links[i].label || "").trim()) { msg("Link " + (i + 1) + " needs a name.", "bad"); return; }
      }
      run(btn, function () {
        var step = Promise.resolve();
        if (pick) {
          step = convert(pick, 512, .85, true).then(function (A) {
            return b64(A.blob).then(function (d) {
              var p = "images/profile-" + newId(0) + "." + A.ext;
              extra.push({ path: p, b64: d });
              if (safeRemove(S.avatar) && S.avatar !== p) extra.push({ path: S.avatar, remove: true });
              S.avatar = p;
            });
          });
        }
        return step.then(function () {
          S.slogan = $("sl").value.trim(); S.smallText = $("sm").value.trim(); S.introSub = $("is").value.trim();
          S.about = $("ab").value.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
          S.contactEmail = $("em").value.trim();
          S.links = links.map(function (l) { return { label: l.label.trim(), handle: (l.handle || "").trim(), url: (l.url || "").trim() }; });
          return publish(extra, "Edit profile and links via site editor");
        }).then(function () { pick = null; }, function (e) { S = snapshot; throw e; });
      });
    };
  }

  // ---------- start ----------
  outBtn.onclick = function () { lsSet("nk", ""); token = ""; S = null; setScreen("login"); };
  token = lsGet("nk");
  if (token) {
    app.innerHTML = '<p class="muted">Signing in...</p>';
    gh("/repos/" + REPO).then(function () { setScreen("home"); }).catch(function () { token = ""; lsSet("nk", ""); setScreen("login"); });
  } else { setScreen("login"); }
})();
