import { useRef } from "react";
import { motion, useScroll, type MotionValue } from "motion/react";
import { CalendarCheck, GraduationCap, MapPin } from "lucide-react";
import SocialLinks from "../components/ui/SocialLinks";
import { education, experience, fields, profile, services } from "../data/profile";
import { REDUCED_MOTION, useScrollStyle } from "../lib/motion";

const STATEMENT =
  "I'm a software engineering student who builds full-stack web and mobile apps, connects them to AI models such as Claude and Gemini, and makes 3D scenes in Three.js and Blender.";

export default function About() {
  return (
    <section id="about" data-rest={0.02} className="relative bg-paper overflow-x-clip">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10 pt-24 md:pt-28 pb-24 md:pb-40">
        <div className="grid lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_26rem] gap-12 lg:gap-20 items-start">
          <Statement />
          <Portrait />
        </div>

        <h3 className="display text-4xl md:text-6xl mt-24 md:mt-40">Work and study</h3>
        <div className="mt-8 md:mt-12">
          {experience.map(({ role, place, period, points }) => (
            <article key={role} className="border-t-[3px] border-ink py-8 md:py-10 grid md:grid-cols-[1fr_1.2fr] gap-5 md:gap-12">
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold leading-tight text-balance">{role}</h4>
                <p className="mt-2 text-lg">{place}</p>
                <p className="text-lg text-ink/65">{period}</p>
              </div>
              <ul className="space-y-3 text-lg leading-relaxed list-disc pl-5 marker:text-ink/50">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="border-t-[3px] border-ink py-8 md:py-10 grid md:grid-cols-[1fr_1.2fr] gap-5 md:gap-12">
            <h4 className="text-2xl md:text-3xl font-extrabold leading-tight text-balance">{education.degree}</h4>
            <div className="text-lg leading-relaxed">
              <p>{education.school}</p>
              <p>
                {education.period}, {education.result}
              </p>
            </div>
          </article>
        </div>

        <h3 className="display text-4xl md:text-6xl mt-20 md:mt-32">What I can build for you</h3>
      </div>
      <ul className="pb-28 md:pb-44">
        {fields.map((field) => (
          <Service key={field} name={field} text={services[field]} />
        ))}
      </ul>
    </section>
  );
}

/** One long sentence that inks itself in, word by word, as it is scrolled past. */
function Statement() {
  const block = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: block, offset: ["start 0.75", "end 0.55"] });
  const words = STATEMENT.split(" ");
  return (
    <div ref={block}>
      <h2 className="font-extrabold text-2xl">About me</h2>
      <p className="display !leading-[1.04] !tracking-[-0.025em] mt-6 text-[2rem] sm:text-5xl xl:text-6xl">
        <span className="sr-only">{STATEMENT}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 2) / words.length}>
              {word}
            </Word>
          ))}
        </span>
      </p>
      <p className="mt-8 text-xl leading-relaxed max-w-[60ch]">
        Alongside my degree I work part-time as an IT developer and take on freelance projects.
      </p>
    </div>
  );
}

function Word({ progress, from, to, children }: { progress: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useScrollStyle(progress, [from, Math.min(1, to)], [0.16, 1]);
  return (
    <>
      <motion.span style={REDUCED_MOTION ? undefined : { opacity }}>{children}</motion.span>{" "}
    </>
  );
}

function Portrait() {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const y = useScrollStyle(scrollYProgress, [0, 0.6], ["14%", "0%"]);
  const rotateY = useScrollStyle(scrollYProgress, [0, 0.45, 1], [-38, 0, 14]);
  return (
    <div className="grid sm:grid-cols-[18rem_1fr] lg:grid-cols-1 gap-8 items-center">
      <motion.div
        ref={box}
        style={REDUCED_MOTION ? undefined : { rotateY, transformPerspective: 1100 }}
        className="relative aspect-[4/5] max-w-80 lg:max-w-none w-full bg-padauk rounded-[2rem] overflow-hidden"
      >
        <motion.img
          src="/profile/chit-naing-waist-up.webp"
          alt="Chit Naing"
          width={1122}
          height={1402}
          draggable={false}
          style={REDUCED_MOTION ? undefined : { y }}
          className="absolute inset-x-0 bottom-0 w-full h-auto"
        />
      </motion.div>
      <div>
        <ul className="space-y-3 text-lg font-semibold">
          <Fact icon={<MapPin />}>Kuala Lumpur, Malaysia</Fact>
          <Fact icon={<GraduationCap />}>{education.result}, APU and De Montfort University</Fact>
          <Fact icon={<CalendarCheck />}>{profile.availability}</Fact>
        </ul>
        <SocialLinks className="mt-6" />
      </div>
    </div>
  );
}

const Fact = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <li className="flex gap-3 [&>svg]:size-6 [&>svg]:shrink-0">
    {icon}
    <span>{children}</span>
  </li>
);

/** A band across the page. Its name slides in from the side as it is scrolled to. */
function Service({ name, text }: { name: string; text: string }) {
  const row = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "start 0.45"] });
  const x = useScrollStyle(scrollYProgress, [0, 1], ["-45%", "0%"]);
  const fill = useScrollStyle(scrollYProgress, [0.55, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  return (
    <li ref={row} className="relative border-t-[3px] border-ink last:border-b-[3px]">
      <motion.div aria-hidden="true" style={REDUCED_MOTION ? undefined : { clipPath: fill }} className="absolute inset-0 bg-padauk" />
      <div className="relative mx-auto max-w-[90rem] px-5 md:px-10 py-7 md:py-10 grid lg:grid-cols-[1.35fr_1fr] gap-3 lg:gap-12 items-center">
        <motion.h4 style={REDUCED_MOTION ? undefined : { x }} className="display text-[2.1rem] sm:text-6xl xl:text-7xl">
          {name}
        </motion.h4>
        <p className="text-lg leading-relaxed">{text}</p>
      </div>
    </li>
  );
}
