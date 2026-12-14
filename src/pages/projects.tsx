import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import AllProjects from "../components/projects/allProjects";
import Footer from "../components/common/fotter";
import Particles from "../components/common/particles";
import ClickSpark from "../components/common/clickSpark";

const Projects = () => {
  const { t } = useTranslation();
  useSeo(t("seo.projects.title"), t("seo.projects.description"), "/projects");
  useEffect(() => {
    window.scrollTo(0, 0);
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
        <NavBar active="projects" />
        <div className="content-wrapper">
          <ClickSpark
            sparkColor="#00d3f2"
            sparkSize={10}
            sparkRadius={25}
            sparkCount={8}
            duration={400}
          >
            <div className="flex flex-col h-full m-0 pt-[120px]">
              <h1 className="title !w-full text-center">
                {t("projects.title")}
              </h1>

              <div className="pt-10">
                <AllProjects />
              </div>
            </div>
          </ClickSpark>
          <div className="page-footer">
            <Footer />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Projects;
