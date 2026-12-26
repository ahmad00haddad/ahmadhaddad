import { useEffect } from "react";
import logo from "@/assets/logo-calligraphy.webp";

/** Runs in <head>: plays the intro on the first home page visit of each browser session. */
export const LOGO_INTRO_SCRIPT = `try{if(location.pathname==="/"&&!sessionStorage.getItem("logoIntro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("logoIntro","1");document.documentElement.classList.add("logo-intro");new Image().src=${JSON.stringify(logo)}}}catch(e){}`;

// Pen strokes in writing order, traced over the calligraphy: [path, pen width, seconds].
const STROKES: [string, number, number][] = [
  // أحمد
  ["M1036 362C1040 440 1120 480 1200 535S1310 610 1326 692", 84, 0.22],
  [
    "M1440 632L1050 642C1000 585 950 580 905 625S840 675 790 645S480 650 380 652S200 660 180 596",
    92,
    0.5,
  ],
  ["M1300 612C1180 605 1120 520 1010 522S900 570 850 645", 84, 0.2],
  ["M1058 530L1050 625M1062 560L1145 625", 54, 0.08],
  ["M950 600C925 690 985 720 1003 790M965 610C1030 650 1050 700 1000 790", 66, 0.18],
  ["M430 508C432 578 460 572 500 572L730 568C790 570 806 600 808 645", 78, 0.25],
  // حدّاد
  ["M870 230C825 310 900 370 970 440S1050 520 1090 590", 100, 0.24],
  ["M1010 465C940 445 900 500 850 495S800 445 730 445S510 480 508 396", 86, 0.3],
  ["M584 298C586 378 610 373 640 373L750 373C810 376 812 420 818 500", 78, 0.22],
  ["M476 108C440 210 510 320 560 420S610 540 610 612", 62, 0.22],
  ["M252 298C254 378 280 373 310 373L410 373C480 376 486 430 480 492", 78, 0.2],
  ["M495 446C400 440 330 450 250 453S180 450 176 396", 86, 0.2],
  ["M668 226C712 310 655 325 640 232M648 285C640 325 600 320 612 246", 46, 0.14],
];

export function LogoIntro() {
  // Without this, coming back to the home page would play it again.
  useEffect(() => {
    const done = setTimeout(() => document.documentElement.classList.remove("logo-intro"), 3000);
    return () => clearTimeout(done);
  }, []);

  // Strokes overlap a little so the pen seems to move without stopping.
  let at = 0.1;
  return (
    <div aria-hidden className="logo-intro-screen">
      <svg viewBox="150 90 1310 710">
        <mask id="logo-pen" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="908">
          {STROKES.map(([d, width, seconds]) => {
            const delay = at;
            at += seconds * 0.6;
            return d
              .split(/(?=M)/)
              .map((part) => (
                <path
                  key={part}
                  d={part}
                  pathLength={1}
                  strokeWidth={width}
                  style={{
                    animationDuration: `${seconds}s`,
                    animationDelay: `${delay.toFixed(2)}s`,
                  }}
                />
              ));
          })}
        </mask>
        <image href={logo} width="1600" height="908" mask="url(#logo-pen)" />
      </svg>
    </div>
  );
}
