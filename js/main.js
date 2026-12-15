// Certificates data mapping from directory content
// Round 9 (14 Dec 2026): every certificate is shown as a local IMAGE
// (rendered from its PDF at 150 dpi, assets/certificados/cert-*.jpg) —
// the PDF links broke on Jesus's phone, so no card links to a PDF or an
// external viewer anymore. The BigSchool PDF is the "Curso de IA 2026"
// attendance certificate (16/01/2026), not Full Stack — corrected here
// after reading the document itself.
const certificados = [
    { name: "Microsoft SC-900", file: "Ceritificado Microsoft SC-900.pdf", img: "cert-sc900.jpg", type: "pdf", badge: "badge-sc900.png" },
    { name: "Microsoft AZ-900 (Azure Fundamentals)", file: "Certificado Microsoft AZ-900_AzureFundamentals.pdf", img: "cert-az900.jpg", type: "pdf", badge: "badge-az900.png" },
    { name: "Microsoft MS-900", file: "Certificado Microsoft MS-900.pdf", img: "cert-ms900.jpg", type: "pdf", badge: "badge-ms900.png" },
    { name: "YouTube Starter Guide", file: "Certificado_Guia_YouTube.pdf", img: "cert-guia-youtube.jpg", type: "pdf" },
    { name: "AI 2026 Course — BIG school", file: "Certificado-Jesus-Emmanuel-Jimenez-Carlos-BigSchool.pdf", img: "cert-bigschool-ia2026.jpg", type: "pdf" },
    { name: "ICEMéxico Método 566", file: "Constancia_Metodo566.pdf", img: "constancia-metodo566.jpg", type: "pdf" },
    { name: "LinkedIn Full Stack / Frontend", file: "Linkedin_CertificadoDeFinalizacion_Fundamentos del desarrollo web Full Stack o Frontend.pdf", img: "cert-linkedin-fullstack.jpg", type: "pdf" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Generate Certificate Cards (into every .cert-grid: real site has one,
    // dual-language previews have one per language copy)
    const certGrids = document.querySelectorAll('.cert-grid');

    certGrids.forEach(certGrid => {
        const langWrap = certGrid.closest('[id^="lang-"]');
        const gridLang = langWrap ? langWrap.id.replace('lang-', '') : document.documentElement.lang;
        certificados.forEach(cert => {
            const iconClass = cert.type === 'pdf' ? 'bx bxs-file-pdf' : 'bx bxs-image';
            const card = document.createElement('a');
            // Round 9: the card opens the certificate IMAGE (local file;
            // data: URI in the single-file previews), never the PDF.
            card.href = (window.__ASSETS && window.__ASSETS['./assets/certificados/' + cert.img])
                || ('./assets/certificados/' + cert.img);
            card.target = '_blank';
            card.className = 'cert-card glass-panel';

            const btnText = gridLang === 'en' ? 'View Certificate' : 'Ver Certificado';
            const mediaHtml = cert.badge
                ? `<img class="cert-badge" src="./assets/logos/${cert.badge}" alt="${cert.name} — official Microsoft badge" loading="lazy">`
                : `<i class='${iconClass}'></i>`;
            card.innerHTML = `
                ${mediaHtml}
                <h3>${cert.name}</h3>
                <span class="btn-small">${btnText}</span>
            `;

            certGrid.appendChild(card);
        });
    });

    // Mobile Menu Toggle (both language copies in dual-language previews)
    [['menu-btn', 'nav-links'], ['menu-btn-es', 'nav-links-es']].forEach(([btnId, navId]) => {
        const menuBtn = document.getElementById(btnId);
        const navLinks = document.getElementById(navId);
        if (menuBtn && navLinks) {
            menuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if(window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelectorAll('.nav-links.active').forEach(n => n.classList.remove('active'));
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- Language switcher: popover + dual-language preview toggle (13 Dec 2026) ----
    // Popover ("ⓘ" button next to ES/EN)
    document.querySelectorAll('.lang-info-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const pop = btn.parentElement.querySelector('.lang-popover');
            if (!pop) return;
            const wasOpen = pop.classList.contains('open');
            document.querySelectorAll('.lang-popover.open').forEach(p => p.classList.remove('open'));
            if (!wasOpen) pop.classList.add('open');
        });
    });
    document.querySelectorAll('.lang-popover-close').forEach(b => {
        b.addEventListener('click', (e) => {
            e.stopPropagation();
            b.closest('.lang-popover').classList.remove('open');
        });
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.lang-switch')) {
            document.querySelectorAll('.lang-popover.open').forEach(p => p.classList.remove('open'));
        }
    });

    // Dual-language preview: both language copies live in one file, so the
    // switcher toggles them instead of navigating. On the real site there is
    // only one copy per file, so the plain href (index.html <-> es.html) applies.
    const langEn = document.getElementById('lang-en');
    const langEs = document.getElementById('lang-es');
    if (langEn && langEs) {
        document.querySelectorAll('a[data-lang-toggle]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('data-lang-toggle');
                const showEs = target === 'es';
                langEs.hidden = !showEs;
                langEn.hidden = showEs;
                document.documentElement.lang = showEs ? 'es' : 'en';
                document.querySelectorAll('.lang-switch a[data-lang-toggle]').forEach(a => {
                    const active = a.getAttribute('data-lang-toggle') === target;
                    a.style.fontWeight = active ? '800' : '600';
                    a.style.color = active ? 'var(--accent)' : 'var(--text-muted)';
                });
                document.querySelectorAll('.nav-links.active').forEach(n => n.classList.remove('active'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
                refreshCarousels();
            });
        });
    }

    // ---- Portfolio carousel + lightbox (13 Dec 2026) ----
    initCarousels();

    // ---- Academic gallery (round 9, 14 Dec 2026): tap a gallery card
    // (anywhere except its links) to see the certificate full size in
    // the same lightbox the carousels use.
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            openPortfolioLightbox(card);
        });
    });
});

