import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {Journal, People, useCopy} from '../components/Community';
import s from './index.module.css';

const areas = ['machine-learning', 'algorithms', 'multiphase', 'random-field'];

export default function Home(): ReactNode {
  const t = useCopy();
  const name = translate({id:'homepage.labName',message:'应用过程分析与模拟课题组'});
  const intro = translate({id:'homepage.intro',message:'变形、流动、破坏——自然界与工程系统中许多过程难以直接观测。我们用理论分析、数值模拟与数据方法揭示其机理、预测其演化，为科学与工程问题提供定量的答案。'});
  const study = [
    ['engineering-drawing', 'courses', t('课程资料', 'Courses'), t('工程制图、线性代数与计算力学的课程内容和学习目标。','Start with drawing or linear algebra and work towards computational mechanics.')],
    ['discrete-media-methods', 'innovation', t('本科生科研','Student research'), t('从珊瑚砂的沉降实验到地下空间的疏散模拟。','See how students studied the drag on a single grain of coral sand.')],
    ['advanced-computational-mechanics', 'competitions', t('团队竞赛','Team competitions'), t('学生团队的竹车模型、船舶仿真和风机结构分析。','Explore past teams’ bamboo carts, digital test tanks and more.')],
  ];

  return (
    <Layout title={name} description={translate({id:'homepage.description',message:'应用过程分析与模拟（APAAM）课题组：用理论分析、数值模拟与数据方法研究物质与系统的演化过程，以及课题组成员、课程与学生项目。'})}>
      <main className={s.main}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <div className={s.welcome}>
              <p className={s.kicker}>{name}</p>
              <h1>{t('欢迎来到 ','Welcome to ')}<span>APAAM
                <svg viewBox="0 0 240 18" aria-hidden="true" fill="none">
                  <path d="M3 13Q94-4 236 8M38 15Q117 6 204 12" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
                </svg>
              </span></h1>
              <p className={s.intro}>{intro}</p>
              <div className={s.actions}>
                <Link className={s.button} to="/docs/people">{t('认识成员','Meet the group')} <span aria-hidden="true">→</span></Link>
                <Link className={s.more} to="/life">{t('小组生活','Life at APAAM')}</Link>
              </div>
            </div>
            <img className={s.art} src="/img/apaam-table.webp" width="1320" height="880" fetchPriority="high"
              alt={t('插画：阳光下，几位研究者围在桌边讨论手里的模型。','Illustration of researchers discussing a model around a sunlit table.')}/>
          </div>
        </header>
        <section className={s.wrap}>
          <div className={s.heading}>
            <h2>{t('课题组动态','Group highlights')}</h2>
            <Link to="/life">{t('更多动态','More stories')} →</Link>
          </div>
          <Journal featured/>
        </section>
        <section className={s.wash}>
          <div className={s.wrap}>
            <div className={s.heading}>
              <h2>{t('成员与研究方向','People and interests')}</h2>
              <Link to="/docs/people">{t('成员介绍','Meet everyone')} →</Link>
            </div>
            <People/>
          </div>
        </section>
        <section className={s.wrap}>
          <div className={s.heading}>
            <h2>{t('从一粒砂到一片海床','From a grain of sand to the seabed')}</h2>
            <Link to="/docs/research">{t('研究方向','Research')} →</Link>
          </div>
          <div className={s.research}>
            {areas.map((slug,i) => (
              <Link to={'/docs/research/'+slug} key={slug}>
                <img src={'/img/research/preview/'+slug+'.webp'} width="800" height="450" alt="" loading="lazy"/>
                <h3>{translate({id:'research.area'+(i+1)})}</h3>
                <p>{translate({id:'research.area'+(i+1)+'.desc'})}</p>
              </Link>
            ))}
          </div>
          <nav className={s.references} aria-label={t('研究资料','Research resources')}>
            <Link to="/docs/publications/papers">{t('期刊论文','Papers')} →</Link>
            <Link to="/docs/research/projects">{t('科研项目','Projects')} →</Link>
            <Link to="/docs/publications">{t('全部成果','All publications')} →</Link>
          </nav>
        </section>
        <section className={s.learning}>
          <div className={s.wrap}>
            <div className={s.heading}>
              <h2>{t('课程与学生项目','Courses and student projects')}</h2>
              <Link to="/docs/teaching">{t('学习与实践','Learning')} →</Link>
            </div>
            <div className={s.study}>
              {study.map(([icon,path,title,body]) => (
                <Link key={path} to={'/docs/teaching/'+path}>
                  <img src={'/img/courses/'+icon+'.svg'} width="34" height="34" alt=""/>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className={s.wrap}>
          <div className={s.invite}>
            <div>
              <h2>{t('加入与合作','Join or collaborate')}</h2>
              <p>{t('欢迎就科研训练、毕业设计或合作研究与我们联系。来信可以从你感兴趣的问题谈起。','Interested in a student project, thesis or research collaboration? Tell us about the question you’d like to explore.')}</p>
            </div>
            <Link className={s.button} to="/docs/about#hello">{t('联系我们','Get in touch')} →</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
