import {useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import s from './Community.module.css';

type Pair = [string, string];
export function useCopy() {
  const {i18n} = useDocusaurusContext();
  return (zh: string, en: string) => i18n.currentLocale === 'zh' ? zh : en;
}

const marks = {
  pile: 'M14 4v16m5-16v16M4 11q3 3 7 0m11 0q3 3 7 0M3 22q4-4 8 0t10 0t8 0M5 27h22',
  sand: 'M4 24l6-10 6 8 5-12 7 14zM4 27h24M11 8a3 3 0 1 0-6 0 3 3 0 1 0 6 0z',
  rain: 'M12 4C9 9 5 13 5 17a7 7 0 0 0 14 0c0-4-4-8-7-13zM9 17q0 3 3 3m10 1 4-9m-6 15h6m-21 0h9',
  flow: 'M4 16q6-5 12 0t12 0M4 23q6-5 12 0t12 0M17 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM23 11h.5M12 27h.5',
  wind: 'M15 16l-1 12h4l-1-12m2-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM16 10V2m-3 13-8 5m14-5 8 5M5 28h22',
  sea: 'M4 17q3 3 6 0t6 0t6 0t6 0M4 24q3 3 6 0t6 0t6 0t6 0M9 12a7 7 0 0 1 14 0M16 2V1M6 7 4 6m22 1 2-1',
  tunnel: 'M3 26v-9a13 13 0 0 1 26 0v9H3zm5 0v-9a8 8 0 0 1 16 0v9M16 4v5M7 8l3 3m15-3-3 3M14 26l1-6m3 6-1-6',
  travel: 'M3 13 29 4l-8 24-7-10-11-5zm11 5L29 4M8 22l-4 4m8-1-3 4',
  crowd: 'M8 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM15 8a2 2 0 1 0-4 0 2 2 0 1 0 4 0zM22 8a2 2 0 1 0-4 0 2 2 0 1 0 4 0zM13 13l3 4 3-4M16 17v7m-5 3h10',
  chip: 'M11 11h10v10H11zM16 11V6m0 20v-5M11 16H6m20 0h-5M13 26h6',
  slope: 'M3 27h26V22L14 9H3zM20 8a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0zM27 14a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM7 14v8m5-5v5',
};

const people: {name: Pair; field: Pair; icon: keyof typeof marks; href: string}[] = [
  {name: ['赖正首','Zhengshou Lai'], field: ['计算力学与颗粒材料','Computational mechanics'], icon: 'sand', href: '#lai'},
  {name: ['陈建营','Jianying Chen'], field: ['海洋桩基冲刷','Scour around offshore piles'], icon: 'pile', href: 'current/#chen'},
  {name: ['刘明靖','Mingjing Liu'], field: ['固液气三相流','Three-phase flow'], icon: 'flow', href: 'current/#liu-m'},
  {name: ['林科晓','Kexiao Lin'], field: ['路面湿滑识别与预警','Slippery road detection'], icon: 'rain', href: 'current/#lin'},
  {name: ['刘晔','Ye Liu'], field: ['隧道工程与大模型','AI for tunnel engineering'], icon: 'tunnel', href: 'current/#liu-y'},
  {name: ['赛尔吉德','Saierjide'], field: ['海洋岩土工程','Marine geotechnics'], icon: 'sea', href: 'current/#saierjide'},
  {name: ['李旭东','Xudong Li'], field: ['数值模拟','Numerical modelling'], icon: 'slope', href: 'current/#li-xd'},
  {name: ['龚达宣','Daxuan Gong'], field: ['地下空间疏散仿真','Underground evacuation simulation'], icon: 'crowd', href: 'current/#gong'},
  {name: ['卢昱州','Yuzhou Lu'], field: ['海上风机结构分析项目','Offshore turbine project'], icon: 'wind', href: 'current/#lu'},
  {name: ['陆雯','Wen Lu'], field: ['GeoSim Agent 智能体','GeoSim Agent'], icon: 'chip', href: 'current/#lu-wen'},
];

export function People() {
  const t = useCopy();
  const group = [...people, {
    name: ['毕业生','Alumni'] as Pair, field: ['论文与近况','Theses and next steps'] as Pair,
    icon: 'travel' as const, href: 'alumni',
  }];
  return (
    <div className={s.people}>
      {group.map(person => (
        <Link key={person.icon} to={'/docs/people/' + person.href} className={s.person}>
          <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">
            <path d={marks[person.icon]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>
          <span><strong>{t(...person.name)}</strong><small>{t(...person.field)}</small></span>
        </Link>
      ))}
    </div>
  );
}

const categories = {
  together: ['毕业', 'Graduation'],
  making: ['项目实践', 'Projects'],
  sharing: ['交流活动', 'Conversations'],
} satisfies Record<string, Pair>;

type Story = {
  slug: string;
  title: Pair;
  text: Pair;
  date: string;
  topic: keyof typeof categories;
  image: string;
};

// Curated introductions to published posts. A date is the post month
// (YYYY.MM). The homepage shows the three newest stories automatically;
// the full list with topic filters lives on /life.
const journal: Story[] = [
  {
    slug: 'gongdaxuan-inno-evacuation-platform', date: '2026.12', topic: 'making',
    title: ['达宣的大创结题了', 'A platform for evacuation drills'],
    text: ['龚达宣搭了一个地下空间疏散仿真平台原型：Java 控制台、Unity 渲染、Python 求解，还留了一个 MCP 接口给 AI 智能体。','Daxuan Gong built an evacuation simulation prototype: a Java console, Unity rendering, Python solving — plus an MCP interface for AI agents.'],
    image: 'innovation/2026-underground-evacuation.webp',
  },
  {
    slug: 'agent-develop-competition', date: '2026.12', topic: 'sharing',
    title: ['把科研里的难题带上答辩台', 'From a research question to a demo'],
    text: ['李旭东、陆雯和宋佳乐把文献研读、岩土建模中的问题带到比赛现场，展示他们一起做的 GeoSim Agent。','Xudong Li, Wen Lu and Jiale Song presented GeoSim Agent, their experiment in using AI to help with literature reviews and geotechnical modelling.'],
    image: 'blog/2026-agent-competition-defense.jpg',
  },
  {
    slug: 'congratulations-2026-graduates', date: '2026.06', topic: 'together',
    title: ['祝贺 2026 届同学毕业', 'Congratulations to the class of 2026'],
    text: ['叶浩泳、郭子琦和张皓钦完成了各自的论文，研究砾石防砂、软黏土和柔性纤维绕流。祝三位毕业快乐！','Haoyong Ye, Ziqi Guo and Haoqin Zhang completed their theses on gravel filters, soft clay and flow around flexible fibers.'],
    image: 'community/farewell.svg',
  },
  {
    slug: 'structural-design-competition-first-prize', date: '2026.04', topic: 'making',
    title: ['一辆只有 121.4 克的竹车', 'A bamboo cart weighing 121.4 g'],
    text: ['何俊秀、蒋奕涵和龚达宣用竹片搭了一辆小车。装上玻璃颗粒后，它还得爬坡、转弯、过减速带。','Three students built a cart from strips of bamboo. Loaded with glass beads, it had to tackle slopes, bends and speed bumps.'],
    image: 'blog/2026-structural-design-weighing.jpg',
  },
  {
    slug: 'jiaoling-high-school-outreach', date: '2026.04', topic: 'sharing',
    title: ['在蕉岭中学，聊聊怎么选专业', 'Choosing a subject to study'],
    text: ['智能建造学什么？学土木工程以后能做什么？这是蕉岭中学同学们在交流中关心的问题。','At Jiaoling High School, a conversation about smart construction grew into a discussion of degrees and the paths they might open.'],
    image: 'community/classroom.svg',
  },
  {
    slug: 'sam-cae-competition-excellence-award', date: '2026.04', topic: 'making',
    title: ['用两套软件分析同一台风机', 'One turbine, two ways to model it'],
    text: ['卢昱州、刘明靖和陈建营组队，用两套软件计算同一台海上风机的变形与振动，再把结果放在一起比较。','Yuzhou Lu, Mingjing Liu and Jianying Chen compared how two programs predicted the deformation and vibration of the same offshore turbine.'],
    image: 'blog/2026-sam-cae-geometry.webp',
  },
  {
    slug: 'digital-pool-competition-second-prize', date: '2025.09', topic: 'making',
    title: ['在电脑里搭一座水池', 'Building a digital test tank'],
    text: ['刘明靖、张皓钦和张骉组成了一支数值模拟小队。他们模拟了船舶航行时，周围水流与颗粒的运动。','What happens to water and particles as a ship passes? Three teammates set out to model the flow in a virtual tank.'],
    image: 'blog/2025-digital-pool-simulation.jpg',
  },
];

export function Journal({featured = false}: {featured?: boolean}) {
  const t = useCopy();
  const [topic,setTopic] = useState<Story['topic'] | 'all'>('all');
  const stories = featured
    ? [...journal].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
    : journal.filter(item => topic === 'all' || topic === item.topic);
  const options = ['all', ...Object.keys(categories)] as (Story['topic'] | 'all')[];
  return <>
    {!featured && (
      <div className={s.filters} role="group" aria-label={t('选择动态主题','Filter stories')}>
        {options.map(option => (
          <button key={option} type="button" aria-pressed={topic === option} onClick={() => setTopic(option)}>
            {option === 'all' ? t('全部','All') : t(...categories[option])}
          </button>
        ))}
      </div>
    )}
    <div className={s.stories} aria-live="polite">
      {stories.map(story => (
        <Link key={story.slug} to={'/blog/' + story.slug} className={s.story}>
          <div className={s.frame}>
            <img src={'/img/' + story.image} alt="" loading="lazy" width="640" height="360"/>
          </div>
          <div className={s.meta}>{t(...categories[story.topic])}<span>{story.date}</span></div>
          <h3>{t(...story.title)}</h3>
          <p>{t(...story.text)}</p>
        </Link>
      ))}
    </div>
  </>;
}
