window.PF_DATA = {
    skills: [
        { title: "CS fundamentals", icon: "code", items: [["Programming", "code"], ["Python", "braces"], ["Java", "coffee"], ["DSA", "network"], ["OOP", "box"], ["Computer Networks", "globe"], ["Linux", "terminal"], ["SQL", "database"], ["Databases", "server"], ["Web Technologies", "layout"], ["Software Engineering", "branch"], ["System Design", "layers"]] },
        { title: "AI / Machine learning", icon: "nodes", items: [["Python", "braces"], ["Machine Learning", "trend"], ["Feature Engineering", "sliders"], ["scikit-learn", "flask"], ["NLP", "message"], ["Computer Vision", "eye"], ["Deep Learning", "nodes"], ["PyTorch", "flame"], ["TensorFlow", "cpu"], ["Transformers", "zap"], ["LLMs", "sparkles"]] },
        { title: "Soft and general skills", icon: "users", items: [["Problem Solving", "bulb"], ["Communication", "message"], ["Teamwork", "users"], ["Time Management", "clock"], ["Critical Thinking", "search"], ["Adaptability", "refresh"], ["Leadership", "flag"], ["Continuous Learning", "book"], ["Technical Writing", "pen"], ["Presentation", "monitor"]] }
    ],
    certificates: [
        { title: "CS50x: Introduction to Computer Science", issuer: "CS50", year: "2025", link: "https://certificates.cs50.io/3ce7a330-d019-45cd-a8d0-3e1020df2dba.pdf?size=letter" },
        { title: "Google AI Essentials", issuer: "GOOGLE", year: "2025", link: "https://www.coursera.org/account/accomplishments/specialization/TW223S8ZCCXQ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n" },
        { title: "AI Agents: Intensive Vibe Coding", issuer: "KAGGLE", year: "2026", link: "https://www.kaggle.com/certification/badges/muzammilbughio/108" },
        { title: "Crash Course on Python", issuer: "GOOGLE", year: "2025", link: "https://www.coursera.org/account/accomplishments/verify/J7F2Q7TDVY8G?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course" },
        { title: "CS50 SQL", issuer: "CS50", year: "2025", link: "https://certificates.cs50.io/3ce7a330-d019-45cd-a8d0-3e1020df2dba.pdf?size=letter" },
        { title: "Google Prompting Essentials", issuer: "GOOGLE", year: "2025", link: "https://coursera.org/share/bd1cd1d16d1d3432669747f80644b34e" }
    ],
    projects: [
        { title: "Digit classifier", description: "A CNN trained on MNIST that reaches 99% test accuracy, with a page where you draw a digit and see the prediction.", tags: ["Python", "PyTorch"], github: "#", live: "https://mnistdigits-project.streamlit.app/" },
        { title: "Cat vs Dog Classifier", description: "A PyTorch-based CNN that classifies uploaded images as cats or dogs using deep learning.", tags: ["Python", "PyTorch"], github: "#", live: "https://catvsdog-classifierdl.streamlit.app/" },
        { title: "Spam Classifier", description: "An NLP-based machine learning model that detects spam messages using TF-IDF vectorization and classification.", tags: ["Python", "PyTorch"], github: "#", live: "https://grf6jwcyjdarvxtzrsr3w7.streamlit.app/" }
    ],
    research: []
};

window.PF = (function () {
    var P = {
        code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
        braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
        coffee: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
        network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3h14v3M12 13V8"/>',
        box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
        globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
        terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
        database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
        server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/>',
        layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
        branch: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
        layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
        trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
        sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
        flask: '<path d="M9 3h6"/><path d="M10 3v6L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/>',
        message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
        nodes: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6l3.5 5M7 18l3.5-5M13.5 11L17 7M13.5 13L17 17"/>',
        flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.2-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3 0 1.4 1 2.5 2.5 2.5z"/>',
        cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
        zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
        sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
        bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
        users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
        refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
        flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
        award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.9L17 23l-5-3-5 3 1.5-9.1"/>',
        github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
        ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
        folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>'
    };
    var MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return {
        ic: function (n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.code) + '</svg>'; },
        esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return MAP[c]; }); },
        url: function (u) { u = String(u || '#'); return /^(https?:\/\/|mailto:|#|\/|\.\/)/i.test(u) ? u : '#'; },
        rng: function (s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; },
        list: function (o) {
            var main = document.getElementById(o.main), more = document.getElementById(o.more), btn = document.getElementById(o.btn);
            if (!main) return;
            var items = Array.isArray(o.items) ? o.items : [];
            function draw(arr) { return arr.map(function (it) { try { return o.render(it); } catch (e) { console.warn('[portfolio] bad item skipped', it, e); return ''; } }).join(''); }
            if (!items.length) { main.innerHTML = o.empty || ''; return; }
            main.innerHTML = draw(items.slice(0, 3));
            var rest = items.slice(3);
            if (!rest.length || !more || !btn) return;
            more.innerHTML = draw(rest); btn.hidden = false;
            var label = btn.textContent;
            btn.addEventListener('click', function () { var open = more.hidden; more.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); btn.textContent = open ? 'Show less' : label; });
        }
    };
})();

