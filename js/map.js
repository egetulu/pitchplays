// =====================================================
// PITCHPLAY ITALY — Module A: Map Hub
// =====================================================

(function MapModule() {
    let map = null;
    let activeFilter = 'all';
    let activeCity = 'All';
    const pitches = PP_DATA.pitches;

    function init() {
        const page = document.getElementById('page-map');
        page.innerHTML = buildMapHTML();
        // Add module CSS
        addModuleCSS('css/map.css');
        initMap();
        bindFilters();
        renderLobbies();
    }

    function addModuleCSS(href) {
        if (!document.querySelector(`link[href="${href}"]`)) {
            const link = document.createElement('link');
            link.rel = 'stylesheet'; link.href = href;
            document.head.appendChild(link);
        }
    }

    function buildMapHTML() {
        return `
      <div id="map-page">
        <div id="map-controls">
          <div class="map-search-row">
            <input type="text" id="map-search-input" class="map-search-input" placeholder="🔍  Search city or pitch..." oninput="MapMod.onSearch(this.value)" />
          </div>
          <div class="filter-scroll" id="city-filters">
            ${['All', 'Milan', 'Rome', 'Naples', 'Turin', 'Florence', 'Palermo', 'Bologna'].map(c =>
            `<button class="filter-pill ${c === 'All' ? 'active' : ''}" onclick="MapMod.filterCity('${c}',this)">${c}</button>`
        ).join('')}
          </div>
          <div class="filter-scroll" id="type-filters">
            ${['All Types', '5v5', '7v7', '8v8'].map((t, i) =>
            `<button class="filter-pill ${i === 0 ? 'active' : ''}" onclick="MapMod.filterType('${t}',this)">${t}</button>`
        ).join('')}
            <button class="filter-pill" onclick="MapMod.filterSurface('Artificial',this)">🌿 Turf</button>
            <button class="filter-pill" onclick="MapMod.filterSurface('Natural',this)">🍃 Natural</button>
            <button class="filter-pill" onclick="MapMod.filterLobby(this)">🟢 Open Lobby</button>
          </div>
        </div>
        <div id="leaflet-map"></div>
        <div id="map-lobby-panel">
          <div class="lobby-panel-header">
            <span class="lobby-panel-title">Open Lobbies</span>
            <span class="lobby-count" id="lobby-count">4 open</span>
          </div>
          <div id="lobby-list"></div>
        </div>
        <button id="map-fab" onclick="MapMod.openCreateMatch()" title="Create Match">
          <i data-lucide="plus"></i>
        </button>
      </div>
      ${buildCreateMatchSheet()}
    `;
    }

    function buildCreateMatchSheet() {
        return `
      <div class="sheet-backdrop" id="create-match-sheet" onclick="MapMod.closeSheet(event)">
        <div class="sheet">
          <div class="sheet-handle"></div>
          <div class="sheet-title">⚽ Create a Match</div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <label class="pp-label">Pitch</label>
              <select class="pp-input" id="cm-pitch">
                ${pitches.map(p => `<option value="${p.id}">${p.name} – ${p.city}</option>`).join('')}
              </select>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div>
                <label class="pp-label">Date</label>
                <input type="date" class="pp-input" id="cm-date" value="2026-03-05" />
              </div>
              <div>
                <label class="pp-label">Time</label>
                <input type="time" class="pp-input" id="cm-time" value="20:00" />
              </div>
            </div>
            <div>
              <label class="pp-label">Match Type</label>
              <div class="filter-scroll" style="padding:0;margin-bottom:4px">
                ${['5v5', '7v7', '8v8'].map((t, i) =>
            `<button class="filter-pill ${i === 0 ? 'active' : ''}" 
                   onclick="document.querySelectorAll('#create-match-sheet .filter-pill').forEach(x=>x.classList.remove('active'));this.classList.add('active')">${t}</button>`
        ).join('')}
              </div>
            </div>
            <div>
              <label class="pp-label">Open Lobby</label>
              <div style="display:flex;align-items:center;gap:12px;padding:10px 0">
                <label class="toggle-switch" style="position:relative;display:inline-block;width:48px;height:26px">
                  <input type="checkbox" id="lobby-toggle" checked style="opacity:0;width:0;height:0">
                  <span style="position:absolute;cursor:pointer;inset:0;background:#1A1E27;border-radius:13px;border:1px solid rgba(255,255,255,0.1);transition:0.3s" id="toggle-track"></span>
                  <span style="position:absolute;width:20px;height:20px;background:#fff;border-radius:50%;top:3px;left:3px;transition:0.3s" id="toggle-thumb"></span>
                </label>
                <span style="font-size:13px;color:var(--text-secondary)">Allow others to join your match</span>
              </div>
            </div>
            <button class="btn-green w-full" onclick="MapMod.submitCreateMatch()" style="margin-top:8px;padding:14px">
              🚀 Create Match
            </button>
          </div>
        </div>
      </div>
    `;
    }

    function initMap() {
        if (map) { map.remove(); map = null; }
        map = L.map('leaflet-map', { zoomControl: true, attributionControl: false })
            .setView([42.5, 12.5], 6);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

        pitches.forEach(p => addPitchMarker(p));

        // Fix: invalidate size after DOM settles
        setTimeout(() => map.invalidateSize(), 100);
    }

    function addPitchMarker(pitch) {
        const icon = L.divIcon({
            className: '',
            html: `<div class="pitch-marker ${pitch.openLobby ? 'open-lobby' : ''}" title="${pitch.name}">${pitch.emoji}</div>`,
            iconSize: [36, 36], iconAnchor: [18, 18]
        });

        const marker = L.marker([pitch.lat, pitch.lng], { icon }).addTo(map);

        const popupContent = `
      <div class="map-popup">
        <h3>${pitch.emoji} ${pitch.name}</h3>
        <div class="map-popup-meta">
          <span class="badge badge-green">${pitch.type}</span>
          <span class="badge badge-green">${pitch.surface}</span>
          ${pitch.openLobby ? '<span class="badge badge-gold">🟢 Open Lobby</span>' : ''}
        </div>
        <div style="font-size:12px;color:#8B9BB4;margin-bottom:8px">
          📍 ${pitch.city} &nbsp;|&nbsp; ⭐ ${pitch.rating} &nbsp;|&nbsp; 💶 ${pitch.price}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          ${pitch.amenities.map(a => `<span style="font-size:10px;padding:2px 7px;background:rgba(255,255,255,0.05);border-radius:4px;color:#8B9BB4">${a}</span>`).join('')}
        </div>
        <div class="map-popup-actions">
          <button class="map-popup-btn btn-green" onclick="MapMod.bookPitch('${pitch.id}')">Book Now</button>
          ${pitch.openLobby ? `<button class="map-popup-btn btn-ghost" onclick="MapMod.joinLobby('${pitch.id}')">Join Lobby</button>` : ''}
        </div>
      </div>
    `;
        marker.bindPopup(popupContent, { maxWidth: 260, className: 'pp-popup' });
    }

    function renderLobbies(filter = null) {
        const list = document.getElementById('lobby-list');
        const count = document.getElementById('lobby-count');
        if (!list) return;
        const open = pitches.filter(p => p.openLobby && (!filter || p.city === filter || filter === 'All'));
        count.textContent = `${open.length} open`;
        list.innerHTML = open.map(p => buildMatchTicket(p)).join('');
        lucide.createIcons();
    }

    function buildMatchTicket(pitch) {
        const needed = pitch.lobbyNeeded;
        const filled = pitch.lobbyPlayers;
        const slots = Array.from({ length: needed }, (_, i) => {
            const emojis = ['⚡', '🦅', '🐺', '🔥', '🦁', '🐯', '🌊', '⚽'];
            return i < filled
                ? `<div class="player-slot filled"><span class="slot-avatar">${emojis[i % emojis.length]}</span></div>`
                : `<div class="player-slot"><i data-lucide="user" style="width:16px;height:16px;stroke-width:1.5;color:var(--text-muted)"></i></div>`;
        }).join('');

        return `
      <div class="match-ticket">
        <div class="match-ticket-inner">
          <div class="match-ticket-top">
            <div>
              <div class="match-ticket-venue">${pitch.emoji} ${pitch.name}</div>
              <div class="match-ticket-meta">📍 ${pitch.city} &nbsp;•&nbsp; ${pitch.surface} &nbsp;•&nbsp; ${pitch.price}</div>
            </div>
            <div class="match-ticket-time">
              ${filled}/${needed}
              <span>Players</span>
            </div>
          </div>
          <div class="ticket-divider"></div>
          <div class="match-ticket-slots">${slots}</div>
          <div class="match-ticket-bottom">
            <span class="match-ticket-type badge badge-green">${pitch.type}</span>
            <button class="btn-green" style="padding:8px 16px;font-size:12px" onclick="MapMod.joinLobby('${pitch.id}')">
              Join Match
            </button>
          </div>
        </div>
      </div>
    `;
    }

    function onSearch(val) {
        const lower = val.toLowerCase();
        pitches.forEach(p => {
            // In a real app we'd filter markers; here we scroll the lobby list
        });
        const filtered = val ? pitches.filter(p =>
            p.name.toLowerCase().includes(lower) || p.city.toLowerCase().includes(lower)
        ) : pitches;
        const list = document.getElementById('lobby-list');
        if (list) list.innerHTML = filtered.filter(p => p.openLobby).map(buildMatchTicket).join('');
        lucide.createIcons();
    }

    function filterCity(city, btn) {
        document.querySelectorAll('#city-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCity = city;
        renderLobbies(city === 'All' ? null : city);
        if (map && city !== 'All') {
            const p = pitches.find(x => x.city === city);
            if (p) map.setView([p.lat, p.lng], 10, { animate: true });
            else map.setView([42.5, 12.5], 6, { animate: true });
        } else if (map) {
            map.setView([42.5, 12.5], 6, { animate: true });
        }
    }

    function filterType(type, btn) {
        document.querySelectorAll('#type-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    function filterSurface(surface, btn) {
        document.querySelectorAll('#type-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    function filterLobby(btn) {
        document.querySelectorAll('#type-filters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const list = document.getElementById('lobby-list');
        if (list) list.innerHTML = pitches.filter(p => p.openLobby).map(buildMatchTicket).join('');
        lucide.createIcons();
    }

    function bookPitch(id) {
        const p = pitches.find(x => x.id === id);
        showToast(`✅ Booking request sent for ${p.name}!`);
        map.closePopup();
    }

    function joinLobby(id) {
        const p = pitches.find(x => x.id === id);
        p.lobbyPlayers = Math.min(p.lobbyPlayers + 1, p.lobbyNeeded);
        showToast(`🟢 You joined the lobby at ${p.name}!`);
        renderLobbies(activeCity === 'All' ? null : activeCity);
        map.closePopup();
    }

    function openCreateMatch() {
        const sheet = document.getElementById('create-match-sheet');
        sheet.classList.add('open');
        // Toggle logic
        const toggle = document.getElementById('lobby-toggle');
        const track = document.getElementById('toggle-track');
        const thumb = document.getElementById('toggle-thumb');
        function updateToggle() {
            track.style.background = toggle.checked ? 'rgba(0,212,106,0.3)' : '#1A1E27';
            track.style.borderColor = toggle.checked ? 'rgba(0,212,106,0.5)' : 'rgba(255,255,255,0.1)';
            thumb.style.transform = toggle.checked ? 'translateX(22px)' : 'translateX(0)';
            thumb.style.background = toggle.checked ? 'var(--pitch-green)' : '#fff';
        }
        updateToggle();
        toggle.onchange = updateToggle;
        lucide.createIcons();
    }

    function closeSheet(e) {
        if (e.target.classList.contains('sheet-backdrop')) {
            document.getElementById('create-match-sheet').classList.remove('open');
        }
    }

    function submitCreateMatch() {
        document.getElementById('create-match-sheet').classList.remove('open');
        showToast('🚀 Match created! Lobby is now open.');
    }

    // Public API
    window.MapMod = { onSearch, filterCity, filterType, filterSurface, filterLobby, bookPitch, joinLobby, openCreateMatch, closeSheet, submitCreateMatch };

    // Register init
    window.PP_MODULES = window.PP_MODULES || {};
    window.PP_MODULES.map = init;
})();
