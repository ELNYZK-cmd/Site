import { Link } from 'react-router-dom';
import GospelOfDay from '../components/GospelOfDay';
import FatherQuoteCard from '../components/FatherQuoteCard';
import VerseBlock from '../components/VerseBlock';
import FatherAvatar from '../components/FatherAvatar';
import { ArticleCard } from './Articles';
import { ARTICLES } from '../data/articles';
import { FATHERS } from '../data/people';
import { useLang } from '../hooks/useLang';
import { MODULES } from '../lib/modules';
import { formatGregorian, gregorianToCoptic, COPTIC_MONTHS_AR, COPTIC_MONTHS_EN } from '../lib/calendar';
import { pickQuote, pickVerseRef, today } from '../lib/daily';

export default function Home() {
  const { lang, t, to } = useLang();
  const ar = lang === 'ar';
  const d = today();
  const c = gregorianToCoptic(d.y, d.m, d.d);
  const months = ar ? COPTIC_MONTHS_AR : COPTIC_MONTHS_EN;
  const featuredArticles = ARTICLES.slice(0, 6);

  return (
    <>
      <section className="hero hero-portal">
        <div className="container">
          <div className="hero-badge">
            {formatGregorian(d, lang)} • {c.d} {months[c.m - 1]} {c.y}
          </div>
          <span className="cross" aria-hidden="true">✠</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to={to('/bible')}>{t.fullBible}</Link>
            <Link className="btn" to={to('/readings/today')}>{t.daily}</Link>
            <Link className="btn" to={to('/articles')}>{t.allArticles}</Link>
          </div>

          <div className="portal-stats">
            <div className="stat-item">
              <strong>66</strong>
              <span>{ar ? 'سفراً باللغتين' : 'Biblical Books'}</span>
            </div>
            <div className="stat-item">
              <strong>{ARTICLES.length}+</strong>
              <span>{ar ? 'مقالة ودراسة' : 'Articles & Studies'}</span>
            </div>
            <div className="stat-item">
              <strong>{FATHERS.length}</strong>
              <span>{ar ? 'من آباء الكنيسة' : 'Church Fathers'}</span>
            </div>
            <div className="stat-item">
              <strong>365</strong>
              <span>{ar ? 'قراءة يومية' : 'Daily Readings'}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <div className="section-header">
            <h2>{t.daily}</h2>
            <Link to={to('/readings/today')} className="btn small">
              {ar ? 'كل قراءات اليوم ←' : 'All Today Readings →'}
            </Link>
          </div>

          <div className="two">
            <div className="portal-box">
              <h3>{t.verseOfDay}</h3>
              <VerseBlock verseRef={pickVerseRef(d)} />
            </div>
            <div className="portal-box">
              <h3>{t.fatherOfDay}</h3>
              <FatherQuoteCard q={pickQuote(d)} />
            </div>
          </div>

          <div className="portal-box" style={{ marginTop: '1.2rem' }}>
            <div className="section-header">
              <h3>{t.gospelTitle}</h3>
              <Link to={to('/calendar')} className="dim" style={{ fontSize: '0.9rem' }}>
                {t.calendar}
              </Link>
            </div>
            <GospelOfDay limit={1} />
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h2>{ar ? 'آباء الكنيسة ومعلموها' : 'Church Fathers & Teachers'}</h2>
            <Link to={to('/fathers')} className="btn small">
              {ar ? 'موسوعة الآباء ←' : 'All Fathers →'}
            </Link>
          </div>
          <div className="fathers-strip">
            {FATHERS.map((father) => (
              <Link key={father.slug} to={to(`/fathers#${father.slug}`)} className="father-mini-card">
                <FatherAvatar person={father} size="lg" />
                <div className="father-mini-info">
                  <strong>{ar ? father.nameAr : father.nameEn}</strong>
                  <span>{father.years} • {ar ? father.placeAr : father.placeEn}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h2>{t.latest}</h2>
            <Link to={to('/articles')} className="btn small">
              {t.allArticles} ({ARTICLES.length})
            </Link>
          </div>
          <div className="grid">
            {featuredArticles.map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </section>

        <section className="section" id="sections">
          <h2>{t.explore}</h2>
          <div className="grid portal-modules">
            {MODULES.map((m) => (
              <Link key={m.id} to={to(m.path)} className="card module-card">
                <div className="module-top">
                  <span className="num">{m.num}</span>
                  <span className="module-arrow">↗</span>
                </div>
                <h3>{ar ? m.ar : m.en}</h3>
                <p>{ar ? m.descAr : m.descEn}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>{t.reliabilityTitle}</h2>
          <ol className="stages">{t.stages.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>
      </div>
    </>
  );
}
