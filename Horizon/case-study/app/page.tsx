const screens = {
  home: "/screens/home.png",
  explore: "/screens/explore.png",
  companionList: "/screens/companion-list.png",
  companionDetail: "/screens/companion-detail.png",
  chat: "/screens/chat-detail.png",
  messages: "/screens/messages.png",
  profile: "/screens/profile.png",
  system: "/screens/design-system.png",
  campaignHome: "/screens/campaign-home.png",
  campaignCenter: "/screens/campaign-center.png",
  campaignCoins: "/screens/campaign-coins.png",
  campaignExplore: "/screens/campaign-explore.png",
  campaignTeamup: "/screens/campaign-teamup.png",
};

const flow = [
  { label: "发现灵感", note: "首页与探索页承接目的地、内容和兴趣" },
  { label: "查看计划", note: "把日期、预算、偏好和成员状态放进同一语境" },
  { label: "申请加入", note: "用发起人信息、行程安排和注意事项建立信任" },
  { label: "群聊协同", note: "围绕路线、集合点和文件推进真实出发" },
];

const strategy = [
  {
    title: "先给旅行理由",
    body: "用内容和目的地建立兴趣，再把用户自然带入结伴计划。",
  },
  {
    title: "再降低同行顾虑",
    body: "把成员、预算、行程和发起人信息前置，让决定更有依据。",
  },
  {
    title: "最后形成行动回路",
    body: "群聊承接协作，活动任务补充持续参与和回访动机。",
  },
];

const campaignCards = [
  {
    image: screens.campaignCoins,
    title: "集金币抽礼品",
    body: "用日常浏览、收藏、评论和发布任务，建立轻量的回访节奏。",
  },
  {
    image: screens.campaignExplore,
    title: "旅行探索挑战",
    body: "把内容消费与城市探索串成挑战，用徽章和奖励强化完成感。",
  },
  {
    image: screens.campaignTeamup,
    title: "旅行搭子召集令",
    body: "围绕邀请、完善计划、群聊和合照，推动结伴关系真正发生。",
  },
];

