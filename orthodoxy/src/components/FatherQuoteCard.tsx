import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { WRITINGS_REPO, type FatherQuote } from '../data/quotes';
import { FATHERS } from '../data/people';
import SpeakButton from './SpeakButton';
import FatherAvatar from './FatherAvatar';

export default function FatherQuoteCard({ q }: { q: FatherQuote }) {
  const { lang, t, to } = useLang();
  const father = FATHERS.find((f) => f.slug === q.author) ?? FATHERS.find((f) => q.author.startsWith(f.slug));
  const name = father ? (lang === 'ar' ? father.nameAr : father.nameEn) : q.author;
  const work = lang === 'ar' ? q.workAr : q.workEn;
  const loc = lang === 'ar' ? q.locAr : q.locEn;
  const text = lang === 'ar' ? q.ar : q.en;
  const href = `${WRITINGS_REPO}/blob/master/${q.sourcePath.split('/').map(encodeURIComponent).join('/')}`;

  return (
    <blockquote className="verse father">
      <p lang={lang}>{text}</p>
      <footer className="father-footer">
        <div className="father-author-row">
          <FatherAvatar person={father} fallbackName={name} size="md" />
          <div>
            {father ? (
              <Link to={to(`/fathers#${father.slug}`)} className="father-name-link">
                <strong>{name}</strong>
              </Link>
            ) : (
              <strong>{name}</strong>
            )}
            <div className="dim" style={{ fontSize: '0.88rem' }}>
              {work}، {loc}
            </div>
          </div>
        </div>

        <div className="dim" style={{ marginTop: '0.4rem' }}>
          {t.edition}: {q.edition} ·{' '}
          <a href={href} target="_blank" rel="noopener noreferrer">
            {t.sourceText}
          </a>
        </div>
        {lang === 'ar' && <div className="note">{t.translationDraft}</div>}
        <SpeakButton text={text} lang={lang} />
      </footer>
    </blockquote>
  );
}
