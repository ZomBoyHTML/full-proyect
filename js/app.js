/* ==========================================================
   LÓGICA DE LA MAQUETA (no necesitas tocar este archivo).
   Los datos se editan en js/config.js y los textos en los .html
========================================================== */
(function () {
  var S = window.SITE || {};
  var p = document.body.dataset.p;
  var q = function (s) { return document.querySelector(s); };
  var qa = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var POSTS = S.posts || [];
  var up = function (s) { return (s || "").toUpperCase(); };

  /* Logo: pieza de ajedrez (el rey), dibujada en SVG; sin archivos de imagen */
  var rey = function (cls, id) {
    return '<svg class="' + cls + '" viewBox="0 0 100 100" role="img" aria-label="Logo"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e63"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#' + id + ')"/><g fill="#fff"><rect x="47" y="13" width="6" height="17" rx="1.5"/><rect x="41" y="19" width="18" height="6" rx="1.5"/><path d="M31 46c0-9 8-15 19-15s19 6 19 15l-4 8H35z"/><path d="M38 55h24l4 14H34z"/><rect x="27" y="69" width="46" height="7" rx="2.5"/><rect x="23" y="76" width="54" height="8" rx="3"/></g></svg>';
  };

  /* Cabecera */
  q("#top").innerHTML =
    '<div class="bar"><a href="' + (S.pedir || "#") + '" target="_blank" rel="noopener">' + (S.barra || "").replace(/</g, "&lt;") + '</a></div>' +
    '<header><a href="index.html">' + rey("logo", "g1") + '</a><div class="brand">' + up(S.nombre) + '</div></header>' +
    '<nav aria-label="Principal">' +
    (S.nav || []).map(function (n) { return '<a href="' + n[0] + '.html"' + (n[0] === p ? ' class="on"' : "") + ">" + n[1] + "</a>"; }).join("") +
    "</nav>";

  /* Pie */
  var R = S.redes || {};
  q("#foot").innerHTML =
    '<footer><div class="f-top"><div><div class="brand">' + up(S.nombre) + '</div><p class="mut" data-dir></p></div>' +
    '<div class="f-social">' +
    '<a href="' + (R.facebook || "#") + '" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/></svg></a>' +
    '<a href="' + (R.instagram || "#") + '" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a>' +
    '</div></div>' +
    '<div class="f-grid">' +
    '<div class="f-col"><h3 class="f-h">Explora</h3><a href="index.html">Inicio</a><a href="carta.html">Carta</a><a href="combos.html">Combos</a><a href="delivery.html">Delivery</a></div>' +
    '<div class="f-col"><h3 class="f-h">Empresa</h3><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a><a href="pagos.html">Métodos de pago</a><a href="trabaja.html">Trabaja con nosotros</a></div>' +
    '<div class="f-col f-hor"><h3 class="f-h">Horario</h3><p class="f-open" data-abierto></p>' +
    (S.horario || []).map(function (h) { return "<p>" + h.dias + "<br>" + h.abre + "–" + h.cierra + "</p>"; }).join("") +
    '</div></div>' +
    '<div class="footer-sellos"><div class="sello"><span class="sello-ph">Sello 1</span></div><div class="sello"><span class="sello-ph">Sello 2</span></div><div class="sello"><span class="sello-ph">Sello 3</span></div></div>' +
    '<div class="f-mark" aria-hidden="true">' + up(S.nombre) + '</div>' +
    '<p class="f-copy mut">© ' + new Date().getFullYear() + " " + (S.nombre || "") + "</p></footer>";

  /* Datos de contacto y enlaces (atributos data-* en los .html) */
  var ext = function (e) { e.target = "_blank"; e.rel = "noopener"; };
  qa("[data-nombre]").forEach(function (e) { e.textContent = S.nombre || ""; });
  qa("[data-dir]").forEach(function (e) { e.textContent = S.direccion || ""; });
  qa("[data-tel]").forEach(function (e) { e.href = "tel:" + (S.telefono || "").replace(/[^\d+]/g, ""); e.textContent = S.telefono || ""; });
  qa("[data-wsp]").forEach(function (e) { e.href = "https://wa.me/" + (S.whatsapp || "").replace(/\D/g, ""); ext(e); });
  qa("[data-mail]").forEach(function (e) { e.href = "mailto:" + (S.correo || ""); if (!e.classList.contains("btn")) e.textContent = S.correo || ""; });
  qa("[data-pedir]").forEach(function (e) { e.href = S.pedir || "#"; ext(e); });
  qa("[data-ruta]").forEach(function (e) { e.href = S.ruta || "#"; ext(e); });
  qa("[data-mapa]").forEach(function (e) {
    e.innerHTML = S.mapa
      ? '<iframe title="Mapa" src="' + S.mapa + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>'
      : '<div class="map-ph">Aquí va tu mapa. Pega la URL de incrustación de Google Maps en js/config.js (campo "mapa").</div>';
  });

  /* Estado "Abierto ahora" (según S.horario) */
  (function () {
    var els = qa("[data-abierto]");
    if (!els.length || !(S.horario || []).length) return;
    var n = S.zona ? new Date(new Date().toLocaleString("en-US", { timeZone: S.zona })) : new Date();
    var min = function (t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; };
    var h = S.horario.filter(function (x) { return x.dow.indexOf(n.getDay()) > -1; })[0];
    var m = n.getHours() * 60 + n.getMinutes();
    var open = !!h && m >= min(h.abre) && m < min(h.cierra);
    var t = !h ? "Cerrado hoy" : open ? "Abierto ahora · cierra a las " + h.cierra : m < min(h.abre) ? "Cerrado · abre hoy a las " + h.abre : "Cerrado · abre mañana";
    els.forEach(function (e) { e.classList.toggle("si", open); e.classList.toggle("no", !open); e.textContent = t; });
  })();

  /* Galerías (Carta y Combos): imágenes de config o bloques de relleno */
  qa("[data-gal]").forEach(function (e) {
    var a = (e.dataset.gal === "combos" ? S.combos : S.carta) || [];
    var n = e.dataset.gal === "combos" ? 4 : 6;
    e.innerHTML = a.length
      ? a.map(function (u, i) { return '<a href="' + u + '"><img src="' + u + '" loading="lazy" alt="Imagen ' + (i + 1) + '"></a>'; }).join("")
      : new Array(n + 1).join('<span class="gph">Imagen</span>');
  });

  /* Blog: miniatura (foto o bloque de relleno) */
  var thumb = function (b) { return b.foto ? '<img src="' + b.foto + '" alt="" loading="lazy" decoding="async">' : '<span class="ph"></span>'; };
  qa("[data-blog]").forEach(function (e) {
    e.innerHTML = POSTS.slice(0, +e.dataset.blog).map(function (b) {
      return '<a class="bi" href="articulo.html#' + b.id + '">' + thumb(b) + "<span><b>" + b.titulo + "</b><small>" + b.fecha + "</small></span></a>";
    }).join("");
  });
  qa("[data-bgrid]").forEach(function (e) {
    e.className = "bp-grid";
    e.innerHTML = POSTS.map(function (b) {
      var u = "articulo.html#" + b.id;
      return '<article class="bp"><a class="bp-img" href="' + u + '">' + thumb(b) + '</a><div class="bp-t"><small>' + b.fecha + "</small><h3>" + b.titulo + "</h3>" +
        (b.resumen ? "<p>" + b.resumen + "</p>" : "") + '<a class="bp-a" href="' + u + '">Leer artículo →</a></div></article>';
    }).join("");
  });

  /* Página de artículo: articulo.html#id */
  var art = q("#art");
  if (art && POSTS.length) {
    var md = function (t) {
      var esc = function (x) { return x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
      var inl = function (x) {
        return esc(x).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\[(.+?)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
      };
      return t.trim().split(/\n\s*\n/).map(function (blk) {
        var ls = blk.trim().split("\n");
        if (/^## /.test(ls[0])) return "<h2>" + inl(ls[0].slice(3)) + "</h2>";
        if (ls.every(function (l) { return /^- /.test(l); })) return "<ul>" + ls.map(function (l) { return "<li>" + inl(l.slice(2)) + "</li>"; }).join("") + "</ul>";
        return "<p>" + ls.map(inl).join("<br>") + "</p>";
      }).join("");
    };
    var vecino = function (i, lbl) {
      return i < 0 || i >= POSTS.length ? "<span></span>" : '<a href="articulo.html#' + POSTS[i].id + '"><small>' + lbl + "</small><b>" + POSTS[i].titulo + "</b></a>";
    };
    var mostrar = function () {
      var id = location.hash.slice(1), n = 0;
      POSTS.forEach(function (x, i) { if (x.id === id) n = i; });
      var b = POSTS[n], txt = (window.BODY && window.BODY[b.id]) || "";
      art.innerHTML =
        '<a class="ar-back" href="blog.html">← Volver al blog</a>' +
        '<header class="ar-h"><small>' + b.fecha + "</small><h1>" + b.titulo + "</h1>" + (b.resumen ? '<p class="ar-lead">' + b.resumen + "</p>" : "") + "</header>" +
        (b.foto ? '<figure class="ar-fig"><img src="' + b.foto + '" alt="" decoding="async"></figure>' : "") +
        (txt ? '<div class="ar-body">' + md(txt) + "</div>" : "") +
        (b.enlace ? '<p class="ar-cta"><a class="btn o" href="' + b.enlace + '" target="_blank" rel="noopener">Ver artículo original</a></p>' : "") +
        '<div class="ar-nav">' + vecino(n + 1, "← Más antigua") + vecino(n - 1, "Más reciente →") + "</div>";
      document.title = b.titulo + " | " + (S.nombre || "");
      window.scrollTo(0, 0);
    };
    mostrar();
    addEventListener("hashchange", mostrar);
  }

  /* Visor de imágenes (galerías) */
  qa(".gal a").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      var l = document.createElement("div");
      l.className = "lb";
      l.innerHTML = '<b>×</b><img src="' + a.href + '" alt="">';
      l.onclick = function () { l.remove(); };
      document.body.appendChild(l);
    });
  });
  document.addEventListener("keydown", function (e) { var l = q(".lb"); if (e.key === "Escape" && l) l.remove(); });

  /* Aparición al desplazar */
  var rv = qa(".hero .in>*,.club,.sec>h2,.sec>.k,.card,.panel,.gal a,.gal .gph,.split>div,.mid>*,.pt");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e, i) { e.classList.add("rv"); e.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(e); });
  }

  /* Club / suscripción por correo */
  var cf = q("#club");
  if (cf) {
    cf.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = cf.querySelector(".club-msg"), em = cf.email.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) { m.textContent = "Escribe un correo válido."; return; }
      if (!S.formulario) { m.textContent = "Falta configurar el campo formulario en js/config.js."; return; }
      m.textContent = "Enviando…";
      fetch(S.formulario, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email: em, _subject: "Nuevo suscriptor" }) })
        .then(function (r) { if (!r.ok) throw 0; m.textContent = "¡Gracias por tu mensaje!"; cf.reset(); })
        .catch(function () { m.textContent = "No se pudo enviar. Inténtalo de nuevo."; });
    });
  }

  /* Animación de entrada: el rey gira y sube hasta el logo de la cabecera */
  function splash(done) {
    window.scrollTo(0, 0);
    var s = document.createElement("div");
    s.id = "sp";
    s.innerHTML = '<div class="w">' + rey("rey", "g2") + "<h2>" +
      up(S.nombre).split("").map(function (c, i) { return '<span style="animation-delay:' + (i * 0.13 + 0.2) + 's">' + (c === " " ? "&nbsp;" : c) + "</span>"; }).join("") + "</h2></div>";
    document.body.appendChild(s);
    var hl = q(".logo"), im = s.querySelector("svg"), h2 = s.querySelector("h2");
    hl.style.opacity = 0;
    setTimeout(function () { if (s.parentNode) { hl.style.opacity = 1; s.remove(); if (done) done(); } }, 8000);
    im.animate([{ opacity: 0, transform: "scale(.3) rotate(0deg)" }, { opacity: 1, transform: "scale(1) rotate(720deg)" }],
      { duration: 1500, delay: 1200, fill: "both", easing: "cubic-bezier(.2,.8,.2,1)" }).finished.then(function () {
      var a = im.getBoundingClientRect(), b = hl.getBoundingClientRect(),
        dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2, sc = b.width / a.width;
      h2.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "both" });
      s.animate([{ background: "#0b0b0c" }, { background: "rgba(11,11,12,0)" }], { duration: 900, delay: 250, fill: "both" });
      return im.animate([{ transform: "translate(0,0) scale(1) rotate(720deg)" }, { transform: "translate(" + dx + "px," + dy + "px) scale(" + sc + ") rotate(720deg)" }],
        { duration: 1000, fill: "both", easing: "cubic-bezier(.7,0,.2,1)" }).finished;
    }).then(function () { if (s.parentNode) { hl.style.opacity = 1; s.remove(); if (done) done(); } });
  }
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  if ((p === "ingresa" || p === "index") && !calm) {
    var seen = 0;
    try { seen = sessionStorage.getItem("sp"); sessionStorage.setItem("sp", 1); } catch (e) {}
    if (!seen) splash();
  }
})();
