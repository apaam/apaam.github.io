import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import Link from '@docusaurus/Link';

import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const {i18n} = useDocusaurusContext();

  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: '应用过程分析与模拟课题组',
        description: 'The homepage title'
      })}
      description={translate({
        id: 'homepage.description',
        message: 'APAAM 课题组研究颗粒材料、计算岩土力学与多尺度数值模拟。了解团队成员、研究方向、学术成果与教学活动。',
        description: 'The homepage description'
      })}
    >
      <main className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.container}>
            <img
              className={styles.terrain}
              src="/img/hero-apaam.webp"
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              width={1800}
              height={1350}
            />
            <div className={styles.heroInner}>
              <p className={styles.heroFocus}>
                <Translate id="homepage.researchFocus">
                  从微观机理到基础设施
                </Translate>
              </p>
              <h1 className={styles.heroTitle}>
                <Translate id="homepage.labName">
                  应用过程分析与模拟课题组
                </Translate>
              </h1>
              {i18n.currentLocale === 'zh' && (
                <p className={styles.heroLead} lang="en">
                  Applied Process Analysis and Modeling Group
                </p>
              )}
              <p className={styles.sectionLead}>
                <Translate id="homepage.intro">
                  颗粒的形状和排列如何影响土体变形？孔隙中的水流如何改变边坡的稳定性？APAAM 课题组从这些问题出发，研究颗粒间的相互作用，开发多尺度模拟方法，评估基础设施在不同工况下的表现。
                </Translate>
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.btnPrimary} to="/docs/research">
                  <Translate id="homepage.cta.research">了解研究方向</Translate>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link className={styles.btnGhost} to="/docs/about">
                  <Translate id="homepage.cta.about">关于我们</Translate>
                </Link>
              </div>
            </div>
          </div>
        </header>

        <section className={styles.pillars} aria-labelledby="pillars-heading">
          <div className={styles.container}>
            <h2 id="pillars-heading" className={styles.sectionTitle}>
              <Translate id="homepage.researchAreas">研究方向</Translate>
            </h2>
            <p className={styles.sectionSubtitle}>
              <Translate id="homepage.researchAreasSubtitle">
                从颗粒尺度的观测到工程可靠度分析
              </Translate>
            </p>
            <div className={styles.pillarGrid}>
              <Link to="/docs/research/machine-learning" className={styles.pillarCard}>
                <div className={styles.pillarImage}>
                  <img src="/img/research/preview/machine-learning.webp" width={800} height={450} alt="" loading="lazy" />
                </div>
                <h3 className={styles.pillarTitle}>
                  <Translate id="research.area1">颗粒材料智能表征</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="research.area1.desc">
                    从图像重建颗粒形状，生成虚拟试样，研究材料的应力与应变关系。
                  </Translate>
                </p>
              </Link>
              <Link to="/docs/research/algorithms" className={styles.pillarCard}>
                <div className={styles.pillarImage}>
                  <img src="/img/research/preview/algorithms.webp" width={800} height={450} alt="" loading="lazy" />
                </div>
                <h3 className={styles.pillarTitle}>
                  <Translate id="research.area2">异形颗粒离散元</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="research.area2.desc">
                    用符号距离场描述异形颗粒的接触，研究如何加快计算。
                  </Translate>
                </p>
              </Link>
              <Link to="/docs/research/multiphase" className={styles.pillarCard}>
                <div className={styles.pillarImage}>
                  <img src="/img/research/preview/multiphase.webp" width={800} height={450} alt="" loading="lazy" />
                </div>
                <h3 className={styles.pillarTitle}>
                  <Translate id="research.area3">多尺度流固耦合</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="research.area3.desc">
                    模拟孔隙中的流动，研究流体与颗粒相互作用引起的失稳。
                  </Translate>
                </p>
              </Link>
              <Link to="/docs/research/random-field" className={styles.pillarCard}>
                <div className={styles.pillarImage}>
                  <img src="/img/research/preview/random-field.webp" width={800} height={450} alt="" loading="lazy" />
                </div>
                <h3 className={styles.pillarTitle}>
                  <Translate id="research.area4">随机场与可靠度</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="research.area4.desc">
                    分析土体性质的空间变异，研究勘察布点如何影响可靠度评估。
                  </Translate>
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.paths} aria-labelledby="paths-heading">
          <div className={styles.container}>
            <h2 id="paths-heading" className={styles.sectionTitle}>
              <Translate id="homepage.pathsHeading">浏览站点</Translate>
            </h2>
            <div className={styles.pathFeatured}>
              <Link to="/docs/research" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2v8L4.5 18A3.5 3.5 0 0 0 7 23h10a3.5 3.5 0 0 0 2.5-5L14 10V2"/>
                    <path d="M8 2h8"/>
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.link.research">研究详情</Translate>
                </span>
              </Link>
              <Link to="/docs/publications" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                    <polyline points="14,2 14,8 20,8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <line x1="10" y1="9" x2="8" y2="9"/>
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.link.publications">学术发表</Translate>
                </span>
              </Link>
              <Link to="/docs/people" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.link.people">课题组成员</Translate>
                </span>
              </Link>
              <Link to="/docs/teaching" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.link.teaching">教学与指导</Translate>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.outro} aria-labelledby="outro-heading">
          <div className={styles.container}>
            <div className={styles.outroCard}>
              <h2 id="outro-heading" className={styles.outroTitle}>
                <Translate id="homepage.contact">学术联系</Translate>
              </h2>
              <p className={styles.outroMail}>
                <svg className={styles.contactIconSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <Link href="mailto:laizhengsh@mail.sysu.edu.cn">laizhengsh@mail.sysu.edu.cn</Link>
              </p>
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}
