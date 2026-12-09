import React from 'react';

interface SectionProps {
  id: string;
  /** Rail label, e.g. "about". Doubles as the section's accessible heading. */
  label: string;
  /** Rail counter, e.g. "01". Shown as a Roman numeral. */
  index: string;
  /** Optional large opening line, set in the lead type size. */
  lead?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const ROMAN: [number, string][] = [
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

/** "01" -> "I". Falls back to the original string if it isn't a number. */
const toRoman = (value: string) => {
  let n = parseInt(value, 10);
  if (!Number.isFinite(n) || n <= 0) return value;
  let out = '';
  for (const [v, s] of ROMAN) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
};

/**
 * The page's structural unit: a sticky counter/label rail on the left and the
 * content column on the right. Sections are separated by a single hairline —
 * no cards, no shadows — which is what gives the site its editorial feel.
 */
const Section: React.FC<SectionProps> = ({ id, label, index, lead, children, className = '' }) => (
  <section id={id} className={`border-t border-rule ${className}`}>
    <div className="mx-auto max-w-page px-6 sm:px-10">
      <div className="grid gap-8 py-20 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-14 md:py-28 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <div className="md:sticky md:top-28 md:self-start" data-reveal>
          <h2 className="flex items-baseline gap-3 md:flex-col md:gap-1">
            <span className="text-[0.75rem] tracking-[0.2em] text-muted">{toRoman(index)}</span>
            <span className="smallcaps text-[1.15rem] font-medium capitalize text-ink">{label}</span>
          </h2>
        </div>

        <div className="min-w-0">
          {lead && (
            <p
              className="max-w-[38rem] text-[0.888645rem] leading-[1.5] text-ink sm:text-[0.969431rem]"
              data-reveal
            >
              {lead}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  </section>
);

export default Section;
