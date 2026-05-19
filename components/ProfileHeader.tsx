import { profile } from "@/data/content";

export default function ProfileHeader() {
  return (
    <header className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-14 h-14 rounded-full bg-[#e5e7eb] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="text-sm font-bold text-[var(--muted)]">
            {profile.initials}
          </span>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--green)] leading-tight font-mono">
            {profile.name}
          </h1>
          <p className="text-sm text-[var(--muted)]">{profile.affiliation}</p>
        </div>
      </div>

      <nav className="mb-3">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[var(--muted)] hover:text-[var(--green)] transition-colors"
          aria-label="Uri Schwartz on LinkedIn"
        >
          LinkedIn
        </a>
      </nav>

      <p className="text-sm text-[var(--muted)]">
        <span className="italic font-mono">{profile.taglineQuote}</span>{" "}
        <span>{profile.taglineAttribution}</span>
      </p>
    </header>
  );
}
