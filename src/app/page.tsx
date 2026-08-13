import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";
import { isDemoMode } from "@/lib/config";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const FEATURES = [
  {
    tag: "auth",
    title: "Firebase Authentication",
    body: "Google sign-in with reactive session state and a secure, per-user data scope.",
  },
  {
    tag: "firestore",
    title: "Cloud Firestore",
    body: "Notes stored as NoSQL documents under users/{uid}/notes, ordered and queryable.",
  },
  {
    tag: "ssr",
    title: "Next.js App Router",
    body: "Server components for static pages, client components for the interactive dashboard.",
  },
];

const STACK = ["Next.js", "React 19", "Firebase Auth", "Firestore", "Tailwind CSS", "Vercel-ready"];

export default function Home() {
  return (
    <div className="dev-bg-animated flex min-h-screen flex-col text-[#fafafa]">
      <header className="border-b border-[#262626]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 font-mono text-lg font-semibold">
            <Flame className="size-5 text-[#22c55e]" />
            fire<span className="text-[#22c55e]">notes</span>
          </Link>
          <a
            href="https://github.com/LuisRamirez2328/firenotes"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-[#404040] px-3 py-1.5 font-mono text-xs text-[#fafafa] transition-colors hover:border-[#22c55e] hover:text-[#22c55e]"
          >
            <GithubIcon className="size-4" />
            Source
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <span className="section-tag">next.js · firebase · full-stack</span>
          <h1 className="max-w-2xl font-mono text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Notes that follow you,{" "}
            <span className="text-[#22c55e]">anywhere you sign in.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-[#a3a3a3]">
            FireNotes is a full-stack notes app: Next.js renders the UI, Firebase Authentication
            handles identity, and Cloud Firestore persists your notes per user — no backend code to
            maintain.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/app" className="btn-neon">
              Open the app <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/login" className="btn-outline">
              Sign in
            </Link>
          </div>

          <p className="mt-6 font-mono text-xs text-[#525252]">
            {isDemoMode
              ? "// status: demo mode (no Firebase credentials found)"
              : "// status: Firebase project connected"}
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-6 pb-20">
          <div className="grid gap-4 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.tag} className="dev-card p-6">
                <span className="section-tag">{f.tag}</span>
                <h3 className="font-mono text-sm font-semibold text-[#fafafa]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[#262626] px-3 py-1 font-mono text-[11px] text-[#a3a3a3]"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#262626] py-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
          <p className="font-mono text-xs text-[#525252]">
            © {new Date().getFullYear()} FireNotes — built with Next.js &amp; Firebase
          </p>
          <a
            href="https://github.com/LuisRamirez2328/firenotes"
            target="_blank"
            rel="noreferrer"
            className="text-[#525252] transition-colors hover:text-[#22c55e]"
            aria-label="FireNotes on GitHub"
          >
            <GithubIcon className="size-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
