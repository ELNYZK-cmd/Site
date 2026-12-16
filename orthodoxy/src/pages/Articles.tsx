import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Comments from '../components/Comments';
import VerseBlock from '../components/VerseBlock';
import { ARTICLES, articleBySlug, type Article } from '../data/articles';
import { useLang } from '../hooks/useLang';
import { MODULES, findModule } from '../lib/modules';
import { NotFound } from './Misc';

export function ArticleCard({ a }: { a: Article }) {
  const { lang, t, to } = useLang();
  return (
    <Link to={to(`/articles/${a.slug}`)} className="card">
      <span className="num">{lang === 'ar' ? findModule(a.module)?.ar : findModule(a.module)?.en}</span>
      <h3>{lang === 'ar' ? a.titleAr : a.titleEn}</h3>
      <p>{lang === 'ar' ? a.summaryAr : a.summaryEn}</p>
      <span className="pill" style={{ marginTop: '0.6rem' }}>{t.readMore}</span>
    </Link>
  );
}

export function ArticlesIndex() {
  const { lang, t } = useLang();
  const ar = lang === 'ar';
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [query, setQuery] = useState('');

  const availableModules = useMemo(() => {
    const ids = new Set(ARTICLES.map((a) => a.module));
    return MODULES.filter((m) => ids.has(m.id));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (selectedModule !== 'all' && a.module !== selectedModule) return false;
      if (!q) return true;
      return (
        a.titleAr.toLowerCase().includes(q) ||
        a.titleEn.toLowerCase().includes(q) ||
        a.summaryAr.toLowerCase().includes(q) ||
        a.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [selectedModule, query]);

  return (
    <div className="container">
      <div className="page-head">
        <h1>
          {t.allArticles}{' '}
          <span className="pill" style={{ verticalAlign: 'middle' }}>{filtered.length}</span>
        </h1>
        <p className="dim">
          {ar
            ? 'موسوعة شاملة في التاريخ الكنسي، أقوال الآباء، العقيدة، الليتورجيا، والروحانيات الأرثوذكسية.'
            : 'A comprehensive library covering Church history, Patristics, theology, liturgy, and Orthodox spirituality.'}
        </p>
      </div>

      <div className="row" style={{ marginBottom: '1rem' }}>
        <input
          type="search"
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ar ? 'ابحث في عناوين ومواضيع المقالات...' : 'Search articles by title or topic...'}
        />
      </div>

      <div className="chips" style={{ marginBottom: '1.5rem' }}>
        <button
          type="button"
          className={`btn ${selectedModule === 'all' ? 'btn-primary' : ''}`}
          onClick={() => setSelectedModule('all')}
        >
          {ar ? `الكل (${ARTICLES.length})` : `All (${ARTICLES.length})`}
        </button>
        {availableModules.map((m) => {
          const count = ARTICLES.filter((a) => a.module === m.id).length;
          return (
            <button
              key={m.id}
              type="button"
              className={`btn ${selectedModule === m.id ? 'btn-primary' : ''}`}
              onClick={() => setSelectedModule(m.id)}
            >
              {ar ? m.ar : m.en} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid">
        {filtered.map((a) => <ArticleCard key={a.slug} a={a} />)}
      </div>
    </div>
  );
}

export function ArticlePage() {
  const { slug = '' } = useParams();
  const { lang, t, to } = useLang();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const mod = findModule(a.module) ?? MODULES[0];
  const ar = lang === 'ar';

  const related = ARTICLES.filter((item) => item.module === a.module && item.slug !== a.slug).slice(0, 3);

  return (
    <article className="container prose">
      <div className="page-head">
        <p className="dim"><Link to={to(mod.path)}>{ar ? mod.ar : mod.en}</Link></p>
        <h1>{ar ? a.titleAr : a.titleEn}</h1>
        <span className="pill">{a.status === 'imported' ? t.statusImported : t.statusDraft}</span>
        {a.subtitle && <p className="dim" lang="ar" dir="rtl">{a.subtitle}</p>}
        {!ar && <p className="note">The article body is currently available in Arabic only; an English translation is pending.</p>}
      </div>
      {a.html && <div className="legacy" lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: a.html }} />}
      {a.body.map((b, i) => {
        if (b.t === 'h') return <h2 key={i}>{b.text}</h2>;
        if (b.t === 'p') return <p key={i} lang="ar" dir="rtl">{b.text}</p>;
        if (b.t === 'ul') return <ul key={i} lang="ar" dir="rtl">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
        return <VerseBlock key={i} verseRef={b.ref} />;
      })}
      {a.refs.length > 0 && <section className="section">
        <h2>{t.references}</h2>
        <ul>
          {a.refs.map((r) => (
            <li key={r.text}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.text}</a> : r.text}</li>
          ))}
        </ul>
      </section>}

      {related.length > 0 && (
        <section className="section">
          <h2>{ar ? 'مقالات ذات صلة' : 'Related Articles'}</h2>
          <div className="grid">
            {related.map((r) => <ArticleCard key={r.slug} a={r} />)}
          </div>
        </section>
      )}

      <Comments slug={a.slug} />
    </article>
  );
}
