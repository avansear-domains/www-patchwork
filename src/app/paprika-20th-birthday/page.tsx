import type { Metadata } from "next";

// Unlisted: a birthday letter, reachable only by its url. Nothing links here, it's not in the sitemap,
// search engines are told not to index it, and it's in RESERVED so a short link can't take the address.
export const metadata: Metadata = {
  title: "happy birthday paprika <3",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function HappyBirthday() {
  return (
    <main className="page flex flex-col gap-10 pt-6 pb-16">
      <article className="flex max-w-2xl flex-col gap-5 text-[17px] leading-relaxed">
        <p>
          mannnnnnnnnnnnnnnnnnnnnnnnnn
          <br />
          <strong>happy birthday paprika &lt;3</strong>
          <br />
          you&apos;re twentyyyyyyy
          <br />
          that&apos;s so insane
          <br />
          idk if this will reach you on your birthday or before, but likely the latter
          <br />
          it&apos;s so crazy
        </p>
        <p>
          obviously i want to get super emo and write a crazy thing, buttttt, idk- i feel like i do emo yaps so much that they don&apos;t feel
          birthday special to me anymore? at least with you. and you probably get a lot, a LOT of long ass letters from everyone who loves and
          cares for you. sooooo, i decided, <strong>the most special thing i could do for you, is to not be another long letter</strong>
        </p>
        <p>
          i love you. i hope you know, i love you, even on your worst days. i love you even on the days you don&apos;t want to talk to anyone. i
          love you even when you don&apos;t love yourself. <strong>i love you, regardless of anything.</strong> i do acknowledge and recognize
          the moments where your actions affect the way i feel sometimes, but even through those moments, i love you.{" "}
          <strong>everything is ephemeral,</strong> everything will all eventually end anyways.{" "}
          <strong>i hope i get to give you death as a gift hopefully some day &lt;3</strong>
        </p>
        <p>
          the rest of the box contains <strong>joyride and melatonin,</strong> because i feel like, unlike most people, you appreciate things
          that you can use and that help you in your life. i feel like most people give less value to these type of gifts and value memorable
          stuff more, but yeah, i think you&apos;ll appreciate this :)) <strong>i hope you like them :))</strong>
        </p>
        <p>
          thank you for staying alive and continuing to do so, i really appreciate and love your existence in this world and my life, more than
          i could ever put into words or show you with actions :)
        </p>
        <hr className="my-3 border-fg/30" />
        <h3 className="text-2xl font-semibold tracking-tight">i love you parnika &lt;3</h3>
        <p>
          <em>~ avan :)</em>
        </p>
      </article>
    </main>
  );
}
