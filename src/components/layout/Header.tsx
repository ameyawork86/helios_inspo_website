"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";
import { SearchDialog, type SearchItem } from "./SearchDialog";
import { LanguageMenu } from "@/components/i18n/LanguageMenu";
import { serviceNav, serviceGroups, industryNav, moreIndustries, brands } from "@/data/registry";
import { BrandLogo, hasBrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

type MenuKey = "services" | "industries" | "company";
type NavItem = { label: string; href: string; menu?: MenuKey };

const NAV: NavItem[] = [
  { label: "Services", href: "/services/", menu: "services" },
  { label: "Industries", href: "/industries/", menu: "industries" },
  { label: "Case studies", href: "/casestudy/" },
  { label: "Insights", href: "/blog/" },
  { label: "Company", href: "/about-us/", menu: "company" },
  { label: "Contact", href: "/connect-with-us/" },
];
const MENU_ORDER: MenuKey[] = ["services", "industries", "company"];
const EASE = [0.22, 1, 0.36, 1] as const;

const companyLinks = {
  who: [
    { href: "/about-us/", name: "About us", text: "Since 2006, engineers who explain plainly" },
    { href: "/management-team/", name: "Management team", text: "Founders, partners, leads" },
    { href: "/helios-group/", name: "Helios Group", text: "Our seven brands and how they relate", isNew: true },
  ],
  work: [
    { href: "/careers/", name: "Careers", text: "Open roles, internships" },
    { href: "/partner-with-us/", name: "Partner with us", text: "Agencies, resellers, alliances" },
    { href: "/connect-with-us/", name: "Contact", text: "One form, offices in 4 countries" },
  ],
};

export function Header({ searchIndex }: { searchIndex: SearchItem[] }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [dir, setDir] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const headerRef = useRef<HTMLElement>(null);

  // Announcement bar: dismissible for the session.
  useEffect(() => {
    setBannerOpen(sessionStorage.getItem("helios-banner") !== "closed");
  }, []);

  // Scroll state: full-width and transparent at the top; past 24px the bar shrinks into a
  // floating frosted pill. It stays on screen all the way down the page.
  useEffect(() => {
    let ticking = false;
    let last: boolean | null = null;
    const update = () => {
      ticking = false;
      const next = window.scrollY > 24;
      if (next === last) return;
      last = next;
      setScrolled(next);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Lock page scroll under the mobile menu.
  useEffect(() => {
    document.body.classList.toggle("no-scroll", mobileOpen);
    if (mobileOpen) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [mobileOpen]);

  // Global keys: Escape closes menus, Cmd/Ctrl+K opens search, "/" too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        triggerRefs.current[open]?.focus();
        setOpen(null);
      }
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e.target))) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onOpenSearch = () => setSearchOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("helios:search", onOpenSearch);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("helios:search", onOpenSearch);
    };
  }, [open]);

  // Click outside closes the mega menu.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const openMenu = useCallback(
    (key: MenuKey | null) => {
      setOpen((prev) => {
        if (prev && key) setDir(Math.sign(MENU_ORDER.indexOf(key) - MENU_ORDER.indexOf(prev)));
        else setDir(0);
        return key;
      });
    },
    [],
  );

  const hoverOpen = (key: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => openMenu(key), open ? 0 : 90);
  };
  const hoverClose = () => {
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => openMenu(null), 180);
  };
  const keepOpen = () => window.clearTimeout(closeTimer.current);

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href)) ||
    (item.menu === "services" && serviceNav.some((s) => pathname.startsWith(`/${s.slug}/`))) ||
    (item.menu === "industries" && industryNav.some((s) => pathname.startsWith(`/${s.slug}/`))) ||
    (item.menu === "company" && ["/management-team/", "/helios-group/", "/careers/", "/partner-with-us/"].some((p) => pathname.startsWith(p)));

  const compact = scrolled && !mobileOpen;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={cn("site-header", compact && "site-header--compact")}
      >
        <AnimatePresence initial={false}>
          {bannerOpen && !scrolled && (
            <motion.div
              className="announce"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="container announce__inner">
                <span className="announce__badge">New</span>
                <Link href="/ai-consulting/" className="announce__link">
                  AI consulting: AI audits, AI integration and custom AI solutions, built for EU rules
                  <Icon name="arrowRight" size={14} />
                </Link>
                <button
                  className="announce__close"
                  aria-label="Close announcement"
                  onClick={() => {
                    sessionStorage.setItem("helios-banner", "closed");
                    setBannerOpen(false);
                  }}
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="container nav">
          <Logo light={false} />

          <nav className="nav__primary" aria-label="Main" onPointerLeave={() => setHovered(null)}>
            <ul className="nav__list">
              {NAV.map((item) => {
                const active = isActive(item);
                const content = (
                  <>
                    {hovered === item.label && (
                      <motion.span
                        layoutId="nav-hover"
                        className="nav__pill"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="nav__text">{item.label}</span>
                    {item.menu && <Icon name="chevronDown" size={14} className={cn("nav__chev", open === item.menu && "is-open")} />}
                    {active && <span className="nav__dot" aria-hidden="true" />}
                  </>
                );
                return (
                  <li key={item.label} onPointerEnter={() => setHovered(item.label)}>
                    {item.menu ? (
                      <button
                        ref={(el) => {
                          triggerRefs.current[item.menu!] = el;
                        }}
                        className={cn("nav__link", active && "is-active")}
                        aria-expanded={open === item.menu}
                        aria-controls="mega-panel"
                        onPointerEnter={(e) => e.pointerType === "mouse" && hoverOpen(item.menu!)}
                        onPointerLeave={(e) => e.pointerType === "mouse" && hoverClose()}
                        onClick={() => openMenu(open === item.menu ? null : item.menu!)}
                      >
                        {content}
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn("nav__link", active && "is-active")}
                        aria-current={active ? "page" : undefined}
                        onPointerEnter={() => {
                          window.clearTimeout(openTimer.current);
                          if (open) hoverClose();
                        }}
                      >
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav__actions">
            <LanguageMenu className="nav__lang" />
            <button className="nav__search" onClick={() => setSearchOpen(true)} aria-label="Search the site">
              <Icon name="search" size={18} />
              <kbd className="nav__kbd">⌘K</kbd>
            </button>
            <Button href="/connect-with-us/talk-to-experts/" size="sm" magnetic className="nav__cta">
              Book a call
            </Button>
            <button
              className={cn("burger", mobileOpen && "is-open")}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <MegaPanel open={open} dir={dir} onEnter={keepOpen} onLeave={hoverClose} onNavigate={() => setOpen(null)} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mega-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} onSearch={() => setSearchOpen(true)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} items={searchIndex} />
    </>
  );
}

function isTyping(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
}

/* ------------------------------------------------------------------ */
/* Mega panel: one container that morphs its height between menus.    */
/* ------------------------------------------------------------------ */

function MegaPanel({
  open,
  dir,
  onEnter,
  onLeave,
  onNavigate,
}: {
  open: MenuKey | null;
  dir: number;
  onEnter: () => void;
  onLeave: () => void;
  onNavigate: () => void;
}) {
  const reduce = useReducedMotion();
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useLayoutEffect(() => {
    if (!open || !innerRef.current) return;
    const el = innerRef.current;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    setHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mega-panel"
          className="mega"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
          transition={{ duration: 0.28, ease: EASE }}
          onPointerEnter={onEnter}
          onPointerLeave={(e) => e.pointerType === "mouse" && onLeave()}
        >
          <div className="container">
            <motion.div
              className="mega__card"
              animate={{ height }}
              transition={reduce ? { duration: 0 } : { duration: 0.38, ease: EASE }}
            >
              <div ref={innerRef}>
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.div
                    key={open}
                    custom={dir}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest("a")) onNavigate();
                    }}
                  >
                    {open === "services" && <ServicesMenu />}
                    {open === "industries" && <IndustriesMenu />}
                    {open === "company" && <CompanyMenu />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MenuLink({ href, name, text, isNew }: { href: string; name: string; text?: string; isNew?: boolean }) {
  return (
    <Link href={href} className="mlink">
      <span className="mlink__name">
        {name}
        {isNew && <span className="badge-new">New</span>}
        <Icon name="arrowRight" size={14} className="mlink__arrow" />
      </span>
      {text && <span className="mlink__text">{text}</span>}
    </Link>
  );
}

function ServicesMenu() {
  return (
    <div className="mega__grid mega__grid--services">
      <div className="mega__cols">
        {serviceGroups.map((g) => (
          <div key={g.key} className="mega__col">
            <p className="mega__label">{g.label}</p>
            {serviceNav
              .filter((s) => s.group === g.key)
              .map((s) => (
                <MenuLink key={s.slug} href={`/${s.slug}/`} name={s.name} text={s.menuText} isNew={s.isNew} />
              ))}
            {g.key === "consulting" && <MenuLink href="/how-we-build/" name="How we build" text="AI-native engineering" isNew />}
          </div>
        ))}
      </div>
      <aside className="mega__feature">
        <Link href="/casestudy/cnc-iot-ai-platform/" className="feature-card">
          <Photo image="engineer-lab" alt="" w={520} h={300} className="feature-card__img" />
          <span className="feature-card__body">
            <span className="feature-card__kicker">Case study</span>
            <span className="feature-card__title">IoT and AI software for 40+ CNC machine types</span>
          </span>
        </Link>
        <a href="https://solbi.ai" target="_blank" rel="noopener noreferrer" className="feature-mini">
          <span className="feature-mini__kicker">Helios Group product</span>
          <BrandLogo brand={{ key: "solbi", name: "SOL BI" }} height={18} onDark />
          <span className="feature-mini__title">
            Ask your data in plain language <Icon name="arrowUpRight" size={14} />
          </span>
        </a>
        <Link href="/services/" className="mega__all">
          All services <Icon name="arrowRight" size={14} />
        </Link>
      </aside>
    </div>
  );
}

function IndustriesMenu() {
  const imgs = { "healthcare-solutions": "doctor-phone", "manufacturing-software-solutions": "engineer-lab", "retail-and-ecommerce-solutions": "retail-store" } as const;
  return (
    <div className="mega__grid mega__grid--industries">
      <div className="mega__industries">
        {industryNav.map((i) => (
          <Link key={i.slug} href={`/${i.slug}/`} className="ind-card">
            <Photo image={imgs[i.slug as keyof typeof imgs]} alt="" w={480} h={300} className="ind-card__img" />
            <span className="ind-card__body">
              <span className="ind-card__name">
                {i.name} <Icon name="arrowRight" size={16} />
              </span>
              <span className="ind-card__text">{i.menuText}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mega__more">
        <p className="mega__label">More industries</p>
        <div className="chips">
          {moreIndustries.map((m) => (
            <Link key={m} href={`/casestudy/?q=${encodeURIComponent(m.split(" ")[0])}`} className="chip chip--link">
              {m}
            </Link>
          ))}
        </div>
        <Link href="/industries/" className="mega__all">
          All industries <Icon name="arrowRight" size={14} />
        </Link>
      </div>
    </div>
  );
}

function CompanyMenu() {
  return (
    <div className="mega__grid mega__grid--company">
      <div className="mega__col">
        <p className="mega__label">Who we are</p>
        {companyLinks.who.map((l) => (
          <MenuLink key={l.href} {...l} />
        ))}
      </div>
      <div className="mega__col">
        <p className="mega__label">Work with us</p>
        {companyLinks.work.map((l) => (
          <MenuLink key={l.href} {...l} />
        ))}
      </div>
      <aside className="mega__brands">
        <p className="mega__label">Helios Group</p>
        <ul>
          {brands.map((b) => (
            <li key={b.key}>
              <a href={b.url} target="_blank" rel="noopener noreferrer">
                {!hasBrandLogo(b.key) && <span className="brand-dot" style={{ background: b.accent }} />}
                <span>
                  {hasBrandLogo(b.key) ? <BrandLogo brand={b} height={18} /> : <strong>{b.name}</strong>}
                  <em>{b.domain}</em>
                </span>
                <Icon name="arrowUpRight" size={14} />
              </a>
            </li>
          ))}
        </ul>
        <Link href="/helios-group/" className="mega__all">
          How our brands fit together <Icon name="arrowRight" size={14} />
        </Link>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile menu                                                          */
/* ------------------------------------------------------------------ */

function MobileMenu({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const [section, setSection] = useState<MenuKey | null>("services");
  const groups: { key: MenuKey; label: string; links: { href: string; name: string }[] }[] = [
    {
      key: "services",
      label: "Services",
      links: [...serviceNav.map((s) => ({ href: `/${s.slug}/`, name: s.name })), { href: "/how-we-build/", name: "How we build" }],
    },
    { key: "industries", label: "Industries", links: [...industryNav.map((s) => ({ href: `/${s.slug}/`, name: s.name })), { href: "/industries/", name: "All industries" }] },
    { key: "company", label: "Company", links: [...companyLinks.who, ...companyLinks.work].map((l) => ({ href: l.href, name: l.name })) },
  ];
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="mmenu"
          data-lenis-prevent
          initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="mmenu__inner container">
            <button className="mmenu__search" onClick={onSearch}>
              <Icon name="search" size={18} /> Search services, stories, articles
            </button>
            <ul className="mmenu__list">
              {groups.map((g, gi) => (
                <motion.li
                  key={g.key}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + gi * 0.06, duration: 0.5, ease: EASE }}
                >
                  <button className="mmenu__head" aria-expanded={section === g.key} onClick={() => setSection(section === g.key ? null : g.key)}>
                    {g.label}
                    <Icon name={section === g.key ? "minus" : "plus"} size={20} />
                  </button>
                  <AnimatePresence initial={false}>
                    {section === g.key && (
                      <motion.ul
                        className="mmenu__sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={onClose}>
                              {l.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
              {[
                { href: "/casestudy/", name: "Case studies" },
                { href: "/blog/", name: "Insights" },
                { href: "/connect-with-us/", name: "Contact" },
              ].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.33 + i * 0.06, duration: 0.5, ease: EASE }}
                >
                  <Link href={l.href} className="mmenu__head" onClick={onClose}>
                    {l.name}
                    <Icon name="arrowRight" size={20} />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="mmenu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button href="/connect-with-us/talk-to-experts/" size="lg" className="mmenu__cta">
                Book a call
              </Button>
              <a href="mailto:info@heliossolutions.co" className="mmenu__mail">
                info@heliossolutions.co
              </a>
              <LanguageMenu inline onNavigate={onClose} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
