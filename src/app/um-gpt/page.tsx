import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const title = "um-gpt redesign";
const description =
  "redesigning the university of michigan's ai chat around shared spaces, so students can research, take notes and study together.";

export const metadata: Metadata = {
  title: `${title} — avan`,
  description,
  openGraph: {
    title,
    description,
    images: [{ url: "/um-gpt/hero.webp", width: 1600, height: 900, alt: "the um-gpt redesign on a laptop and phone" }],
  },
  twitter: { card: "summary_large_image", title, description },
};

const FIGMA = "https://www.figma.com/design/VWchUR7auW0rhyUQrRcya0";

const meta = [
  ["role", "solo designer, si 307 (ui design)"],
  ["client", "generative ai at uofm"],
  ["timeline", "aug → dec 2025"],
  ["tools", "figma, autolayout, components, lucide icons"],
];

const features = [
  ["notes, built in", "take notes in class straight into um-gpt, so the ai already has the context when you ask for help."],
  ["export anything", "um-gpt deletes data after 30 days. export a note, chat or whole space as txt, doc or pdf."],
  ["invite people", "search anyone with an @umich.edu account and add them to a note, chat or space."],
  ["research mode", "every answer cites real sources, plus a citation report so crediting work is easy."],
  ["study mode", "turns your notes and files into questions, quizzes and flashcards."],
  ["guide mode", "never answers directly. it only nudges you in the right direction."],
];

const mono = "font-mono text-xs opacity-70";
const body = "text-base leading-relaxed opacity-90";

function Img({ src, w, h, alt, className = "" }: { src: string; w: number; h: number; alt: string; className?: string }) {
  return <Image src={`/um-gpt/${src}.webp`} width={w} height={h} alt={alt} className={`block h-auto w-full ${className}`} />;
}

function Step({ n, label, heading, children }: { n: string; label: string; heading: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className={mono}>
        {n} · {label}
      </span>
      <h3 className="text-2xl font-semibold tracking-tight">{heading}</h3>
      {children}
    </div>
  );
}

// A cropped preview of a tall frame, shown on white like the original paper.
function Tall({ src, w, h, alt, height }: { src: string; w: number; h: number; alt: string; height: string }) {
  return (
    <div className={`w-full shrink-0 overflow-hidden bg-white md:w-[300px] ${height}`}>
      <Img src={src} w={w} h={h} alt={alt} />
    </div>
  );
}

