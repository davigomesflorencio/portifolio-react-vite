import { useEffect, useState } from "react";
import LogoLoop, { type LogoItem } from "../common/logoLoop";

const LogoRow = ({
  logos,
  direction = "left",
}: {
  logos: LogoItem[];
  direction?: "left" | "right";
}) => {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsDark(document.documentElement.classList.contains("dark")),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mt-10 h-[120px] overflow-hidden">
      <LogoLoop
        logos={logos}
        speed={80}
        direction={direction}
        logoHeight={80}
        gap={60}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor={isDark ? "#1a1a1a" : "#ffffff"}
        ariaLabel="Tecnologias"
      />
    </div>
  );
};

export default LogoRow;
