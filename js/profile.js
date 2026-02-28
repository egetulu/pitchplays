// =====================================================
// PITCHPLAY ITALY — Module E: Pro-Card Profile
// =====================================================

(function ProfileModule() {
    const user = PP_DATA.currentUser;
    const clips = PP_DATA.userClips;

    function init() {
        const page = document.getElementById('page-profile');
        addCSS('css/profile.css');
        page.innerHTML = buildHTML();
        animateStats();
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
      <div>
        <!-- Profile Header -->
        <div class="profile-header">
          <div>
            <span class="section-title">My Pro Card</span>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">Season 2025/26</div>
          </div>
          <button class="profile-edit-btn" onclick="ProfileMod.editProfile()">
            ✏️ Edit Profile
          </button>
        </div>

        <!-- Pro Card -->
        <div class="profile-card-wrap" id="pro-card-wrap">
          <div class="pro-card" id="the-pro-card" onmousemove="ProfileMod.tilt(event)" onmouseleave="ProfileMod.resetTilt()">
            ${user.isMotm ? '<div class="card-motm-badge">👑 MOTM WINNER</div>' : ''}
            <div class="card-top-row">
              <div class="card-rating" id="card-rating">0</div>
              <div class="card-top-right">
                <div class="card-position">${user.position}</div>
                <div class="card-nation">${user.nation}</div>
              </div>
            </div>
            <div class="card-avatar-wrap">
              <div class="card-avatar-circle">${user.emoji}</div>
            </div>
            <div class="card-player-name">${user.name.toUpperCase()}</div>
            <div class="card-divider"></div>
            <div class="card-stats-grid">
              <div class="card-stat">
                <div class="card-stat-value" id="card-goals">0</div>
                <div class="card-stat-label">GOL</div>
              </div>
              <div class="card-stat">
                <div class="card-stat-value" id="card-assists">0</div>
                <div class="card-stat-label">ASS</div>
              </div>
              <div class="card-stat">
                <div class="card-stat-value" id="card-rating-avg">0</div>
                <div class="card-stat-label">VAL</div>
              </div>
            </div>
            <div class="card-club">CALCETTO ITALIA ★</div>
          </div>

          <!-- Side Info -->
          <div style="display:flex;flex-direction:column;gap:10px;padding-left:14px;justify-content:center">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-secondary);margin-bottom:2px">This Week</div>
            ${user.isMotm ? `
              <div style="background:rgba(255,215,0,0.08);border:1px solid rgba(255,215,0,0.3);border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:24px;margin-bottom:4px">👑</div>
                <div style="font-family:var(--font-score);font-size:14px;color:var(--gold);letter-spacing:1px">MOTM</div>
                <div style="font-size:10px;color:rgba(255,215,0,0.6)">Feb 27</div>
              </div>
            ` : ''}
            <div style="background:var(--card-bg);border:1px solid var(--border-dim);border-radius:10px;padding:10px">
              <div style="font-size:10px;color:var(--text-secondary);margin-bottom:3px">Top Scorer</div>
              <div style="font-family:var(--font-score);font-size:20px;color:var(--pitch-green)">⭐ #3</div>
              <div style="font-size:10px;color:var(--text-muted)">Milan League</div>
            </div>
            <div style="background:var(--card-bg);border:1px solid var(--border-dim);border-radius:10px;padding:10px">
              <div style="font-size:10px;color:var(--text-secondary);margin-bottom:3px">Win Rate</div>
              <div style="font-family:var(--font-score);font-size:20px;color:var(--pitch-green)">68%</div>
              <div style="font-size:10px;color:var(--text-muted)">${user.stats.matches} matches</div>
            </div>
          </div>
        </div>

        <div class="pitch-divider"></div>

        <!-- Stats Dashboard -->
        <div class="profile-stats-section">
          <div class="section-header" style="padding:16px 0 12px">
            <span style="font-family:var(--font-score);font-size:20px;letter-spacing:1px">Stats Dashboard</span>
            <span class="text-sm text-muted">All-time</span>
          </div>
          <div class="profile-stats-grid">
            <div class="profile-stat-item">
              <div class="profile-stat-icon">⚽</div>
              <div class="profile-stat-value" id="ps-goals">0</div>
              <div class="profile-stat-label">Total Goals</div>
            </div>
            <div class="profile-stat-item">
              <div class="profile-stat-icon">🎯</div>
              <div class="profile-stat-value" id="ps-assists">0</div>
              <div class="profile-stat-label">Total Assists</div>
            </div>
            <div class="profile-stat-item">
              <div class="profile-stat-icon">⭐</div>
              <div class="profile-stat-value" id="ps-rating">0.0</div>
              <div class="profile-stat-label">Avg. Rating</div>
            </div>
            <div class="profile-stat-item motm-stat-item">
              <div class="profile-stat-icon">👑</div>
              <div class="profile-stat-value" id="ps-motm">0</div>
              <div class="profile-stat-label">MOTM Trophies</div>
            </div>
          </div>

          <!-- Progress Bars -->
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px">
            ${buildProgressBar('Goals per Match', user.stats.goals / user.stats.matches, 0.71, '0.71 GPM')}
            ${buildProgressBar('Match Contribution', (user.stats.goals + user.stats.assists) / user.stats.matches, 1.15, '1.15 CPM')}
            ${buildProgressBar('MOTM Rate', user.stats.motm / user.stats.matches, 0.1, '10%')}
          </div>
        </div>

        <div class="pitch-divider" style="margin-top:16px"></div>

        <!-- Clip Portfolio -->
        <div class="profile-clips-section">
          <div class="section-header" style="padding:16px 0 12px">
            <span style="font-family:var(--font-score);font-size:20px;letter-spacing:1px">Highlight Reel</span>
            <span class="text-sm text-muted">${clips.length} clips</span>
          </div>
          <div class="clips-grid">
            ${clips.map((c, i) => buildClipThumb(c, i)).join('')}
          </div>
        </div>

        <!-- Bottom Padding -->
        <div style="height:24px"></div>
      </div>
    `;
    }

    function buildProgressBar(label, value, max, display) {
        const pct = Math.min((value / max) * 100, 100);
        return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
          <span style="font-size:12px;font-weight:600;color:var(--text-secondary)">${label}</span>
          <span style="font-size:12px;font-weight:700;color:var(--pitch-green)">${display}</span>
        </div>
        <div style="height:4px;background:var(--card-bg);border-radius:2px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:linear-gradient(to right,var(--pitch-green-dim),var(--pitch-green));border-radius:2px;transition:width 1s ease;box-shadow:0 0 6px var(--pitch-green-glow)"></div>
        </div>
      </div>
    `;
    }

    function buildClipThumb(clip, idx) {
        const gradients = [
            'linear-gradient(160deg,#0a1e0a,#041004)',
            'linear-gradient(145deg,#071507,#031003)',
            'linear-gradient(170deg,#091a09,#050e05)',
        ];
        return `
      <div class="clip-thumb" style="background:${gradients[idx % 3]}" onclick="ProfileMod.openClip(${idx})">
        <div class="clip-thumb-lines"></div>
        <div class="clip-play-dot">
          <i data-lucide="play-circle"></i>
        </div>
        <div class="clip-thumb-overlay">
          <div class="clip-thumb-likes">❤️ ${formatNum(clip.likes)}</div>
        </div>
      </div>
    `;
    }

    function formatNum(n) {
        if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
        return n.toString();
    }

    function animateStats() {
        const targets = {
            'card-rating': { end: user.rating },
            'card-goals': { end: user.stats.goals },
            'card-assists': { end: user.stats.assists },
            'card-rating-avg': { end: user.stats.avgRating, decimal: 1 },
            'ps-goals': { end: user.stats.goals },
            'ps-assists': { end: user.stats.assists },
            'ps-rating': { end: user.stats.avgRating, decimal: 1 },
            'ps-motm': { end: user.stats.motm },
        };

        Object.entries(targets).forEach(([id, opts]) => {
            const el = document.getElementById(id);
            if (!el) return;
            const duration = 1200;
            const startTime = performance.now();
            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                const val = opts.end * ease;
                el.textContent = opts.decimal ? val.toFixed(1) : Math.round(val);
                if (progress < 1) requestAnimationFrame(tick);
            }
            setTimeout(() => requestAnimationFrame(tick), 300);
        });
    }

    function tilt(event) {
        const card = document.getElementById('the-pro-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        const rx = (-y / rect.height) * 12;
        const ry = (x / rect.width) * 12;
        card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        card.style.animation = 'none';
    }

    function resetTilt() {
        const card = document.getElementById('the-pro-card');
        if (!card) return;
        card.style.transform = '';
        card.style.animation = '';
    }

    function editProfile() {
        showToast('✏️ Profile editing coming soon!');
    }

    function openClip(idx) {
        showToast('🎬 Opening clip in VAR Room...');
        setTimeout(() => document.querySelector('[data-page="var"]')?.click(), 800);
    }

    window.ProfileMod = { tilt, resetTilt, editProfile, openClip };
    window.PP_MODULES = window.PP_MODULES || {};
    window.PP_MODULES.profile = init;
})();
