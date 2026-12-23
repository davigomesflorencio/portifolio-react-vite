import React, { useEffect, useState } from "react";

import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDownload, faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

import NavBar from "../components/common/navBar";
import Works from "../components/homepage/works";

import INFO from "../data/user";
import WorkedApps from "../components/homepage/workedApps";
import Footer from "../components/common/fotter";
import FadeContent from "../components/common/fadeContent";
import GradientText from "../components/common/gradientText";
import Particles from "../components/common/particles";
import LogoLoop from "../components/common/logoLoop";
import TiltedCard from "../components/common/tiltedCard";
import { withSrcSet, LOGO_SIZE } from "../components/common/logoSrcSet";
import useSeo from "../components/common/useSeo";

const imageLogosMobile = withSrcSet([
  {
    src: "/mobile/android.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Android",
    href: "https://android.com",
  },
  {
    src: "/mobile/apple.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Apple",
    href: "https://www.apple.com/",
  },
  {
    src: "/mobile/dart.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Dart",
    href: "https://dart.dev",
  },
  {
    src: "/mobile/firebase.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Firebase",
    href: "https://firebase.google.com/",
  },
  {
    src: "/mobile/flutter.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Flutter",
    href: "https://flutter.dev/",
  },
  {
    src: "/mobile/idea.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Idea",
    href: "https://www.jetbrains.com/idea/",
  },
  {
    src: "/mobile/java.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Java",
    href: "https://www.java.com/",
  },
  {
    src: "/mobile/kotlin.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Kotlin",
    href: "https://kotlinlang.org/",
  },
  {
    src: "/mobile/ktor.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Ktor",
    href: "https://ktor.io/",
  },
  {
    src: "/mobile/swift.webp",
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alt: "Swift",
    href: "https://developer.apple.com/swift/",
  },
]);

// Início da carreira como dev; o tempo é calculado, não digitado.
const DEV_SINCE_YEAR = 2021;

const Homepage = () => {
  const { t } = useTranslation();
  useSeo(t("seo.home.title"), t("seo.home.description"), "/");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const theme = localStorage.getItem("theme");
    return theme === "dark";
  });

  const fadeOutColor = isDarkMode ? "#1a1a1a" : "#ffffff";

  useEffect(() => {
    window.scrollTo(0, 0);

    // Monitorar mudanças de tema
    const handleThemeChange = () => {
      const theme = localStorage.getItem("theme");
      setIsDarkMode(theme === "dark");
    };

    // Observer para mudanças na classe 'dark' do HTML
    const observer = new MutationObserver(() => {
      const theme = localStorage.getItem("theme");
      setIsDarkMode(theme === "dark");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Listener para mudanças de storage
    window.addEventListener("storage", handleThemeChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", handleThemeChange);
    };
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <div
          style={{
            width: "100%",
            height: "800px",
            position: "absolute",
            pointerEvents: "none",
            marginInline: "auto",
          }}
        >
          <Particles
            particleColors={["#00d3f2"]}
            particleCount={200}
            particleSpread={5}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover
            alphaParticles={false}
            disableRotation={false}
            pixelRatio={2}
          />
        </div>
        <NavBar active="home" />
        <div className="content-wrapper">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10 w-auto mt-[150px]">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-75 h-75 ml-0 lg:ml-0 shrink-0">
                <FadeContent
                  blur={true}
                  duration={1000}
                  ease="ease-out"
                  initialOpacity={0}
                >
                  <TiltedCard
                    imageSrc="/home.webp"
                    imageSrcSet="/home-300.webp 300w, /home-450.webp 450w, /home.webp 590w"
                    imageSizes="300px"
                    altText="Davi Gomes Florencio"
                    captionText="Davi Gomes Florencio"
                    containerHeight="300px"
                    containerWidth="300px"
                    imageHeight="300px"
                    imageWidth="300px"
                    rotateAmplitude={12}
                    scaleOnHover={1.05}
                    showMobileWarning={false}
                    showTooltip
                    displayOverlayContent
                    // overlayContent={}
                  />
                </FadeContent>
              </div>
              <a
                href={INFO.main.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-[20px] px-6 py-3 text-sm font-medium text-black dark:text-white bg-cyan-400 rounded-lg mt-6 hover:bg-secondary transition-all duration-300 shadow-lg"
              >
                <FontAwesomeIcon icon={faDownload} className="mr-2" />
                Download CV
              </a>
              <div className="flex items-center gap-5 mt-6">
                <a
                  href={INFO.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FontAwesomeIcon
                    icon={faGithub}
                    aria-hidden="true"
                    className="text-[35px] text-secondary hover:text-primary transition-colors duration-200"
                  />
                </a>
                <a
                  href={INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FontAwesomeIcon
                    icon={faLinkedin}
                    aria-hidden="true"
                    className="text-[35px] text-secondary hover:text-primary transition-colors duration-200"
                  />
                </a>
                <a
                  href={`mailto:${INFO.main.email}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`E-mail ${INFO.main.email}`}
                >
                  <FontAwesomeIcon
                    icon={faMailBulk}
                    aria-hidden="true"
                    className="text-[35px] text-secondary hover:text-primary transition-colors duration-200"
                  />
                </a>
              </div>
            </div>
            <div className="flex flex-col max-w-[720px] text-center lg:text-left">
              <h1 className="title !w-[100%] lg:!w-[100%] text-center lg:text-left">
                <span className="sr-only">{INFO.main.name} — </span>
                <GradientText
                  colors={["#258176", "#CF85CD", "#00d3f2"]}
                  animationSpeed={8}
                  showBorder={false}
                  className="custom-class lg:!mx-0"
                >
                  {t("homepage.title")}
                </GradientText>
              </h1>
              <p className="text-center lg:text-left text-[20px] font-bold text-secondary">
                {t("roadmap.years_label", {
                  count: new Date().getFullYear() - DEV_SINCE_YEAR,
                })}
              </p>
              <p className="mt-2 text-[18px] leading-[26px] dark:text-[#f4f4f5]">
                {t("roadmap.summary")}
              </p>
              <div className="mt-4 text-[18px] leading-[26px] whitespace-pre-line dark:text-[#f4f4f5]">
                {t("homepage.description")}
              </div>
            </div>
          </div>

          <div className="pt-[50px]">
            <div className="w-full mt-10 title text-center">
              <h2>{t("playstore.worked")}</h2>
            </div>

            <WorkedApps />

            <div className="w-full mt-10 title text-center">
              <h2>{t("homepage.technologies")}</h2>
            </div>

            <div className="w-full mt-5 subtitle text-center">
              <h3>{t("homepage.mobileStack")}</h3>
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
                logos={imageLogosMobile}
                speed={100}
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

            <div className="w-full mt-10 title text-center">
              <h2>{t("homepage.experiences")}</h2>
            </div>

            <div className="flex flex-col lg:flex-row mt-10">
              <div className="flex-1 ml-[30px]">
                <Works />
              </div>

              {/* <div className="flex-1 ml-[30px]">
                <Tecnology />
              </div> */}
            </div>

            <div className="page-footer">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Homepage;