(function () {
    try {
        var el = document.getElementById('skillGrid'), d = window.PF_DATA && PF_DATA.skills;
        if (!el || !Array.isArray(d)) return;
        el.innerHTML = d.map(function (g) {
            return '<article class="card skillcard"><h3><span class="tile">' + PF.ic(g.icon) + '</span>' + PF.esc(g.title) + '</h3><div class="chips">' +
                (g.items || []).map(function (s) { return '<span class="chip">' + PF.ic(s[1]) + PF.esc(s[0]) + '</span>'; }).join('') + '</div></article>';
        }).join('');
    } catch (e) { console.warn('[portfolio] skills', e); }
})();

(function () {
    try {
        PF.list({
            main: 'certMain', more: 'certMore', btn: 'certBtn', items: window.PF_DATA && PF_DATA.certificates,
            render: function (c) { return '<article class="card"><span class="tile">' + PF.ic('award') + '</span><h3>' + PF.esc(c.title) + '</h3><p class="meta">' + PF.esc(c.issuer) + ' · ' + PF.esc(c.year) + '</p><a class="l" href="' + PF.url(c.link) + '" target="_blank" rel="noopener noreferrer">View certificate</a></article>'; }
        });
    } catch (e) { console.warn('[portfolio] certificates', e); }
})();

(function () {
    try {
        PF.list({
            main: 'projMain', more: 'projMore', btn: 'projBtn', items: window.PF_DATA && PF_DATA.projects,
            render: function (p) {
                return '<article class="card pcard"><span class="tile">' + PF.ic('folder') + '</span><h3>' + PF.esc(p.title) + '</h3><p>' + PF.esc(p.description) + '</p><div class="pills">' +
                    (p.tags || []).map(function (t) { return '<span class="pill">' + PF.esc(t) + '</span>'; }).join('') + '</div><div class="actions"><a class="btn ghost sm" href="javascript:void(0)" style="opacity: 0.5; cursor: not-allowed; pointer-events: none;">' + PF.ic('github') + '<span><span class="long">View on </span>GitHub</span></a><a class="btn primary sm" href="' + PF.url(p.live) + '" target="_blank" rel="noopener noreferrer">' + PF.ic('ext') + '<span>Live demo</span></a></div></article>';
            }
        });
    } catch (e) { console.warn('[portfolio] projects', e); }
})();

(function () {
    try {
        PF.list({
            main: 'resMain', more: 'resMore', btn: 'resBtn', items: window.PF_DATA && PF_DATA.research,
            empty: '<div class="card empty"><span class="tile">' + PF.ic('flask') + '</span><p style="margin:0">Research work will appear here. Nothing added yet.</p></div>',
            render: function (r) { return '<article class="card"><span class="tile">' + PF.ic('flask') + '</span><h3>' + PF.esc(r.title) + '</h3><p>' + PF.esc(r.description) + '</p><a class="l" href="' + PF.url(r.link) + '" target="_blank" rel="noopener noreferrer">Read more</a></article>'; }
        });
    } catch (e) { console.warn('[portfolio] research', e); }
})();

