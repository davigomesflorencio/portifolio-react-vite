import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";

import NavBar from "../components/common/navBar";
import Socials from "../components/about/socials";

import Academic from "../components/homepage/academic";
import StackLoops from "../components/about/stackLoops";
import Certificates from "../components/about/certificates";
import Footer from "../components/common/fotter";
import Stack from "../components/about/stack";
import WearableStack from "../components/about/wearable_stack";
import ComplementStack from "../components/about/complement_stack";
import AnalistStack from "../components/about/analist_stack";
import Particles from "../components/common/particles";

const About = () => {
  const { t } = useTranslation();
  useSeo(t("seo.about.title"), t("seo.about.description"), "/about");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <div
          style={{
            width: "100%",
            height: "50vh",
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
        <NavBar active="about" />
        <div className="content-wrapper">
          <div className="flex flex-col h-full m-0 pt-[120px] max-sm:pt-[60px] ">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-full">
                <h1 className="title !w-full text-center">
                  {t("about.title")}
                </h1>

                <div className="subtitle !w-full max-lg:pt-5 dark:text-[#f4f4f5]">
                  {t("about.greeting")}
                  {t("about.intro_mobile")}
                  <Stack />
                  <br />
                  <br />
                  {t("about.experience_android")}
                  <WearableStack />
                  <br />
                  <br />
                  {t("about.experience_backend")}
                  <ComplementStack />
                  <StackLoops />
                  <br />
                  <br />
                  {t("about.experience_data")}
                  <AnalistStack />
                  <br />
                  <br />
                  {t("about.experience_career")}
                  <div className="mt-10">
                    <Academic />
                  </div>
                  <div className="mt-10">
                    <Certificates />
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:hidden pt-[30px] flex">
              <Socials />
            </div>
          </div>
          <div className="page-footer mt-9">
            <Footer />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default About;
