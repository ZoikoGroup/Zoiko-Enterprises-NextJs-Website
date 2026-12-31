import StageList from "@/components/operations/StageList";
import ArrowLink from "@/components/ui/ArrowLink";

export default function OperatingModel() {
  return (
    <section id="operating-model" className="section bg-mist" aria-labelledby="model-title">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end" data-reveal>
          <div>
            <h2 id="model-title">How the enterprise operates</h2>
            <p className="lede mt-5">Nothing is meant to move forward until its evidence gate is met. The model may involve qualified third-party production partners.</p>
          </div>
          <ArrowLink href="/operations/">Explore operations</ArrowLink>
        </div>
        <StageList />
      </div>
    </section>
  );
}
