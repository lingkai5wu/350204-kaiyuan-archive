import { EraCompare, RouteExplorer, SiteMotion, TopicExplorer } from "./interactive";
import Image from "next/image";

const navItems = [
  ["沿革", "#story"],
  ["关键词", "#explore"],
  ["地方", "#places"],
  ["今昔", "#compare"],
  ["路径", "#routes"],
  ["资料", "#sources"],
];

const timeline = [
  {
    year: "1920—1926",
    title: "一条路，先于一个区名",
    text: "开元路1920年始建，1924年通行人力车，1926年铺成水泥路。作为厦门第一条近代化市政马路，它也率先把骑楼带入老城的日常。",
  },
  {
    year: "1948",
    title: "从中心区析置开元区",
    text: "1948年3月，厦门从中心区析置开元区。1949年厦门解放后，开元区建制继续沿用。",
  },
  {
    year: "“文革”时期",
    title: "区名一度改作“东风”",
    text: "“文化大革命”期间，开元区一度改名东风区；此后恢复原名。一次名称往复，留下特殊时代的行政印记。",
  },
  {
    year: "1983",
    title: "城市向筼筜湖畔展开",
    text: "西郭生产大队改为村民委员会，并与筼筜湖区新填地共同组建筼筜街道。开元区的城市空间由老城继续向湖畔延展。",
  },
  {
    year: "1988",
    title: "系统治湖，由此展开",
    text: "厦门提出“依法治湖、截污处理、清淤筑岸、搞活水体、美化环境”的二十字方针，筼筜湖由此进入持续治理的新阶段。",
  },
  {
    year: "2003",
    title: "建制撤销，地名仍在生活",
    text: "经国务院批准，开元区与鼓浪屿区撤销，其行政区域划归思明区。“开元”从市辖区名称，继续留在街道、道路与城市记忆之中。",
  },
];