(function () {
    try {
        var row = document.getElementById('stageRow'), btn = document.getElementById('meBtn');
        if (!row || !btn) return;
        var nav = document.getElementById('navAbout'), pill = document.getElementById('aboutPill'), x = document.getElementById('aboutClose'), stage = document.querySelector('.stage');
        function set(o) { row.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
        btn.addEventListener('click', function () { set(!row.classList.contains('open')); });
        if (pill) pill.addEventListener('click', function () { set(true); });
        if (x) x.addEventListener('click', function () { set(false); btn.focus(); });
        if (nav) nav.addEventListener('click', function (e) { e.preventDefault(); set(true); if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
        addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    } catch (e) { console.warn('[portfolio] about', e); }
})();

(function () {
    try {
        var title = document.querySelector('.title'); if (!title) return;
        var aiml = title.querySelector('.aiml'), eng = title.querySelector('.eng'); if (!aiml || !eng) return;
        function fit() {
            try {
                title.style.width = ''; eng.style.letterSpacing = '0px';
                var Wa = aiml.getBoundingClientRect().width; title.style.width = Wa + 'px';
                var S = 0, L = eng.children; for (var k = 0; k < L.length; k++) S += L[k].getBoundingClientRect().width;
                var T = Wa + 10; eng.style.letterSpacing = S > T ? ((T - S) / L.length) + 'px' : '0px';
                var cs1 = getComputedStyle(aiml), cs2 = getComputedStyle(eng), c = document.createElement('canvas').getContext('2d');
                var f1 = parseFloat(cs1.fontSize), f2 = parseFloat(cs2.fontSize), lh1 = f1 * .95, lh2 = f2 * .95;
                c.font = '800 ' + f1 + 'px ' + cs1.fontFamily; var m1 = c.measureText('AI');
                c.font = '800 ' + f2 + 'px ' + cs2.fontFamily; var m2 = c.measureText('E');
                var base1 = (lh1 - (m1.fontBoundingBoxAscent + m1.fontBoundingBoxDescent)) / 2 + m1.fontBoundingBoxAscent;
                var base2 = (lh2 - (m2.fontBoundingBoxAscent + m2.fontBoundingBoxDescent)) / 2 + m2.fontBoundingBoxAscent;
                eng.style.marginTop = (base1 - 1 - (base2 - m2.actualBoundingBoxAscent) - lh1) + 'px';
            } catch (e) { }
        }
        fit(); addEventListener('resize', fit); addEventListener('load', fit);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    } catch (e) { console.warn('[portfolio] title', e); }
})();

(function () {
    try {
        var hc = document.getElementById('hills'); if (!hc) return;
        var h = hc.getContext('2d'), HW = hc.width, HH = hc.height, BW = 24, r2 = PF.rng(21);
        function ridge(base, amp, top, side) {
            var y = base;
            for (var x = 0; x < HW; x += BW) {
                y += (r2() - .5) * amp; y = Math.max(base - 60, Math.min(base + 40, y)); var yy = Math.round(y / BW) * BW;
                var g = h.createLinearGradient(0, yy, 0, HH); g.addColorStop(0, side[0]); g.addColorStop(1, side[1]);
                h.fillStyle = g; h.fillRect(x, yy, BW, HH - yy); h.fillStyle = top; h.fillRect(x, yy, BW, BW / 2);
            }
        }
        ridge(125, 34, '#8FD0A0', ['#7DBB8E', '#5FA27A']); ridge(185, 40, '#68C04A', ['#4E9A2B', '#3C7A22']);
    } catch (e) { console.warn('[portfolio] hills', e); }
})();

(function () {
    try {
        var q = PF.rng(2), tc = document.createElement('canvas'); tc.width = tc.height = 16; var tx = tc.getContext('2d');
        var pal = [['#6E2B2B', .35], ['#7F3535', .25], ['#5A2121', .2], ['#8E4040', .1], ['#A04A3A', .07], ['#E0701F', .03]];
        for (var j = 0; j < 16; j++) for (var i = 0; i < 16; i++) { var v = q(), k = 0, a = 0; for (var m = 0; m < pal.length; m++) { a += pal[m][1]; if (v < a) { k = m; break; } } tx.fillStyle = pal[k][0]; tx.fillRect(i, j, 1, 1); }
        document.documentElement.style.setProperty('--t-nether', 'url(' + tc.toDataURL() + ')');

        var cv = document.getElementById('embers'); if (!cv) return;
        var c = cv.getContext('2d'), el = cv.parentNode, ps = [], run = false, W = 0, H = 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        function mk(init) { return { x: Math.random() * W, y: init ? Math.random() * H : H + 10, r: .6 + Math.random() * 1.6, v: .12 + Math.random() * .35, ph: Math.random() * 6.28, a: .25 + Math.random() * .45 }; }
        function size() { W = cv.width = el.clientWidth; H = cv.height = el.clientHeight; ps = []; var n = Math.min(Math.round(W * H / 22000), 70); for (var i = 0; i < n; i++) ps.push(mk(true)); }
        function frame(t) {
            c.clearRect(0, 0, W, H);
            ps.forEach(function (p, i) {
                if (!still) { p.y -= p.v; p.x += Math.sin(t * .0007 + p.ph) * .25; if (p.y < -10) ps[i] = p = mk(false); }
                var f = .7 + .3 * Math.sin(t * .003 + p.ph); c.beginPath(); c.fillStyle = 'rgba(235,140,70,' + (p.a * f) + ')'; c.shadowColor = 'rgba(255,120,40,.8)'; c.shadowBlur = p.r * 5; c.arc(p.x, p.y, p.r, 0, 6.3); c.fill();
            });
            if (run && !still) requestAnimationFrame(frame);
        }
        size(); frame(0); addEventListener('resize', function () { size(); frame(0); });
        if (!still && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !run) { run = true; requestAnimationFrame(frame); } else if (!v) run = false; }).observe(el);
    } catch (e) { console.warn('[portfolio] nether background', e); }
})();

(function () {
    try {
        var ic2 = document.getElementById('islands'); if (!ic2) return;
        var n = ic2.getContext('2d'), B = 16;
        function island(cx, cy, w) {
            var rows = Math.max(3, Math.round(w / 2));
            for (var j = 0; j < rows; j++) {
                var rw = w - j * 2; if (rw < 1) break; var x0 = cx - Math.floor(rw / 2) * B, y = cy + j * B;
                for (var k = 0; k < rw; k++) { n.fillStyle = j === 0 ? '#E9E6B0' : j < 2 ? '#CFCB8E' : '#A9A56E'; n.fillRect(x0 + k * B, y, B, B); }
            }
        }
        var glow = n.createRadialGradient(1100, 140, 10, 1100, 140, 300); glow.addColorStop(0, 'rgba(130,95,200,.22)'); glow.addColorStop(1, 'rgba(130,95,200,0)'); n.fillStyle = glow; n.fillRect(0, 0, 1440, 420);
        island(1130, 170, 14); island(1340, 330, 5); island(1260, 60, 7); island(1010, 370, 6);
    } catch (e) { console.warn('[portfolio] end background', e); }
})();