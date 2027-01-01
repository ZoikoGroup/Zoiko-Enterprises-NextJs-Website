const links = [
  ["Our story", "our-story"], ["Purpose", "purpose"], ["Problems", "problems"], ["What sets us apart", "differentiators"],
  ["How we operate", "operating-model"], ["Businesses and brands", "what-we-do"], ["Governance", "governance"], ["Questions", "questions"],
];

export default function SectionNav() {
  return (
    <nav aria-label="On this page" className="wrap pt-4">
      <ul className="flex flex-wrap gap-2">
        {links.map(([label, id]) => (
          <li key={id}><a href={`#${id}`} className="z-fill flex min-h-11 items-center rounded-full px-[18px] font-menu text-[1rem] font-semibold ring-1 ring-[#7f98a4] transition-colors duration-500 ring-inset [--fill:var(--color-mist-deep)]">{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
