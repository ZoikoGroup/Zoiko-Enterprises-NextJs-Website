"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import FaqList from "@/components/ui/FaqList";
import { faqGroups } from "@/lib/faqs";

export default function QuestionFinder() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = faqGroups
    .map((g) => ({ ...g, items: g.items.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w))) }))
    .filter((g) => g.items.length);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="wrap section max-w-[980px]">
      <label htmlFor="question-search" className="text-[1.1875rem] font-semibold">Search the questions</label>
      <div className="relative mt-3">
        <Search size={22} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-emerald" />
        <input id="question-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “distributor” or “factory”"
          className="h-16 w-full rounded-card border-[1.5px] border-[#7f98a4] bg-white pr-5 pl-14 text-lg transition-colors placeholder:text-slate hover:border-navy" />
      </div>
      <p role="status" className="mt-3 text-slate">{words.length ? `${count} matching ${count === 1 ? "answer" : "answers"}` : `${count} answers`}</p>
      {count === 0 && <p className="mt-10 text-lg">Nothing matches “{query}”. Try a shorter word, or <a href="/contact/" className="font-semibold text-emerald underline underline-offset-4">ask us directly</a>.</p>}
      <div className="mt-12 grid gap-14">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`}>
            <h2 id={`${g.id}-t`} className="mb-5 text-[1.75rem]">{g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}
      </div>
    </div>
  );
}
