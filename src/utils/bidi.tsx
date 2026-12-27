import React from 'react';

/**
 * BiDi isolation helper so English prompt chips, node names, settings (e.g. CFG 4.5, 24fps, 500T),
 * and bracketed tags never flip or scramble inside Arabic RTL sentences.
 */
export const Ltr: React.FC<{
  children: React.ReactNode;
  className?: string;
  mono?: boolean;
  style?: React.CSSProperties;
}> = ({
  children,
  className = '',
  mono = false,
  style,
}) => (
  <bdi
    dir="ltr"
    className={`ltr-pill ${mono ? 'mono' : ''} ${className}`.trim()}
    style={style}
  >
    {children}
  </bdi>
);

/**
 * Inline parser turning **bold** into <strong> and backtick segments like `CFG 4.5`
 * into isolated LTR pills inside Arabic or English lesson prose.
 */
export function renderBidiText(text: string): React.ReactNode[] {
  const boldParts = text.split(/(\*\*[^*]+\*\*)/g);
  const out: React.ReactNode[] = [];
  boldParts.forEach((bp, bi) => {
    if (bp.startsWith('**') && bp.endsWith('**') && bp.length > 4) {
      const inner = bp.slice(2, -2);
      const codeParts = inner.split(/(`[^`]+`)/g);
      out.push(
        <strong key={`b-${bi}`} style={{ fontWeight: 800, color: '#ffffff' }}>
          {codeParts.map((cp, ci) =>
            cp.startsWith('`') && cp.endsWith('`') && cp.length > 2 ? (
              <bdi key={ci} dir="ltr" className="inline-code">
                {cp.slice(1, -1)}
              </bdi>
            ) : (
              <React.Fragment key={ci}>{cp}</React.Fragment>
            )
          )}
        </strong>
      );
      return;
    }
    const codeParts = bp.split(/(`[^`]+`)/g);
    codeParts.forEach((cp, ci) => {
      if (cp.startsWith('`') && cp.endsWith('`') && cp.length > 2) {
        out.push(
          <bdi key={`c-${bi}-${ci}`} dir="ltr" className="inline-code">
            {cp.slice(1, -1)}
          </bdi>
        );
      } else if (cp) {
        out.push(<React.Fragment key={`t-${bi}-${ci}`}>{cp}</React.Fragment>);
      }
    });
  });
  return out;
}
