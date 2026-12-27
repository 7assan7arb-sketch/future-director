import React, { useState } from 'react';
import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { GLOSSARY } from '../content/glossary';
import { SOURCE_LIST } from '../content/sources';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';
import { Ltr, renderBidiText } from '../utils/bidi';

export const VaultView: React.FC = () => {
  const { lang } = useAppState();
  const [tab, setTab] = useState<'sources' | 'glossary' | 'rights'>('sources');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredGlossary = q
    ? GLOSSARY.filter(
        (g) =>
          g.term.toLowerCase().includes(q) ||
          g.arTerm.toLowerCase().includes(q) ||
          g.plain.en.toLowerCase().includes(q) ||
          g.plain.ar.toLowerCase().includes(q)
      )
    : GLOSSARY;

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      <div>
        <h1 className="section-heading">{UI.vault.title[lang]}</h1>
        <p className="sub-text">{UI.vault.subtitle[lang]}</p>
      </div>

      <div className="seg-tabs">
        <button type="button" className={`seg-tab ${tab === 'sources' ? 'active' : ''}`} onClick={() => setTab('sources')}>{UI.vault.sourcesTab[lang]}</button>
        <button type="button" className={`seg-tab ${tab === 'glossary' ? 'active' : ''}`} onClick={() => setTab('glossary')}>{UI.vault.glossaryTab[lang]}</button>
        <button type="button" className={`seg-tab ${tab === 'rights' ? 'active' : ''}`} onClick={() => setTab('rights')}>{UI.vault.rightsTab[lang]}</button>
      </div>

      {tab === 'sources' && (
        <div className="flex-col" style={{ gap: 10 }}>
          {SOURCE_LIST.map((src) => (
            <div key={src.id} className="card flex-col" style={{ gap: 8 }}>
              <div className="flex-between">
                <span className="badge emerald">
                  <ShieldCheck size={12} /> {UI.vault.verified[lang]} · <Ltr mono>{src.verifiedDate}</Ltr>
                </span>
                <span className="badge sky">{src.category}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.92rem' }}><Ltr>{src.title}</Ltr></div>
              <div style={{ fontSize: '0.73rem', color: 'var(--amber)' }}><Ltr>{src.publisher}</Ltr></div>
              <p className="sub-text" style={{ margin: 0, fontSize: '0.8rem' }}>{renderBidiText(src.summary[lang])}</p>
              <a href={src.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ marginTop: 2 }}>
                {UI.vault.openSource[lang]} <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      )}

      {tab === 'glossary' && (
        <div className="flex-col" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-dim)" style={{ position: 'absolute', top: 13, insetInlineStart: 12 }} />
            <input
              className="text-input"
              style={{ paddingInlineStart: 36 }}
              placeholder={UI.vault.searchPlaceholder[lang]}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {filteredGlossary.map((g) => (
            <div key={g.id} className="card flex-col" style={{ gap: 5 }}>
              <div className="flex-between">
                <Ltr mono style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--amber)' }}>{g.term}</Ltr>
                <span className="badge">{g.category}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{g.arTerm}</div>
              <p className="sub-text" style={{ margin: 0, fontSize: '0.82rem' }}>{g.plain[lang]}</p>
              <p style={{ margin: '2px 0 0', fontSize: '0.76rem', color: 'var(--teal)' }}>{g.analogy[lang]}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'rights' && (
        <div className="flex-col" style={{ gap: 10 }}>
          <div className="card flex-col" style={{ gap: 6 }}>
            <Ltr mono className="badge amber" style={{ alignSelf: 'flex-start' }}>MiniMax H3 License</Ltr>
            <p className="sub-text" style={{ margin: 0 }}>
              {lang === 'en'
                ? 'Royalty-free under US$20M annual revenue inside its Applicable Territory (worldwide EXCEPT the US, EU, UK, and South Korea). Review outputs/distribution carefully before releasing to excluded markets.'
                : 'مجاني دون عوائد تحت إيراد 20 مليون دولار داخل النطاق الجغرافي المسموح (العالم باستثناء أمريكا والاتحاد الأوروبي وبريطانيا وكوريا الجنوبية).'}
            </p>
          </div>
          <div className="card flex-col" style={{ gap: 6 }}>
            <Ltr mono className="badge emerald" style={{ alignSelf: 'flex-start' }}>Wan 2.2 · Apache 2.0</Ltr>
            <p className="sub-text" style={{ margin: 0 }}>
              {lang === 'en'
                ? 'Open-source Apache 2.0 — broadest worldwide commercial freedom with local offline weights (retain copyright/license notice).'
                : 'مفتوح المصدر برخصة Apache 2.0 — أوسع حرية تجارية عالمية مع أوزان محلية (مع حفظ إشعار الترخيص).'}
            </p>
          </div>
          <div className="card flex-col" style={{ gap: 6 }}>
            <Ltr mono className="badge sky" style={{ alignSelf: 'flex-start' }}>Fish Audio Drama 3</Ltr>
            <p className="sub-text" style={{ margin: 0 }}>
              {lang === 'en'
                ? 'Free commercial self-hosting under US$500K annual revenue. Commercial products must display “Built with Fish Audio”. Higgs Audio v3 is Research/Non-Commercial only.'
                : 'مجاني تجارياً للاستضافة الذاتية دون إيراد 500 ألف دولار سنوياً مع عرض عبارة "Built with Fish Audio". أما Higgs Audio v3 فللبحث وغير التجاري فقط.'}
            </p>
          </div>
          <div className="card flex-col" style={{ gap: 6 }}>
            <span className="badge coral" style={{ alignSelf: 'flex-start' }}>{lang === 'en' ? 'Voice Consent & AI Disclosure' : 'موافقة الصوت والإفصاح'}</span>
            <p className="sub-text" style={{ margin: 0 }}>
              {lang === 'en'
                ? 'Never clone real voices without explicit written permission. Label AI-generated media clearly on public platforms and avoid unauthorized likenesses.'
                : 'لا تستنسخ أي صوت حقيقي بدون إذن صريح ومكتوب، وأفصح بشفافية عن استخدام الذكاء الاصطناعي عند النشر.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
