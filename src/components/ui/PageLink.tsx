import type { ComponentProps, MouseEvent } from "react";
import { navigate } from "../../lib/router";
import { siteAudio } from "../../lib/siteAudio";

/** A real link that changes page with the 3D transition instead of reloading. */
export default function PageLink({ href, onClick, ...props }: ComponentProps<"a"> & { href: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    // Leave "open in new tab" and friends to the browser.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    siteAudio.tap();
    navigate(href);
  };
  return <a href={href} onClick={handleClick} {...props} />;
}
