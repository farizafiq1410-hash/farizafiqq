import "./styles/tokens.css";
import "./styles/style.css";
import "./styles/animations.css";

import { FULL_GALLERY_DATA } from "./data/gallery";
import { CASE_STUDIES_DATA } from "./data/caseStudies";
import { WRITINGS_DATA } from "./data/writings";
import type {
  CaseStudy,
  GalleryCategory,
  GalleryItem,
  MediaAsset,
  WritingItem,
  WritingPlatform
} from "./types/portfolio";

interface LightboxPayload {
  category: string;
  title: string;
  description: string;
  deliverables?: string[];
  media: MediaAsset[];
  startIndex?: number;
}

const GALLERY_CATEGORIES: { key: GalleryCategory; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "mabims", label: "MABIMS" },
  { key: "event", label: "Wisuda & Acara" },
  { key: "deck", label: "Presentation Deck" },
  { key: "daily", label: "Konten Harian" },
  { key: "rdkfm", label: "RDKFM" },
  { key: "personal", label: "Proyek Personal" }
];

class EditorialPortfolioApp {
  // Slideshow state (drives through ALL items in FULL_GALLERY_DATA)
  private readonly slideshowItems: GalleryItem[] = FULL_GALLERY_DATA.filter((item) => item.kind === "image");
  private slideIndex = 0;
  private activeSlot: 0 | 1 = 0;
  private slidePlaying = true;
  private slideTimer: number | null = null;
  private readonly slideIntervalMs = 3200;

  // Gallery state
  private activeGalleryCategory: GalleryCategory = "all";
  private galleryExpanded = false;

  // Case study & writings state
  private activeCaseIndex = 0;
  private activeDeckSlide = 0;
  private activeWritingPlatform: WritingPlatform = "all";

  // Lightbox state
  private lightboxItems: MediaAsset[] = [];
  private lightboxIndex = 0;

  // DOM references
  private readonly navbar = document.getElementById("navbar");
  private readonly scrollProgress = document.getElementById("scrollProgress");
  private readonly menuToggle = document.getElementById("menuToggle") as HTMLButtonElement | null;
  private readonly mobileDrawer = document.getElementById("mobileDrawer");
  private readonly slideshowStage = document.getElementById("slideshowStage");
  private readonly galleryFilterBar = document.getElementById("galleryFilterBar");
  private readonly galleryGrid = document.getElementById("galleryGrid");
  private readonly galleryMoreWrap = document.getElementById("galleryMoreWrap");
  private readonly caseTabs = document.getElementById("caseTabs");
  private readonly caseStage = document.getElementById("caseStage");
  private readonly writingsFilterBar = document.getElementById("writingsFilterBar");
  private readonly writingsList = document.getElementById("writingsList");
  private readonly copyEmailBtn = document.getElementById("copyEmailBtn") as HTMLButtonElement | null;
  private readonly copyBadge = document.getElementById("copyBadge");

  // Lightbox DOM
  private readonly lightbox = document.getElementById("lightbox");
  private readonly lightboxCategory = document.getElementById("lightboxCategory");
  private readonly lightboxTitle = document.getElementById("lightboxTitle");
  private readonly lightboxDesc = document.getElementById("lightboxDesc");
  private readonly lightboxDeliverables = document.getElementById("lightboxDeliverables");
  private readonly lightboxMediaWrap = document.getElementById("lightboxMediaWrap");
  private readonly lightboxSubSlides = document.getElementById("lightboxSubSlides");
  private readonly lightboxPrev = document.getElementById("lightboxPrev") as HTMLButtonElement | null;
  private readonly lightboxNext = document.getElementById("lightboxNext") as HTMLButtonElement | null;
  private readonly lightboxClose = document.getElementById("lightboxClose") as HTMLButtonElement | null;

  private revealObserver: IntersectionObserver | null = null;

  public init(): void {
    this.setupRevealObserver();
    this.initSlideshow();
    this.renderGalleryFilters();
    this.renderGallery();
    this.renderCaseTabs();
    this.renderActiveCaseStudy(false);
    this.renderWritings();
    this.bindNavigation();
    this.bindWritingsFilter();
    this.bindProofTrigger();
    this.bindLightbox();
    this.bindCopyEmail();
    this.setupStatCounters();
    this.handleScroll();
  }

  /* =========================================================
     SCROLL REVEAL OBSERVER
  ========================================================= */
  private setupRevealObserver(): void {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll<HTMLElement>(".reveal");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    elements.forEach((el) => this.revealObserver?.observe(el));
  }

  private observeNewReveals(container: Element): void {
    const nodes = container.querySelectorAll<HTMLElement>(".reveal");
    if (!this.revealObserver) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    nodes.forEach((el) => this.revealObserver?.observe(el));
  }

