import Photo from "@/components/ui/Photo";

const small = [
  { title: "Our Mission", photo: "women-working-on-laptops-wide", text: "To develop, validate, commercialize and support distinctive consumer brands and technology-enabled businesses through India-first market insight, accountable partnerships and transparent operating standards." },
  { title: "Our Vision", photo: "man-using-tablet-at-desk-wide", text: "To become a trusted India-based enterprise linking Asian ingenuity with global opportunity, recognized for relevant products, dependable partnerships and sustainable long-term value." },
];
const shade = "absolute inset-0 bg-[linear-gradient(to_top,rgb(8_49_73/0.97)_8%,rgb(8_49_73/0.8)_45%,rgb(8_49_73/0.45)_75%,transparent)]";

export default function Foundations() {
  return (
    <section id="purpose" className="section bg-mist" aria-labelledby="purpose-title">
      <div className="wrap">
        <h2 id="purpose-title" data-reveal>What guides every decision</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,758fr)_minmax(0,542fr)]">
          <div data-reveal="mask" className="photo-frame on-dark relative isolate flex min-h-[460px] items-end overflow-hidden rounded-3xl bg-navy-deep text-white sm:min-h-[560px] lg:row-span-2 lg:min-h-[720px]">
            <Photo folder="about-us" name="factory-technician-at-workstation" className="photo-zoom absolute inset-0 -z-10 object-[60%_50%]" />
            <div className={`-z-10 ${shade}`} />
            <div className="p-7 lg:p-11">
              <h3 className="text-[1.25rem] text-saffron-light lg:text-[1.625rem]">Our Purpose</h3>
              <p className="mt-3 font-menu text-[clamp(1.5rem,1rem+1.6vw,2.3rem)] leading-[1.22] font-semibold tracking-[-0.01em]">To make meaningful ideas useful, accessible and responsibly delivered{"\u00a0"}— connecting people, capabilities, brands and markets.</p>
            </div>
          </div>
          {small.map((s, i) => (
            <div key={s.title} data-reveal="mask" style={{ "--i": i + 1 } as React.CSSProperties} className="photo-frame on-dark relative isolate flex min-h-[350px] items-end overflow-hidden rounded-3xl bg-navy-deep text-white">
              <Photo folder="about-us" name={s.photo} className="photo-zoom absolute inset-0 -z-10" />
              <div className={`-z-10 ${shade}`} />
              <div className="p-7 lg:px-11 lg:pb-10">
                <h3 className="text-[1.25rem] text-saffron-light lg:text-[1.375rem]">{s.title}</h3>
                <p className="mt-2 font-menu text-[1.0625rem] leading-[1.5] font-medium lg:text-[1.1875rem]">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
