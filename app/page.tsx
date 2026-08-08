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
    title: "一条路，开启近代市政",
    text: "开元路于1920年始建，1924年可通人力车，1926年铺成水泥路。它是厦门第一条近代化市政马路，也是骑楼街区的重要起点。",
  },
  {
    year: "1948",
    title: "开元区设立",
    text: "1948年3月，厦门从中心区析置开元区；新中国成立后继续沿用开元区建制。",
  },
  {
    year: "“文革”时期",
    title: "短暂更名为东风区",
    text: "开元区一度改名东风区，“文化大革命”结束后恢复原名。地名的往复，折射出一段特殊时代。",
  },
  {
    year: "1983",
    title: "筼筜街道组建",
    text: "西郭生产大队改为村委会，与筼筜湖区新填地共同组建筼筜街道，城市空间继续向湖区生长。",
  },
  {
    year: "1988",
    title: "筼筜湖综合治理启程",
    text: "厦门提出“依法治湖、截污处理、清淤筑岸、搞活水体、美化环境”的系统治理方针，开启筼筜湖持续蝶变。",
  },
  {
    year: "2003",
    title: "并入思明，记忆延续",
    text: "经国务院批准，开元区与鼓浪屿区撤销，行政区域划归思明区。开元从行政区名，转化为街道、道路与城市记忆。",
  },
];