let carouselRefreshers = [];
function refreshCarousels() {
    carouselRefreshers.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } });
}

function initCarousels() {
    carouselRefreshers = [];
    document.querySelectorAll('.carousel').forEach(carousel => {
        const viewport = carousel.querySelector('.carousel-viewport');
        const track = carousel.querySelector('.carousel-track');
        if (!viewport || !track) return;
        const slides = Array.from(track.children);
        if (!slides.length) return;
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        const countEl = carousel.querySelector('.carousel-count');
        let index = 0, timer = null, dragging = false, startX = 0, baseX = 0, moved = 0, suppressClick = false;

        function slideStep() {
            const s = slides[0];
            if (!s) return 0;
            return s.getBoundingClientRect().width + 16; // 1rem gap
        }
        function maxIndex() {
            const step = slideStep();
            if (!step || !viewport.clientWidth) return 0;
            const visible = Math.max(1, Math.floor((viewport.clientWidth + 16) / step));
            return Math.max(0, slides.length - visible);
        }
        function apply(animate) {
            if (animate === false) track.style.transition = 'none';
            track.style.transform = 'translateX(' + (-index * slideStep()) + 'px)';
            if (animate === false) {
                void track.offsetWidth; // reflow, then restore transition
                track.style.transition = '';
            }
            if (countEl) countEl.textContent = (index + 1) + ' / ' + slides.length;
        }
        function goTo(i) {
            index = Math.max(0, Math.min(maxIndex(), i));
            apply(true);
        }
        function next() { index = index >= maxIndex() ? 0 : index + 1; apply(true); }
        function prev() { index = index <= 0 ? maxIndex() : index - 1; apply(true); }
        function isVisible() { return carousel.offsetParent !== null; }
        function startAuto() {
            stopAuto();
            timer = setInterval(() => { if (isVisible() && !document.hidden) next(); }, 4500);
        }
        function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

        if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });

        viewport.addEventListener('pointerenter', stopAuto);
        viewport.addEventListener('pointerleave', () => { if (!dragging) startAuto(); });

        // Round 10 (15 Dec 2026): the tap that opens a card is handled on
        // pointerup, NOT in the slide's click listener. The old code called
        // setPointerCapture() on pointerdown, and with capture the browser
        // retargets the tap's click event to the viewport — so the slide's
        // click listener never fired and a tap on a carousel card did
        // nothing at all, on phone and on mouse. Capture is gone; the
        // pointerdown target is remembered instead, and endDrag also runs
        // from window so a pointerup outside the viewport still ends a drag.
        let downSlide = null, downOnLink = false;
        viewport.addEventListener('pointerdown', (e) => {
            dragging = true; moved = 0; suppressClick = false;
            startX = e.clientX; baseX = -index * slideStep();
            downSlide = e.target && e.target.closest ? e.target.closest('.carousel-slide') : null;
            downOnLink = !!(e.target && e.target.closest && (e.target.closest('a') || e.target.closest('.slide-zoom')));
            track.classList.add('dragging');
            stopAuto();
        });
        viewport.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            moved = e.clientX - startX;
            if (Math.abs(moved) > 8) suppressClick = true;
            track.style.transform = 'translateX(' + (baseX + moved) + 'px)';
        });
        function endDrag(e) {
            if (!dragging) return;
            dragging = false;
            track.classList.remove('dragging');
            const wasTap = Math.abs(moved) <= 8;
            if (!wasTap && Math.abs(moved) > 60) { if (moved > 0) prev(); else next(); }
            else apply(true);
            if (wasTap && e && e.type === 'pointerup' && downSlide && !downOnLink) {
                // The native click that follows this pointerup would fire
                // the slide listener a second time: suppress it.
                suppressClick = true;
                setTimeout(() => { suppressClick = false; }, 80);
                activateSlide(downSlide);
            } else {
                setTimeout(() => { suppressClick = false; }, 50);
            }
            downSlide = null; downOnLink = false;
            startAuto();
        }
        viewport.addEventListener('pointerup', endDrag);
        viewport.addEventListener('pointercancel', endDrag);
        window.addEventListener('pointerup', (e) => { if (dragging) endDrag(e); });
        window.addEventListener('pointercancel', () => { if (dragging) endDrag(); });

        // Round 7 (14 Dec 2026): a click anywhere on a slide navigates to
        // its destination — that is what a visitor expects, and the old
        // click-to-lightbox behaviour read as "the card does nothing".
        // The lightbox (photo zoom) is now behind the small magnifier
        // button injected on every slide; a CTA link navigates on its own.
        // Round 8 (14 Dec 2026): navigate through the slide's own CTA
        // anchor (a real in-DOM link) instead of window.open, which the
        // Android app viewer may block — a tap on the card body now does
        // exactly what a tap on its visible link does. Falls back to
        // window.open only if the card has no usable CTA anchor.
        // What a tap / click on a slide does (Round 10: shared by the
        // pointerup tap path and the click listener, so both do the same).
        function activateSlide(slide) {
            // Round 9 (14 Dec 2026): an academic card opens its
            // certificate in the lightbox (local image), never an
            // external link — the PDF links broke on his phone.
            if (carousel.classList.contains('carousel-logros')) {
                openPortfolioLightbox(slide);
                return;
            }
            const href = slide.getAttribute('data-href');
            if (!href) return;
            const resolved = (window.__ASSETS && window.__ASSETS[href]) ? window.__ASSETS[href] : href;
            if (resolved.charAt(0) === '#') {
                const target = document.querySelector(resolved);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
                return;
            }
            const cta = slide.querySelector('a.carousel-cta');
            const ctaHref = cta && cta.getAttribute('href');
            if (cta && ctaHref && ctaHref !== '#') {
                cta.click();
                return;
            }
            window.open(resolved, '_blank', 'noopener');
        }

        slides.forEach(slide => {
            if (!slide.querySelector('.slide-zoom')) {
                const zoom = document.createElement('button');
                zoom.type = 'button';
                zoom.className = 'slide-zoom';
                zoom.setAttribute('aria-label', document.documentElement.lang === 'es' ? 'Ampliar foto' : 'Enlarge photo');
                zoom.textContent = '⤢';
                zoom.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (suppressClick || dragging) return;
                    openPortfolioLightbox(slide);
                });
                slide.appendChild(zoom);
            }
            slide.addEventListener('click', (e) => {
                if (e.target.closest('a') || e.target.closest('.slide-zoom')) {
                    if (suppressClick || dragging) e.preventDefault();
                    return;
                }
                if (suppressClick || dragging) return;
                activateSlide(slide);
            });
        });

        carouselRefreshers.push(() => { goTo(index); });
        window.addEventListener('resize', () => { if (isVisible()) goTo(index); });
        apply(false);
        startAuto();
    });
}

