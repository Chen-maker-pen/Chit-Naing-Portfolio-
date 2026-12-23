import { motion } from "motion/react";
import { ArrowRight, Bot, Box, Code2, Layers, Smartphone } from "lucide-react";
import { fields, profile } from "../data/profile";
import PageLink from "../components/ui/PageLink";
import SocialLinks from "../components/ui/SocialLinks";

const icons = [Code2, Layers, Smartphone, Bot, Box];

/**
 * The words and the portrait are drawn by the 3D scene behind this page (world/HomeSet).
 * On a wide screen the text sits in the space either side of the portrait, below the words.
 */
export default function Home({ sceneless }: { sceneless: boolean }) {
  return (
    <main className="relative min-h-svh flex flex-col justify-end wide:justify-start wide:pb-6 home-stage overflow-hidden">
      <h1 className="sr-only">Chit Naing, Software Engineer</h1>
      {sceneless && <SceneFallback />}
      <div className="home-columns relative w-full px-5 pt-24 pb-6 bg-gradient-to-t from-bg from-60% via-bg/85 to-transparent wide:bg-none wide:p-0 wide:mx-auto flex flex-col gap-5 wide:flex-row wide:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="wide:w-[33%] text-center wide:text-left"
        >
          <p className="font-semibold text-violet-300 text-base 2xl:wide:text-xl">Hello, I'm</p>
          <p className="font-display font-extrabold tracking-tight text-white text-5xl wide:text-[length:min(5vw,9svh)] leading-none mt-1">
            {profile.name}
          </p>
          <SocialLinks className="mt-5 justify-center wide:justify-start" />
        </motion.div>

        <div className="wide:w-[25%] flex flex-col items-center wide:items-start gap-5">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 wide:flex-col wide:gap-[min(1.1svh,0.75rem)]">
            {fields.map((field, i) => {
              const Icon = icons[i];
              return (
                <motion.li
                  key={field}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                  className="flex items-center gap-2 wide:gap-3 text-white font-semibold text-sm wide:text-[length:clamp(0.8rem,min(1.45vw,2.6svh),1.75rem)] leading-tight"
                >
                  <Icon className="size-[1.2em] text-violet-400 shrink-0" />
                  {field}
                </motion.li>
              );
            })}
          </ul>
          <PageLink href="/about" className="button-primary group">
            About me
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </PageLink>
        </div>
      </div>
    </main>
  );
}

/** For browsers that cannot draw the 3D scene. */
function SceneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center pt-24">
      <p className="chrome-text font-display font-extrabold text-center leading-[0.95] text-[14vw] wide:text-[11vw]">
        SOFTWARE
        <br />
        ENGINEER
      </p>
      <img src="/profile/chit-naing-waist-up.webp" alt="" className="absolute max-w-none top-[calc(92px+24vw)] h-[123vw] wide:top-auto wide:bottom-0 wide:h-[88svh]" />
    </div>
  );
}
