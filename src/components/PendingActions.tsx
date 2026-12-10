import { deliveriesTableData } from '../data';
import { FadeIn } from './FadeIn';

export function PendingActions() {
  const { rows } = deliveriesTableData;

  return (
    <section
      id="entregas-h1"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {deliveriesTableData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {deliveriesTableData.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-gold/20 bg-brand-black/70 text-[11px] uppercase tracking-[0.16em] text-brand-gold">
                    <th className="py-4 px-6 font-bold">Quando</th>
                    <th className="py-4 px-6 font-bold">O quê</th>
                    <th className="py-4 px-6 font-bold">Quem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/10 text-sm md:text-[15px] tabular-nums">
                  {rows.map((row) => (
                    <tr
                      key={`${row.when}-${row.who}`}
                      className="hover:bg-brand-gold/[0.04] transition-colors align-top"
                    >
                      <td className="py-4 px-6 font-heading font-bold text-brand-gold-light whitespace-nowrap">
                        {row.when}
                      </td>
                      <td className="py-4 px-6 text-brand-ivory/90 font-medium leading-relaxed">
                        {row.what}
                      </td>
                      <td className="py-4 px-6 text-brand-gold font-semibold leading-relaxed sm:whitespace-nowrap">
                        {row.who}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
