// Cards that lead to the non-portfolio parts of the site.
export type Card = { title: string; note: string; href: string };

export const HOME_CARDS: Card[] = [
  { title: "writings", note: "thoughts", href: "/writings" },
  { title: "musix", note: "my fav songs :D", href: "/musix" },
  { title: "travelogue", note: "the map", href: "/travelogue" },
  { title: "beyond", note: "everything else", href: "/beyond" },
];

// Same columns, gap and invisible 2px border as the home grid tiles, so on the home page they read as its last row.
export function Beyond({ cards = HOME_CARDS, className = "pt-2" }: { cards?: Card[]; className?: string }) {
  return (
    <section id="beyond" className={`page grid grid-cols-2 gap-2 sm:grid-cols-4 ${className}`}>
      {cards.map((l) => {
        const external = l.href.startsWith("http");
        return (
          <a
            key={l.title}
            href={l.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex flex-col gap-1.5 border-2 border-transparent bg-fg bg-clip-padding p-4 text-bg transition-opacity hover:opacity-85"
          >
            <span className="text-[15px] font-medium">
              {l.title}
              {external && <span className="opacity-80"> ↗</span>}
            </span>
            <span className="text-[13px] opacity-80">{l.note}</span>
          </a>
        );
      })}
    </section>
  );
}
