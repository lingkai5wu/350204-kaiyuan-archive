export type Source = {
  title: string;
  org: string;
  href: string;
};

export const references = {
  history: {
    title: "建置沿革",
    org: "中共厦门市委党史和地方志研究室 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-26/content_95528.html",
  },
  kaiyuanRoad: {
    title: "思明老街｜开元路：市政建设开先河",
    org: "思明区档案馆 / 思明区党史方志室 · 2024",
    href: "https://xm.fjdsfzw.org.cn/2024-11-20/content_152918.html",
  },
  yundang: {
    title: "从筼筜港到筼筜湖：传承历史文脉 融入现代生活",
    org: "厦门史志网 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-11/content_95103.html",
  },
  tigerRoad: {
    title: "思明老街｜虎溪岩路：夜月能啸秋风回",
    org: "思明区档案馆 / 思明区党史方志室 · 2025",
    href: "https://xm.fjdsfzw.org.cn/2025-05-27/content_158993.html",
  },
  baijiaVillage: {
    title: "思明老街｜百家村路：和谐共建心相连",
    org: "思明区档案馆 / 思明区党史方志室 · 2026",
    href: "https://xm.fjdsfzw.org.cn/2026-01-05/content_172453.html",
  },
  parkDistrict: {
    title: "老厦门趴趴走之公园片区",
    org: "厦门史志网 · 2020",
    href: "https://xm.fjdsfzw.org.cn/2020-08-13/content_95135.html",
  },
  lujiangRoad: {
    title: "思明老街｜鹭江道：遥想当年旧码头",
    org: "思明区档案馆 / 思明区党史方志室 · 2024",
    href: "https://xm.fjdsfzw.org.cn/2024-11-13/content_152911.html",
  },
  districtCode: {
    title: "全国县及县以上行政区划代码表（GB/T 2260-1999）",
    org: "吉林省统计局转载 · GB/T 2260—1999",
    href: "https://tjj.jl.gov.cn/tjsj/tjbz/200805/t20080520_5118059.html",
  },
} as const satisfies Record<string, Source>;

export const sources = Object.values(references);

export const navItems = [
  ["沿革", "#story"],
  ["关键词", "#explore"],
  ["地方", "#places"],
  ["今昔", "#compare"],
  ["路径", "#routes"],
  ["资料", "#sources"],
] as const;

export const timeline = [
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
] as const;

export const stories = [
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
    href: references.kaiyuanRoad.href,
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
    href: references.yundang.href,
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
    href: references.tigerRoad.href,
  },
] as const;

export const fieldNotes = [
  ["开元区", "1948年3月设立、2003年撤销的厦门市辖区，历史范围远大于今天的开元街道。"],
  ["开元街道", "现为思明区下辖街道之一，与原开元区并非同一级、同一范围的行政区划。"],
  ["开元路", "1920年始建的近代市政道路，名称早于开元区建制，也成为“开元”地名延续的重要载体。"],
  ["350204", "GB/T 2260—1999所列原开元区六位代码，今天主要作为档案和历史数据的检索线索。"],
] as const;

export const lexicon = [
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
] as const;

export const topics = [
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
    source: references.kaiyuanRoad.href,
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
    source: references.kaiyuanRoad.href,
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
    source: references.yundang.href,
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
    source: references.tigerRoad.href,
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
    source: references.baijiaVillage.href,
  },
] as const;

export const routes = [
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
] as const;
