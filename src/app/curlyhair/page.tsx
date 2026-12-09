import type { Metadata } from "next";

// Unlisted: not linked anywhere and kept out of search, same as on the old site.
export const metadata: Metadata = { title: "curly hair routine · avan", description: "curly hair care routine", robots: { index: false, follow: false } };

const ROWS: [product: string, usage: string, frequency: string, notes: string][] = [
  ["kinky curly shampoo", "apply to scalp\n(use in pair with kc conditioner)", "min: 1x a week\nmax: 2x a week", "to clean off build-up + previously applied product"],
  ["kinky curly conditioner", "apply to scalp + hair\n(use in pair with kc shampoo)", "min: 1x a week\nmax: 2x a week", "to add shit + moisture to ur hair becuz shampoo strips away shit"],
  ["ogx shampoo", "apply to scalp", "min: none\nmax: 1x a day", "to clean off light dust + make ur hair feel less sweaty"],
  ["cantu leave in conditioner", "apply to mids + ends only", "1x a day", "to add texture and moisture to hair"],
  ["jojoba oil", "apply to mids + ends only", "1x a day", "final layer to add protection"],
  ["cantu comeback curl spray", "spray all over ur hair\n(make sure to shampoo next day)", "max: 3x a week", "to get instant curls if ur going out soon and don't have time for full routine"],
];

export default function CurlyHair() {
  return (
      <main className="page flex flex-col gap-8 pt-6 pb-16">
        <h1 className="text-2xl font-semibold tracking-tighter">curly hair routine</h1>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-fg">
                {["product", "usage", "frequency", "notes"].map((h) => (
                  <th key={h} className="p-2 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]} className="border-b border-fg/30 align-top">
                  {r.map((c, i) => (
                    <td key={i} className="whitespace-pre-line p-2">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
  );
}
