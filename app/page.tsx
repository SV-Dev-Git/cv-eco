import {
  education,
  experiences,
  interests,
  languages,
  personalProjects,
  profile,
  skillGroups,
  studyProjects,
} from '@/app/lib/data';
import Header from '@/app/ui/cv/header';
import Section from '@/app/ui/cv/section';
import Contact from '@/app/ui/cv/contact';
import BulletList from '@/app/ui/cv/bullet-list';
import Skills from '@/app/ui/cv/skills';
import Languages from '@/app/ui/cv/languages';
import Education from '@/app/ui/cv/education';
import Experiences from '@/app/ui/cv/experiences';
import Projects from '@/app/ui/cv/projects';

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 p-4 md:p-6">
      <Header profile={profile} />

      <Section title="À propos">
        <p className="text-sm leading-relaxed">{profile.about}</p>
      </Section>
      <Section title="Contact">
        <Contact profile={profile} />
      </Section>
      <Section title="Formation">
        <Education education={education} />
      </Section>
      <Section title="Expériences professionnelles">
        <Experiences experiences={experiences} />
      </Section>
      <Section title="Projets d'études">
        <Projects projects={studyProjects} />
      </Section>
      <Section title="Projet personnel">
        <Projects projects={personalProjects} />
      </Section>
      <Section title="Compétences techniques">
        <Skills groups={skillGroups} />
      </Section>
      <Section title="Langues">
        <Languages languages={languages} />
      </Section>
      <Section title="Mobilité">
        <BulletList items={profile.mobility.map((label) => ({ label }))} />
      </Section>
      <Section title="Centres d'intérêt">
        <BulletList items={interests} />
      </Section>

      <footer className="py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {profile.name}, tous droits réservés.
      </footer>
    </main>
  );
}
