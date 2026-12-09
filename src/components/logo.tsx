"use client";

// "avansear" in the navbar. Secretly: 7 quick clicks, or holding it for 7 seconds, opens /codeday.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";

const SECRET = "/codeday";
const CLICKS = 7;
const HOLD_MS = 7000;
const GAP_MS = 1500; // clicks further apart than this start the count over

export function Logo() {
  const router = useRouter();
  const clicks = useRef<number[]>([]);
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const held = useRef(false);

  const startHold = () => {
    held.current = false;
    hold.current = setTimeout(() => {
      held.current = true;
      router.push(SECRET);
    }, HOLD_MS);
  };
  const stopHold = () => {
    if (hold.current) clearTimeout(hold.current);
    hold.current = null;
  };

  return (
    <Link
      href="/"
      className="font-medium select-none [-webkit-touch-callout:none]"
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onContextMenu={(e) => hold.current && e.preventDefault()}
      onClick={(e) => {
        if (held.current) return e.preventDefault();
        const now = Date.now();
        const last = clicks.current.at(-1);
        clicks.current = last && now - last < GAP_MS ? [...clicks.current, now] : [now];
        if (clicks.current.length >= CLICKS) {
          e.preventDefault();
          clicks.current = [];
          router.push(SECRET);
        }
      }}
    >
      avansear
    </Link>
  );
}
