import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LogoLoop from "../common/logoLoop";
import { withSrcSet, LOGO_SIZE } from "../common/logoSrcSet";

const imageLogosFront = withSrcSet([
  {
    src: "/front/angular.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Angular",
    href: "https://angular.io/",
  },
  {
    src: "/front/css.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "CSS",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    src: "/front/html.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "HTML",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    src: "/front/javascript.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    src: "/front/react.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "React",
    href: "https://reactjs.org/",
  },
  {
    src: "/front/typescript.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "TypeScript",
    href: "https://www.typescriptlang.org/",
  },
  {
    src: "/front/tailwindcss.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "TailwindCSS",
    href: "https://tailwindcss.com/",
  },
  {
    src: "/front/vite.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Vite",
    href: "https://vitejs.dev/",
  },
]);

const stackBackEnd = withSrcSet([
  {
    src: "/back/docker.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Docker",
    href: "https://www.docker.com/",
  },
  {
    src: "/back/fastapi.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "FastAPI",
    href: "https://fastapi.tiangolo.com/",
  },
  {
    src: "/back/jenkins.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Jenkins",
    href: "https://jenkins.io/",
  },
  {
    src: "/back/nodejs.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "NodeJS",
    href: "https://nodejs.org/",
  },
  {
    src: "/back/postman.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Postman",
    href: "https://www.postman.com/",
  },
  {
    src: "/back/python.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Python",
    href: "https://www.python.org/",
  },
  {
    src: "/back/rabbitmq.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "RabbitMQ",
    href: "https://www.rabbitmq.com/",
  },
  {
    src: "/back/sentry.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Sentry",
    href: "https://sentry.io/",
  },
  {
    src: "/back/spring.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Spring",
    href: "https://spring.io/",
  },
]);

const StackLoops = () => {
  const { t } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(
    () => document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsDarkMode(document.documentElement.classList.contains("dark")),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const fadeOutColor = isDarkMode ? "#1a1a1a" : "#ffffff";

  return (
    <>
          <div className="w-full mt-5 subtitle text-center">
            <h3>{t("about.frontStack")}</h3>
          </div>

          <div
            style={{
              height: "200px",
              position: "relative",
              overflow: "hidden",
            }}
            className="top-20"
          >
            <LogoLoop
              logos={imageLogosFront}
              speed={100}
              direction="right"
              logoHeight={80}
              gap={60}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor={fadeOutColor}
              ariaLabel="Technology partners"
            />
          </div>

          <div className="w-full mt-5 subtitle text-center">
            <h3>{t("about.backStack")}</h3>
          </div>

          <div
            style={{
              height: "200px",
              position: "relative",
              overflow: "hidden",
            }}
            className="top-20"
          >
            <LogoLoop
              logos={stackBackEnd}
              speed={120}
              direction="left"
              logoHeight={80}
              gap={60}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor={fadeOutColor}
              ariaLabel="Technology partners"
            />
          </div>
    </>
  );
};

export default StackLoops;
