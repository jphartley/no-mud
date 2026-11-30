import { useEffect, useState, type ReactNode } from "react";

const FRAME_WIDTH = 414;
const FRAME_HEIGHT = 868;

export function PhoneFrame({ children }: { children: ReactNode }) {
  const [viewport, setViewport] = useState(() => frameFor(window.innerWidth, window.innerHeight));

  useEffect(() => {
    const update = () => setViewport(frameFor(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!viewport.desktop) {
    return <div className="phone-bleed">{children}</div>;
  }

  const { scale } = viewport;
  return (
    <div className="phone-desk">
      <div className="phone-scale" style={{ width: FRAME_WIDTH * scale, height: FRAME_HEIGHT * scale }}>
        <div className="phone-bezel" style={{ transform: `scale(${scale})` }}>
          <div className="phone-screen is-desktop-screen">
            <div className="phone-speaker" aria-hidden="true" />
            {children}
            <div className="phone-home" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

function frameFor(width: number, height: number): { desktop: boolean; scale: number } {
  const desktop = width >= 520;
  return {
    desktop,
    scale: desktop ? Math.min(1, (height - 40) / FRAME_HEIGHT) : 1,
  };
}
