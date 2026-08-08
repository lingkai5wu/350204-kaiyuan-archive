"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { routes, topics } from "@/content/kaiyuan";

function nextTabIndex(event: KeyboardEvent, current: number, length: number) {
  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      return (current + 1) % length;
    case "ArrowLeft":
    case "ArrowUp":
      return (current - 1 + length) % length;
    case "Home":
      return 0;
    case "End":
      return length - 1;
    default:
      return null;
  }
}

export function SiteMotion() {
  const frame = useRef<number | null>(null);
  const topButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const mobileLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".mobile-menu a"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const allowParallax = !reduceMotion && !window.matchMedia("(pointer: coarse)").matches;
    root.classList.add("motion-ready");

    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const revealObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6%" },
      )
      : null;
    revealItems.forEach((item) => {
      if (revealObserver) revealObserver.observe(item);
      else item.classList.add("is-visible");
    });

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
    const sectionObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          navLinks.forEach((link) => {
            link.toggleAttribute("data-active", link.hash === `#${visible.target.id}`);
          });
        },
        { threshold: [0.25, 0.5], rootMargin: "-18% 0px -55%" },
      )
      : null;
    sections.forEach((section) => sectionObserver?.observe(section));

    const closeMobileMenu = (event: Event) => {
      (event.currentTarget as HTMLAnchorElement).closest("details")?.removeAttribute("open");
    };
    mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

    const updateScroll = () => {
      frame.current = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty("--read-progress", `${Math.min(progress * 100, 100)}%`);
      if (allowParallax) {
        root.style.setProperty("--hero-copy-shift", `${Math.min(window.scrollY * 0.075, 42)}px`);
        root.style.setProperty("--hero-photo-shift", `${Math.min(window.scrollY * 0.04, 28)}px`);
      }
      header?.classList.toggle("is-scrolled", window.scrollY > 36);
      topButton.current?.toggleAttribute("data-visible", window.scrollY > 700);
    };

    const onScroll = () => {
      if (frame.current === null) frame.current = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      root.classList.remove("motion-ready");
      root.style.removeProperty("--read-progress");
      root.style.removeProperty("--hero-copy-shift");
      root.style.removeProperty("--hero-photo-shift");
      revealObserver?.disconnect();
      sectionObserver?.disconnect();
      mobileLinks.forEach((link) => link.removeEventListener("click", closeMobileMenu));
      window.removeEventListener("scroll", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      <div className="reading-progress" aria-hidden="true"><span /></div>
      <button
        ref={topButton}
        className="back-to-top"
        type="button"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })}
        aria-label="返回页面顶部"
      >
        <span aria-hidden="true">↑</span>
        <small>顶部</small>
      </button>
    </>
  );
}

export function TopicExplorer() {
  const [activeId, setActiveId] = useState<(typeof topics)[number]["id"]>(topics[0].id);
  const active = topics.find((topic) => topic.id === activeId) ?? topics[0];

  return (
    <div className="topic-explorer" data-reveal>
      <div className="topic-tabs" role="tablist" aria-label="切换开元历史主题">
        {topics.map((topic, index) => (
          <button
            key={topic.id}
            id={`topic-tab-${topic.id}`}
            role="tab"
            aria-selected={active.id === topic.id}
            aria-controls={`topic-panel-${topic.id}`}
            tabIndex={active.id === topic.id ? 0 : -1}
            onClick={() => setActiveId(topic.id)}
            onKeyDown={(event) => {
              const next = nextTabIndex(event, index, topics.length);
              if (next === null) return;
              event.preventDefault();
              setActiveId(topics[next].id);
              document.getElementById(`topic-tab-${topics[next].id}`)?.focus();
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>{topic.tab}
          </button>
        ))}
      </div>

      <article
        className="topic-panel"
        id={`topic-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`topic-tab-${active.id}`}
        key={active.id}
      >
        <div className="topic-primary">
          <span className="topic-number">{active.number}</span>
          <h3>{active.title}</h3>
          <p>{active.intro}</p>
          <a href={active.source} target="_blank" rel="noopener noreferrer">核对史志原文 <span aria-hidden="true">↗</span></a>
        </div>
        <div className="topic-facts">
          {active.facts.map(([value, label]) => (
            <div key={value}><b>{value}</b><span>{label}</span></div>
          ))}
        </div>
        <p className="topic-note"><span>延伸一笔</span>{active.note}</p>
      </article>
    </div>
  );
}

export function EraCompare() {
  const [position, setPosition] = useState(46);
  const compareStyle = { "--split": `${position}%` } as CSSProperties;

  return (
    <div className="era-compare" style={compareStyle} data-reveal>
      <div className="compare-stage">
        <Image
          className="compare-modern"
          src="/images/yundang-skyline.webp"
          alt="筼筜湖水域、岸线与周边城市建筑"
          width="500"
          height="302"
          loading="lazy"
          decoding="async"
        />
        <div className="compare-historic" aria-hidden="true">
          <Image
            src="/images/yundang-history.webp"
            alt=""
            width="500"
            height="176"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="compare-divider" aria-hidden="true"><span>↔</span></div>
        <span className="compare-label old">1954年资料图 · 筼筜港</span>
        <span className="compare-label new">当代城市意象 · 筼筜湖</span>
        <input
          type="range"
          min="12"
          max="88"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="拖动滑块，比较1954年筼筜港资料图与当代筼筜湖城市意象"
          aria-describedby="compare-caption"
        />
      </div>
      <div className="compare-caption">
        <span>左右拖动，对照湖湾变化</span>
        <p id="compare-caption">左侧为1954年围海造田前的筼筜港资料图，右侧为当代湖区城市意象。两图并非同点位复拍，也不用于精确测绘，仅辅助理解水域与城市空间的转变。</p>
      </div>
    </div>
  );
}

export function RouteExplorer() {
  const [activeId, setActiveId] = useState<(typeof routes)[number]["id"]>(routes[0].id);
  const active = routes.find((route) => route.id === activeId) ?? routes[0];

  return (
    <div className="route-explorer" data-reveal>
      <div className="route-switch" role="tablist" aria-label="切换开元主题阅读路径">
        {routes.map((route, index) => (
          <button
            type="button"
            key={route.id}
            id={`route-tab-${route.id}`}
            role="tab"
            aria-selected={active.id === route.id}
            aria-controls={`route-panel-${route.id}`}
            tabIndex={active.id === route.id ? 0 : -1}
            onClick={() => setActiveId(route.id)}
            onKeyDown={(event) => {
              const next = nextTabIndex(event, index, routes.length);
              if (next === null) return;
              event.preventDefault();
              setActiveId(routes[next].id);
              document.getElementById(`route-tab-${routes[next].id}`)?.focus();
            }}
          >
            {route.label}<span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <article
        className="route-panel"
        id={`route-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`route-tab-${active.id}`}
        key={active.id}
      >
        <div className="route-intro">
          <span>{active.eyebrow}</span>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
        </div>
        <ol>
          {active.stops.map(([number, name, note]) => (
            <li key={number}>
              <span>{number}</span>
              <div><b>{name}</b><small>{note}</small></div>
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}