const stories = [
  {
    index: "01",
    tag: "街巷",
    title: "开元路：弯进日常的城市年轮",
    text: "从鹭江道蜿蜒至厦禾路，700多米的开元路从不以笔直取胜。骑楼廊道遮阳避雨，“前店后坊、楼上居住”的格局容纳着生意与起居；土地公祖巷、暗迷巷、南猪行巷等支巷，又把手艺、方言和传说叠进街区。",
    image: "/images/kaiyuan-road.webp",
    width: 1024,
    height: 768,
    alt: "开元路两侧骑楼与临街店铺",
    source: "思明档案资料图 · 开元路今貌",
    href: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    index: "02",
    tag: "山海",
    title: "筼筜港：从渔火到城市会客厅",
    text: "筼筜原是深入厦门岛的天然港湾。20世纪70年代筑堤以后，港湾成为内湖，也因水体交换受阻一度污染。持续治理让这里重新成为白鹭停栖、市民漫步的公共空间，并留下厦门生态治理的一份城市样本。",
    image: "/images/yundang-skyline.webp",
    width: 500,
    height: 302,
    alt: "筼筜湖与厦门城市天际线",
    source: "厦门史志网资料图 · 筼筜湖城市空间",
    href: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  {
    index: "03",
    tag: "文脉",
    title: "虎溪岩：月色、石刻与一段铁轨",
    text: "“虎溪夜月”是旧时厦门大八景之一。今天，虎溪岩路与铁路文化公园相接，山岩、寺院、摩崖石刻和旧铁轨在一条步行线上相遇，古老胜景也由此进入当代生活。",
    image: "/images/tiger-road.webp",
    width: 1200,
    height: 1600,
    alt: "虎溪岩路旁保留铁轨的铁路文化公园步道",
    source: "思明档案资料图 · 虎溪岩路铁路步道",
    href: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
];

const fieldNotes = [
  ["开元区", "1948年3月设立、2003年撤销的厦门市辖区，历史范围远大于今天的开元街道。"],
  ["开元街道", "现为思明区下辖街道之一，与原开元区并非同一级、同一范围的行政区划。"],
  ["开元路", "1920年始建的近代市政道路，名称早于开元区建制，也成为“开元”地名延续的重要载体。"],
  ["350204", "GB/T 2260—1999所列原开元区六位代码，今天主要作为档案和历史数据的检索线索。"],
];

const lexicon = [
  {
    word: "筼筜",
    sound: "yún dāng",
    label: "湖湾旧名",
    text: "史料留下植物得名、港湾形似竹枝，以及方言“弯东”雅化等多种解释。说法并存，恰好显出地方记忆的层次。",
  },
  {
    word: "糜",
    sound: "闽南语音近 be",
    label: "闽南语",
    text: "闽南语把粥称作“糜”。暗迷巷旧时多有地瓜粥、芋头粥、海蛎粥摊点，巷名也被解释为由稀粥的方言读音转化而来。",
  },
  {
    word: "夹舨寮",
    sound: "jiā bǎn liáo",
    label: "行业地名",
    text: "“夹舨”指装夹造船所用的甲舨，“寮”指简易房屋或作坊。一个地名，保存了这里临海造木船的行业往事。",
  },
  {
    word: "路头",
    sound: "闽南语音近 lōo-thâu",
    label: "港口用语",
    text: "厦门人曾把沿海浅滩上的简易渡口称作“路头”。它以陆地为视角，意为道路到此为止；后来逐渐通称码头。",
  },
];

const sources = [
  {
    title: "建置沿革",
    org: "中共厦门市委党史和地方志研究室 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-26/content_95528.html",
  },
  {
    title: "思明老街｜开元路：市政建设开先河",
    org: "思明区档案馆 / 思明区党史方志室 · 2024",
    href: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    title: "从筼筜港到筼筜湖：传承历史文脉 融入现代生活",
    org: "厦门史志网 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  {
    title: "思明老街｜虎溪岩路：夜月能啸秋风回",
    org: "思明区档案馆 / 思明区党史方志室 · 2025",
    href: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
  {
    title: "思明老街｜百家村路：和谐共建心相连",
    org: "思明区档案馆 / 思明区党史方志室 · 2026",
    href: "https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html",
  },
  {
    title: "老厦门趴趴走之公园片区",
    org: "厦门史志网 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-13/content_95135.html",
  },
  {
    title: "思明老街｜鹭江道：遥想当年旧码头",
    org: "思明区档案馆 / 思明区党史方志室 · 2024",
    href: "https://xm.fjdsfzw.org.cn/2024-11-13/content_152911.html",
  },
  {
    title: "全国县及县以上行政区划代码表（GB/T 2260-1999）",
    org: "吉林省统计局转载 · GB/T 2260—1999",
    href: "https://tjj.jl.gov.cn/tjsj/tjbz/200805/t20080520_5118059.html",
  },
];

export default function Home() {
  return (
    <main>
      <SiteMotion />
      <a className="skip-link" href="#content">跳至正文</a>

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
              loading="eager"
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

      <div id="content">
        <aside className="truth-note" aria-label="重要说明" data-reveal>
          <span className="truth-icon">!</span>
          <p><strong>写在前面：</strong>这里记录的是1948至2003年间的<strong>原厦门市开元区</strong>。它的历史辖域远大于今天思明区的“开元街道”；二者共享名称，却不是同一级、同一范围的行政区划。</p>
          <a href="#today">分清四个“开元”</a>
        </aside>

        <section className="section timeline-section" id="story" aria-labelledby="story-title">
          <div className="section-heading" data-reveal>
            <div>
              <span className="kicker">01 / 城市沿革</span>
              <h2 id="story-title">一部写进街巷的<br />厦门城市生长史</h2>
            </div>
            <p>开元区的建制已经成为历史，它所连接的道路、社区、湖湾与山地，却仍嵌在今天的思明区。</p>
          </div>

          <div className="timeline">
            {timeline.map((item, index) => (
              <article className="timeline-item" key={item.year} data-reveal>
                <span className="timeline-number">{String(index + 1).padStart(2, "0")}</span>
                <time>{item.year}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="timeline-line" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="section explorer-section" id="explore" aria-labelledby="explore-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker light">02 / 开元关键词</span>
              <h2 id="explore-title">五个切面，<br />打开一座旧区</h2>
            </div>
            <p>在道路、巷弄、湖湾、山景与社区之间切换。每一个数字，都是进入地方史的一条线索。</p>
          </div>
          <TopicExplorer />
        </section>

        <section className="section stories-section" id="places" aria-labelledby="places-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">03 / 地方故事</span>
              <h2 id="places-title">沿路，向湖，入山</h2>
            </div>
            <p>循着街巷、湖湾与山岩，把抽象的行政区史重新放回可以行走、观看和感受的城市空间。</p>
          </div>

          <div className="story-list">
            {stories.map((story) => (
              <article className="story-card" key={story.index} data-reveal>
                <figure>
                  <Image
                    src={story.image}
                    alt={story.alt}
                    width={story.width}
                    height={story.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{story.source}</figcaption>
                </figure>
                <div className="story-copy">
                  <div className="story-meta"><span>{story.index}</span><span>{story.tag}</span></div>
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                  <a href={story.href} target="_blank" rel="noreferrer">查看史志原文 <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section compare-section" id="compare" aria-labelledby="compare-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">04 / 湖湾今昔</span>
              <h2 id="compare-title">从筼筜港<br />到筼筜湖</h2>
            </div>
            <p>清乾隆年间，筼筜港水面有20多平方公里；20世纪70年代筑堤后，港湾收缩为约1.7平方公里的内湖，并在持续治理中重回城市生活。</p>
          </div>
          <EraCompare />
          <div className="lake-facts">
            <article data-reveal><span>01</span><strong>港</strong><p>百船入夜、灯火明灭，“筼筜渔火”曾是厦门传统景观。</p></article>
            <article data-reveal><span>02</span><strong>堤</strong><p>20世纪70年代，约1700米长的西堤让天然港湾成为内湖。</p></article>
            <article data-reveal><span>03</span><strong>治</strong><p>1988年，依法、截污、清淤、活水、美化的系统治理思路形成。</p></article>
            <article data-reveal><span>04</span><strong>城</strong><p>今天的湖区兼具生态修复、城市景观与公共生活功能。</p></article>
          </div>
        </section>

        <section className="section texture-section" aria-labelledby="texture-title">
          <div className="texture-image" data-reveal>
            <Image
              src="/images/baijia-village.webp"
              alt="百家村街区树荫下的街道"
              width="1080"
              height="1439"
              loading="lazy"
              decoding="async"
            />
            <span>百家村街巷 · 思明档案资料图</span>
          </div>
          <div className="texture-copy" data-reveal>
            <span className="kicker light">05 / 城市肌理</span>
            <h2 id="texture-title">一边是骑楼，<br />一边是树影</h2>
            <p>开元的魅力，不只在宏大的城市史里，也在生活的尺度中：遮阳避雨的骑楼廊道、沿山而行的旧铁轨、百家村前庭后厝的石条老屋，以及菜市场里延续至今的闽南滋味。</p>
            <div className="texture-fact"><strong>1935</strong><span>百家村建成，史志资料称其为厦门最早的安置房小区。</span></div>
            <blockquote>旧事没有离开城市，它藏在道路的弧线、骑楼的阴影，也藏在一声仍被呼唤的地名里。</blockquote>
            <a href="https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html" target="_blank" rel="noreferrer">追溯百家村的来历 <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="section routes-section" id="routes" aria-labelledby="routes-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker light">06 / 主题路径</span>
              <h2 id="routes-title">换一条线索，<br />重新读开元</h2>
            </div>
            <p>这里的“路径”不是现场导航，而是三种阅读顺序。切换线索，看看同一片城市空间如何被重新连接。</p>
          </div>
          <RouteExplorer />
        </section>

        <section className="section lexicon-section" aria-labelledby="lexicon-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">07 / 地名小词典</span>
              <h2 id="lexicon-title">读懂名字，<br />就靠近了地方</h2>
            </div>
            <p>地名从来不只是标签。地貌、行业、饮食与方言，甚至一处早已消失的渡口，都可能留在几个字里。</p>
          </div>
          <div className="lexicon-grid">
            {lexicon.map((item, index) => (
              <article key={item.word} data-reveal>
                <span className="lexicon-index">{String(index + 1).padStart(2, "0")}</span>
                <div className="lexicon-word"><strong>{item.word}</strong><i>{item.sound}</i></div>
                <small>{item.label}</small>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section now-section" id="today" aria-labelledby="today-title">
          <div className="section-heading" data-reveal>
            <div>
              <span className="kicker">08 / 今昔辨析</span>
              <h2 id="today-title">名字还在，<br />边界已经改变</h2>
            </div>
            <p>区、街道、道路与代码都叫“开元”，却指向不同的尺度与年代。把它们分清，才能准确阅读这片地方。</p>
          </div>
          <div className="field-grid">
            {fieldNotes.map(([name, description], index) => (
              <article key={name} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="now-summary" data-reveal>
            <div className="summary-code">350204</div>
            <div>
              <h3>一串代码，也是一枚时间坐标</h3>
              <p>350204 已不再对应现行市辖区，却仍能把档案、统计资料与个人记忆连接起来。这个域名不是试图复原一张消失的地图，而是为理解厦门城市变迁保留一个入口。</p>
            </div>
          </div>
        </section>

        <section className="section source-section" id="sources" aria-labelledby="sources-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">09 / 资料来源</span>
              <h2 id="sources-title">让每一段讲述<br />都能回到出处</h2>
            </div>
            <p>页面史实主要依据厦门党史方志、思明区档案及政府公开资料整理；延伸阅读均直达原始页面。</p>
          </div>
          <div className="source-list">
            {sources.map((source, index) => (
              <a href={source.href} target="_blank" rel="noreferrer" key={source.title} data-reveal>
                <span className="source-index">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{source.title}</b><small>{source.org}</small></span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="editorial-note" data-reveal>本站是非官方、非商业的地方文化整理项目。文字为基于公开资料的编辑性转述，图片用于辅助辨识城市空间；历史范围、数据与图像出处将随资料核对持续校订。涉及开放时间、交通等动态信息，请以有关部门最新发布为准。</p>
        </section>
      </div>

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
    </main>
  );
}