function Phone({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`phone ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
    </figure>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="案例导航">
        <a className="wordmark" href="#top" aria-label="返回案例顶部">
          Horizon<span>●</span>
        </a>
        <div className="nav-links">
          <a className="home-return" href="../../index.html">← 返回主页</a>
          <a href="#strategy">策略</a>
          <a href="#experience">体验</a>
          <a href="#campaign">运营</a>
          <a href="#reflection">复盘</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Travel social app case study</p>
          <h1>让旅行灵感<br />走到同行出发</h1>
          <p className="hero-lead">
            Horizon 将内容发现、旅行结伴、群聊协作与活动激励组织成一条完整体验。
          </p>
          <a className="primary-link" href="#strategy">查看设计思路 <span>↘</span></a>
        </div>
        <div className="hero-stage" aria-label="Horizon 核心界面展示">
          <div className="sun-shape" aria-hidden="true" />
          <Phone
            src={screens.home}
            alt="Horizon 旅游交友首页，展示杭州西湖结伴计划、热门目的地与旅行笔记"
            className="hero-phone"
            eager
          />
          <div className="hero-note">
            <strong>13</strong>
            <span>张高保真界面</span>
          </div>
        </div>
      </header>

      <section className="project-strip" aria-label="项目概览">
        <div><span>项目类型</span><strong>旅行社交 App</strong></div>
        <div><span>工作范围</span><strong>产品体验 / UI 系统 / 活动运营</strong></div>
        <div><span>核心产出</span><strong>7 张产品界面 + 5 张活动界面 + 1 套规范</strong></div>
        <div><span>视觉方向</span><strong>温暖、轻社交、旅行感</strong></div>
      </section>

      <section className="case-section opening" id="strategy">
        <div className="section-heading reveal">
          <p className="section-kicker">设计命题</p>
          <h2>旅行社交不缺内容，<br />缺的是从心动到行动的桥。</h2>
          <p>
            这个概念项目把重点放在一次真实结伴旅程上。用户先被内容吸引，再判断计划是否合适，随后申请、沟通并共同出发。
          </p>
        </div>

        <div className="problem-layout reveal">
          <div className="problem-statement">
            <span className="quote-mark">“</span>
            <p>把目的地、同伴与行程放在同一个决策场景中。</p>
          </div>
          <div className="strategy-list">
            {strategy.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="flow-section" aria-labelledby="flow-title">
        <div className="flow-copy reveal">
          <h2 id="flow-title">一条可继续推进的体验链路</h2>
          <p>每个页面都回答一个更接近出发的问题，而不是停留在内容浏览。</p>
        </div>
        <ol className="journey reveal">
          {flow.map((item) => (
            <li key={item.label}>
              <span className="journey-index" aria-hidden="true" />
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="case-section product-story" id="experience">
        <div className="section-heading reveal">
          <h2>核心体验：先找到想去的地方，再找到同行的人。</h2>
          <p>首页与探索页负责建立旅行意愿。结伴页把意愿转换成可比较、可申请的具体计划。</p>
        </div>

        <div className="screen-gallery discover-gallery reveal">
          <Phone src={screens.home} alt="Horizon 首页" className="discover-home" />
          <Phone src={screens.explore} alt="Horizon 探索页" className="discover-explore" />
          <div className="gallery-caption">
            <strong>发现层</strong>
            <p>目的地、旅行笔记与推荐计划共享同一内容语言，减少功能之间的割裂。</p>
          </div>
        </div>

        <div className="decision-block reveal">
          <div className="decision-copy">
            <span className="section-kicker">关键决策点</span>
            <h2>让“要不要加入”更容易判断。</h2>
            <p>
              列表页突出日期、地点、标签、成员与活跃度。详情页继续补充预算、交通、发起人、行程和注意事项，把信任信息放在申请之前。
            </p>
            <div className="decision-notes">
              <span>计划状态清晰</span>
              <span>成员信息可见</span>
              <span>行程结构可扫读</span>
            </div>
          </div>
          <div className="decision-screens">
            <Phone src={screens.companionList} alt="Horizon 结伴计划列表页" />
            <Phone src={screens.companionDetail} alt="Horizon 结伴计划详情页" />
          </div>
        </div>
      </section>

      <section className="coordination-section">
        <div className="coordination-stage reveal">
          <Phone src={screens.messages} alt="Horizon 消息列表页" className="message-phone" />
          <Phone src={screens.chat} alt="Horizon 杭州西湖摄影小组聊天详情页" className="chat-phone" />
        </div>
        <div className="coordination-copy reveal">
          <h2>群聊不是终点，<br />它是出发前的工作台。</h2>
          <p>
            计划卡片固定保留旅行语境。路线文件、集合地点和日期入口直接出现在对话中，让沟通围绕同一件事展开。
          </p>
          <div className="artifact-row" aria-label="群聊协作能力">
            <span>路线文件</span><span>集合地点</span><span>行程日期</span>
          </div>
        </div>
      </section>

      <section className="system-section">
        <div className="section-heading reveal">
          <p className="section-kicker">设计系统</p>
          <h2>同一种温度，覆盖内容、社交与行动。</h2>
          <p>暖白底色降低信息密度带来的压力，珊瑚橙只承担关键动作，圆角卡片保持产品的轻社交感。</p>
        </div>
        <figure className="system-board reveal">
          <img src={screens.system} alt="Horizon 设计规范，包含关键词、字体、色彩、图标、组件与核心页面" loading="lazy" />
        </figure>
        <div className="token-summary reveal">
          <article><span className="swatch primary" /><h3>珊瑚橙</h3><p>用于申请、关注和活动任务等高意图动作。</p></article>
          <article><span className="swatch warm" /><h3>暖白层级</h3><p>在长内容和密集卡片中保持柔和阅读感。</p></article>
          <article><span className="radius-sample" /><h3>圆角容器</h3><p>统一计划、消息与个人内容的视觉语法。</p></article>
        </div>
      </section>

      <section className="ecosystem-section">
        <div className="ecosystem-copy reveal">
          <h2>完整产品面，不只是一条主流程。</h2>
          <p>消息页承担关系回流，我的页面汇总旅行、结伴与内容资产，让一次出发沉淀为长期身份。</p>
        </div>
        <div className="ecosystem-grid reveal">
          <Phone src={screens.explore} alt="Horizon 探索页内容瀑布流" />
          <Phone src={screens.messages} alt="Horizon 消息页会话列表" />
          <Phone src={screens.profile} alt="Horizon 我的页面，展示旅行与笔记资产" />
        </div>
      </section>

      <section className="campaign-section" id="campaign">
        <div className="campaign-intro reveal">
          <span className="section-kicker">活动运营延展</span>
          <h2>把一次出发，变成持续参与。</h2>
          <p>活动中心不是独立频道，而是一层覆盖在核心行为上的激励系统。</p>
        </div>

        <div className="campaign-entry reveal">
          <Phone src={screens.campaignHome} alt="加入活动中心入口后的 Horizon 首页" />
          <Phone src={screens.campaignCenter} alt="Horizon 活动中心列表页" />
          <div className="campaign-entry-copy">
            <strong>入口</strong>
            <span>首页焦点位</span>
            <span>活动中心聚合</span>
            <span>进行中与即将开始分层</span>
          </div>
        </div>

        <div className="campaign-cards reveal">
          {campaignCards.map((item) => (
            <article key={item.title}>
              <Phone src={item.image} alt={`Horizon ${item.title}活动页`} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="loop-diagram reveal" aria-label="活动运营闭环">
          <div><strong>核心行为</strong><span>浏览 / 收藏 / 结伴 / 发布</span></div>
          <span className="loop-arrow" aria-hidden="true">→</span>
          <div><strong>即时反馈</strong><span>金币 / 进度 / 徽章</span></div>
          <span className="loop-arrow" aria-hidden="true">→</span>
          <div><strong>持续动机</strong><span>奖励 / 身份 / 团队纪念</span></div>
        </div>
      </section>

      <section className="reflection-section" id="reflection">
        <div className="reflection-copy reveal">
          <h2>这份案例完成了什么</h2>
          <p>
            从统一视觉系统出发，完成内容发现、结伴决策、群聊协同和活动运营四个层面的高保真设计，并让它们围绕同一条旅行主线工作。
          </p>
        </div>
        <div className="deliverables reveal">
          <div><strong>7</strong><span>张核心产品界面</span></div>
          <div><strong>5</strong><span>张活动运营界面</span></div>
          <div><strong>1</strong><span>套视觉与组件规范</span></div>
        </div>

        <div className="next-step reveal">
          <div>
            <span className="section-kicker">下一步验证</span>
            <h2>让漂亮的界面，继续接受真实行为检验。</h2>
          </div>
          <ul>
            <li><strong>任务可用性</strong><span>测试用户能否快速判断计划并完成申请</span></li>
            <li><strong>信任与安全</strong><span>补充身份验证、举报与风险提醒机制</span></li>
            <li><strong>关键漏斗</strong><span>观察详情点击、申请完成、群聊活跃与活动回访</span></li>
          </ul>
        </div>
      </section>

      <footer>
        <div>
          <span>Horizon</span>
          <strong>从旅行灵感，到同行出发。</strong>
        </div>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </main>
  );
}
