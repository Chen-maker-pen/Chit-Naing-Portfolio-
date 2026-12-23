import type { PointerEvent, ReactNode } from "react";
import { cn } from "../../lib/utils";

const MAX_DEGREES = 9;

/** Leans its content toward the pointer in 3D, with a light that follows. Touch screens just get the content. */
export default function Tilt({ className, children }: { className?: string; children: ReactNode }) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style } = event.currentTarget;
    style.setProperty("--tilt-x", `${(0.5 - y) * MAX_DEGREES * 2}deg`);
    style.setProperty("--tilt-y", `${(x - 0.5) * MAX_DEGREES * 2}deg`);
    style.setProperty("--light-x", `${x * 100}%`);
    style.setProperty("--light-y", `${y * 100}%`);
  };
  const leave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };
  return (
    <div onPointerMove={move} onPointerLeave={leave} className={cn("tilt", className)}>
      {children}
    </div>
  );
}
