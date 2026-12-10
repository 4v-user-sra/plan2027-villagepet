import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { q1CampaignsSchedule, scheduleFooterNote } from '../data';
import { FadeIn } from './FadeIn';

export function QuarterlySchedule() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackHeight, setTrackHeight] = useState(1400);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateHeight = () => setTrackHeight(el.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 25,
    restDelta: 0.001,
  });

  const orbY = useTransform(smoothProgress, [0, 1], [0, Math.max(0, trackHeight - 24)]);

  return (
    <section
      id="cronograma-h1"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory relative overflow-hidden border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            Plano de Campanhas Mês a Mês (Jan–Jun/2027)
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-16 md:mb-20">
            Calendário comercial por frente (Verão Sem Pulgas, Clube VIP Village, Carnaval, Dia do Gato, Páscoa Pet, Expansão das Lojas, Dia das Mães de Pet e Inverno Pet) · propostas da V4 para validar com Felipe e Rafael.
          </p>
        </FadeIn>

        {/* Left-aligned Scroll-Animated Track + Month Quadrants */}
        <div ref={trackRef} className="relative pb-6">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 md:left-6 w-[2px] -translate-x-1/2 bg-brand-gold/15"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="origin-top absolute top-0 bottom-0 left-4 md:left-6 w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand-gold via-brand-gold-light to-brand-gold"
          />
          <motion.div
            aria-hidden="true"
            style={{ y: orbY }}
            className="pointer-events-none absolute top-0 left-4 md:left-6 -translate-x-1/2 z-20 flex items-center justify-center w-6 h-6"
          >
            <span className="w-16 h-16 rounded-full bg-brand-gold/10 blur-xl absolute" />
            <span className="w-6 h-6 rounded-full bg-brand-gold/30 blur-[5px] absolute" />
            <span className="w-3.5 h-3.5 rounded-full bg-brand-gold-light border-2 border-brand-black shadow-[0_0_16px_rgba(252,226,124,0.95)] relative" />
          </motion.div>

          <div className="space-y-10 md:space-y-12 pl-11 md:pl-16">
            {q1CampaignsSchedule.map((monthBlock, idx) => {
              const gridCols =
                monthBlock.campaigns.length >= 3
                  ? 'grid-cols-1 lg:grid-cols-3'
                  : monthBlock.campaigns.length === 2
                    ? 'grid-cols-1 lg:grid-cols-2'
                    : 'grid-cols-1';

              return (
                <div key={monthBlock.month} className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute top-8 -left-7 md:-left-10 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-brand-gold border-2 border-brand-black z-10"
                  />

                  <FadeIn delay={0.04 + idx * 0.03} yOffset={22}>
                    <div
                      className={`bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-6 sm:p-8 ${
                        monthBlock.campaigns.length === 1 ? 'lg:max-w-[50%]' : ''
                      }`}
                    >
                      <div className="pb-5 mb-6 border-b border-brand-gold/20">
                        <div>
                          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-gold block mb-1.5 tabular-nums">
                            {monthBlock.index} · {monthBlock.quarterLabel}
                          </span>
                          <h3 className="text-3xl sm:text-4xl font-heading font-bold text-brand-gold-light">
                            {monthBlock.month}
                          </h3>
                        </div>
                      </div>

                      <div className={`grid gap-6 ${gridCols}`}>
                        {monthBlock.campaigns.map((camp) => (
                          <div
                            key={camp.title}
                            className="bg-brand-black/92 border border-brand-gold/20 rounded-[14px] p-6 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-brand-gold/15">
                                <h4 className="text-lg sm:text-xl font-heading font-bold text-brand-ivory">
                                  {camp.title}
                                </h4>
                                <span className="text-xs font-semibold text-brand-gold tabular-nums">
                                  {camp.period}
                                </span>
                              </div>

                              <dl className="space-y-3 text-sm">
                                {camp.fields.map((field) => (
                                  <div
                                    key={field.label}
                                    className={field.highlight ? 'pt-2 border-t border-brand-gold/10' : ''}
                                  >
                                    <dt
                                      className={`text-[11px] font-bold uppercase tracking-wider ${
                                        field.highlight ? 'text-brand-gold' : 'text-brand-gold/80'
                                      }`}
                                    >
                                      {field.label}
                                    </dt>
                                    <dd
                                      className={`leading-relaxed tabular-nums ${
                                        field.highlight
                                          ? 'text-brand-gold-light font-medium'
                                          : 'text-brand-ivory/85'
                                      }`}
                                    >
                                      {field.value}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </div>


      </div>
    </section>
  );
}