const stories = [
  {
    index: "01",
    tag: "街巷",
    title: "开元路：弯进日常的城市年轮",
    text: "从鹭江道蜿蜒至厦禾路，700多米的开元路并不笔直。骑楼下层遮阳避雨，常见“前店后坊、楼上居住”的格局；土地公祖巷、暗迷巷、南猪行巷等支巷，又把商业、手艺与民间传说层层叠入街区。",
    image: "/images/kaiyuan-road.webp",
    width: 1024,
    height: 768,
    alt: "开元路街景",
    source: "厦门史志网 ·《开元路：市政建设开先河》",
    href: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    index: "02",
    tag: "山海",
    title: "筼筜港：从渔火到城市会客厅",
    text: "筼筜原是深入厦门岛的天然古港湾。20世纪70年代筑堤后成为筼筜湖，也曾因水体交换受阻而污染。持续治理让湖湾重新成为白鹭栖息、居民漫步的公共空间，也留下厦门生态治理的代表性样本。",
    image: "/images/yundang-skyline.webp",
    width: 500,
    height: 302,
    alt: "筼筜湖与厦门城市天际线",
    source: "厦门史志网 ·《从筼筜港到筼筜湖》",
    href: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  {
    index: "03",
    tag: "文脉",
    title: "虎溪岩：月色、石刻与一段铁轨",
    text: "“虎溪夜月”是旧时厦门大八景之一。今天，从虎溪岩延伸的道路与铁路文化公园相接，山岩、摩崖石刻、寺院和旧铁轨在同一条步行线上相遇。",
    image: "/images/tiger-road.webp",
    width: 1200,
    height: 1600,
    alt: "虎溪岩路铁路文化公园段",
    source: "厦门史志网 ·《虎溪岩路：夜月能啸秋风回》",
    href: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
];

const fieldNotes = [
  ["开元区", "1948—2003年的市辖区，范围远大于今天的开元街道。"],
  ["开元街道", "现为思明区下辖街道，是当代基层行政区划。"],
  ["开元路", "厦门近代市政建设的先行道路，名称早于开元区建制。"],
  ["350204", "GB/T 2260-1999等历史行政区划代码表中对应开元区。"],
];

const lexicon = [
  {
    word: "筼筜",
    sound: "yún dāng",
    label: "湖湾旧名",
    text: "史料记录了植物、港湾形状与方言“弯东”雅化等多种地名解释。多说并存，本身就是地方记忆的层次。",
  },
  {
    word: "糜",
    sound: "be",
    label: "闽南语",
    text: "闽南语称粥为“糜”。暗迷巷旧时多见地瓜粥、芋头粥、海蛎粥摊点，巷名被解释为与稀粥读音有关。",
  },
  {
    word: "夹舨寮",
    sound: "jiā bǎn liáo",
    label: "行业地名",
    text: "“夹舨”指装夹造船的甲舨，“寮”是简易房屋或作坊；这个地名保存了曾经临海造木船的行业痕迹。",
  },
  {
    word: "路头",
    sound: "lōo-thâu",
    label: "港口用语",
    text: "厦门早期沿海浅滩搭建的简易渡口设施，本地人称“路头”，后来逐渐改称码头。",
  },
];

const sources = [
  {
    title: "厦门行政建置沿革",
    org: "中共厦门市委党史和地方志研究室",
    href: "https://xm.fjdsfzw.org.cn/2020-08-26/content_95528.html",
  },
  {
    title: "开元路：市政建设开先河",
    org: "厦门市思明区档案馆 / 思明区党史方志室",
    href: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  {
    title: "从筼筜港到筼筜湖",
    org: "厦门史志网",
    href: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  {
    title: "虎溪岩路：夜月能啸秋风回",
    org: "厦门市思明区档案馆 / 思明区党史方志室",
    href: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
  {
    title: "百家村路：和谐共建心相连",
    org: "厦门市思明区档案馆 / 思明区党史方志室",
    href: "https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html",
  },
  {
    title: "中山公园与厦门城市公共空间",
    org: "厦门史志网",
    href: "https://xm.fjdsfzw.org.cn/2020-08-13/content_95135.html",
  },
  {
    title: "厦门老地名中的“路头”",
    org: "厦门市思明区档案馆 / 思明区党史方志室",
    href: "https://xm.fjdsfzw.org.cn/2024-11-13/content_152911.html",
  },
  {
    title: "全国县及县以上行政区划代码表（GB/T 2260-1999）",
    org: "吉林省统计局转载国家标准",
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
          <p className="hero-lede">循着历史行政区代码 <strong>350204</strong>，重访一片从老城骑楼延伸到湖湾山海的厦门城市空间。</p>
          <div className="hero-actions">
            <a className="button primary" href="#explore">开始探索 <span aria-hidden="true">↓</span></a>
            <a className="button ghost" href="#compare">看筼筜今昔</a>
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
            <figcaption>骑楼下的日常 · 开元路</figcaption>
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
            <figcaption>筼筜港 · 1954</figcaption>
          </figure>
          <div className="code-stamp" aria-hidden="true">
            <span>历史代码</span>
            <b>350204</b>
            <i>XIAMEN · KAIYUAN</i>
          </div>
        </div>

        <div className="hero-stats" data-reveal>
          <div><strong>1948</strong><span>设立开元区</span></div>
          <div><strong>2003</strong><span>行政区域并入思明</span></div>
          <div><strong>350204</strong><span>历史行政区划代码</span></div>
        </div>
        <a className="scroll-cue" href="#content"><span>向下阅读</span><i aria-hidden="true" /></a>
      </section>

      <div id="content">
        <aside className="truth-note" aria-label="重要说明" data-reveal>
          <span className="truth-icon">!</span>
          <p><strong>先说清楚：</strong>本网站记录的是<strong>原厦门市开元区</strong>。它于2003年并入思明区，与今天思明区下辖的“开元街道”不是同一个范围。</p>
          <a href="#today">查看今昔对应</a>
        </aside>

        <section className="section timeline-section" id="story" aria-labelledby="story-title">
          <div className="section-heading" data-reveal>
            <div>
              <span className="kicker">01 / 城市沿革</span>
              <h2 id="story-title">一部浓缩的<br />厦门城市生长史</h2>
            </div>
            <p>区名虽已退出行政区划，但它所承载的道路、社区、湖湾与公共记忆，仍然嵌在今天的思明区。</p>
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
            <p>点击标签，在道路、巷弄、湖湾、山景和社区之间切换。每个数字都对应史志资料中的一条线索。</p>
          </div>
          <TopicExplorer />
        </section>

        <section className="section stories-section" id="places" aria-labelledby="places-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">03 / 地方故事</span>
              <h2 id="places-title">沿路，向湖，入山</h2>
            </div>
            <p>三条空间线索，把行政区史重新落回可感知的街巷、湖水与山岩。</p>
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
                  <a href={story.href} target="_blank" rel="noreferrer">阅读原始资料 <span aria-hidden="true">↗</span></a>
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
            <p>清乾隆年间水面有20多平方公里的天然港湾，在筑堤、城市建设与持续治理中，成为今天约1.7平方公里的城市湖区。</p>
          </div>
          <EraCompare />
          <div className="lake-facts">
            <article data-reveal><span>01</span><strong>港</strong><p>古时的“筼筜渔火”以百船灯火构成厦门传统景观。</p></article>
            <article data-reveal><span>02</span><strong>堤</strong><p>20世纪70年代，约1700米长的西堤使港湾转为内湖。</p></article>
            <article data-reveal><span>03</span><strong>治</strong><p>1988年形成依法、截污、清淤、活水、美化的系统治理思路。</p></article>
            <article data-reveal><span>04</span><strong>城</strong><p>湖区从生产水域转化为生态空间与城市公共客厅。</p></article>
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
            <span>百家村街巷 · 今貌</span>
          </div>
          <div className="texture-copy" data-reveal>
            <span className="kicker light">05 / 城市肌理</span>
            <h2 id="texture-title">一边是骑楼，<br />一边是树影</h2>
            <p>开元的魅力，不只来自宏大的城市史，也来自生活尺度：可遮风挡雨的骑楼廊道、依山而行的老铁轨、百家村前庭后厝的石条老屋，以及菜市场里延续至今的闽南味道。</p>
            <div className="texture-fact"><strong>1935</strong><span>百家村建成，被史志资料称为厦门最早的安置房小区。</span></div>
            <blockquote>城市不是把旧事封存起来，而是让过去继续参与今天的生活。</blockquote>
            <a href="https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html" target="_blank" rel="noreferrer">读百家村的来历 <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="section routes-section" id="routes" aria-labelledby="routes-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker light">06 / 主题路径</span>
              <h2 id="routes-title">选择一条线，<br />继续读开元</h2>
            </div>
            <p>这里的“路径”是主题阅读顺序，不替代现场导航。点击切换，看看同一片城市空间如何被不同线索重新串联。</p>
          </div>
          <RouteExplorer />
        </section>

        <section className="section lexicon-section" aria-labelledby="lexicon-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">07 / 地名小词典</span>
              <h2 id="lexicon-title">读懂名字，<br />就靠近了地方</h2>
            </div>
            <p>地名不是冷冰冰的标签。它们会保存地貌、行业、饮食、方言，甚至一个已经消失的渡口。</p>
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
            <p>理解四个相近概念，就能避免把历史开元区与今天的开元街道混为一谈。</p>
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
              <h3>把代码当作一枚时间坐标</h3>
              <p>350204 不再对应现行市辖区，却仍能帮助我们准确检索档案、统计年鉴与个人记忆。这个域名不是复原一张已经消失的地图，而是建立一扇理解厦门城市变迁的入口。</p>
            </div>
          </div>
        </section>

        <section className="section source-section" id="sources" aria-labelledby="sources-title">
          <div className="section-heading compact" data-reveal>
            <div>
              <span className="kicker">09 / 资料来源</span>
              <h2 id="sources-title">让每段历史<br />都有据可循</h2>
            </div>
            <p>页面内容以厦门党史方志、思明区档案与政府公开资料为主；图片均在图注中标示来源。</p>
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
          <p className="editorial-note" data-reveal>本站为非官方、非商业的地方文化整理项目。历史行政区范围与数据将随资料核对持续校订；涉及参观开放、交通等动态信息，请以相关部门最新发布为准。</p>
        </section>
      </div>

      <footer>
        <div>
          <span className="footer-mark">开</span>
          <p><strong>350204.xyz</strong><br />一份写给开元的城市记忆</p>
        </div>
        <div className="footer-links">
          <a href="#top">回到顶部 ↑</a>
          <span>制作于厦门 / 2026</span>
        </div>
      </footer>
    </main>
  );
}
