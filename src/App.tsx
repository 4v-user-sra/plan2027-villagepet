/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { Results } from './components/Results';
import { WinsSection } from './components/WinsSection';
import { LearningsSection } from './components/LearningsSection';
import { VolumeSection } from './components/VolumeSection';
import { Objectives } from './components/Objectives';
import { QuarterlySchedule } from './components/QuarterlySchedule';
import { PremisesRisksSection } from './components/PremisesRisksSection';
import { PendingActions } from './components/PendingActions';
import { Closing } from './components/Closing';
import { InteractiveBackground } from './components/InteractiveBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-black text-brand-ivory selection:bg-brand-gold selection:text-brand-black">
      <InteractiveBackground />
      <div className="relative z-10">
        <Hero />
        <Results />
        <WinsSection />
        <LearningsSection />
        <VolumeSection />
        <Objectives />
        <QuarterlySchedule />
        <PremisesRisksSection />
        <PendingActions />
        <Closing />
      </div>
    </div>
  );
}
