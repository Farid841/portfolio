import Image from "next/image";
import { experience, opsboard, pipeline, process, profile, stack } from "@/content";

function Avatar() {
  return profile.avatar ? (
    <Image src={profile.avatar} alt={profile.firstName} width={128} height={128} className="squircle size-[1.1em] object-cover [--radius-tile:0.28em]" />
  ) : (
    <span className="squircle inline-grid size-[1.1em] place-items-center bg-ink text-white [--radius-tile:0.28em]">
      <span className="text-[0.38em] font-semibold tracking-normal">{profile.initials}</span>
    </span>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <header className="flex items-center justify-between py-8">
        <span className="text-[17px] font-semibold">{profile.firstName} M.</span>
        <nav className="flex gap-7 text-[15px] text-muted">
          <a href="#work" className="hover:text-ink">Work</a>
          <a href={profile.github} className="hover:text-ink">GitHub</a>
        </nav>
      </header>

      <section className="pt-14 pb-16 sm:pt-24">
        <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.05] font-semibold">
          <span className="inline-flex items-center gap-[0.22em] align-bottom">
            Hi, I’m <Avatar /> {profile.firstName}.
          </span>
          <br />
          <span className="text-quiet">I build </span>web apps
          <span className="text-quiet"> and run them in </span>production.
        </h1>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={profile.freelancer} className="btn-primary">Hire me on Freelancer</a>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-tile px-4 py-2 text-[15px]">
            <span className="status-dot size-2 rounded-full bg-green" />
            Available for new projects
          </span>
        </div>
      </section>

      <main id="work" className="grid gap-5 pb-24 md:grid-cols-6">
        <article className="tile flex flex-col gap-6 md:col-span-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="pill-label">From commit to production</span>
            <p className="max-w-md text-[15px] text-muted">
              The part most developers hand off is the part I do every day: containers, clusters and CI/CD.
            </p>
          </div>
          <ol className="flex flex-col gap-1.5 sm:flex-row">
            {pipeline.map((step) => (
              <li key={step} className="stage flex-1 bg-ink py-5 pr-6 pl-8 text-[17px] font-medium text-white">
                {step}
              </li>
            ))}
          </ol>
        </article>

        <article className="tile grid gap-8 md:col-span-6 md:grid-cols-[1fr_1.35fr] md:items-center">
          <div className="flex flex-col gap-4">
            <span className="pill-label">Project</span>
            <h2 className="text-4xl font-semibold">{opsboard.name}</h2>
            <p className="text-[17px] leading-relaxed text-muted">{opsboard.summary}</p>
            <p className="text-[15px]">{opsboard.stack}</p>
            <a href={opsboard.href} className="mt-2 w-fit text-[17px] text-blue hover:underline">View the code on GitHub</a>
          </div>
          <Image
            src={opsboard.image}
            alt="OpsBoard dashboard with task list and team workload chart"
            width={1280}
            height={1200}
            className="squircle border border-hairline [--radius-tile:1.25rem]"
          />
        </article>

        <article className="tile flex flex-col gap-6 md:col-span-3">
          <span className="pill-label">Experience</span>
          <ol className="relative flex flex-col gap-7 border-l border-hairline pl-6">
            {experience.map((e) => (
              <li key={e.role} className="relative">
                <span className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-ink" />
                <p className="text-[19px] font-medium">{e.role} at {e.org}</p>
                <p className="text-[15px] text-muted">{e.detail}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="tile flex flex-col gap-6 md:col-span-3">
          <span className="pill-label">Tools I use daily</span>
          <ul className="flex flex-wrap gap-2">
            {stack.map((s, i) => (
              <li key={s.name}>
                <button
                  popoverTarget={`tip-${i}`}
                  popoverTargetAction="toggle"
                  style={{ anchorName: `--chip-${i}` } as React.CSSProperties}
                  className="rounded-full bg-canvas px-4 py-2 text-[15px] transition-colors hover:bg-hairline"
                >
                  {s.name}
                </button>
                <span
                  id={`tip-${i}`}
                  popover="auto"
                  style={{ positionAnchor: `--chip-${i}` } as React.CSSProperties}
                  className="stack-tip rounded-xl bg-ink px-3 py-1.5 text-[13px] text-white"
                >
                  {s.note}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="tile flex flex-col gap-6 md:col-span-4">
          <span className="pill-label">How I work</span>
          <ol className="grid gap-6 sm:grid-cols-3">
            {process.map((p, i) => (
              <li key={p.title}>
                <p className="text-[15px] text-muted">Step {i + 1}</p>
                <p className="mt-1 text-[19px] font-medium">{p.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="tile flex flex-col justify-between gap-6 bg-ink text-white md:col-span-2">
          <p className="text-[24px] leading-snug font-semibold">Have a project in mind?</p>
          <div className="flex flex-col gap-3">
            <p className="text-[15px] text-white/60">I reply within a few hours, in English or French.</p>
            <a href={profile.freelancer} className="w-fit rounded-full bg-white px-6 py-3 text-[15px] font-medium text-ink hover:bg-canvas">
              Message me
            </a>
          </div>
        </article>
      </main>

      <footer className="flex justify-between border-t border-hairline py-8 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} {profile.firstName} M.</span>
        <a href={profile.github} className="hover:text-ink">github.com/Farid841</a>
      </footer>
    </div>
  );
}
