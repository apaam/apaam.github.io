import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useCopy} from './Community';
import './sections.css';

type Pair = [string, string];
type Section = {
  label: Pair;
  image: string;
  links: [string, string, string][];
};

const desk = 'community/desk.webp';
const group = 'apaam-table.webp';
const landscape = 'hero-apaam.webp';

// Short labels for the section navigation. Article titles retain their full names.
const sections: Record<string, Section> = {
  people: {
    label: ['成员', 'People'], image: group,
    links: [
      ['', '成员概览', 'Overview'],
      ['current', '在读学生', 'Students'],
      ['alumni', '毕业生', 'Alumni'],
    ],
  },
  research: {
    label: ['研究', 'Research'], image: landscape,
    links: [
      ['', '研究概述', 'Overview'],
      ['machine-learning', '颗粒表征', 'Grain shapes'],
      ['algorithms', '离散元方法', 'Discrete elements'],
      ['multiphase', '流固耦合', 'Fluid coupling'],
      ['random-field', '随机场', 'Random fields'],
      ['projects', '科研项目', 'Projects'],
    ],
  },
  teaching: {
    label: ['学习', 'Learning'], image: desk,
    links: [
      ['', '学习与实践', 'Overview'],
      ['courses', '课程', 'Courses'],
      ['innovation', '大创项目', 'Student projects'],
      ['competitions', '团队竞赛', 'Competitions'],
    ],
  },
  publications: {
    label: ['成果', 'Publications'], image: desk,
    links: [
      ['', '全部成果', 'Overview'],
      ['papers', '期刊论文', 'Papers'],
      ['conferences', '学术会议', 'Conferences'],
      ['software', '软件著作权', 'Software'],
      ['patents', '专利', 'Patents'],
      ['books', '专著与标准', 'Books & standards'],
      ['awards', '奖项', 'Awards'],
    ],
  },
  about: {label: ['关于', 'About'], image: group, links: []},
  resources: {label: ['资源', 'Resources'], image: desk, links: []},
  blog: {label: ['小组生活', 'Group life'], image: group, links: []},
};

export default function SectionHeader({id, title, intro}: {
  id: string;
  title: string;
  intro?: ReactNode;
}) {
  const t = useCopy();
  const [area, page, subpage] = id.split('/');
  const section = sections[area];
  if (!section) return <h1>{title}</h1>;
  const overview = page === 'index';
  const detail = subpage && subpage !== 'index';
  const showLinks = section.links.length > 0 && !(overview && area === 'publications');
  const parent = section.links.find(([slug]) => slug === page);
  const category = detail && parent ? t(parent[1], parent[2]) : t(...section.label);
  const parentPath = area === 'blog' ? '/life' : '/docs/' + area + (detail ? '/' + page : '');

  return (
    <>
      <header className={'section-cover' + (overview ? '' : ' section-detail')}>
        <div className="section-inner">
          <div>
            <div className="section-label">
              {overview ? 'APAAM' : <Link to={parentPath}>← {category}</Link>}
            </div>
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
          </div>
          <img className={'cover-art cover-' + area} src={'/img/' + section.image} alt=""/>
        </div>
      </header>
      {showLinks && (
        <nav className="section-tabs" aria-label={t(...section.label)}>
          {section.links.map(([slug, zh, en]) => (
            <Link key={slug} to={'/docs/' + area + '/' + slug}
              aria-current={page === (slug || 'index') ? (detail ? 'location' : 'page') : undefined}>
              {t(zh, en)}
            </Link>
          ))}
          {area === 'teaching' && <Link to="/docs/resources">{t('学习资源', 'Resources')}</Link>}
          {area === 'people' && <Link to="/life">{t('小组生活', 'Group life')}</Link>}
        </nav>
      )}
    </>
  );
}
