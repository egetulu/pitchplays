// =====================================================
// PITCHPLAY ITALY — Module D: Golazzo Feed
// =====================================================

(function GolazzoModule() {
    const clips = PP_DATA.clips;
    const comments = PP_DATA.comments;
    let likes = {};
    let following = {};
    let activeClipIdx = 0;

    function init() {
        const page = document.getElementById('page-golazzo');
        addCSS('css/golazzo.css');
        page.innerHTML = buildFeed();
        bindIntersection();
        bindCommentsDrawer();
        lucide.createIcons();
    }

    function addCSS(href) {
        if (!document.querySelector(`link[href="${href}"]`)) {
            const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href;
            document.head.appendChild(link);
        }
    }

    function buildFeed() {
        const items = clips.map((c, i) => buildClipItem(c, i)).join('');
        return `
      <div style="height:100%">
        ${items}
        ${buildCommentsDrawer()}
      </div>
    `;
    }

    function buildClipItem(clip, idx) {
        const colors = [
            'linear-gradient(160deg,#0a1a0a,#030e05,#0d1a08)',
            'linear-gradient(160deg,#0a100a,#030a04,#0d180a)',
            'linear-gradient(170deg,#060f06,#0a190a,#041004)',
            'linear-gradient(150deg,#070f07,#0b1c0b,#051105)',
            'linear-gradient(165deg,#080e08,#0c1a0c,#061206)',
        ];
        return `
      <div class="golazzo-item" id="clip-${clip.id}" data-idx="${idx}">
        <div class="golazzo-video-bg" style="background:${colors[idx % colors.length]}">
          <div class="golazzo-pitch-visual"></div>
          <div class="golazzo-play-icon" onclick="GolazzoMod.tapPlay('${clip.id}')">
            <i data-lucide="play"></i>
          </div>
        </div>
        
        <!-- Right Actions -->
        <div class="golazzo-actions">
          <div class="golazzo-action-btn ${likes[clip.id] ? 'liked' : ''}" id="like-btn-${clip.id}" onclick="GolazzoMod.toggleLike('${clip.id}',this,event)">
            <div class="golazzo-action-icon">
              <i data-lucide="heart"></i>
            </div>
            <span class="golazzo-action-count" id="like-count-${clip.id}">${formatNum(clip.likes)}</span>
          </div>
          <div class="golazzo-action-btn" onclick="GolazzoMod.openComments('${clip.id}')">
            <div class="golazzo-action-icon">
              <i data-lucide="message-circle"></i>
            </div>
            <span class="golazzo-action-count">${clip.comments}</span>
          </div>
          <div class="golazzo-action-btn" onclick="GolazzoMod.share('${clip.id}')">
            <div class="golazzo-action-icon">
              <i data-lucide="share-2"></i>
            </div>
            <span class="golazzo-action-count">Share</span>
          </div>
          <div class="golazzo-action-btn" onclick="GolazzoMod.viewFullMatch('${clip.id}')">
            <div class="golazzo-action-icon">
              <i data-lucide="film"></i>
            </div>
            <span class="golazzo-action-count">VAR</span>
          </div>
        </div>

        <!-- Bottom Overlay -->
        <div class="golazzo-overlay">
          <div class="golazzo-player-row">
            <div class="golazzo-player-avatar" id="avatar-${clip.id}">${clip.userEmoji}</div>
            <div class="golazzo-player-info">
              <div class="golazzo-player-name">${clip.userName}</div>
              <div class="golazzo-player-meta">📍 ${clip.pitchName}, ${clip.city}</div>
            </div>
            <button class="golazzo-follow-btn ${following[clip.userId] ? 'following' : ''}" 
              id="follow-${clip.id}" onclick="GolazzoMod.toggleFollow('${clip.userId}','${clip.id}')">
              ${following[clip.userId] ? 'Following' : 'Follow'}
            </button>
          </div>
          <div class="golazzo-caption">${clip.caption}</div>
          <div class="golazzo-tags">
            ${clip.tags.map(t => `<span class="golazzo-tag">${t}</span>`).join('')}
          </div>
          <div class="golazzo-pitch-link">
            <i data-lucide="video" style="width:13px;height:13px"></i>
            <a href="#" onclick="GolazzoMod.viewFullMatch('${clip.id}');return false">View Full Match →</a>
          </div>
        </div>
      </div>
    `;
    }

    function buildCommentsDrawer() {
        return `
      <div id="golazzo-comments-drawer">
        <div class="comments-backdrop" onclick="GolazzoMod.closeComments()"></div>
        <div class="comments-panel">
          <div class="comments-handle"></div>
          <div class="comments-title" id="comments-count">💬 Comments</div>
          <div class="comments-list" id="comments-list"></div>
          <div class="comments-input-row">
            <div style="font-size:22px">⚡</div>
            <input class="pp-input comments-input" id="comment-input" placeholder="Add a comment..." />
            <button class="btn-green" style="padding:10px 14px;font-size:12px;white-space:nowrap" onclick="GolazzoMod.postComment()">Post</button>
          </div>
        </div>
      </div>
    `;
    }

    function bindIntersection() {
        // Auto-highlight items as they scroll into view
        const page = document.getElementById('page-golazzo');
        if (!page) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activeClipIdx = parseInt(entry.target.dataset.idx || '0');
                }
            });
        }, { threshold: 0.6, root: page });

        page.querySelectorAll('.golazzo-item').forEach(el => observer.observe(el));
    }

    function bindCommentsDrawer() {
        // gesture to close on swipe down — handled by backdrop click
    }

    function toggleLike(clipId, btn, event) {
        likes[clipId] = !likes[clipId];
        btn.classList.toggle('liked', likes[clipId]);

        const clip = clips.find(c => c.id === clipId);
        const countEl = document.getElementById(`like-count-${clipId}`);
        if (countEl && clip) {
            const delta = likes[clipId] ? 1 : -1;
            clip.likes += delta;
            countEl.textContent = formatNum(clip.likes);
        }

        if (likes[clipId]) {
            // Burst hearts
            for (let i = 0; i < 5; i++) {
                setTimeout(() => spawnHeart(event, btn), i * 80);
            }
        }
    }

    function spawnHeart(event, btn) {
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = '❤️';
        heart.style.bottom = (100 + Math.random() * 50) + 'px';
        heart.style.right = (8 + Math.random() * 20) + 'px';
        heart.style.fontSize = (16 + Math.random() * 12) + 'px';
        const item = btn.closest('.golazzo-item');
        if (item) item.appendChild(heart);
        setTimeout(() => heart.remove(), 900);
    }

    function toggleFollow(userId, clipId) {
        following[userId] = !following[userId];
        const btn = document.getElementById(`follow-${clipId}`);
        if (btn) {
            btn.classList.toggle('following', following[userId]);
            btn.textContent = following[userId] ? 'Following' : 'Follow';
        }
        showToast(following[userId] ? '✅ Following added!' : 'Unfollowed');
    }

    function tapPlay(clipId) {
        showToast('▶️ Streaming match VOD...');
    }

    function openComments(clipId) {
        const drawer = document.getElementById('golazzo-comments-drawer');
        if (!drawer) return;
        drawer.classList.add('open');
        const clip = clips.find(c => c.id === clipId);
        const countEl = document.getElementById('comments-count');
        if (countEl && clip) countEl.textContent = `💬 ${clip.comments} Comments`;

        const list = document.getElementById('comments-list');
        const clipComments = comments[clipId] || [];
        if (list) {
            list.innerHTML = clipComments.map(c => `
        <div class="comment-item">
          <div class="comment-avatar">${c.user.split(' ')[0]}</div>
          <div class="comment-body">
            <div class="comment-name">${c.user}</div>
            <div class="comment-text">${c.text}</div>
            <div class="comment-time">${c.time}</div>
          </div>
        </div>
      `).join('');
        }
    }

    function closeComments() {
        const drawer = document.getElementById('golazzo-comments-drawer');
        if (drawer) drawer.classList.remove('open');
    }

    function postComment() {
        const input = document.getElementById('comment-input');
        if (!input || !input.value.trim()) return;
        const list = document.getElementById('comments-list');
        if (list) {
            const newComment = document.createElement('div');
            newComment.className = 'comment-item';
            newComment.style.animation = 'slideInRight 0.3s ease';
            newComment.innerHTML = `
        <div class="comment-avatar">⚡</div>
        <div class="comment-body">
          <div class="comment-name">Marco Rossi</div>
          <div class="comment-text">${input.value.trim()}</div>
          <div class="comment-time">Just now</div>
        </div>
      `;
            list.prepend(newComment);
        }
        input.value = '';
        showToast('💬 Comment posted!');
    }

    function share(clipId) {
        showToast('🔗 Link copied to clipboard!');
    }

    function viewFullMatch(clipId) {
        showToast('🎬 Opening in VAR Room...');
        setTimeout(() => {
            document.querySelector('[data-page="var"]')?.click();
        }, 800);
    }

    function formatNum(n) {
        if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
        return n.toString();
    }

    window.GolazzoMod = { toggleLike, toggleFollow, tapPlay, openComments, closeComments, postComment, share, viewFullMatch };
    window.PP_MODULES = window.PP_MODULES || {};
    window.PP_MODULES.golazzo = init;
})();
