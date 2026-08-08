import Image from "next/image";
import { navItems } from "@/content/kaiyuan";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="350204 开元地方志首页">
        <span className="brand-code">350204</span>
        <span className="brand-name">开元地方志</span>
      </a>
      <nav className="desktop-nav" aria-label="主导航">
        {navItems.map(([label, href]) => <a data-nav-link href={href} key={href}>{label}</a>)}
      </nav>
      <details className="mobile-menu">
        <summary><span>目录</span><i aria-hidden="true" /></summary>
        <nav aria-label="移动端导航">
          {navItems.map(([label, href]) => <a data-nav-link href={href} key={href}>{label}<span aria-hidden="true">↘</span></a>)}
        </nav>
      </details>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy" data-reveal>
        <div className="eyebrow"><span>厦门城市记忆</span><span>1948—2003</span></div>
        <h1 id="hero-title">开元，<br /><em>不止一条路</em></h1>
        <p className="hero-lede">循着历史行政区划代码 <strong>350204</strong>，重访一片从老城骑楼延伸至湖湾山色的厦门城市空间。</p>
        <div className="hero-actions">
          <a className="button primary" href="#explore">从五个切面读开元 <span aria-hidden="true">↓</span></a>
          <a className="button ghost" href="#compare">对照筼筜今昔</a>
        </div>
      </div>

      <div className="hero-visual" aria-label="开元地方影像拼贴" data-reveal>
        <figure className="photo photo-main">
          <Image
            src="/images/arcade.webp"
            alt="开元路骑楼廊道"
            width="1080"
            height="1439"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>开元路骑楼 · 思明档案资料图</figcaption>
        </figure>
        <figure className="photo photo-small">
          <Image
            src="/images/yundang-history.webp"
            alt="1954年围海造田前的筼筜港历史照片"
            width="500"
            height="176"
            loading="lazy"
            decoding="async"
          />
          <figcaption>筼筜港旧貌 · 1954年资料图</figcaption>
        </figure>
        <div className="code-stamp" aria-hidden="true">
          <span>历史代码</span>
          <b>350204</b>
          <i>XIAMEN · KAIYUAN</i>
        </div>
      </div>

      <div className="hero-stats" data-reveal>
        <div><strong>1948</strong><span>设立开元区</span></div>
        <div><strong>2003</strong><span>撤销建制，划归思明</span></div>
        <div><strong>350204</strong><span>历史行政区划代码</span></div>
      </div>
      <a className="scroll-cue" href="#content"><span>向下阅读</span><i aria-hidden="true" /></a>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div>
        <span className="footer-mark">开</span>
        <p><strong>350204.xyz</strong><br />循着一串旧代码，重读一座城</p>
      </div>
      <div className="footer-links">
        <a href="#top">回到顶部 ↑</a>
        <span>整理于厦门 · 持续校订</span>
      </div>
    </footer>
  );
}
