import ArrowLink from "@/components/ui/ArrowLink";

/** Replace an entry's text with real articles once they are approved. */
const areas = [
  { id: "news", title: "News & Announcements", body: "Company news and brand launch updates.", link: { label: "See the planned brands", href: "/brands/" } },
  { id: "perspectives", title: "Company Perspectives", body: "Our view on the sectors and markets we work in.", link: { label: "How we intend to operate", href: "/operations/" } },
  { id: "stories", title: "Brand Stories", body: "The thinking behind each brand.", link: { label: "Explore the portfolio", href: "/brands/" } },
  { id: "reports", title: "Reports & Publications", body: "Documents we release for partners and the public.", link: { label: "Our standards", href: "/responsibility/" } },
  { id: "media", title: "Media Resources", body: "Approved logos, images and company information for journalists.", link: { label: "Contact us about media", href: "/contact/" } },
];

export default function Publications() {
  return (
    <section className="section bg-mist" aria-labelledby="publications-title">
      <div className="wrap">
        <h2 id="publications-title" data-reveal>News and publications</h2>
        <p data-reveal className="lede mt-5">Nothing has been published in these areas yet. This is where each one will appear.</p>
        <ul className="mt-12 border-t border-line">
          {areas.map((a) => (
            <li key={a.id} id={a.id} data-reveal className="grid items-center gap-x-10 gap-y-2 border-b border-line py-6 lg:grid-cols-[4fr_5fr_3fr]">
              <h3 className="text-[1.375rem]">{a.title}</h3>
              <p className="text-slate">{a.body}</p>
              <ArrowLink href={a.link.href}>{a.link.label}</ArrowLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
