// The "beyond" row from the mockup: the parts of the old site that aren't portfolio work.
const links = [
  { title: "writings", note: "poems, essays, thoughts", href: "#writings" },
  { title: "music", note: "my fav songs :D", href: "#musix" },
  { title: "travelogue", note: "the map", href: "https://avansear.com/travelogue" },
  { title: "beyond", note: "everything else", href: "https://avansear.com/beyond" },
];

export function Beyond() {
  return (
    <section id="beyond" className="page grid grid-cols-2 gap-2 pt-16 md:grid-cols-4">
      {links.map((l) => (
        <a key={l.title} href={l.href} {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="flex flex-col gap-1.5 rounded-sm border border-fg/30 p-4.5 hover:bg-fg/5">
          <span className="text-[15px] font-medium">{l.title}</span>
          <span className="text-[13px] opacity-70">{l.note}</span>
        </a>
      ))}
    </section>
  );
}
