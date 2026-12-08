/* ==========================================================================
   THE ASHEN OZ — Core Interactive Engine
   Handles: Floating Ash Canvas, Sticky Nav, Mobile Drawer, Scroll Reveal,
   and Unified Multi-Image Lightbox Modal across all pages.
   ========================================================================== */

(function () {
    'use strict';

    /* ---------- 1. Subtle Drifting Ash & Emerald Ember Particles ---------- */
    function initAshCanvas() {
        const canvas = document.getElementById('ash-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
            canvas.style.display = 'none';
            return;
        }

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const count = Math.min(48, Math.floor(width / 32));
        const particles = Array.from({ length: count }, () => spawnParticle(true));

        function spawnParticle(randomY) {
            const isEmerald = Math.random() < 0.22;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : height + 10,
                r: Math.random() * 2.1 + 0.6,
                vx: (Math.random() - 0.35) * 0.35,
                vy: -(Math.random() * 0.45 + 0.16),
                alpha: Math.random() * 0.45 + 0.12,
                color: isEmerald ? '38, 212, 149' : '232, 223, 202',
                wobble: Math.random() * Math.PI * 2
            };
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        function tick() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.wobble += 0.012;
                p.x += p.vx + Math.sin(p.wobble) * 0.22;
                p.y += p.vy;

                if (p.y < -12 || p.x < -12 || p.x > width + 12) {
                    particles[i] = spawnParticle(false);
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
                ctx.fill();
            }
            requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    /* ---------- 2. Sticky Nav & Mobile Drawer ---------- */
    function initNavigation() {
        const nav = document.querySelector('.site-nav');
        const toggle = document.getElementById('navToggle');
        const drawer = document.getElementById('mobileDrawer');

        function syncDrawerPosition() {
            if (!nav || !drawer) return;
            const bottom = Math.max(0, Math.round(nav.getBoundingClientRect().bottom));
            drawer.style.top = bottom + 'px';
            drawer.style.maxHeight = `calc(100vh - ${bottom}px)`;
        }

        if (nav) {
            window.addEventListener('scroll', () => {
                nav.classList.toggle('scrolled', window.scrollY > 24);
                if (drawer && drawer.classList.contains('open')) syncDrawerPosition();
            }, { passive: true });
            window.addEventListener('resize', () => {
                if (drawer && drawer.classList.contains('open')) syncDrawerPosition();
            });
        }

        if (toggle && drawer) {
            toggle.addEventListener('click', () => {
                syncDrawerPosition();
                const isOpen = drawer.classList.toggle('open');
                toggle.setAttribute('aria-expanded', String(isOpen));
                toggle.innerHTML = isOpen
                    ? '<i class="fas fa-times"></i>'
                    : '<i class="fas fa-bars"></i>';
            });

            drawer.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    drawer.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
    }

    /* ---------- 3. Scroll Reveal Observer ---------- */
    function initReveal() {
        const els = document.querySelectorAll('.reveal');
        if (!els.length) return;

        if (!('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );

        els.forEach((el) => observer.observe(el));
    }

    /* ---------- 4. Unified Lightbox Controller ---------- */
    const Lightbox = {
        items: [],
        currentIndex: 0,
        el: null,
        imgEl: null,
        titleEl: null,
        descEl: null,
        counterEl: null,

        ensureDOM() {
            if (this.el) return;
            const modal = document.createElement('div');
            modal.id = 'ashenLightbox';
            modal.className = 'ashen-lightbox';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.innerHTML = `
                <div class="lightbox-shell">
                    <button class="lightbox-close" type="button" aria-label="Close">&times;</button>
                    <div class="lightbox-stage">
                        <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <img id="lbImage" src="" alt="">
                        <button class="lightbox-nav lightbox-next" type="button" aria-label="Next">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                    <div class="lightbox-caption">
                        <div>
                            <div id="lbTitle" class="lightbox-title"></div>
                            <div id="lbDesc" class="lightbox-desc"></div>
                        </div>
                        <div id="lbCounter" class="lightbox-counter"></div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            this.el = modal;
            this.imgEl = modal.querySelector('#lbImage');
            this.titleEl = modal.querySelector('#lbTitle');
            this.descEl = modal.querySelector('#lbDesc');
            this.counterEl = modal.querySelector('#lbCounter');

            modal.querySelector('.lightbox-close').addEventListener('click', () => this.close());
            modal.querySelector('.lightbox-prev').addEventListener('click', (e) => {
                e.stopPropagation();
                this.step(-1);
            });
            modal.querySelector('.lightbox-next').addEventListener('click', (e) => {
                e.stopPropagation();
                this.step(1);
            });
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.close();
            });

            document.addEventListener('keydown', (e) => {
                if (!this.el.classList.contains('open')) return;
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.step(-1);
                if (e.key === 'ArrowRight') this.step(1);
            });
        },

        openList(items, startIndex) {
            this.ensureDOM();
            this.items = items;
            this.currentIndex = Math.max(0, Math.min(startIndex || 0, items.length - 1));
            this.render();
            this.el.classList.add('open');
            document.body.style.overflow = 'hidden';
        },

        step(delta) {
            if (!this.items.length) return;
            this.currentIndex = (this.currentIndex + delta + this.items.length) % this.items.length;
            this.render();
        },

        render() {
            const item = this.items[this.currentIndex];
            if (!item) return;
            this.imgEl.src = item.src;
            this.imgEl.alt = item.title || 'The Ashen OZ Artwork';
            this.titleEl.textContent = item.title || 'The Ashen OZ';
            this.descEl.textContent = item.desc || '';
            this.descEl.style.display = item.desc ? 'block' : 'none';
            this.counterEl.textContent = `${this.currentIndex + 1} / ${this.items.length}`;

            const showNav = this.items.length > 1;
            this.el.querySelector('.lightbox-prev').style.display = showNav ? 'flex' : 'none';
            this.el.querySelector('.lightbox-next').style.display = showNav ? 'flex' : 'none';
        },

        close() {
            if (!this.el) return;
            this.el.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    function bindStaticLightboxTriggers() {
        const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
        if (!triggers.length) return;

        triggers.forEach((el) => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const group = el.getAttribute('data-lightbox-group') || 'default';
                const groupEls = Array.from(
                    document.querySelectorAll(`[data-lightbox][data-lightbox-group="${group}"]`)
                );
                const list = (groupEls.length ? groupEls : [el]).map((node) => {
                    const img = node.tagName === 'IMG' ? node : node.querySelector('img');
                    return {
                        src: node.getAttribute('data-lightbox') || (img ? img.getAttribute('src') : ''),
                        title: node.getAttribute('data-title') || (img ? img.getAttribute('alt') : ''),
                        desc: node.getAttribute('data-desc') || ''
                    };
                });
                const idx = Math.max(0, groupEls.indexOf(el));
                Lightbox.openList(list, idx);
            });
        });
    }

    /* ---------- 3b. Lazy-Load Section & Footer Backgrounds ---------- */
    function initLazyBackgrounds() {
        const bgEls = document.querySelectorAll('[data-bg]');
        if (!bgEls.length) return;

        const applyBg = (el) => {
            const url = el.getAttribute('data-bg');
            if (url) {
                el.style.backgroundImage = `url('${url}')`;
                el.removeAttribute('data-bg');
            }
        };

        if (!('IntersectionObserver' in window)) {
            bgEls.forEach(applyBg);
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        applyBg(entry.target);
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '350px 0px' }
        );

        bgEls.forEach((el) => io.observe(el));
    }

    /* ---------- 3c. Default Video Volume (5%) ---------- */
    function initVideoVolume() {
        const videos = document.querySelectorAll('video');
        videos.forEach((v) => {
            const setLow = () => {
                if (v.dataset.volSet === '1') return;
                try { v.volume = 0.05; } catch (_) {}
            };
            setLow();
            v.addEventListener('loadedmetadata', setLow);
            v.addEventListener('play', () => {
                if (v.dataset.volSet !== '1') {
                    try { v.volume = 0.05; } catch (_) {}
                    v.dataset.volSet = '1';
                }
            }, { once: true });
        });
    }

    window.AshenLightbox = Lightbox;

    function bootCore() {
        initAshCanvas();
        initNavigation();
        initReveal();
        initLazyBackgrounds();
        initVideoVolume();
        bindStaticLightboxTriggers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootCore);
    } else {
        bootCore();
    }
})();
