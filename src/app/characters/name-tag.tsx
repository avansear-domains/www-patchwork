// A Minecraft-style name tag: see-through black box, white blocky text with a hard grey shadow.
import { mono } from "./font";

export function NameTag({ name, dim = false }: { name: string; dim?: boolean }) {
  return (
    <span
      className={`${mono.className} inline-block max-w-full truncate bg-black/60 px-2 py-1.5 text-[15px] leading-none text-white [text-shadow:2px_2px_0_#3f3f3f] ${dim ? "opacity-50" : ""}`}
    >
      {name}
    </span>
  );
}
