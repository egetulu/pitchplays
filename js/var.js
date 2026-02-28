// =====================================================
// PITCHPLAY ITALY — Module C: VAR Room
// =====================================================

(function VARModule() {
    const clips = PP_DATA.clips;
    let currentClip = null;
    let isPlaying = false;
    let trimStart = 15, trimEnd = 27; // seconds
    let totalDuration = 90; // mock 90s video

    function init() {
        const page = document.getElementById('page-var');
        page.innerHTML = buildHTML();
        addCSS('css/var.css');
        renderResults(clips);
        generateWaveform();
        lucide.createIcons();
    }

    function addCSS(href) {
        if (!document.querySelector(`link[href="${href}"]`)) {
            const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href;
            document.head.appendChild(link);
        }
    }

    function buildHTML() {
        return `
      <div style="height:100%;display:flex;flex-direction:column;position:relative">
        <!-- Search Section -->
        <div class="var-search-section">
          <div class="section-header" style="padding:0 0 14px">
            <span class="section-title">VAR Room</span>
            <span class="badge badge-green" style="font-size:10px">🎬 Clip & Share</span>
          </div>
          <div class="var-search-grid">
            <div>
              <label class="pp-label">Pitch Name</label>
              <input class="pp-input" id="var-pitch" placeholder="e.g. Arena Milano" type="text" oninput="VARMod.filterResults()" />
            </div>
            <div>
              <label class="pp-label">Date</label>
              <input class="pp-input" id="var-date" type="date" value="2026-02-27" onchange="VARMod.filterResults()" />
            </div>
            <div class="var-search-grid-full">
              <label class="pp-label">Time Slot</label>
              <div class="filter-scroll" style="padding:0">
                ${['All Times', '18:00', '19:00', '20:00', '21:00'].map((t, i) =>
            `<button class="filter-pill ${i === 0 ? 'active' : ''}" onclick="VARMod.filterTime('${t}',this)">${t}</button>`
        ).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="pitch-divider"></div>

        <!-- Results -->
        <div style="flex:1;overflow-y:auto">
          <div style="padding:12px 16px 6px;display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:12px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.5px" id="var-result-count">${clips.length} recordings found</span>
          </div>
          <div class="var-result-list" id="var-result-list"></div>
        </div>

        <!-- Video Player (absolute overlay) -->
        <div id="var-player-view" class="page">
          <div class="var-player-header">
            <button class="var-back-btn" onclick="VARMod.closePlayer()">
              <i data-lucide="chevron-left"></i>
            </button>
            <div>
              <div class="var-player-title" id="vp-title">Match Recording</div>
              <div style="font-size:11px;color:var(--text-secondary)" id="vp-sub">Loading...</div>
            </div>
          </div>

          <!-- Video Placeholder -->
          <div id="var-main-video" style="flex:1;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#040d06,#0a1a0a)">
            <div style="text-align:center">
              <div style="font-size:80px;margin-bottom:16px">🎬</div>
              <div style="font-family:var(--font-score);font-size:24px;color:var(--pitch-green);margin-bottom:8px">Full Match VOD</div>
              <div style="font-size:13px;color:var(--text-secondary)">Tap Play to stream</div>
            </div>
          </div>

          <!-- Custom Controls -->
          <div class="var-player-controls">
            <input type="range" class="var-scrubber" id="var-scrubber" min="0" max="90" value="15"
              oninput="VARMod.onScrub(this.value)" style="width:100%;accent-color:var(--pitch-green)">
            <div class="var-time-row">
              <span id="vp-current">0:15</span>
              <span id="vp-total">1:30</span>
            </div>
            <div class="var-ctrl-row">
              <button class="var-ctrl-btn" onclick="VARMod.seek(-10)" title="Rewind 10s">
                <i data-lucide="rotate-ccw"></i>
              </button>
              <button class="var-ctrl-btn var-play-btn" id="vp-play-btn" onclick="VARMod.togglePlay()">
                <i data-lucide="play" id="vp-play-icon"></i>
              </button>
              <button class="var-ctrl-btn" onclick="VARMod.seek(10)" title="Forward 10s">
                <i data-lucide="rotate-cw"></i>
              </button>
            </div>
          </div>

          <!-- Trimmer -->
          <div class="var-trimmer-section">
            <div class="var-trimmer-label">
              <div>✂️ Clip Trimmer</div>
              <div class="trim-duration-badge" id="trim-duration">12s</div>
            </div>
            <div class="trimmer-track" id="trimmer-track">
              <div class="trimmer-waveform" id="trimmer-waveform"></div>
              <div class="trimmer-fill" id="trimmer-fill"></div>
            </div>
            <div class="trim-inputs">
              <div class="trim-input-group">
                <div class="trim-input-label">▶ Start</div>
                <input type="range" class="rating-slider" id="trim-start" min="0" max="78" value="${trimStart}"
                  oninput="VARMod.onTrimStart(this.value)" style="width:100%;accent-color:var(--pitch-green)">
                <div class="trim-time" id="trim-start-val">0:${String(trimStart).padStart(2, '0')}</div>
              </div>
              <div class="trim-input-group">
                <div class="trim-input-label">⏹ End</div>
                <input type="range" class="rating-slider" id="trim-end" min="12" max="90" value="${trimEnd}"
                  oninput="VARMod.onTrimEnd(this.value)" style="width:100%;accent-color:var(--pitch-green)">
                <div class="trim-time" id="trim-end-val">0:${String(trimEnd).padStart(2, '0')}</div>
              </div>
            </div>
          </div>

          <!-- Export Bar -->
          <div class="var-export-bar">
            <input class="var-caption-input" id="var-caption" placeholder="Add a caption..." type="text" />
            <button class="btn-green" style="padding:10px 16px;white-space:nowrap" onclick="VARMod.postToFeed()">
              Post to Golazzo ⚡
            </button>
          </div>
        </div>

      </div>
    `;
    }

    function renderResults(results) {
        const list = document.getElementById('var-result-list');
        const countEl = document.getElementById('var-result-count');
        if (!list) return;
        if (countEl) countEl.textContent = `${results.length} recording${results.length !== 1 ? 's' : ''} found`;
        list.innerHTML = results.map((c, i) => `
      <div class="var-result-card" onclick="VARMod.openPlayer(${i})" id="vrc-${c.id}">
        <div class="var-thumbnail">
          <div class="var-thumb-pitch-lines"></div>
          <div class="var-thumb-play"><i data-lucide="play" style="width:14px;height:14px;margin-left:2px"></i></div>
          <div class="var-thumb-duration">${c.duration}</div>
        </div>
        <div class="var-result-info">
          <div class="var-result-venue">${c.pitchName}</div>
          <div class="var-result-date">📅 Feb 27, 2026 &nbsp;•&nbsp; 20:00</div>
          <div class="var-result-meta">
            <span class="badge badge-green">5v5</span>
            <span class="badge badge-green">Artificial</span>
            <span style="font-size:10px;color:var(--text-secondary);margin-left:4px">❤️ ${c.likes} likes</span>
          </div>
        </div>
      </div>
    `).join('');
        lucide.createIcons();
    }

    function filterResults() {
        const pitch = document.getElementById('var-pitch')?.value.toLowerCase() || '';
        const filtered = clips.filter(c => !pitch || c.pitchName.toLowerCase().includes(pitch));
        renderResults(filtered);
    }

    function filterTime(t, btn) {
        document.querySelectorAll('.var-search-section .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    function generateWaveform() {
        const wf = document.getElementById('trimmer-waveform');
        if (!wf) return;
        const bars = Array.from({ length: 40 }, () => {
            const h = 10 + Math.random() * 22;
            return `<div class="waveform-bar" style="height:${h}px"></div>`;
        });
        wf.innerHTML = bars.join('');
        updateTrimmerFill();
    }

    function updateTrimmerFill() {
        const fill = document.getElementById('trimmer-fill');
        const track = document.getElementById('trimmer-track');
        if (!fill || !track) return;
        const startPct = (trimStart / totalDuration) * 100;
        const endPct = (trimEnd / totalDuration) * 100;
        fill.style.left = startPct + '%';
        fill.style.right = (100 - endPct) + '%';
        const durEl = document.getElementById('trim-duration');
        if (durEl) durEl.textContent = (trimEnd - trimStart) + 's';
    }

    function openPlayer(idx) {
        currentClip = clips[idx];
        const view = document.getElementById('var-player-view');
        view.style.display = 'flex';
        view.classList.add('open');
        const title = document.getElementById('vp-title');
        const sub = document.getElementById('vp-sub');
        if (title) title.textContent = currentClip.pitchName;
        if (sub) sub.textContent = `📅 Feb 27, 2026 at 20:00 · ${currentClip.type || '5v5'}`;
        generateWaveform();
        lucide.createIcons();
    }

    function closePlayer() {
        const view = document.getElementById('var-player-view');
        view.style.display = 'none';
        view.classList.remove('open');
        isPlaying = false;
    }

    function togglePlay() {
        isPlaying = !isPlaying;
        const icon = document.getElementById('vp-play-icon');
        if (icon) {
            icon.setAttribute('data-lucide', isPlaying ? 'pause' : 'play');
            lucide.createIcons();
        }
    }

    function seek(delta) {
        const scrubber = document.getElementById('var-scrubber');
        if (!scrubber) return;
        const newVal = Math.max(0, Math.min(90, parseInt(scrubber.value) + delta));
        scrubber.value = newVal;
        onScrub(newVal);
    }

    function onScrub(val) {
        const cur = document.getElementById('vp-current');
        const s = parseInt(val);
        if (cur) cur.textContent = `0:${String(Math.floor(s)).padStart(2, '0')}`;
    }

    function onTrimStart(val) {
        const s = parseInt(val);
        trimStart = Math.min(s, trimEnd - 10);
        const el = document.getElementById('trim-start-val');
        if (el) el.textContent = `0:${String(trimStart).padStart(2, '0')}`;
        document.getElementById('trim-start').value = trimStart;
        updateTrimmerFill();
    }

    function onTrimEnd(val) {
        const e = parseInt(val);
        trimEnd = Math.max(e, trimStart + 10);
        const maxDur = Math.min(trimEnd - trimStart, 15);
        if (trimEnd - trimStart > 15) trimEnd = trimStart + 15;
        const el = document.getElementById('trim-end-val');
        if (el) el.textContent = `0:${String(trimEnd).padStart(2, '0')}`;
        document.getElementById('trim-end').value = trimEnd;
        updateTrimmerFill();
    }

    function postToFeed() {
        const caption = document.getElementById('var-caption')?.value || '🔥 Check out this goal!';
        closePlayer();
        showToast('⚡ Clip posted to Golazzo Feed!');
    }

    window.VARMod = { filterResults, filterTime, openPlayer, closePlayer, togglePlay, seek, onScrub, onTrimStart, onTrimEnd, postToFeed };
    window.PP_MODULES = window.PP_MODULES || {};
    window.PP_MODULES.var = init;
})();
