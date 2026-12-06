import { Crest } from "@/components/ui/Crest";

/**
 * First-load splash screen. It is pure CSS (see .splash in globals.css): it
 * fades out on its own after about a second, so it can never get stuck, and
 * it is skipped on later page loads in the same browser tab.
 */
export function Splash({ name }: { name: string }) {
  return (
    <div className="splash" aria-hidden>
      <div className="splash-inner">
        <Crest className="h-24 w-auto" />
        <p className="font-display text-lg tracking-[0.2em] text-navy uppercase">
          {name}
        </p>
        <div className="splash-bar" />
      </div>
    </div>
  );
}

/** Runs before the page paints: skip the splash if it was already shown in this tab. */
export const splashScript = `try{var s=sessionStorage;if(s.getItem('hids-splash'))document.documentElement.classList.add('splash-seen');else s.setItem('hids-splash','1')}catch(e){}`;
