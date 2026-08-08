"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

const topics = [
  {
    id: "road",
    tab: "一条路",
    number: "700+ m",
    title: "开元路，把近代城市铺进老街",
    intro: "道路先于区名。20世纪20年代，厦门近代市政由此起步，骑楼也沿街进入市民的生意与起居。",
    facts: [
      ["1920", "开元路始建"],
      ["1924", "开始通行人力车"],
      ["1926", "铺成水泥路"],
    ],
    note: "道路因多处转弯，曾被戏称为“水蛇路”“蚯蚓路”。这条不够笔直的线，后来反而成了老城最鲜明的记忆之一。",
    source: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    id: "lane",
    tab: "几条巷",
    number: "4组地名",
    title: "几条小巷，压缩了一部生活史",
    intro: "开元路旁的小巷，把旧渡口、讲古场、粥摊、造船作坊与街坊日常保存在名字里。",
    facts: [
      ["土地公祖巷", "石阶连接庙宇与旧渡口记忆"],
      ["暗迷巷", "巷名被解释为与闽南语“糜”有关"],
      ["夹舨寮", "名字留下木船作坊的行业痕迹"],
    ],
    note: "二王街旧时还是讲古场。树荫、茶桌、摇扇与前朝故事，共同组成街坊共享的文化空间。",
    source: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    id: "lake",
    tab: "一片湖",
    number: "20+ → 1.7 km²",
    title: "筼筜，从天然港湾到城市内湖",
    intro: "清乾隆年间，筼筜港水面有20多平方公里；20世纪70年代筑堤后，港湾成为约1.7平方公里的内湖。",
    facts: [
      ["约1700 m", "20世纪70年代建成西堤"],
      ["1988", "综合治理专题会议召开"],
      ["20字", "系统治湖方针形成"],
    ],
    note: "港湾、筑堤、污染与治理先后发生在同一片水域。筼筜的变化，浓缩了厦门城市化与生态修复的漫长过程。",
    source: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  {
    id: "mountain",
    tab: "两处山景",
    number: "厦门大八景 × 2",
    title: "虎溪夜月与白鹿含烟",
    intro: "虎溪岩、白鹿洞与玉屏山一带，山石、寺院、书院和摩崖题刻在相邻的城市山地间彼此交叠。",
    facts: [
      ["明代", "林懋时在虎溪岩凿石洞"],
      ["康熙年间", "虎溪禅寺获得重建"],
      ["今日", "旧铁轨成为铁路步道"],
    ],
    note: "虎溪岩路与铁路文化公园相接，北连虎园路，向南通往鸿山隧道方向。旧铁轨把山中胜景带回今天的步行体验。",
    source: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
  {
    id: "neighborhood",
    tab: "一个街区",
    number: "124 户",
    title: "百家村，一次城市建设留下的迁居记忆",
    intro: "1927年辟建中山公园时，原公园片区124家住户迁至这里；百家村于1935年建成。",
    facts: [
      ["约0.4 km²", "今天百家村街区面积"],
      ["前庭后厝", "石条老屋的基本格局"],
      ["1935", "街区建成"],
    ],
    note: "史志资料称其为厦门最早的安置房小区。石条老屋、窄巷与沿街市场，至今仍保留鲜明的社区尺度。",
    source: "https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html",
  },
];

const routes = [
  {
    id: "street",
    label: "街巷线",
    eyebrow: "从第一条近代马路走进市井深处",
    title: "开元路的四层记忆",
    description: "先读道路建设，再从骑楼转入支巷，看地名如何收存行业、方言与生活。",
    stops: [
      ["01", "开元路", "近代市政与骑楼先声"],
      ["02", "土地公祖巷", "石阶、庙宇与旧渡口"],
      ["03", "暗迷巷", "闽南语与粥摊记忆"],
      ["04", "夹舨寮", "木船作坊留下的地名"],
    ],
  },
  {
    id: "water",
    label: "湖湾线",
    eyebrow: "从地理变迁读一座城市",
    title: "筼筜的四个时间切面",
    description: "把天然港湾、筑堤成湖、污染治理与公共空间放回同一条时间轴。",
    stops: [
      ["01", "筼筜港", "天然古港湾与“筼筜渔火”"],
      ["02", "西堤", "海湾转为内湖的关键节点"],
      ["03", "综合治理", "1988年形成系统方针"],
      ["04", "城市会客厅", "生态修复与公共生活交汇"],
    ],
  },
  {
    id: "mountain",
    label: "山城线",
    eyebrow: "沿旧铁轨走入山石与街坊",
    title: "从百家村到虎溪岩",
    description: "社区街巷、近代公园、山岩古迹与铁路遗存在相邻的城市空间中层层叠合。",
    stops: [
      ["01", "百家村", "公园建设与迁居形成的街区"],
      ["02", "中山公园", "近代城市公共空间"],
      ["03", "虎溪岩", "旧时“虎溪夜月”胜景"],
      ["04", "铁路步道", "旧线性遗存转为公共绿道"],
    ],
  },
];

export function SiteMotion() {
  const frame = useRef<number | null>(null);
  const topButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6%" },
    );

    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    revealItems.forEach((item) => revealObserver.observe(item));

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
    const sectionObserver = new IntersectionObserver(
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
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const updateScroll = () => {
      frame.current = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty("--read-progress", `${Math.min(progress * 100, 100)}%`);
      root.style.setProperty("--hero-copy-shift", `${Math.min(window.scrollY * 0.075, 42)}px`);
      root.style.setProperty("--hero-photo-shift", `${Math.min(window.scrollY * 0.04, 28)}px`);
      document.querySelector(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 36);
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
      revealObserver.disconnect();
      sectionObserver.disconnect();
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
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="返回页面顶部"
      >
        <span aria-hidden="true">↑</span>
        <small>顶部</small>
      </button>
    </>
  );
}

export function TopicExplorer() {
  const [activeId, setActiveId] = useState(topics[0].id);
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
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              const direction = event.key === "ArrowRight" ? 1 : -1;
              const next = (index + direction + topics.length) % topics.length;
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
          <a href={active.source} target="_blank" rel="noreferrer">核对史志原文 <span aria-hidden="true">↗</span></a>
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
        />
      </div>
      <div className="compare-caption">
        <span>左右拖动，对照湖湾变化</span>
        <p>左侧为1954年围海造田前的筼筜港资料图，右侧为当代湖区城市意象。两图并非同点位复拍，也不用于精确测绘，仅辅助理解水域与城市空间的转变。</p>
      </div>
    </div>
  );
}

export function RouteExplorer() {
  const [activeId, setActiveId] = useState(routes[0].id);
  const active = routes.find((route) => route.id === activeId) ?? routes[0];

  return (
    <div className="route-explorer" data-reveal>
      <div className="route-switch" aria-label="切换开元主题阅读路径">
        {routes.map((route) => (
          <button
            type="button"
            key={route.id}
            data-active={active.id === route.id || undefined}
            onClick={() => setActiveId(route.id)}
          >
            {route.label}<span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <article className="route-panel" key={active.id}>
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
