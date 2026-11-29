/* ==========================================================
   WebGIS UI – search bar, popup rapi, skala
   Dimuat SETELAH qgis2web.js (memakai map, layer & fungsi popup-nya).
   ========================================================== */
(function () {
    'use strict';

    var nf = new Intl.NumberFormat('id-ID');

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c];
        });
    }
    function norm(s) {
        return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .toLowerCase().replace(/\s+/g, ' ').trim();
    }

    /* ---------- popup: hanya field penting, label Indonesia ---------- */
    function num(v) { return nf.format(v); }
    function raw(v) { return String(Math.round(Number(v))); }

    lyr_JumlahPenduduk_1.set('popupConfig', {
        title: function (f) { return f.get('namobj') ? 'Kecamatan ' + f.get('namobj') : 'Kecamatan'; },
        rows: [
            ['jum_pdd', 'Jumlah penduduk', function (v) { return num(v) + ' jiwa'; }],
            ['wadmkk', 'Kabupaten'],
            ['wadmpr', 'Provinsi']
        ]
    });
    lyr_SebaranSekolah_3.set('popupConfig', {
        title: function (f) { return f.get('nama_satua') || 'Sekolah'; },
        rows: [
            ['bentuk_pen', 'Jenjang'],
            ['status_sek', 'Status'],
            ['npsn', 'NPSN', raw],
            ['kecamatan', 'Kecamatan'],
            ['desa', 'Desa'],
            ['dusun', 'Dusun'],
            ['jumlah_rom', 'Jumlah rombel', num],
            ['siswa_l', 'Siswa laki-laki', num],
            ['siswa_p', 'Siswa perempuan', num],
            ['siswa_tota', 'Total siswa', num],
            ['skl_plyan', 'Skala pelayanan']
        ]
    });
    lyr_JaringanJalan_2.set('popupConfig', {
        title: function (f) { return f.get('namobj') || 'Jalan tanpa nama'; },
        rows: [['remark', 'Kelas jalan']]
    });

    var originalCreatePopupField = createPopupField;
    createPopupField = function (feature, keys, layer) {
        var cfg = layer.get('popupConfig');
        if (!cfg) { return originalCreatePopupField(feature, keys, layer); }
        var html = '<tr><td colspan="2" class="popup-name">' + esc(cfg.title(feature)) + '</td></tr>';
        cfg.rows.forEach(function (r) {
            var v = feature.get(r[0]);
            if (v === null || v === undefined || v === '') { return; }
            if (r[2]) { v = r[2](v); } else if (typeof v === 'number') { v = num(v); }
            html += '<tr><th>' + esc(r[1]) + '</th><td>' + esc(v) + '</td></tr>';
        });
        return html;
    };

    /* ---------- skala ---------- */
    map.addControl(new ol.control.ScaleLine({
        units: 'metric',
        target: document.getElementById('bottom-left-container')
    }));

    /* ---------- search bar ---------- */
    var box = document.getElementById('search-box');
    var input = document.getElementById('search-input');
    var clearBtn = document.getElementById('search-clear');
    var list = document.getElementById('search-results');
    if (!box || !input || !list) { return; }

    // lapisan penanda hasil pencarian
    var hlSource = new ol.source.Vector();
    var ringOuter = new ol.style.Style({
        image: new ol.style.Circle({
            radius: 14,
            fill: new ol.style.Fill({color: 'rgba(255, 212, 59, 0.28)'}),
            stroke: new ol.style.Stroke({color: '#ffd43b', width: 3})
        })
    });
    var ringInner = new ol.style.Style({
        image: new ol.style.Circle({
            radius: 3.5,
            fill: new ol.style.Fill({color: '#0b2545'})
        })
    });
    var polyCasing = new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0, 0, 0, 0.55)', width: 6})
    });
    var polyLine = new ol.style.Style({
        stroke: new ol.style.Stroke({color: '#ffd43b', width: 3}),
        fill: new ol.style.Fill({color: 'rgba(255, 212, 59, 0.16)'})
    });
    map.addLayer(new ol.layer.Vector({
        source: hlSource,
        zIndex: 800,
        displayInLayerSwitcher: false,
        style: function (f) {
            return f.getGeometry().getType() === 'Point' ? [ringOuter, ringInner] : [polyCasing, polyLine];
        }
    }));

    // indeks pencarian: kecamatan + sekolah
    var index = [];
    jsonSource_JumlahPenduduk_1.getFeatures().forEach(function (f) {
        var name = f.get('namobj');
        if (!name) { return; }
        var pop = f.get('jum_pdd');
        index.push({
            type: 'kecamatan', layer: lyr_JumlahPenduduk_1, feature: f, label: String(name),
            sub: 'Kecamatan' + (pop ? ' · ' + num(pop) + ' jiwa' : ''),
            icon: 'fa-map-marker-alt',
            nName: norm(name), nExtra: 'kecamatan'
        });
    });
    jsonSource_SebaranSekolah_3.getFeatures().forEach(function (f) {
        var name = f.get('nama_satua');
        if (!name) { return; }
        var jenis = [f.get('bentuk_pen'), f.get('status_sek')].filter(Boolean).join(' ');
        var wilayah = [f.get('desa') ? 'Desa ' + f.get('desa') : '', f.get('kecamatan') ? 'Kec. ' + f.get('kecamatan') : '']
            .filter(Boolean).join(', ');
        index.push({
            type: 'sekolah', layer: lyr_SebaranSekolah_3, feature: f, label: String(name),
            sub: [jenis, wilayah].filter(Boolean).join(' · '),
            icon: 'fa-school',
            nName: norm(name),
            nExtra: norm([f.get('desa'), f.get('kecamatan'), f.get('dusun'), f.get('bentuk_pen'), f.get('status_sek')].join(' '))
        });
    });

    function runSearch(q) {
        var nq = norm(q);
        if (nq.length < 2) { return null; }
        var tokens = nq.split(' ');
        var found = [];
        index.forEach(function (it) {
            var hay = it.nName + ' ' + it.nExtra;
            for (var i = 0; i < tokens.length; i++) {
                if (hay.indexOf(tokens[i]) === -1) { return; }
            }
            var score;
            if (it.nName === nq) { score = 0; }
            else if (it.nName.indexOf(nq) === 0) { score = 1; }
            else if (it.nName.indexOf(nq) > -1) { score = 2; }
            else if (tokens.every(function (t) { return it.nName.indexOf(t) > -1; })) { score = 3; }
            else { score = 4; }
            found.push({it: it, score: score});
        });
        found.sort(function (a, b) {
            return a.score - b.score
                || (a.it.type === b.it.type ? 0 : (a.it.type === 'kecamatan' ? -1 : 1))
                || a.it.label.localeCompare(b.it.label);
        });
        return {tokens: tokens, items: found.map(function (r) { return r.it; })};
    }

    function highlightText(text, tokens) {
        var parts = tokens.filter(Boolean).map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
        if (!parts.length) { return esc(text); }
        var re = new RegExp('(' + parts.join('|') + ')', 'gi');
        return text.split(re).map(function (p, i) {
            return i % 2 ? '<mark>' + esc(p) + '</mark>' : esc(p);
        }).join('');
    }

    var MAX_SHOWN = 12;
    var shown = [];
    var activeIdx = -1;

    function setActive(i) {
        var nodes = list.querySelectorAll('.sr-item');
        if (activeIdx >= 0 && nodes[activeIdx]) { nodes[activeIdx].classList.remove('active'); }
        activeIdx = i;
        if (i >= 0 && nodes[i]) {
            nodes[i].classList.add('active');
            if (nodes[i].scrollIntoView) { nodes[i].scrollIntoView({block: 'nearest'}); }
        }
    }

    function closeList() {
        box.classList.remove('open');
        activeIdx = -1;
    }

    function render() {
        box.classList.toggle('has-value', input.value.length > 0);
        var res = runSearch(input.value);
        if (!res) { list.innerHTML = ''; shown = []; closeList(); return; }
        shown = res.items.slice(0, MAX_SHOWN);
        var html = '';
        if (!shown.length) {
            html = '<li class="sr-note">Tidak ada hasil untuk “' + esc(input.value.trim()) + '”</li>';
        } else {
            shown.forEach(function (it, i) {
                html += '<li class="sr-item" data-i="' + i + '">'
                    + '<span class="sr-icon"><i class="fas ' + it.icon + '"></i></span>'
                    + '<span class="sr-text"><div class="sr-title">' + highlightText(it.label, res.tokens) + '</div>'
                    + '<div class="sr-sub">' + esc(it.sub) + '</div></span></li>';
            });
            if (res.items.length > MAX_SHOWN) {
                html += '<li class="sr-note">' + (res.items.length - MAX_SHOWN)
                    + ' hasil lainnya – ketik lebih spesifik</li>';
            }
        }
        list.innerHTML = html;
        activeIdx = -1;
        box.classList.add('open');
        if (shown.length) { setActive(0); }
    }

    /* ---------- pilih hasil ---------- */
    function popupAnchor(geom) {
        var t = geom.getType();
        if (t === 'MultiPoint') { return geom.getCoordinates()[0]; }
        if (t === 'Point') { return geom.getCoordinates(); }
        try {
            var c = t === 'MultiPolygon' ? geom.getInteriorPoints().getCoordinates()[0] : geom.getInteriorPoint().getCoordinates();
            return [c[0], c[1]];
        } catch (e) {
            return ol.extent.getCenter(geom.getExtent());
        }
    }

    function openPopup(it, coord) {
        var c = document.getElementById('popup-content');
        var p = document.getElementById('popup');
        c.innerHTML = '<ul><li><table><a><b>' + esc(it.layer.get('popuplayertitle')) + '</b></a>'
            + createPopupField(it.feature, it.feature.getKeys(), it.layer) + '</table></li></ul>';
        p.style.display = 'block';
        overlayPopup.setPosition(coord);
    }

    function clearSelection() {
        hlSource.clear();
        var p = document.getElementById('popup');
        if (p) { p.style.display = 'none'; }
    }

    function selectItem(it) {
        closeList();
        input.value = it.label;
        box.classList.add('has-value');
        input.blur();
        hlSource.clear();
        if (typeof setMeasuring === 'function' && measuring) { setMeasuring(false); }
        var geom = it.feature.getGeometry();
        var anchor = popupAnchor(geom);
        var view = map.getView();
        if (it.type === 'kecamatan') {
            hlSource.addFeature(new ol.Feature(geom.clone()));
            view.fit(geom.getExtent(), {
                padding: [40, 40, 40, 40], duration: 700, maxZoom: 16,
                callback: function () { openPopup(it, anchor); }
            });
        } else {
            hlSource.addFeature(new ol.Feature(new ol.geom.Point(anchor)));
            view.animate({center: anchor, zoom: Math.max(view.getZoom() || 0, 17), duration: 700},
                function () { openPopup(it, anchor); });
        }
    }

    /* ---------- event ---------- */
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) { render(); } });
    input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!box.classList.contains('open')) { render(); return; }
            if (shown.length) { setActive((activeIdx + 1) % shown.length); }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (shown.length) { setActive((activeIdx - 1 + shown.length) % shown.length); }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            var pick = shown[activeIdx >= 0 ? activeIdx : 0];
            if (pick) { selectItem(pick); }
        } else if (e.key === 'Escape') {
            if (box.classList.contains('open')) { closeList(); } else { clearBtn.click(); input.blur(); }
        }
    });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });  // jaga fokus input
    list.addEventListener('click', function (e) {
        var li = e.target.closest('.sr-item');
        if (li && shown[li.getAttribute('data-i')]) { selectItem(shown[li.getAttribute('data-i')]); }
    });
    list.addEventListener('mousemove', function (e) {
        var li = e.target.closest('.sr-item');
        if (li) {
            var i = parseInt(li.getAttribute('data-i'), 10);
            if (i !== activeIdx) { setActive(i); }
        }
    });
    clearBtn.addEventListener('click', function () {
        input.value = '';
        list.innerHTML = '';
        shown = [];
        box.classList.remove('has-value');
        closeList();
        clearSelection();
        input.focus();
    });
    document.addEventListener('mousedown', function (e) {
        if (!box.contains(e.target)) { closeList(); }
    });
    var closer = document.getElementById('popup-closer');
    if (closer) { closer.addEventListener('click', function () { hlSource.clear(); }); }

    window.addEventListener('load', function () { map.updateSize(); });
})();