export default function UmGpt() {
  return (
    <main className="page flex flex-col gap-18 pt-6 pb-16">
      <header className="flex flex-col gap-7">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className={mono}>case study · design · 2025</span>
          <h1 className="text-5xl leading-none font-semibold tracking-tighter">{title}</h1>
          <p className="text-lg leading-relaxed opacity-90">{description}</p>
        </div>
        <dl className="grid grid-cols-2 gap-5 border-t border-fg/30 pt-5 text-sm md:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] opacity-70">{k}</dt>
              <dd className="opacity-90">{v}</dd>
            </div>
          ))}
        </dl>
        <Img src="hero" w={1600} h={900} alt="executive summary slide: the um-gpt redesign shown on a laptop and phone" />
      </header>

      <section className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">tl;dr</h2>
          <p className="text-[17px] leading-relaxed opacity-90">
            um-gpt is the university&apos;s own ai chat. it works, but it&apos;s a blank chat box, just like everyone
            else&apos;s. my redesign focuses on shared experiences: students create spaces, invite classmates or
            professors, attach files and notes as context, and work with the ai together in real time.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">key decisions</h2>
          <ul className="list-disc pl-5 leading-loose opacity-90">
            <li>notetaking built in</li>
            <li>export anything: a note, a chat, or a whole space</li>
            <li>invite anyone with a umich account</li>
            <li>three modes: research, study, guide</li>
            <li>collapsible menus</li>
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-14">
        <h2 className="text-sm font-medium">process</h2>

        <article className="flex flex-col gap-10 md:flex-row md:items-start">
          <Step n="01" label="warm-up" heading="the worst remote">
            <p className={body}>
              the semester started backwards: use ai to research a user, then design the worst possible tv remote for
              them on purpose. buttons the same size and shape, tiny labels, a voice button buried in the middle.
              breaking every need on purpose made it obvious what a good design has to protect.
            </p>
          </Step>
          <Tall src="remote" w={792} h={1368} height="h-[380px]" alt="sketch of the worst tv remote with annotations" />
        </article>

        <article className="flex flex-col gap-10 md:flex-row md:items-start">
          <Step n="02" label="sketching" heading="crazy 8s for an ai tool">
            <p className={body}>
              eight quick ideas that aren&apos;t the usual login-and-textbox stuff: a files section tied to cloud
              storage, unit conversions as hover tooltips, a to-do list that updates itself from your chats, and a
              &ldquo;thought dump&rdquo; you can talk into and come back to later. then one idea, fleshed out into an
              8-frame task flow.
            </p>
          </Step>
          <Tall src="crazy8" w={792} h={1500} height="h-[380px]" alt="crazy 8 sketches of ai chat features" />
        </article>

        <article className="flex flex-col gap-5">
          <div className="max-w-3xl">
            <Step n="03" label="three directions" heading="spaces, notes, to-do lists">
              <p className={body}>three really different ideas, each in desktop and mobile, in black and white only.</p>
            </Step>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="flex flex-col gap-3">
              <Img src="spaces" w={1280} h={768} alt="spaces wireframe: a research space with personas, context files and instructions" />
              <figcaption className="text-[15px] leading-relaxed opacity-90">
                <strong className="font-medium">spaces.</strong> like chats, but built for research: invite other
                students, add gpt personas tuned to different views, attach links and files as context, and set
                instructions every gpt follows.
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-3">
              <Img src="todo" w={1280} h={768} alt="to-do list wireframe: a brownie recipe chat that creates a checklist" />
              <figcaption className="text-[15px] leading-relaxed opacity-90">
                <strong className="font-medium">to-do lists.</strong> gpt keeps lists that update with your chats. check
                off the grocery list and it updates the recipe list too, so it always knows where you are in an
                assignment. the third idea, <strong className="font-medium">notes</strong>, let you set a default
                response style once.
              </figcaption>
            </figure>
          </div>
        </article>

        <article className="flex flex-col gap-5">
          <div className="flex flex-col gap-10 md:flex-row">
            <div className="flex-1">
              <Step n="04" label="wireframes + inclusivity" heading="going all-in on spaces">
                <p className={body}>
                  i picked spaces and built six pages in desktop and mobile with autolayout and components. three-dot
                  menus show on hover on desktop but stay visible on mobile, because phone users might never find a
                  hidden option. still no color, so hierarchy had to come from shades of black and white.
                </p>
              </Step>
            </div>
            <blockquote className="flex-1 self-center border-l-2 border-fg py-1 pl-5 text-lg leading-relaxed opacity-90">
              inclusive design, imo, is about giving everyone, regardless of their device or condition, a similar
              experience. not the same experience, but the same ease of access.
            </blockquote>
          </div>
          <Img src="wire" w={1600} h={406} alt="desktop wireframes for creating a space, connected by arrows" />
        </article>

        <article className="flex flex-col gap-10 md:flex-row md:items-start">
          <Step n="05" label="first impressions" heading="the landing page">
            <p className={body}>
              the page a logged-out student sees first. it answers one question: why use um-gpt over chatgpt? the
              answer is privacy. chats are encrypted, you own your data, and nothing is used for training. then a
              side-by-side comparison, an faq, and an anonymous feedback form.
            </p>
          </Step>
          <div className="h-[480px] w-full shrink-0 overflow-hidden md:w-[420px]">
            <Img src="landing" w={1100} h={1289} alt="um-gpt landing page: why should you use um-gpt, with three feature cards" />
          </div>
        </article>

        <article className="flex flex-col gap-5">
          <div className="max-w-3xl">
            <Step n="06" label="high fidelity + testing" heading="the final design, then watching someone use it">
              <p className={body}>
                twelve pages in full fidelity, then a usability test with a partner. five tasks, like &ldquo;you want
                all your si201 things in one place, what&apos;s your first step?&rdquo; and &ldquo;how would you invite
                a person to a space?&rdquo;
              </p>
            </Step>
          </div>
          <Img src="final" w={1600} h={313} alt="final desktop flow for creating a space" />
          <div className="flex flex-col gap-10 md:flex-row md:items-start">
            <div className="h-[340px] w-full shrink-0 overflow-hidden bg-white md:w-[260px]">
              <Img src="test" w={595} h={1150} alt="usability testing notes with key findings" />
            </div>
            <div className="flex flex-col gap-3.5">
              <h4 className="font-medium">what the test showed</h4>
              <ul className="list-disc pl-5 leading-relaxed opacity-90">
                <li>my tester didn&apos;t know what a &ldquo;space&rdquo; was. spaces and notes need info icons.</li>
                <li>people expect to right-click a space to invite someone, or find it in settings.</li>
                <li>more label + icon buttons, fewer icon-only ones.</li>
                <li>shared chats should show who said what, like a group chat.</li>
              </ul>
            </div>
          </div>
        </article>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-sm font-medium">what made it in</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([name, text]) => (
            <div key={name} className="flex flex-col gap-2 border border-fg/30 p-5">
              <span className="font-medium">{name}</span>
              <span className="text-sm leading-relaxed opacity-90">{text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-10 border-t border-fg/30 pt-10 md:flex-row md:items-center">
        <p className="flex-1 text-xl leading-normal opacity-90">
          heads up: two of these ideas showed up in a chatgpt update while i was working on this. so we should probably
          build the rest before they get there first ;)
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a href={FIGMA} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-fg px-4.5">
            open the figma file ↗
          </a>
          <Link href="/" className="inline-flex min-h-11 items-center bg-fg px-4.5 text-bg">
            back home
          </Link>
        </div>
      </section>

      <footer className="text-[13px] opacity-70">thanks to james rampton and micheal hess.</footer>
    </main>
  );
}
