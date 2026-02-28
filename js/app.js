// =====================================================
// PITCHPLAY ITALY — App Orchestrator
// =====================================================

(function App() {

    // Show toast globally
    window.showToast = function (msg) {
        const toast = document.getElementById('toast') || createToast();
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
    };

    function createToast() {
        const el = document.createElement('div');
        el.id = 'toast'; document.body.appendChild(el);
        return el;
    }

    // Navigation
    const pages = { map: 'page-map', match: 'page-match', var: 'page-var', golazzo: 'page-golazzo', profile: 'page-profile' };
    const initialized = {};
    let currentPage = 'map';

    function navigateTo(page) {
        if (currentPage === page) return;

        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        // Show target
        const target = document.getElementById(pages[page]);
        if (target) target.classList.add('active');

        // Update nav
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const navBtn = document.querySelector(`[data-page="${page}"]`);
        if (navBtn) navBtn.classList.add('active');

        // Hide header for golazzo (immersive)
        const header = document.getElementById('app-header');
        header.style.display = page === 'golazzo' ? 'none' : '';

        // Adjust page-container top for golazzo
        const container = document.getElementById('page-container');
        container.style.top = page === 'golazzo' ? '0' : 'var(--header-h)';

        currentPage = page;

        // Lazy-init module
        if (!initialized[page] && window.PP_MODULES?.[page]) {
            window.PP_MODULES[page]();
            initialized[page] = true;
        }

        // Re-invalidate map if switching back
        if (page === 'map' && window._ppMap) {
            setTimeout(() => window._ppMap.invalidateSize(), 150);
        }
    }

    // Bind nav buttons
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.page));
    });

    // Init splash → app
    function launch() {
        const splash = document.getElementById('splash-screen');
        const app = document.getElementById('app');

        setTimeout(() => {
            // Splash has CSS animation that hides it; reveal app
            app.style.display = 'block';

            // Init first page (map)
            initialized['map'] = true;
            if (window.PP_MODULES?.map) window.PP_MODULES.map();

            // Create global toast
            createToast();

            // Init icons
            lucide.createIcons();
        }, 2400); // After splash animation
    }

    // Handle search btn
    document.getElementById('search-btn')?.addEventListener('click', () => {
        showToast('🔍 Global search coming soon!');
    });

    // Handle notif btn
    document.getElementById('notif-btn')?.addEventListener('click', () => {
        showToast('🔔 You have 3 new notifications!');
    });

    // Start
    window.addEventListener('DOMContentLoaded', () => {
        // Small delay for fonts to load
        setTimeout(launch, 200);
    });

    // Also handle if DOM already loaded
    if (document.readyState !== 'loading') {
        setTimeout(launch, 200);
    }

})();
