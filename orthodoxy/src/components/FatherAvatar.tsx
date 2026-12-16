import { useState } from 'react';
import type { Person } from '../data/people';
import { useLang } from '../hooks/useLang';

interface Props {
  person?: Person;
  fallbackName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function FatherAvatar({ person, fallbackName = '', size = 'md' }: Props) {
  const { lang } = useLang();
  const [imgError, setImgError] = useState(false);

  const name = person ? (lang === 'ar' ? person.nameAr : person.nameEn) : fallbackName;
  const imgSrc = person?.image || (person ? `/images/fathers/${person.slug}.jpg` : '');

  const cleanName = name.replace(/^(القديس|مار|الأنبا|St\.|Saint)\s+/i, '').trim();
  const initial = cleanName.charAt(0) || '✠';

  return (
    <span className={`father-avatar father-avatar--${size}`} aria-hidden="true">
      {imgSrc && !imgError ? (
        <img
          src={imgSrc}
          alt={name}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="father-avatar__fallback">{initial}</span>
      )}
    </span>
  );
}
