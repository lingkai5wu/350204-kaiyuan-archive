import Image from "next/image";
import { EraCompare, RouteExplorer, TopicExplorer } from "../interactive";
import { fieldNotes, lexicon, references, sources, stories, timeline } from "@/content/kaiyuan";

function TimelineSection() {
  return (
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
  );
}

function ExplorerSection() {
  return (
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
  );
}

function StoriesSection() {
  return (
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
              <a href={story.href} target="_blank" rel="noopener noreferrer">查看史志原文 <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CompareSection() {
  return (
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
  );
}

function TextureSection() {
  return (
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
        <a href={references.baijiaVillage.href} target="_blank" rel="noopener noreferrer">追溯百家村的来历 <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}

function RoutesSection() {
  return (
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
  );
}

function LexiconSection() {
  return (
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
  );
}

function TodaySection() {
  return (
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
  );
}

function SourcesSection() {
  return (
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
          <a href={source.href} target="_blank" rel="noopener noreferrer" key={source.title} data-reveal>
            <span className="source-index">{String(index + 1).padStart(2, "0")}</span>
            <span><b>{source.title}</b><small>{source.org}</small></span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      <p className="editorial-note" data-reveal>本站是非官方、非商业的地方文化整理项目。文字为基于公开资料的编辑性转述，图片用于辅助辨识城市空间；历史范围、数据与图像出处将随资料核对持续校订。涉及开放时间、交通等动态信息，请以有关部门最新发布为准。</p>
    </section>
  );
}

export function ArchiveSections() {
  return (
    <div id="content">
      <aside className="truth-note" aria-label="重要说明" data-reveal>
        <span className="truth-icon">!</span>
        <p><strong>写在前面：</strong>这里记录的是1948至2003年间的<strong>原厦门市开元区</strong>。它的历史辖域远大于今天思明区的“开元街道”；二者共享名称，却不是同一级、同一范围的行政区划。</p>
        <a href="#today">分清四个“开元”</a>
      </aside>
      <TimelineSection />
      <ExplorerSection />
      <StoriesSection />
      <CompareSection />
      <TextureSection />
      <RoutesSection />
      <LexiconSection />
      <TodaySection />
      <SourcesSection />
    </div>
  );
}
