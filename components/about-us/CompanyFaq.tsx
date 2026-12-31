import FaqList from "@/components/ui/FaqList";
import { faqGroups } from "@/lib/faqs";

export default function CompanyFaq() {
  return (
    <section id="questions" className="section bg-mist" aria-labelledby="faq-title">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" data-reveal>Stakeholder questions</h2>
          <nav aria-label="Question topics" className="mt-6"><ul>
            {faqGroups.map((g) => <li key={g.id}><a href={`#faq-${g.id}`} className="flex min-h-11 items-center font-semibold text-emerald underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">{g.title}</a></li>)}
          </ul></nav>
        </div>
        <div className="grid gap-14">
          {faqGroups.map((g) => (
            <section key={g.id} id={`faq-${g.id}`} aria-labelledby={`faq-${g.id}-t`}>
              <h3 id={`faq-${g.id}-t`} className="mb-5 text-[1.5rem]">{g.title}</h3>
              <FaqList items={g.items} level={4} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
