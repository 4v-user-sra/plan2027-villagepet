import { useState } from 'react';
import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { PawPrint, MapPin, BarChart3 } from 'lucide-react';

export function WinsSection() {
  const { creatives, managerScreenshot, googleHighlight } = winsSectionData;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 3 winning Meta creatives with attached ad previews */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {creatives.map((item, idx) => {
            const hasFailed = failedImages[item.id] === true;
            return (
              <FadeIn
                key={item.id}
                delay={0.05 + idx * 0.06}
                className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                    {item.badge}
                  </div>

                  <div className="mb-5 pb-4 border-b border-brand-gold/15">
                    <div className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                      {item.visualStat}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-heading font-bold text-brand-ivory mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-ivory/75 leading-relaxed mb-5">
                    {item.offerTested}
                  </p>

                  <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/95 p-2.5 h-80 sm:h-96 flex items-center justify-center overflow-hidden">
                    {item.imageSrc && !hasFailed ? (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-contain rounded-[6px]"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[6px] bg-gradient-to-br from-brand-surface to-brand-black flex flex-col items-center justify-center p-4 text-center">
                        <PawPrint className="w-7 h-7 text-brand-gold mb-2" />
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-light">
                          {item.fallbackTag ?? item.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-brand-gold/15">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="text-xs text-brand-ivory/70">{metric.label}</span>
                      <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Ads Manager Evidence Screenshot */}
        {managerScreenshot && !failedImages['manager-screenshot'] && (
          <FadeIn delay={0.12} className="mb-8">
            <div className="bg-brand-surface/92 border border-brand-gold/25 rounded-[16px] p-6 md:p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                <BarChart3 className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{managerScreenshot.badge}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-brand-ivory mb-4">
                {managerScreenshot.title}
              </h3>
              <div className="rounded-[10px] border border-brand-gold/20 bg-white overflow-hidden p-2">
                <img
                  src={managerScreenshot.imageSrc}
                  alt={managerScreenshot.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, 'manager-screenshot': true }))
                  }
                  className="w-full h-auto object-contain rounded-[6px]"
                />
              </div>
            </div>
          </FadeIn>
        )}

        {/* Google Ads Highlight Strip */}
        <FadeIn delay={0.14}>
          <div className="bg-brand-black/92 border border-brand-gold/30 rounded-[16px] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-1.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{googleHighlight.badge}</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-brand-ivory mb-1">
                {googleHighlight.title}
              </h3>
              <p className="text-sm text-brand-ivory/75">{googleHighlight.detail}</p>
            </div>
            <div className="text-2xl sm:text-3xl font-heading font-bold text-brand-gold-light tabular-nums shrink-0">
              {googleHighlight.stat}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
