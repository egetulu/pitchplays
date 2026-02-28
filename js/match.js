// =====================================================
// PITCHPLAY ITALY — Module B: Match Center
// =====================================================

(function MatchModule() {
    const matches = PP_DATA.matches;
    const lockerPlayers = PP_DATA.lockerRoomPlayers;
    let userGoals = 1, userAssists = 2;
    let ratings = {};
    let motmVote = null;
    let activeTab = 'upcoming';

    function init() {
        const page = document.getElementById('page-match');
        page.innerHTML = buildHTML();
        addCSS('css/match.css');
        renderMatches();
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
        <div class="section-header">
          <span class="section-title">Match Center</span>
          <button class="btn-green" style="padding:8px 14px;font-size:12px" onclick="MatchMod.openCreate()">+ New Match</button>
        </div>
        <div class="match-tabs">
          <button class="match-tab active" id="tab-upcoming" onclick="MatchMod.switchTab('upcoming',this)">Upcoming</button>
          <button class="match-tab" id="tab-locker" onclick="MatchMod.switchTab('locker',this)">
            Locker Room <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--pitch-green);margin-left:6px;box-shadow:0 0 6px var(--pitch-green-glow)"></span>
          </button>
          <button class="match-tab" id="tab-history" onclick="MatchMod.switchTab('history',this)">History</button>
        </div>
        <div id="match-content"></div>
      </div>
    `;
    }

    function renderMatches() {
        const content = document.getElementById('match-content');
        if (!content) return;

        if (activeTab === 'upcoming') {
            const upcoming = matches.filter(m => m.status === 'upcoming');
            content.innerHTML = `<div class="match-list">${upcoming.map(buildMatchCard).join('')}</div>`;
        } else if (activeTab === 'locker') {
            const lm = matches.find(m => m.status === 'locker_room');
            content.innerHTML = lm ? buildLockerRoom(lm) : `
        <div style="text-align:center;padding:48px 24px;color:var(--text-secondary)">
          <div style="font-size:48px;margin-bottom:12px">🔒</div>
          <div style="font-size:16px;font-weight:700;color:var(--chalk-white);margin-bottom:6px">No Active Locker Room</div>
          <div style="font-size:13px">Locker Room opens for 24h after a match ends</div>
        </div>`;
        } else {
            const hist = matches.filter(m => m.status === 'completed');
            content.innerHTML = `<div class="match-list">${hist.map(buildMatchCard).join('')}</div>`;
        }
        lucide.createIcons();
    }

    function buildMatchCard(m) {
        const isLive = m.status === 'locker_room';
        const isDone = m.status === 'completed';
        return `
      <div class="match-card" onclick="${isLive ? `MatchMod.switchTab('locker',document.getElementById('tab-locker'))` : ''}">
        <div class="match-card-header">
          <div>
            <div class="match-card-venue">🏟️ ${m.pitchName}</div>
            <div class="match-card-sub">📍 ${m.city} &nbsp;•&nbsp; ${m.type} &nbsp;•&nbsp; ${m.date} at ${m.time}</div>
            <div style="margin-top:6px;display:flex;gap:6px">
              ${isLive ? '<span class="badge badge-green"><span style="width:6px;height:6px;border-radius:50%;background:var(--pitch-green);display:inline-block;animation:blink 1.2s infinite"></span>LOCKER ROOM</span>' : ''}
              ${isDone ? `<span class="badge badge-green">FT ${m.score.a} - ${m.score.b}</span>` : ''}
            </div>
          </div>
          <div class="match-time-badge">
            ${isDone
                ? `<div class="match-time-number">${m.score.a}-${m.score.b}</div><div class="match-time-label">Full Time</div>`
                : isLive
                    ? `<div class="match-time-number" style="font-size:16px;color:var(--pitch-green)">24H</div><div class="match-time-label">Remaining</div>`
                    : `<div class="match-time-number">${m.time}</div><div class="match-time-label">${m.date}</div>`
            }
          </div>
        </div>
        <div class="match-card-teams">
          <div class="match-team">
            <div class="match-team-avatars">
              ${m.teamA.slice(0, 4).map(n => `<div class="match-team-avatar">${n[0]}</div>`).join('')}
            </div>
            <div class="match-team-name">Your Team</div>
          </div>
          <div class="vs-badge">VS</div>
          <div class="match-team">
            <div class="match-team-avatars">
              ${m.teamB.filter(x => x !== '?').slice(0, 4).map(n => `<div class="match-team-avatar">${n[0]}</div>`).join('')}
            </div>
            <div class="match-team-name">Opponents</div>
          </div>
        </div>
        <div class="match-card-footer">
          <span class="badge ${isLive ? 'badge-green' : isDone ? 'badge-red' : 'badge-green'}">${m.type}</span>
          ${isLive ? `<button class="btn-green" style="padding:8px 14px;font-size:12px" onclick="event.stopPropagation();MatchMod.switchTab('locker',document.getElementById('tab-locker'))">Enter Locker Room →</button>` : ''}
          ${!isLive && !isDone ? `<button class="btn-ghost" style="padding:8px 14px;font-size:12px">View Details</button>` : ''}
          ${isDone ? `<button class="btn-ghost" style="padding:8px 14px;font-size:12px" onclick="event.stopPropagation()">View Stats</button>` : ''}
        </div>
      </div>
    `;
    }

    function buildLockerRoom(m) {
        const ratingInputs = lockerPlayers.map(p => `
      <div class="peer-rating-card">
        <div class="peer-rating-row">
          <div style="font-size:24px">${p.emoji}</div>
          <div style="flex:1">
            <div class="peer-name">${p.name}</div>
            <div class="peer-role badge ${p.role === 'Teammate' ? 'badge-green' : 'badge-red'}" style="margin-top:3px">${p.role}</div>
          </div>
          <div class="rating-value-display" id="rv-${p.id}">7.0</div>
        </div>
        <div class="rating-track">
          <input type="range" class="rating-slider" min="1" max="10" step="0.5" value="7"
            oninput="MatchMod.updateRating('${p.id}',this.value)"
            style="width:100%;background:linear-gradient(to right,var(--pitch-green) 60%,var(--charcoal-mid) 60%)">
        </div>
      </div>
    `).join('');

        const motmCards = lockerPlayers.map(p => `
      <div class="motm-vote-card" id="motm-${p.id}" onclick="MatchMod.voteMotm('${p.id}')">
        <div class="motm-crown">👑</div>
        <div class="motm-avatar">${p.emoji}</div>
        <div class="motm-name">${p.name.split(' ')[0]}</div>
        <div class="motm-stat">${p.goals}G ${p.assists}A</div>
      </div>
    `).join('');

        return `
      <div class="locker-room-entry">
        <div class="locker-room-header">
          <div class="locker-room-label">
            <div class="locker-room-dot"></div>
            Locker Room Active
          </div>
          <div class="locker-room-match">${m.pitchName} — ${m.score.a}:${m.score.b}</div>
          <div class="locker-room-meta">📅 ${m.date} at ${m.time} &nbsp;•&nbsp; ⏱ 23h 58m remaining</div>
        </div>
        <div class="locker-room-body">
          <!-- My Stats -->
          <div style="font-size:13px;font-weight:700;color:var(--chalk-white);margin-bottom:12px;display:flex;align-items:center;gap:8px">
            <i data-lucide="target" style="width:16px;height:16px;color:var(--pitch-green)"></i>
            Your Performance
          </div>
          <div class="stat-input-row">
            <div class="stat-input-box">
              <div class="stat-input-label">⚽ Goals</div>
              <div class="stat-counter">
                <button class="stat-count-btn" onclick="MatchMod.adjustStat('goals',-1)">−</button>
                <div class="stat-count-value" id="goals-val">${userGoals}</div>
                <button class="stat-count-btn" onclick="MatchMod.adjustStat('goals',1)">+</button>
              </div>
            </div>
            <div class="stat-input-box">
              <div class="stat-input-label">🎯 Assists</div>
              <div class="stat-counter">
                <button class="stat-count-btn" onclick="MatchMod.adjustStat('assists',-1)">−</button>
                <div class="stat-count-value" id="assists-val">${userAssists}</div>
                <button class="stat-count-btn" onclick="MatchMod.adjustStat('assists',1)">+</button>
              </div>
            </div>
          </div>

          <!-- Peer Rating -->
          <div class="peer-rating-section">
            <div class="peer-rating-title">
              <i data-lucide="star" style="width:16px;height:16px;color:var(--pitch-green)"></i>
              Rate Your Fellow Players
            </div>
            ${ratingInputs}
          </div>

          <!-- MOTM Voting -->
          <div class="motm-section">
            <div class="peer-rating-title" style="margin-bottom:10px">
              <i data-lucide="crown" style="width:16px;height:16px;color:var(--gold)"></i>
              <span style="color:var(--gold)">Man of the Match Vote</span>
            </div>
            <div class="motm-grid">${motmCards}</div>
          </div>

          <!-- Submit -->
          <button class="btn-green w-full" style="margin-top:20px;padding:14px" onclick="MatchMod.submitLocker()">
            🏆 Submit & Lock In
          </button>
        </div>
      </div>
    `;
    }

    function switchTab(tab, btn) {
        activeTab = tab;
        document.querySelectorAll('.match-tab').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderMatches();
    }

    function adjustStat(type, delta) {
        if (type === 'goals') {
            userGoals = Math.max(0, userGoals + delta);
            const el = document.getElementById('goals-val');
            if (el) { el.textContent = userGoals; el.style.animation = 'none'; el.offsetHeight; el.style.animation = 'countUp 0.2s ease'; }
        } else {
            userAssists = Math.max(0, userAssists + delta);
            const el = document.getElementById('assists-val');
            if (el) { el.textContent = userAssists; el.style.animation = 'none'; el.offsetHeight; el.style.animation = 'countUp 0.2s ease'; }
        }
    }

    function updateRating(playerId, val) {
        ratings[playerId] = parseFloat(val);
        const el = document.getElementById(`rv-${playerId}`);
        if (el) el.textContent = parseFloat(val).toFixed(1);
        // Update range gradient
        const pct = ((val - 1) / 9) * 100;
        const input = document.querySelector(`#rv-${playerId}`).closest('.peer-rating-card').querySelector('input[type=range]');
        if (input) input.style.background = `linear-gradient(to right, var(--pitch-green) ${pct}%, var(--charcoal-mid) ${pct}%)`;
    }

    function voteMotm(playerId) {
        document.querySelectorAll('.motm-vote-card').forEach(c => c.classList.remove('selected'));
        document.getElementById(`motm-${playerId}`).classList.add('selected');
        motmVote = playerId;
    }

    function submitLocker() {
        showToast('🏆 Stats submitted! Results in 24h.');
    }

    function openCreate() {
        showToast('📅 Match creation coming soon!');
    }

    window.MatchMod = { switchTab, adjustStat, updateRating, voteMotm, submitLocker, openCreate };
    window.PP_MODULES = window.PP_MODULES || {};
    window.PP_MODULES.match = init;
})();
