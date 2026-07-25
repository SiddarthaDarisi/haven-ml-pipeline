import DemoVideo from '@/components/DemoVideo';
import Fx from '@/components/Fx';
import Hero from '@/components/Hero';
import StepNav from '@/components/StepNav';
import StepSection from '@/components/StepSection';
import Sources from '@/components/Sources';
import SystemMap from '@/components/SystemMap';
import { steps } from '@/data/pipeline';

export default function Home() {
  return (
    <main>
      <Fx />
      <Hero />
      <StepNav />
      <DemoVideo />
      <div>
        {steps.map((step) => (
          <StepSection key={step.id} step={step} />
        ))}
      </div>
      <SystemMap />
      <Sources />
    </main>
  );
}
