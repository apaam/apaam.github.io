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
  const intro = translate({id:'homepage.intro',message:'我们研究砂粒和水怎样相互作用，又怎样改变土体的力学性质。在这里，每个人都可以追着自己的问题往下走。遇到一张难懂的图，或是一次意外的实验结果，就坐下来一起琢磨。'});
  const study = [
    ['engineering-drawing', 'courses', t('随堂学一学', 'Find a course'), t('从工程制图、线性代数，到计算力学。','Start with drawing or linear algebra and work towards computational mechanics.')],
    ['discrete-media-methods', 'innovation', t('试着做个小课题','Start a project'), t('看看同学们怎样研究一粒珊瑚砂在水里受到的阻力。','See how students studied the drag on a single grain of coral sand.')],
    ['advanced-computational-mechanics', 'competitions', t('找伙伴一起参赛','Build as a team'), t('用竹片造车，在电脑里造水池，看看往届同学的作品。','Explore past teams’ bamboo carts, digital test tanks and more.')],
  ];

  return (
    <Layout title={name} description={translate({id:'homepage.description',message:'认识 APAAM 的研究伙伴，了解我们如何研究颗粒与土体，一起学习、做项目，记录相聚与毕业。'})}>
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
                <Link className={s.button} to="/docs/people">{t('认识大家','Meet the group')} <span aria-hidden="true">→</span></Link>
                <Link className={s.more} to="/life">{t('小组生活','Life at APAAM')}</Link>
              </div>
            </div>
            <img className={s.art} src="/img/apaam-table.webp" width="1320" height="880" fetchPriority="high"
              alt={t('插画：阳光下，几位伙伴围在桌边讨论手里的模型。','Illustration of researchers discussing a model around a sunlit table.')}/>
          </div>
        </header>
        <section className={s.wrap}>
          <div className={s.heading}>
            <h2>{t('在一起的日子','Moments together')}</h2>
            <Link to="/life">{t('更多小组手记','More stories')} →</Link>
          </div>
          <Journal featured/>
        </section>
        <section className={s.wash}>
          <div className={s.wrap}>
            <div className={s.heading}>
              <h2>{t('大家在研究什么？','What are we working on?')}</h2>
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
              <h2>{t('一起学点什么','Learn together')}</h2>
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
              <h2>{t('有个问题想一起琢磨？','What are you curious about?')}</h2>
              <p>{t('一个观察、一段没跑通的代码，或者一个还没想好的选题，都可以是来信的开头。','An observation, a piece of code that won’t run, or the beginnings of a project all make good first lines for an email.')}</p>
            </div>
            <Link className={s.button} to="/docs/about#hello">{t('加入与交流','Get in touch')} →</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