  /* =========================================================
     FLOATING NAVBAR, SCROLL PROGRESS & MOBILE DRAWER
  ========================================================= */
  private bindNavigation(): void {
    window.addEventListener("scroll", () => this.handleScroll(), { passive: true });

    this.menuToggle?.addEventListener("click", () => {
      const isOpen = this.menuToggle?.getAttribute("aria-expanded") === "true";
      this.setMobileDrawer(!isOpen);
    });

    document.querySelectorAll<HTMLAnchorElement>(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => this.setMobileDrawer(false));
    });

    const sections = document.querySelectorAll<HTMLElement>("section[id], footer[id]");
    const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-pill-link[data-section]");

    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  private setMobileDrawer(open: boolean): void {
    this.menuToggle?.setAttribute("aria-expanded", String(open));
    this.menuToggle?.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    this.menuToggle?.classList.toggle("is-open", open);
    this.mobileDrawer?.classList.toggle("is-open", open);
    this.mobileDrawer?.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
  }

  private handleScroll(): void {
    const scrollY = window.scrollY;
    this.navbar?.classList.toggle("is-scrolled", scrollY > 18);

    if (this.scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      this.scrollProgress.style.transform = `scaleX(${ratio})`;
    }
  }

  /* =========================================================
     PRATINJAU VISUAL — SLIDESHOW OTOMATIS KESELURUHAN KARYA (44)
     Uses a smooth 2-slot crossfade buffer + next-image preload
  ========================================================= */
  private initSlideshow(): void {
    const items = this.slideshowItems;
    if (!this.slideshowStage || items.length === 0) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      this.slidePlaying = false;
    }

    const first = items[0];
    const categoryTabs = GALLERY_CATEGORIES.filter((c) => c.key !== "all");

    this.slideshowStage.innerHTML = `
      <div class="slideshow-viewport" id="slideshowViewport" role="button" tabindex="0" aria-label="Perbesar karya pada slideshow">
        <div class="slideshow-track">
          <figure class="slideshow-slide is-active" id="slideSlot0">
            <img class="slideshow-ambient" src="${first.src}" alt="" aria-hidden="true" />
            <img class="slideshow-photo" src="${first.src}" alt="${this.escapeHtml(first.alt)}" />
            <span class="slideshow-pill">${this.escapeHtml(first.categoryLabel)} &middot; ${this.escapeHtml(first.formatLabel)}</span>
          </figure>
          <figure class="slideshow-slide" id="slideSlot1">
            <img class="slideshow-ambient" src="${first.src}" alt="" aria-hidden="true" />
            <img class="slideshow-photo" src="${first.src}" alt="${this.escapeHtml(first.alt)}" />
            <span class="slideshow-pill"></span>
          </figure>
        </div>
        <div class="slideshow-progress-track" aria-hidden="true">
          <div class="slideshow-progress-fill" id="slideshowProgressFill"></div>
        </div>
      </div>

      <div class="slideshow-controls">
        <div class="slideshow-info">
          <span class="slideshow-count" id="slideshowCount">01 / ${String(items.length).padStart(2, "0")}</span>
          <strong class="slideshow-title" id="slideshowTitle">${this.escapeHtml(first.title)}</strong>
        </div>

        <div class="slideshow-actions">
          <button type="button" class="slide-btn" id="slidePlayToggle" aria-label="${this.slidePlaying ? "Jeda slideshow" : "Putar slideshow"}">
            ${this.slidePlaying ? "❚❚ Jeda" : "▶ Putar"}
          </button>
          <button type="button" class="slide-btn slide-btn-icon" id="slidePrevBtn" aria-label="Slide sebelumnya">←</button>
          <button type="button" class="slide-btn slide-btn-icon" id="slideNextBtn" aria-label="Slide berikutnya">→</button>
          <button type="button" class="slide-btn slide-btn-accent" id="slideZoomBtn">Perbesar ↗</button>
        </div>
      </div>

      <div class="slideshow-cat-bar" id="slideshowCatBar" role="tablist" aria-label="Lompat ke kategori pada slideshow">
        ${categoryTabs
          .map((cat) => {
            const isActive = first.category === cat.key;
            const catCount = items.filter((it) => it.category === cat.key).length;
            return `
              <button
                type="button"
                class="slideshow-cat-btn ${isActive ? "is-active" : ""}"
                data-jump-cat="${cat.key}"
                role="tab"
                aria-selected="${isActive}"
              >
                ${this.escapeHtml(cat.label)} <span>${catCount}</span>
              </button>
            `;
          })
          .join("")}
      </div>

      <div class="endless-strip" id="endlessStrip" aria-label="Pita endless loop 44 karya terpilih">
        <div class="endless-track ${this.slidePlaying ? "" : "is-paused"}" id="endlessTrack">
          ${[...items, ...items]
            .map((it, rawIdx) => {
              const realIdx = rawIdx % items.length;
              const isDup = rawIdx >= items.length;
              return `
                <button
                  type="button"
                  class="endless-thumb ${realIdx === 0 ? "is-active" : ""}"
                  data-endless-idx="${realIdx}"
                  ${isDup ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Tampilkan ${this.escapeHtml(it.title)}"`}
                >
                  <img src="${it.thumb ?? it.src}" alt="${isDup ? "" : this.escapeHtml(it.alt)}" decoding="async" />
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    const viewport = document.getElementById("slideshowViewport");
    const prevBtn = document.getElementById("slidePrevBtn");
    const nextBtn = document.getElementById("slideNextBtn");
    const playToggle = document.getElementById("slidePlayToggle");
    const zoomBtn = document.getElementById("slideZoomBtn");
    const catBar = document.getElementById("slideshowCatBar");
    const endlessTrack = document.getElementById("endlessTrack");

    prevBtn?.addEventListener("click", () => this.goToSlide(this.slideIndex - 1));
    nextBtn?.addEventListener("click", () => this.goToSlide(this.slideIndex + 1));

    catBar?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".slideshow-cat-btn");
      if (!btn) return;
      const targetCat = btn.dataset.jumpCat;
      const idx = items.findIndex((it) => it.category === targetCat);
      if (idx >= 0) this.goToSlide(idx);
    });

    endlessTrack?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".endless-thumb");
      if (!btn) return;
      const idx = Number(btn.dataset.endlessIdx ?? "0");
      if (!Number.isNaN(idx)) this.goToSlide(idx);
    });

    playToggle?.addEventListener("click", () => {
      this.slidePlaying = !this.slidePlaying;
      playToggle.textContent = this.slidePlaying ? "❚❚ Jeda" : "▶ Putar";
      playToggle.setAttribute("aria-label", this.slidePlaying ? "Jeda slideshow" : "Putar slideshow");
      endlessTrack?.classList.toggle("is-paused", !this.slidePlaying);
      if (this.slidePlaying) {
        this.restartSlideTimer();
      } else {
        this.stopSlideTimer();
      }
    });

    const openSlideshowLightbox = () => {
      const media: MediaAsset[] = items.map((item) => ({
        src: item.src,
        alt: item.alt,
        caption: `${item.title} — ${item.caption}`,
        kind: item.kind
      }));
      const current = items[this.slideIndex];
      this.openLightbox({
        category: `${current.categoryLabel} · ${current.formatLabel}`,
        title: current.title,
        description: current.caption,
        deliverables: [current.categoryLabel, current.formatLabel, current.year],
        media,
        startIndex: this.slideIndex
      });
    };

    viewport?.addEventListener("click", openSlideshowLightbox);
    viewport?.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSlideshowLightbox();
      }
    });
    zoomBtn?.addEventListener("click", openSlideshowLightbox);

    this.slideshowStage.addEventListener("mouseenter", () => {
      if (this.slidePlaying) this.stopSlideTimer();
    });
    this.slideshowStage.addEventListener("mouseleave", () => {
      if (this.slidePlaying) this.restartSlideTimer();
    });

    this.preloadSlideImage(1);
    if (this.slidePlaying) {
      this.restartSlideTimer();
    }
  }

  private goToSlide(nextIndex: number): void {
    const items = this.slideshowItems;
    const total = items.length;
    if (total === 0) return;

    this.slideIndex = (nextIndex + total) % total;
    const current = items[this.slideIndex];
    const nextSlot: 0 | 1 = this.activeSlot === 0 ? 1 : 0;

    const outgoingEl = document.getElementById(`slideSlot${this.activeSlot}`);
    const incomingEl = document.getElementById(`slideSlot${nextSlot}`);

    if (incomingEl) {
      const ambient = incomingEl.querySelector<HTMLImageElement>(".slideshow-ambient");
      const photo = incomingEl.querySelector<HTMLImageElement>(".slideshow-photo");
      const pill = incomingEl.querySelector<HTMLElement>(".slideshow-pill");

      if (ambient) ambient.src = current.src;
      if (photo) {
        photo.src = current.src;
        photo.alt = current.alt;
      }
      if (pill) pill.textContent = `${current.categoryLabel} · ${current.formatLabel}`;

      incomingEl.classList.add("is-active");
    }
    outgoingEl?.classList.remove("is-active");
    this.activeSlot = nextSlot;

    const countEl = document.getElementById("slideshowCount");
    const titleEl = document.getElementById("slideshowTitle");
    if (countEl) {
      countEl.textContent = `${String(this.slideIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (titleEl) {
      titleEl.textContent = current.title;
    }

    document.querySelectorAll<HTMLButtonElement>(".slideshow-cat-btn").forEach((btn) => {
      const active = btn.dataset.jumpCat === current.category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll<HTMLButtonElement>(".endless-thumb").forEach((thumb) => {
      const idx = Number(thumb.dataset.endlessIdx ?? "-1");
      thumb.classList.toggle("is-active", idx === this.slideIndex);
    });

    this.preloadSlideImage(this.slideIndex + 1);

    if (this.slidePlaying) {
      this.restartSlideTimer();
    }
  }

  private preloadSlideImage(index: number): void {
    const total = this.slideshowItems.length;
    if (total === 0) return;
    const next = this.slideshowItems[(index + total) % total];
    const img = new Image();
    img.src = next.src;
  }

  private restartSlideTimer(): void {
    this.stopSlideTimer();
    const fill = document.getElementById("slideshowProgressFill");
    if (fill) {
      fill.classList.remove("is-animating");
      void fill.offsetWidth;
      fill.style.setProperty("--slide-duration", `${this.slideIntervalMs}ms`);
      fill.classList.add("is-animating");
    }
    this.slideTimer = window.setInterval(() => {
      this.goToSlide(this.slideIndex + 1);
    }, this.slideIntervalMs);
  }

  private stopSlideTimer(): void {
    if (this.slideTimer !== null) {
      window.clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
    const fill = document.getElementById("slideshowProgressFill");
    fill?.classList.remove("is-animating");
  }

  /* =========================================================
     06 / GALERI PENUH (src/data/gallery.ts)
  ========================================================= */
  private renderGalleryFilters(): void {
    if (!this.galleryFilterBar) return;

    this.galleryFilterBar.innerHTML = GALLERY_CATEGORIES.map((cat) => {
      const count =
        cat.key === "all"
          ? FULL_GALLERY_DATA.length
          : FULL_GALLERY_DATA.filter((item) => item.category === cat.key).length;
      const active = cat.key === this.activeGalleryCategory;
      return `
        <button
          type="button"
          class="filter-btn ${active ? "is-active" : ""}"
          data-gallery-cat="${cat.key}"
          role="tab"
          aria-selected="${active}"
        >
          ${this.escapeHtml(cat.label)} <span class="filter-count">${count}</span>
        </button>
      `;
    }).join("");

    this.galleryFilterBar.addEventListener("click", (event) => {
      const btn = (event.target as HTMLElement).closest<HTMLButtonElement>(".filter-btn");
      if (!btn) return;
      const nextCat = (btn.dataset.galleryCat ?? "all") as GalleryCategory;
      if (nextCat === this.activeGalleryCategory) return;

      this.activeGalleryCategory = nextCat;
      this.galleryFilterBar?.querySelectorAll<HTMLButtonElement>(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      this.renderGallery();
    });
  }

  private renderGallery(): void {
    if (!this.galleryGrid) return;

    const categoryItems: GalleryItem[] =
      this.activeGalleryCategory === "all"
        ? FULL_GALLERY_DATA
        : FULL_GALLERY_DATA.filter((item) => item.category === this.activeGalleryCategory);

    const visibleItems =
      this.activeGalleryCategory === "all" && !this.galleryExpanded
        ? [
            ...categoryItems.filter((item) => item.featured),
            ...categoryItems.filter((item) => !item.featured)
          ].slice(0, 12)
        : categoryItems;

    this.galleryGrid.innerHTML = visibleItems
      .map((item, idx) => this.createGalleryCardMarkup(item, idx))
      .join("");

    this.galleryGrid.querySelectorAll<HTMLElement>(".gallery-card").forEach((card, idx) => {
      const openFromGallery = () => {
        const item = visibleItems[idx];
        const lightboxMedia: MediaAsset[] = visibleItems.map((g) => ({
          src: g.src,
          alt: g.alt,
          caption: `${g.title} — ${g.caption}`,
          kind: g.kind
        }));
        this.openLightbox({
          category: `${item.categoryLabel} · ${item.formatLabel}`,
          title: item.title,
          description: item.caption,
          deliverables: [item.categoryLabel, item.formatLabel, item.year],
          media: lightboxMedia,
          startIndex: idx
        });
      };

      card.addEventListener("click", openFromGallery);
      card.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFromGallery();
        }
      });
    });

    if (this.galleryMoreWrap) {
      if (this.activeGalleryCategory === "all" && categoryItems.length > 12) {
        const remaining = categoryItems.length - 12;
        this.galleryMoreWrap.innerHTML = this.galleryExpanded
          ? `<button type="button" class="btn btn-outline" id="toggleGalleryExpandBtn">Ringkas Galeri Karya Terpilih ↑</button>`
          : `<button type="button" class="btn btn-primary" id="toggleGalleryExpandBtn">Tampilkan Semua Karya Terpilih (+${remaining} Lainnya · ${categoryItems.length} Kurasi) ↓</button>`;

        document.getElementById("toggleGalleryExpandBtn")?.addEventListener("click", () => {
          this.galleryExpanded = !this.galleryExpanded;
          this.renderGallery();
          if (!this.galleryExpanded) {
            document.getElementById("galeri")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      } else {
        this.galleryMoreWrap.innerHTML = "";
      }
    }

    this.observeNewReveals(this.galleryGrid);
  }

  private createGalleryCardMarkup(item: GalleryItem, idx: number): string {
    const orientClass =
      item.orientation === "landscape"
        ? "gallery-media--landscape"
        : item.orientation === "square"
          ? "gallery-media--square"
          : "gallery-media--portrait";

    const delayClass = `reveal-delay-${(idx % 3) + 1}`;
    const imgSrc = item.thumb ?? item.src;

    return `
      <article class="gallery-card reveal ${delayClass}" role="button" tabindex="0" aria-label="Perbesar ${this.escapeHtml(item.title)}">
        <div class="gallery-media ${orientClass}">
          <img src="${imgSrc}" alt="${this.escapeHtml(item.alt)}" loading="lazy" />
          <div class="gallery-overlay"><span class="zoom-badge">Perbesar ↗</span></div>
          <span class="gallery-format-chip">${this.escapeHtml(item.formatLabel)}</span>
        </div>
        <div class="gallery-card-meta">
          <div class="gallery-card-top">
            <span class="gallery-cat-label">${this.escapeHtml(item.categoryLabel)}</span>
            <span class="gallery-year">${item.year}</span>
          </div>
          <h3 class="gallery-card-title">${this.escapeHtml(item.title)}</h3>
        </div>
      </article>
    `;
  }

  /* =========================================================
     01 / STUDI KASUS TERKELOMPOK (+ PENAMPIL 11 SLIDE DECK)
  ========================================================= */
  private renderCaseTabs(): void {
    if (!this.caseTabs) return;

    this.caseTabs.innerHTML = CASE_STUDIES_DATA.map((cs, idx) => {
      const isActive = idx === this.activeCaseIndex;
      return `
        <button
          type="button"
          class="case-tab ${isActive ? "is-active" : ""}"
          data-case-index="${idx}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span class="case-tab-num">${cs.number}</span>
          <span class="case-tab-text">
            <strong>${this.escapeHtml(cs.tabTitle)}</strong>
            <small>${this.escapeHtml(cs.tabSub)}</small>
          </span>
        </button>
      `;
    }).join("");

    this.caseTabs.addEventListener("click", (event) => {
      const btn = (event.target as HTMLElement).closest<HTMLButtonElement>(".case-tab");
      if (!btn) return;
      const nextIndex = Number(btn.dataset.caseIndex);
      if (Number.isNaN(nextIndex) || nextIndex === this.activeCaseIndex) return;
      this.selectCaseStudy(nextIndex);
    });
  }

  private selectCaseStudy(index: number): void {
    this.activeCaseIndex = (index + CASE_STUDIES_DATA.length) % CASE_STUDIES_DATA.length;
    this.activeDeckSlide = 0;
    this.caseTabs?.querySelectorAll<HTMLButtonElement>(".case-tab").forEach((btn, idx) => {
      const active = idx === this.activeCaseIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    this.renderActiveCaseStudy(true);
  }

  private renderActiveCaseStudy(animateSwap: boolean): void {
    if (!this.caseStage) return;
    const cs: CaseStudy = CASE_STUDIES_DATA[this.activeCaseIndex];

    const deckViewerBlock =
      cs.deckSlides && cs.deckSlides.length > 0
        ? this.createDeckViewerMarkup(cs.deckSlides)
        : "";

    const youtubeBlock = cs.youtubeEmbedId
      ? `
        <div class="case-video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${cs.youtubeEmbedId}?rel=0"
            title="${this.escapeHtml(cs.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `
      : "";

    const quoteBlock = cs.quote
      ? `
        <blockquote class="editorial-quote">
          &ldquo;${this.escapeHtml(cs.quote.text)}&rdquo;
          <footer>&mdash; ${this.escapeHtml(cs.quote.source)}</footer>
        </blockquote>
      `
      : "";

    const pillarsBlock = cs.pillars
      ? `
        <div class="case-panel">
          <h4 class="panel-heading">Tiga Pilar Narasi</h4>
          <ol class="pillar-list">
            ${cs.pillars
              .map(
                (p) => `
                <li>
                  <span class="pillar-num">${p.number}</span>
                  <div>
                    <strong>${this.escapeHtml(p.title)}</strong>
                    <p>${this.escapeHtml(p.detail)}</p>
                  </div>
                </li>
              `
              )
              .join("")}
          </ol>
        </div>
      `
      : "";

    const galleryBlock =
      cs.assets.length > 0
        ? `
          <div class="case-gallery case-gallery--${cs.galleryLayout}">
            ${cs.assets
              .map((asset, i) => {
                const isFirstHero = cs.galleryLayout === "comparison" && i === 0;
                return `
                  <figure
                    class="case-asset-card ${isFirstHero ? "case-asset-card--span" : ""}"
                    data-case-asset-index="${i}"
                    role="button"
                    tabindex="0"
                    aria-label="Perbesar ${this.escapeHtml(asset.caption)}"
                  >
                    <div class="case-asset-media">
                      <img src="${asset.thumb ?? asset.src}" alt="${this.escapeHtml(asset.alt)}" loading="lazy" />
                      ${asset.ratioLabel ? `<span class="ratio-chip">${this.escapeHtml(asset.ratioLabel)}</span>` : ""}
                      <span class="case-zoom-hint">Perbesar ↗</span>
                    </div>
                    <figcaption class="case-asset-caption">${this.escapeHtml(asset.caption)}</figcaption>
                  </figure>
                `;
              })
              .join("")}
          </div>
        `
        : "";

    const ctaButtons = cs.ctas
      ? `
        <div class="case-cta-group">
          ${cs.ctas
            .map(
              (cta, idx) => `
              <a href="${cta.href}" ${cta.external ? 'target="_blank" rel="noopener"' : ""} class="btn ${idx === 0 ? "btn-primary" : "btn-outline"}">
                ${this.escapeHtml(cta.label)} ↗
              </a>
            `
            )
            .join("")}
        </div>
      `
      : "";

    this.caseStage.innerHTML = `
      <article class="case-article ${animateSwap ? "case-fade-in" : ""}">
        <div class="case-article-head">
          <div class="case-head-left">
            <span class="case-eyebrow">${this.escapeHtml(cs.eyebrow)}</span>
            <h3 class="case-article-title">${this.escapeHtml(cs.title)}</h3>
            <p class="case-article-summary">${this.escapeHtml(cs.summary)}</p>
          </div>

          <dl class="case-meta-box">
            <div><dt>Instansi</dt><dd>${this.escapeHtml(cs.meta.client)}</dd></div>
            <div><dt>Peran</dt><dd>${this.escapeHtml(cs.meta.role)}</dd></div>
            <div><dt>Periode</dt><dd>${this.escapeHtml(cs.meta.year)}</dd></div>
            <div><dt>Keluaran</dt><dd>${this.escapeHtml(cs.meta.deliverables)}</dd></div>
          </dl>
        </div>

        ${deckViewerBlock}
        ${youtubeBlock}
        ${galleryBlock}

        <div class="case-breakdown">
          <div class="case-step">
            <span class="case-step-label">01 &middot; TANTANGAN</span>
            <h4>Konteks &amp; Permasalahan</h4>
            <p>${this.escapeHtml(cs.challenge)}</p>
          </div>
          <div class="case-step">
            <span class="case-step-label">02 &middot; PENDEKATAN</span>
            <h4>Strategi Visual &amp; Proses</h4>
            <p>${this.escapeHtml(cs.approach)}</p>
          </div>
          <div class="case-step">
            <span class="case-step-label">03 &middot; HASIL</span>
            <h4>Eksekusi &amp; Dampak</h4>
            <p>${this.escapeHtml(cs.outcome)}</p>
          </div>
        </div>

        ${quoteBlock}

        <div class="case-lower-grid ${pillarsBlock ? "has-pillars" : ""}">
          <div class="case-panel">
            <h4 class="panel-heading">Kepatuhan Protokol &amp; Standar Desain</h4>
            <ul class="protocol-list">
              ${cs.protocolPoints.map((pt) => `<li>${this.escapeHtml(pt)}</li>`).join("")}
            </ul>
            ${ctaButtons}
          </div>
          ${pillarsBlock}
        </div>

        <div class="case-bottom-bar">
          <div class="case-metrics-strip">
            ${cs.metrics
              .map(
                (m) => `
                <div class="case-metric-cell">
                  <span class="case-metric-val">${this.escapeHtml(m.value)}</span>
                  <span class="case-metric-lbl">${this.escapeHtml(m.label)}</span>
                </div>
              `
              )
              .join("")}
          </div>

          <div class="case-pager">
            <button type="button" class="case-pager-btn" data-case-nav="prev" aria-label="Studi kasus sebelumnya">← Sebelumnya</button>
            <span class="case-pager-count">${cs.number} / 0${CASE_STUDIES_DATA.length}</span>
            <button type="button" class="case-pager-btn" data-case-nav="next" aria-label="Studi kasus berikutnya">Berikutnya →</button>
          </div>
        </div>
      </article>
    `;

    if (cs.deckSlides && cs.deckSlides.length > 0) {
      this.bindDeckViewer(cs, cs.deckSlides);
    }

    this.caseStage.querySelectorAll<HTMLElement>("[data-case-asset-index]").forEach((el) => {
      const idx = Number(el.dataset.caseAssetIndex);
      const openAsset = () => {
        this.openLightbox({
          category: `${cs.group} · Studi Kasus ${cs.number}`,
          title: cs.title,
          description: cs.summary,
          deliverables: [cs.meta.deliverables],
          media: cs.assets,
          startIndex: Number.isNaN(idx) ? 0 : idx
        });
      };
      el.addEventListener("click", openAsset);
      el.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAsset();
        }
      });
    });

    this.caseStage.querySelectorAll<HTMLButtonElement>("[data-case-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.caseNav === "prev" ? -1 : 1;
        this.selectCaseStudy(this.activeCaseIndex + dir);
        document.getElementById("studi-kasus")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  private createDeckViewerMarkup(slides: MediaAsset[]): string {
    const active = slides[this.activeDeckSlide] ?? slides[0];
    return `
      <div class="deck-viewer" id="deckViewer">
        <div class="deck-viewer-top">
          <div class="deck-viewer-label">
            <span class="deck-badge">PENAMPIL PRESENTATION DECK INTERAKTIF</span>
            <span class="deck-slide-caption" id="deckActiveCaption">${this.escapeHtml(active.caption)}</span>
          </div>
          <div class="deck-viewer-controls">
            <button type="button" class="deck-ctrl-btn" id="deckPrevBtn" aria-label="Slide sebelumnya">←</button>
            <span class="deck-counter" id="deckCounter">${String(this.activeDeckSlide + 1).padStart(2, "0")} / ${slides.length}</span>
            <button type="button" class="deck-ctrl-btn" id="deckNextBtn" aria-label="Slide berikutnya">→</button>
            <button type="button" class="deck-ctrl-btn deck-ctrl-zoom" id="deckFullscreenBtn">Layar Penuh ↗</button>
          </div>
        </div>

        <div class="deck-main-stage" id="deckMainStage" role="button" tabindex="0" aria-label="Perbesar slide presentasi">
          <img id="deckActiveImg" src="${active.src}" alt="${this.escapeHtml(active.alt)}" loading="lazy" />
        </div>

        <div class="deck-thumbs" id="deckThumbs" role="tablist" aria-label="Daftar 11 Slide Deck">
          ${slides
            .map(
              (s, i) => `
              <button
                type="button"
                class="deck-thumb ${i === this.activeDeckSlide ? "is-active" : ""}"
                data-deck-idx="${i}"
                role="tab"
                aria-selected="${i === this.activeDeckSlide}"
                aria-label="Slide ${i + 1}"
              >
                <img src="${s.thumb ?? s.src}" alt="${this.escapeHtml(s.alt)}" loading="lazy" />
                <span>${String(i + 1).padStart(2, "0")}</span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  private bindDeckViewer(cs: CaseStudy, slides: MediaAsset[]): void {
    const activeImg = document.getElementById("deckActiveImg") as HTMLImageElement | null;
    const activeCaption = document.getElementById("deckActiveCaption");
    const counter = document.getElementById("deckCounter");
    const thumbsWrap = document.getElementById("deckThumbs");
    const prevBtn = document.getElementById("deckPrevBtn");
    const nextBtn = document.getElementById("deckNextBtn");
    const fullBtn = document.getElementById("deckFullscreenBtn");
    const stage = document.getElementById("deckMainStage");

    const setSlide = (nextIdx: number) => {
      this.activeDeckSlide = (nextIdx + slides.length) % slides.length;
      const cur = slides[this.activeDeckSlide];
      if (activeImg) {
        activeImg.src = cur.src;
        activeImg.alt = cur.alt;
      }
      if (activeCaption) activeCaption.textContent = cur.caption;
      if (counter) counter.textContent = `${String(this.activeDeckSlide + 1).padStart(2, "0")} / ${slides.length}`;
      thumbsWrap?.querySelectorAll<HTMLButtonElement>(".deck-thumb").forEach((t, i) => {
        const on = i === this.activeDeckSlide;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
    };

    prevBtn?.addEventListener("click", () => setSlide(this.activeDeckSlide - 1));
    nextBtn?.addEventListener("click", () => setSlide(this.activeDeckSlide + 1));

    thumbsWrap?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".deck-thumb");
      if (!btn) return;
      setSlide(Number(btn.dataset.deckIdx ?? "0"));
    });

    const openDeckLightbox = () => {
      this.openLightbox({
        category: "Presentation Deck · Anugerah Media Humas 2026",
        title: cs.title,
        description: cs.summary,
        deliverables: ["11 Slide Deck", "Media Audiovisual AMH 2026"],
        media: slides,
        startIndex: this.activeDeckSlide
      });
    };

    fullBtn?.addEventListener("click", openDeckLightbox);
    stage?.addEventListener("click", openDeckLightbox);
    stage?.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDeckLightbox();
      }
    });
  }

  /* =========================================================
     02 / TULISAN & ANALISIS PUBLIK (src/data/writings.ts)
  ========================================================= */
  private bindWritingsFilter(): void {
    if (!this.writingsFilterBar) return;
    this.writingsFilterBar.addEventListener("click", (event) => {
      const target = (event.target as HTMLElement).closest<HTMLButtonElement>(".filter-btn");
      if (!target) return;
      const platform = (target.dataset.platform ?? "all") as WritingPlatform;
      if (platform === this.activeWritingPlatform) return;

      this.activeWritingPlatform = platform;
      this.writingsFilterBar?.querySelectorAll<HTMLButtonElement>(".filter-btn").forEach((btn) => {
        const active = btn === target;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      this.renderWritings();
    });
  }

  private renderWritings(): void {
    if (!this.writingsList) return;

    const list: WritingItem[] =
      this.activeWritingPlatform === "all"
        ? WRITINGS_DATA
        : WRITINGS_DATA.filter((w) => w.platform === this.activeWritingPlatform);

    this.writingsList.innerHTML = list
      .map(
        (w, i) => `
        <a
          href="${w.url}"
          target="_blank"
          rel="noopener"
          class="writing-row reveal reveal-delay-${(i % 3) + 1}"
        >
          <div class="writing-num">${w.number}</div>
          <div class="writing-main">
            <div class="writing-meta">
              <span class="platform-badge platform-badge--${w.platform.toLowerCase()}">${this.escapeHtml(w.platform)}</span>
              <span class="writing-topic">${this.escapeHtml(w.topic)}</span>
              <span class="writing-angle">&middot; ${this.escapeHtml(w.readAngle)}</span>
            </div>
            <h3 class="writing-title">${this.escapeHtml(w.title)}</h3>
            <p class="writing-excerpt">${this.escapeHtml(w.excerpt)}</p>
          </div>
          <div class="writing-action">
            <span>Baca Artikel</span>
            <span class="writing-arrow" aria-hidden="true">↗</span>
          </div>
        </a>
      `
      )
      .join("");

    this.observeNewReveals(this.writingsList);
  }

  /* =========================================================
     BUKTI ANALITIK PINTEREST
  ========================================================= */
  private bindProofTrigger(): void {
    const proofEl = document.getElementById("pinterestProofTrigger");
    if (!proofEl) return;

    const openProof = () =>
      this.openLightbox({
        category: "Analitik Terverifikasi · 01/07/2025 – 12/12/2026",
        title: "Analitik Pinterest — @parisGFX",
        description:
          "Kinerja organik kanal Pinterest @parisGFX: 6,6 juta tayangan, 2,6 juta total audiens, 299 ribu keterlibatan, 184 ribu audiens berinteraksi, dan 42 ribu frekuensi simpan.",
        deliverables: ["6,6 Jt Tayangan", "2,6 Jt Audiens", "42 Rb Disimpan"],
        media: [
          {
            src: "/media/pinterest/stat-overview.webp",
            alt: "Analitik Pinterest @parisGFX periode 1 Juli 2025 sampai 12 Desember 2026",
            caption: "Ringkasan Kinerja Keseluruhan (01/07/2025 – 12/12/2026)",
            kind: "image"
          },
          {
            src: "/media/pinterest/stat-top-pins.webp",
            alt: "Daftar Pin Teratas Analitik Pinterest @parisGFX",
            caption: "Pin Organik Teratas — 83 ribu, 50 ribu, dan 46 ribu tayangan",
            kind: "image"
          }
        ],
        startIndex: 0
      });

    proofEl.addEventListener("click", openProof);
    proofEl.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProof();
      }
    });
  }

  /* =========================================================
     MODAL LIGHTBOX EDITORIAL
  ========================================================= */
  private bindLightbox(): void {
    this.lightboxClose?.addEventListener("click", () => this.closeLightbox());
    document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", () => this.closeLightbox());
    });

    this.lightboxPrev?.addEventListener("click", () => this.stepLightbox(-1));
    this.lightboxNext?.addEventListener("click", () => this.stepLightbox(1));

    window.addEventListener("keydown", (e: KeyboardEvent) => {
      if (!this.lightbox?.classList.contains("is-open")) return;
      if (e.key === "Escape") this.closeLightbox();
      if (e.key === "ArrowLeft") this.stepLightbox(-1);
      if (e.key === "ArrowRight") this.stepLightbox(1);
    });
  }

  private openLightbox(payload: LightboxPayload): void {
    if (!this.lightbox || payload.media.length === 0) return;
    this.lightboxItems = payload.media;
    this.lightboxIndex = payload.startIndex ?? 0;

    if (this.lightboxCategory) this.lightboxCategory.textContent = payload.category;
    if (this.lightboxTitle) this.lightboxTitle.textContent = payload.title;
    if (this.lightboxDesc) this.lightboxDesc.textContent = payload.description;

    if (this.lightboxDeliverables) {
      const pills = payload.deliverables ?? [];
      this.lightboxDeliverables.innerHTML = pills
        .map((d) => `<span class="lightbox-pill">${this.escapeHtml(d)}</span>`)
        .join("");
    }

    this.renderLightboxMedia();
    this.lightbox.classList.add("is-open");
    this.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  private closeLightbox(): void {
    if (!this.lightbox) return;
    this.lightbox.classList.remove("is-open");
    this.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (this.lightboxMediaWrap) this.lightboxMediaWrap.innerHTML = "";
  }

  private stepLightbox(delta: number): void {
    if (this.lightboxItems.length <= 1) return;
    this.lightboxIndex = (this.lightboxIndex + delta + this.lightboxItems.length) % this.lightboxItems.length;
    this.renderLightboxMedia();
  }

  private renderLightboxMedia(): void {
    if (!this.lightboxMediaWrap) return;
    const current = this.lightboxItems[this.lightboxIndex];
    const hasMultiple = this.lightboxItems.length > 1;

    if (this.lightboxPrev) this.lightboxPrev.hidden = !hasMultiple;
    if (this.lightboxNext) this.lightboxNext.hidden = !hasMultiple;

    this.lightboxMediaWrap.innerHTML = `
      <img src="${current.src}" alt="${this.escapeHtml(current.alt)}" class="lightbox-img" />
      <div class="lightbox-caption">${this.escapeHtml(current.caption)}</div>
    `;

    if (this.lightboxSubSlides) {
      if (!hasMultiple) {
        this.lightboxSubSlides.innerHTML = "";
      } else if (this.lightboxItems.length <= 14) {
        this.lightboxSubSlides.innerHTML = this.lightboxItems
          .map(
            (item, idx) => `
            <button
              type="button"
              class="lightbox-dot ${idx === this.lightboxIndex ? "is-active" : ""}"
              data-slide-idx="${idx}"
              aria-label="Slide ${idx + 1}: ${this.escapeHtml(item.caption)}"
            >${String(idx + 1).padStart(2, "0")}</button>
          `
          )
          .join("");

        this.lightboxSubSlides.querySelectorAll<HTMLButtonElement>(".lightbox-dot").forEach((dot) => {
          dot.addEventListener("click", () => {
            this.lightboxIndex = Number(dot.dataset.slideIdx);
            this.renderLightboxMedia();
          });
        });
      } else {
        this.lightboxSubSlides.innerHTML = `<span class="lightbox-counter-badge">${this.lightboxIndex + 1} / ${this.lightboxItems.length}</span>`;
      }
    }
  }

  /* =========================================================
     ANIMASI PENGHITUNG ANGKA ORGANIK
  ========================================================= */
  private setupStatCounters(): void {
    const counters = document.querySelectorAll<HTMLElement>(".stat-number[data-count]");
    if (counters.length === 0) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          this.animateCounter(el);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  private animateCounter(el: HTMLElement): void {
    const target = Number(el.dataset.count ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const decimals = Number(el.dataset.decimals ?? "0");
    const duration = 1050;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals).replace(".", ",")
          : Math.round(current).toString();
      el.textContent = `${formatted}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }

  /* =========================================================
     SALIN EMAIL SEKALI KLIK
  ========================================================= */
  private bindCopyEmail(): void {
    if (!this.copyEmailBtn) return;
    this.copyEmailBtn.addEventListener("click", async () => {
      const email = this.copyEmailBtn?.dataset.email ?? "farizafiq1410@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      if (this.copyBadge) {
        this.copyBadge.textContent = "Tersalin ✓";
        this.copyEmailBtn?.classList.add("is-copied");
        window.setTimeout(() => {
          if (this.copyBadge) this.copyBadge.textContent = "Salin Email";
          this.copyEmailBtn?.classList.remove("is-copied");
        }, 2000);
      }
    });
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new EditorialPortfolioApp();
  app.init();
});

import './styles/editorial.css';

document.getElementById('amhLink')?.addEventListener('click', () => {
  document.querySelectorAll<HTMLButtonElement>('#caseTabs button')[1]?.click();
});
document.querySelector('.highlights a')?.addEventListener('click', () => {
  document.querySelector<HTMLButtonElement>('#caseTabs button')?.click();
});
