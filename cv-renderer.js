/* cv-renderer.js — Shared CV rendering, selector bar, URL params */
(function () {
  'use strict';

  // Variant dimensions — order determines bar display order
  const DIMS = [
    { key: 'subtitle', label: 'Subtitle', src: function() { return CV_DATA.subtitle; } },
    { key: 'summary',  label: 'Summary',  src: function() { return CV_DATA.summary; } },
    { key: 'skills',   label: 'Skills',   src: function() { return CV_DATA.skills; } },
    { key: 'bullets',  label: 'Bullets',  src: function() { return CV_DATA.experienceBullets; } },
    { key: 'pubs',     label: 'Pub',      src: function() { return CV_DATA.publications; } },
    { key: 'order',    label: 'Order',    src: function() { return CV_DATA.sectionOrder; } }
  ];

  // ── ENTRY POINT ─────────────────────────────────────────────
  window.initCV = function(styleConfig) {
    var params = new URLSearchParams(location.search);
    var showBar = params.get('bar') !== '0';
    var variants = parseVariants(params, styleConfig);

    if (showBar) {
      injectBarStyles();
      var barEl = document.getElementById('selector-bar');
      if (barEl) {
        barEl.innerHTML = buildBarHTML(styleConfig, variants);
        attachBarEvents(styleConfig, variants);
      }
    }

    if (styleConfig.demoNote) {
      var banner = document.createElement('div');
      banner.className = 'cv-demo-note';
      banner.textContent = styleConfig.demoNote;
      var page = document.getElementById('cv-page');
      page.parentNode.insertBefore(banner, page);
    }

    document.getElementById('cv-page').innerHTML = buildPageHTML(styleConfig, variants);
  };

  // ── VARIANT PARSING ─────────────────────────────────────────
  function parseVariants(params, styleConfig) {
    var presetKey = params.get('preset');
    if (presetKey && CV_PRESETS[presetKey]) return assign({}, CV_PRESETS[presetKey]);
    var def = CV_PRESETS[styleConfig.defaultPreset] || CV_PRESETS.ic;
    return {
      subtitle: params.get('subtitle') || def.subtitle,
      summary:  params.get('summary')  || def.summary,
      skills:   params.get('skills')   || def.skills,
      bullets:  params.get('bullets')  || def.bullets,
      pubs:     params.get('pubs')     || def.pubs,
      order:    params.get('order')    || def.order
    };
  }

  function updateURL(variants) {
    var p = new URLSearchParams(variants);
    history.replaceState(null, '', '?' + p.toString());
  }

  function getPresetKey(variants) {
    for (var k in CV_PRESETS) {
      var p = CV_PRESETS[k];
      if (Object.keys(p).every(function(pk) { return p[pk] === variants[pk]; })) return k;
    }
    return 'custom';
  }

  function assign(target, source) {
    for (var k in source) target[k] = source[k];
    return target;
  }

  // ── PAGE BUILD ───────────────────────────────────────────────
  function buildPageHTML(styleConfig, variants) {
    var order = CV_DATA.sectionOrder.options[variants.order];
    var html = buildHeader(variants.subtitle);
    if (styleConfig.features && styleConfig.features.metricBlock) html += buildMetricBlock();
    for (var i = 0; i < order.length; i++) {
      switch (order[i]) {
        case 'summary':      html += buildSummary(variants.summary); break;
        case 'skills':       html += buildSkills(variants.skills); break;
        case 'experience':   html += buildExperience(variants.bullets); break;
        case 'publications': html += buildPublications(variants.pubs); break;
        case 'education':    html += buildEducation(); break;
        case 'talks':        html += buildTalks(); break;
        case 'achievements': html += buildAchievements(); break;
        case 'languages':    html += buildLanguages(); break;
      }
    }
    return html;
  }

  // ── SECTION BUILDERS ────────────────────────────────────────
  function buildHeader(subtitleKey) {
    var d = CV_DATA;
    var l = d.links;
    return '<div class="cv-header">' +
      '<div class="cv-name">' + esc(d.name) + '</div>' +
      '<div class="cv-subtitle">' + esc(d.subtitle.options[subtitleKey]) + '</div>' +
      '<div class="cv-contact">' + esc(d.contact.location) + ' &nbsp;·&nbsp; ' +
        '<a href="mailto:' + esc(d.contact.email) + '">' + esc(d.contact.email) + '</a>' +
        ' &nbsp;·&nbsp; ' + esc(d.contact.phone) + '</div>' +
      '<div class="cv-links">' +
        '<a href="https://' + esc(l.website) + '" target="_blank">' + esc(l.website) + '</a>' +
        ' &nbsp;·&nbsp; <a href="https://' + esc(l.linkedin) + '" target="_blank">' + esc(l.linkedin) + '</a>' +
        ' &nbsp;·&nbsp; <a href="https://' + esc(l.github) + '" target="_blank">' + esc(l.github) + '</a>' +
        ' &nbsp;·&nbsp; <a href="' + esc(l.scholarUrl) + '" target="_blank">Google Scholar</a>' +
      '</div>' +
    '</div>';
  }

  function buildMetricBlock() {
    return '<div class="cv-metric-block">' + CV_DATA.metricBlock + '</div>';
  }

  function buildSummary(key) {
    return '<div class="cv-sec">Professional Summary</div>' +
           '<p class="cv-summary">' + esc(CV_DATA.summary.options[key]) + '</p>';
  }

  function buildSkills(key) {
    var cats = CV_DATA.skills.options[key];
    var rows = cats.map(function(c) {
      return '<div class="cv-sk-row">' +
        '<span class="cv-sk-cat">' + esc(c.label) + '</span>' +
        '<span class="cv-sk-val">' + esc(c.tools) + '</span>' +
      '</div>';
    }).join('');
    return '<div class="cv-sec">Technical Skills</div>' +
           '<div class="cv-skills">' + rows + '</div>';
  }

  function buildExperience(bulletsKey) {
    var iss = CV_DATA.experience.iss_stoxx;
    var buls = CV_DATA.experienceBullets.options[bulletsKey] || CV_DATA.experienceBullets.options.full;
    var issItems = buls.map(function(b) { return '<li>' + b + '</li>'; }).join('');

    var unf = CV_DATA.experience.unfound;
    var unfItems = unf.bullets.map(function(b) { return '<li>' + b + '</li>'; }).join('');

    return '<div class="cv-sec">Professional Experience</div>' +

      '<div class="cv-job">' +
        '<div class="cv-job-hd">' +
          '<span class="cv-job-title"><span class="cv-jco">' + esc(iss.company) + '</span> · ' + esc(iss.title) + '</span>' +
          '<span class="cv-job-dates">' + esc(iss.period) + '</span>' +
        '</div>' +
        '<div class="cv-job-ctx">' + esc(iss.dept) + ' · ' + esc(iss.context) + '</div>' +
        '<ul class="cv-bul">' + issItems + '</ul>' +
      '</div>' +

      '<div class="cv-job">' +
        '<div class="cv-job-hd">' +
          '<span class="cv-job-title"><span class="cv-jco">' + esc(unf.company) + '</span> · ' + esc(unf.title) + '</span>' +
          '<span class="cv-job-dates">' + esc(unf.period) + '</span>' +
        '</div>' +
        '<div class="cv-job-ctx">' + esc(unf.context) + '</div>' +
        '<ul class="cv-bul">' + unfItems + '</ul>' +
      '</div>' +

      '<div class="cv-earlier">' +
        '<span class="cv-earlier-title">Earlier Career</span>' +
        '<span class="cv-earlier-text">' + esc(CV_DATA.experience.earlier) + '</span>' +
      '</div>';
  }

  function buildPublications(key) {
    var pub = CV_DATA.publications;
    var opt = pub.options[key];
    var entriesHTML;

    if (opt.show === 0) {
      entriesHTML = '<p class="cv-pub-summary">' + esc(opt.text) + '</p>';
    } else {
      var entries = opt.show === 'all' ? pub.entries : pub.entries.slice(0, opt.show);
      var items = entries.map(function(e) {
        return '<li class="cv-pub">' +
          '<span class="cv-pub-auth">' + esc(e.authors) + '</span> ' +
          '<strong class="cv-pub-ttl">' + esc(e.title) + '</strong> ' +
          '<em class="cv-pub-ven">' + esc(e.venue) + '</em>' +
          (e.url ? ' <a href="' + esc(e.url) + '" class="cv-pub-lnk" target="_blank">[link]</a>' : '') +
        '</li>';
      }).join('');
      entriesHTML = '<ol class="cv-pub-list">' + items + '</ol>';
      if (opt.note) entriesHTML += '<p class="cv-pub-note">' + esc(opt.note) + '</p>';
    }

    return '<div class="cv-sec">Selected Publications</div>' +
           '<p class="cv-pub-meta">' + esc(pub.meta) + '</p>' +
           entriesHTML;
  }

  function buildEducation() {
    var html = CV_DATA.education.map(function(e) {
      return '<div class="cv-edu-entry">' +
        '<div class="cv-edu-deg">' + esc(e.degree) + '</div>' +
        '<div class="cv-edu-inst">' + esc(e.institution) + '</div>' +
        (e.detail ? '<div class="cv-edu-det">' + esc(e.detail) + '</div>' : '') +
        (e.note   ? '<div class="cv-edu-note">' + esc(e.note) + '</div>' : '') +
      '</div>';
    }).join('');
    return '<div class="cv-sec">Education</div>' + html;
  }

  function buildTalks() {
    var items = CV_DATA.talks.map(function(t) { return '<li>' + esc(t) + '</li>'; }).join('');
    return '<div class="cv-sec">Invited Talks</div>' +
           '<ul class="cv-bul">' + items + '</ul>';
  }

  function buildAchievements() {
    var items = CV_DATA.achievements.map(function(a) { return '<li>' + esc(a) + '</li>'; }).join('');
    return '<div class="cv-sec">Achievements</div>' +
           '<ul class="cv-bul">' + items + '</ul>';
  }

  function buildLanguages() {
    return '<div class="cv-sec">Languages</div>' +
           '<p class="cv-lang">' + esc(CV_DATA.languages) + '</p>';
  }

  // ── SELECTOR BAR ─────────────────────────────────────────────
  function injectBarStyles() {
    document.head.insertAdjacentHTML('beforeend',
      '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">' +
      '<style>' +
      'body{padding-top:40px}' +
      '#selector-bar{position:fixed;top:0;left:0;right:0;z-index:9999}' +
      '.cv-bar{background:#1e293b;border-bottom:1px solid #334155;padding:4px 12px;display:flex;align-items:center;gap:6px;font-family:\'Inter\',Arial,sans-serif;font-size:7.5pt;height:38px;overflow-x:auto;white-space:nowrap;scrollbar-width:thin;scrollbar-color:#475569 #1e293b}' +
      '.cv-bar::-webkit-scrollbar{height:3px}.cv-bar::-webkit-scrollbar-thumb{background:#475569;border-radius:3px}' +
      '.cv-bar-sty{color:#cbd5e1;font-weight:600;font-size:8.5pt;flex-shrink:0;margin-right:2px}' +
      '.cv-bar-div{width:1px;height:16px;background:#334155;flex-shrink:0;margin:0 4px}' +
      '.cv-bar-lbl{color:#64748b;font-size:7pt;flex-shrink:0}' +
      '.cv-bar-sel{font-family:inherit;font-size:7.5pt;font-weight:500;color:#f1f5f9;background:#334155;border:1px solid #475569;border-radius:3px;padding:2px 18px 2px 6px;cursor:pointer;appearance:none;-webkit-appearance:none;flex-shrink:0;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\' viewBox=\'0 0 10 6\'%3E%3Cpath d=\'M1 1l4 4 4-4\' stroke=\'%2394a3b8\' stroke-width=\'1.5\' fill=\'none\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 5px center}' +
      '.cv-bar-sel:focus{outline:none;border-color:#3b82f6}' +
      '.cv-bar-btn{font-family:inherit;font-size:7.5pt;font-weight:500;color:#f1f5f9;background:#334155;border:1px solid #475569;border-radius:3px;padding:3px 10px;cursor:pointer;white-space:nowrap;flex-shrink:0}' +
      '.cv-bar-btn:hover{background:#475569}' +
      '.cv-bar-x{color:#94a3b8;padding:3px 8px}' +
      '.cv-bar-tab{position:fixed;top:8px;right:12px;z-index:9999;display:none;width:30px;height:30px;background:#1e293b;border:1px solid #475569;border-radius:50%;align-items:center;justify-content:center;font-size:13pt;cursor:pointer;color:#94a3b8}' +
      '.cv-bar-tab:hover{color:#f1f5f9}' +
      '.cv-demo-note{background:#fef9c3;border-left:3pt solid #ca8a04;padding:6pt 10pt;margin:10mm auto;font-family:monospace;font-size:8pt;color:#713f12;line-height:1.6;width:210mm;max-width:calc(100% - 20mm);box-sizing:border-box}' +
      '</style>'
    );
  }

  function buildBarHTML(styleConfig, variants) {
    var currentPreset = getPresetKey(variants);

    var dimSelects = DIMS.map(function(dim) {
      var src = dim.src();
      var opts = Object.keys(src.options).map(function(k) {
        return '<option value="' + esc(k) + '"' + (variants[dim.key] === k ? ' selected' : '') + '>' + esc(src.labels[k] || k) + '</option>';
      }).join('');
      return '<span class="cv-bar-lbl">' + esc(dim.label) + '</span>' +
             '<select class="cv-bar-sel" data-variant="' + esc(dim.key) + '">' + opts + '</select>';
    }).join('');

    var presetOpts = (currentPreset === 'custom' ? '<option value="custom" selected>Custom</option>' : '');
    presetOpts += Object.keys(CV_PRESETS).map(function(k) {
      return '<option value="' + esc(k) + '"' + (currentPreset === k ? ' selected' : '') + '>' +
             (k.charAt(0).toUpperCase() + k.slice(1)) + '</option>';
    }).join('');

    return '<div class="cv-bar" id="cv-bar">' +
      '<span class="cv-bar-sty">Style ' + styleConfig.id + ' · ' + esc(styleConfig.name) + '</span>' +
      '<div class="cv-bar-div"></div>' +
      dimSelects +
      '<div class="cv-bar-div"></div>' +
      '<span class="cv-bar-lbl">Preset</span>' +
      '<select class="cv-bar-sel" id="cv-preset-sel">' + presetOpts + '</select>' +
      '<button class="cv-bar-btn" id="cv-copy-btn">Copy Link to This View</button>' +
      '<button class="cv-bar-btn cv-bar-x" id="cv-bar-close">&times;</button>' +
    '</div>' +
    '<div class="cv-bar-tab" id="cv-bar-tab">&#9881;</div>';
  }

  function attachBarEvents(styleConfig, variants) {
    // Individual variant selects
    document.querySelectorAll('.cv-bar-sel[data-variant]').forEach(function(sel) {
      sel.addEventListener('change', function() {
        variants[this.dataset.variant] = this.value;
        updateURL(variants);
        refreshPresetSel(variants);
        document.getElementById('cv-page').innerHTML = buildPageHTML(styleConfig, variants);
      });
    });

    // Preset select
    var presetSel = document.getElementById('cv-preset-sel');
    if (presetSel) {
      presetSel.addEventListener('change', function() {
        var p = CV_PRESETS[this.value];
        if (!p) return;
        assign(variants, p);
        updateURL(variants);
        // Sync all dim selects
        document.querySelectorAll('.cv-bar-sel[data-variant]').forEach(function(sel) {
          sel.value = variants[sel.dataset.variant];
        });
        refreshPresetSel(variants);
        document.getElementById('cv-page').innerHTML = buildPageHTML(styleConfig, variants);
      });
    }

    // Copy link
    var copyBtn = document.getElementById('cv-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function() {
        var btn = this;
        navigator.clipboard.writeText(location.href).then(function() {
          btn.textContent = 'Copied ✓';
          setTimeout(function() { btn.textContent = 'Copy Link to This View'; }, 1600);
        });
      });
    }

    // Collapse
    var closeBtn = document.getElementById('cv-bar-close');
    var tabBtn = document.getElementById('cv-bar-tab');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        document.getElementById('cv-bar').style.display = 'none';
        tabBtn.style.display = 'flex';
        document.body.style.paddingTop = '0';
      });
    }
    if (tabBtn) {
      tabBtn.addEventListener('click', function() {
        document.getElementById('cv-bar').style.display = 'flex';
        tabBtn.style.display = 'none';
        document.body.style.paddingTop = '40px';
      });
    }
  }

  function refreshPresetSel(variants) {
    var sel = document.getElementById('cv-preset-sel');
    if (!sel) return;
    var currentPreset = getPresetKey(variants);
    // Remove existing 'custom' option if present
    var customOpt = sel.querySelector('option[value="custom"]');
    if (currentPreset === 'custom' && !customOpt) {
      var opt = document.createElement('option');
      opt.value = 'custom'; opt.textContent = 'Custom'; opt.selected = true;
      sel.insertBefore(opt, sel.firstChild);
    } else if (currentPreset !== 'custom' && customOpt) {
      sel.removeChild(customOpt);
    }
    sel.value = currentPreset;
  }

  // ── UTILS ────────────────────────────────────────────────────
  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

})();
