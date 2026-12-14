import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";

type Phase = { t: string; i: string[] };

const Roadmap = () => {
  const { t } = useTranslation();
  useSeo(t("seo.roadmap.title"), t("seo.roadmap.description"), "/roadmap");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <NavBar active="roadmap" />
        <div className="content-wrapper">
          <div className="flex flex-col pt-[120px] max-sm:pt-[60px]">
            <h1 className="title !w-full text-center">{t("roadmap.title")}</h1>
            <p className="subtitle !w-full text-center dark:text-[#f4f4f5]">
              {t("roadmap.subtitle")}
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
            {(["android", "ios"] as const).map((os) => (
              <section key={os} className="w-full mt-10">
                <h2 className="text-[28px] font-bold text-secondary mb-4">
                  {t(`roadmap.${os}`)}
                </h2>
                <ol className="border-l-2 border-secondary pl-6 space-y-6">
                  {(
                    t(`roadmap.${os}_phases`, { returnObjects: true }) as Phase[]
                  ).map((p) => (
                    <li key={p.t}>
                      <h3 className="text-[20px] font-bold dark:text-[#f4f4f5]">
                        {p.t}
                      </h3>
                      <ul className="list-disc pl-6 mt-2 text-[18px] leading-[26px] dark:text-[#f4f4f5]">
                        {p.i.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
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

export default Roadmap;
