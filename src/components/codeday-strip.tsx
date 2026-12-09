// The codeday footer illustrations (ankita's and mine), drifting sideways forever. Dark strip on dark themes,
// light strip on light ones (see .strip-* in globals.css). Clicking opens codeday.org.
const W = 3839, H = 436;

function Row({ src }: { src: string }) {
  return (
    <span className="strip-row flex w-max">
      {/* two copies side by side, so sliding one full width loops without a seam */}
      {[0, 1].map((i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={src} width={W} height={H} alt={i ? "" : "codeday footer illustrations by avan and ankita"} className="h-32 w-auto max-w-none sm:h-40" draggable={false} />
      ))}
    </span>
  );
}

export function CodedayStrip() {
  return (
    <a href="https://www.codeday.org/" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-sm border border-fg/25" aria-label="open codeday.org">
      <span className="strip-dark block"><Row src="/easter/codeday-dark.webp" /></span>
      <span className="strip-light hidden"><Row src="/easter/codeday-light.webp" /></span>
    </a>
  );
}
