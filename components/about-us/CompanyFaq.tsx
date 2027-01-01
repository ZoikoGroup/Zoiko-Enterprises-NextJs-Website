import FaqList from "@/components/ui/FaqList";
import { aboutFaqGroups } from "@/lib/faqs";

export default function CompanyFaq() {
  return (
    <section id="questions" className="section bg-mist" aria-labelledby="faq-title">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,408fr)_minmax(0,832fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" data-reveal className="max-w-[10ch]">Questions people ask us</h2>
          <nav aria-label="Question topics" className="mt-4"><ul>
            {aboutFaqGroups.map((g) => <li key={g.id}><a href={`#faq-${g.id}`} className="text-link font-menu">{g.title}</a></li>)}
          </ul></nav>
        </div>
        <div className="grid gap-10">
          {aboutFaqGroups.map((g) => (
            <section key={g.id} id={`faq-${g.id}`} aria-labelledby={`faq-${g.id}-t`}>
              <h3 id={`faq-${g.id}-t`} className="mb-3 text-[1.375rem]">{g.title}</h3>
              <FaqList items={g.items} level={4} openFirst cards />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
