import type { ReactNode } from "react";
import { Briefcase, CalendarCheck, GraduationCap, MapPin } from "lucide-react";
import { education, experience, profile } from "../data/profile";
import PageShell from "../components/layout/PageShell";
import SocialLinks from "../components/ui/SocialLinks";
import Tilt from "../components/ui/Tilt";

export default function About() {
  return (
    <PageShell title="About me" next={{ href: "/projects", label: "See my projects" }}>
      <div className="grid lg:grid-cols-[20rem_1fr] gap-10 lg:gap-16 items-start">
        <aside className="lg:sticky lg:top-28 grid sm:grid-cols-[16rem_1fr] lg:grid-cols-1 gap-8 items-center">
          <Tilt className="rounded-2xl max-w-64 lg:max-w-none">
            <img
              src="/profile/chit-naing-waist-up.webp"
              alt="Chit Naing"
              width={1122}
              height={1402}
              draggable={false}
              className="w-full h-auto rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_50%_38%,#9f7bff,#5b34c9_38%,#22124f_72%,#120a2b)]"
            />
          </Tilt>
          <div className="space-y-5">
            <ul className="space-y-3 text-white/80">
              <Fact icon={<MapPin />}>Kuala Lumpur, Malaysia</Fact>
              <Fact icon={<GraduationCap />}>{education.result}, APU and De Montfort University</Fact>
              <Fact icon={<CalendarCheck />}>{profile.availability}</Fact>
            </ul>
            <SocialLinks />
          </div>
        </aside>

        <div className="space-y-14">
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
            I'm a software engineering student who builds full-stack web and mobile apps, connects them to AI models such as
            Claude and Gemini, and makes 3D scenes in Three.js and Blender. Alongside my degree I work part-time as an IT
            developer and take on freelance projects.
          </p>

          <section>
            <SectionTitle icon={<Briefcase />}>Experience</SectionTitle>
            <ol className="mt-6 space-y-5">
              {experience.map(({ role, place, period, points }) => (
                <li key={role} className="panel p-6 md:p-8">
                  <Heading title={role} place={place} period={period} />
                  <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-violet-400 text-white/75 leading-relaxed">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <SectionTitle icon={<GraduationCap />}>Education</SectionTitle>
            <div className="mt-6 panel p-6 md:p-8">
              <Heading title={education.degree} place={education.school} period={education.period} />
              <p className="mt-3 text-white/75">{education.result}</p>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}

const Fact = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <li className="flex gap-3 [&>svg]:size-5 [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg]:text-violet-300">
    {icon}
    <span>{children}</span>
  </li>
);

const SectionTitle = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <h2 className="flex items-center gap-3 font-display font-extrabold text-3xl text-white [&>svg]:size-7 [&>svg]:text-violet-300">
    {icon}
    {children}
  </h2>
);

const Heading = ({ title, place, period }: { title: string; place: string; period: string }) => (
  <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
    <div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-violet-200/80">{place}</p>
    </div>
    <p className="text-white/60">{period}</p>
  </div>
);
