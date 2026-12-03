import Image from "next/image";
import { profile, projects, services, steps } from "@/content";

function Tag({ children }: { children: string }) {
  return <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{children}</span>;
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-10 text-3xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-semibold text-white">{profile.name}</span>
          <div className="flex gap-6 text-sm text-slate-400">
            {["services", "work", "process", "contact"].map((s) => (
              <a key={s} href={`#${s}`} className="capitalize hover:text-white">{s}</a>
            ))}
          </div>
        </div>
      </nav>

      <header className="mx-auto max-w-5xl px-6 pt-28 pb-20">
        <p className="mb-4 text-sm font-medium text-blue-400">{profile.title}</p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white md:text-6xl">
          From idea to production, <span className="text-blue-500">built to last.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-400">{profile.pitch}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={profile.freelancer} className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-500">
            Hire me on Freelancer
          </a>
          <a href="#work" className="rounded-lg border border-slate-700 px-6 py-3 font-medium hover:bg-slate-900">
            See my work
          </a>
        </div>
      </header>

      <Section id="services" title="What I do">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-slate-400">{s.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="work" title="Selected work">
        <div className="space-y-8">
          {projects.map((p) => (
            <article key={p.name} className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:grid-cols-2">
              {p.image && (
                <Image src={p.image} alt={p.name} width={1280} height={1200} className="rounded-xl border border-slate-800" />
              )}
              <div className={p.image ? "" : "md:col-span-2"}>
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 text-slate-400">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                {p.href && <a href={p.href} className="mt-6 inline-block text-blue-400 hover:underline">View source →</a>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="process" title="How I work">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border border-slate-800 p-6">
              <span className="text-sm text-blue-400">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" title="Let's work together">
        <p className="max-w-2xl text-slate-400">
          Have a project in mind? Send me a message with a short description — I usually reply within a few hours.
          I work in English and French.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={profile.freelancer} className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-500">Freelancer.com</a>
          <a href={profile.github} className="rounded-lg border border-slate-700 px-6 py-3 font-medium hover:bg-slate-900">GitHub</a>
        </div>
      </Section>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  );
}
