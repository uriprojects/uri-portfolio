import ProfileHeader from "@/components/ProfileHeader";
import ProjectList from "@/components/ProjectList";
import SectionLabel from "@/components/SectionLabel";
import { profile } from "@/data/content";

export default function Home() {
  return (
    <main className="max-w-xl mx-auto px-6 py-16">
      <ProfileHeader />

      <section aria-labelledby="projects-label" className="mb-12">
        <SectionLabel>
          <span id="projects-label">Projects</span>
        </SectionLabel>
        <ProjectList />
      </section>

      <section aria-labelledby="contact-label">
        <SectionLabel>
          <span id="contact-label">Get in touch</span>
        </SectionLabel>
        <a
          href={`mailto:${profile.email}`}
          className="text-sm text-[var(--green)] hover:underline font-mono"
        >
          {profile.email}
        </a>
      </section>
    </main>
  );
}