let lightboxEl = null;
function getPortfolioLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement('div');
    lightboxEl.className = 'lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.innerHTML =
        '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
        '<div class="lightbox-card">' +
        '  <div class="lightbox-media"></div>' +
        '  <div class="lightbox-body"><h3></h3><p></p>' +
        '    <div class="lightbox-actions"><a class="btn btn-primary" href="#" target="_blank" rel="noopener"></a></div>' +
        '  </div>' +
        '</div>';
    document.body.appendChild(lightboxEl);
    lightboxEl.querySelector('.lightbox-close').addEventListener('click', closePortfolioLightbox);
    lightboxEl.addEventListener('click', (e) => { if (e.target === lightboxEl) closePortfolioLightbox(); });
    return lightboxEl;
}
function openPortfolioLightbox(slide) {
    const lb = getPortfolioLightbox();
    // Round 9: also works for gallery cards (.gallery-media), not only
    // carousel slides (.carousel-media).
    const media = slide.querySelector('.carousel-media, .gallery-media');
    const title = slide.querySelector('h3');
    // Round 9: gallery cards carry the date in .gallery-meta before the
    // description; prefer the description paragraph.
    const desc = slide.querySelector('p.gallery-desc') || slide.querySelector('p');
    const mediaBox = lb.querySelector('.lightbox-media');
    mediaBox.className = 'lightbox-media' + (media && media.classList.contains('logo-strip') ? ' logo-strip' : '');
    mediaBox.innerHTML = media ? media.innerHTML : '';
    // Cloned images carry data-asset keys (preview files); resolve them here.
    if (window.__ASSETS) {
        mediaBox.querySelectorAll('[data-asset]').forEach(el => {
            const u = window.__ASSETS[el.getAttribute('data-asset')];
            if (u && el.tagName === 'IMG') el.src = u;
        });
    }
    // Round 9: data-full carries the full-size certificate image; the
    // slide/gallery card itself may only show a badge or a thumbnail.
    // The lightbox shows the whole certificate (contain, not cover).
    const full = slide.getAttribute('data-full');
    if (full) {
        const resolvedFull = (window.__ASSETS && window.__ASSETS[full]) ? window.__ASSETS[full] : full;
        let fullImg = mediaBox.querySelector('img');
        if (!fullImg) {
            // Round 10: cards whose media is a text chip (BigSchool,
            // LinkedIn, YouTube) have no <img> to swap — the old code
            // left the lightbox media empty. Show the certificate.
            mediaBox.innerHTML = '';
            fullImg = document.createElement('img');
            fullImg.alt = title ? title.textContent : '';
            mediaBox.appendChild(fullImg);
        }
        fullImg.src = resolvedFull;
        mediaBox.classList.add('cert-view');
    }
    lb.querySelector('h3').textContent = title ? title.textContent : '';
    lb.querySelector('p').textContent = desc ? desc.textContent : '';
    const action = lb.querySelector('.lightbox-actions a');
    const href = slide.getAttribute('data-href') || '#';
    const label = slide.getAttribute('data-link-label') || (document.documentElement.lang === 'es' ? 'Ver' : 'View');
    action.textContent = label;
    // In the single-file previews, small certificate PDFs live in
    // window.__ASSETS as data URIs; resolve them so the action opens the
    // document instead of a relative path that does not exist there.
    // On the real site __ASSETS is undefined and href is used as-is.
    const resolvedHref = (window.__ASSETS && window.__ASSETS[href]) ? window.__ASSETS[href] : href;
    action.setAttribute('href', resolvedHref);
    if (href.charAt(0) === '#') {
        action.removeAttribute('target');
        action.onclick = (e) => {
            e.preventDefault();
            closePortfolioLightbox();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        };
    } else {
        action.setAttribute('target', '_blank');
        action.onclick = null;
    }
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closePortfolioLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('open');
    document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.lang-popover.open').forEach(p => p.classList.remove('open'));
        closePortfolioLightbox();
    }
});
