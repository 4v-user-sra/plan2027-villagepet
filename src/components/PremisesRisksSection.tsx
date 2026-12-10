import { premisesAndRisksData } from '../data';
import { FadeIn } from './FadeIn';
import { ShieldAlert } from 'lucide-react';

export function PremisesRisksSection() {
  const { clientSide, agencySide } = premisesAndRisksData;

  return (
    <section
      id="premissas-riscos"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {premisesAndRisksData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {premisesAndRisksData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <FadeIn
            delay={0.06}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
              <ShieldAlert className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Responsabilidades &amp; Operação</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-5">
              {clientSide.title}
            </h3>
            <ul className="space-y-3.5 text-sm md:text-[15px] text-brand-ivory/85 leading-relaxed">
              {clientSide.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="text-brand-gold font-bold shrink-0">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
              <ShieldAlert className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Compromissos &amp; Governança</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-5">
              {agencySide.title}
            </h3>
            <ul className="space-y-3.5 text-sm md:text-[15px] text-brand-ivory/85 leading-relaxed">
              {agencySide.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="text-brand-gold font-bold shrink-0">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
