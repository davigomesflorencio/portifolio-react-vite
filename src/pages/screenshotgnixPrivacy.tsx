import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/screenshotPrivacyPolicy";

const ScreenshotGnixPrivacy = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const sections = getPrivacyPolicySections(i18n.language);

  useSeo(
    t("seo.screenshotPrivacy.title"),
    t("seo.screenshotPrivacy.description"),
    "/screenshot/privacy-policy"
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <NavBar active="" />
        <div className="content-wrapper">
          <div className="pt-[120px] mb-10">
            <div className="max-w-3xl mx-auto">
              <Link
                to="/screenshot"
                className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline mb-6"
              >
                ← {isEn ? "Back to Screenshot Gnix" : "Voltar para Screenshot Gnix"}
              </Link>

              <h1 className="title w-full! mb-2">
                {isEn
                  ? "Privacy Policy — Screenshot Gnix"
                  : "Política de Privacidade — Screenshot Gnix"}
              </h1>
              <p className="subtitle mb-8">
                {isEn
                  ? PRIVACY_POLICY_LAST_UPDATED.en
                  : PRIVACY_POLICY_LAST_UPDATED.pt}
              </p>

              <div className="space-y-6">
                {sections.map((section) => (
                  <div
                    key={section.title}
                    className="p-6 rounded-xl bg-[#fafafa] dark:bg-[#27272a] border border-gray-200 dark:border-zinc-700"
                  >
                    <h2 className="font-bold text-lg mb-3">{section.title}</h2>
                    <div className="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                ))}

                <div className="p-5 rounded-xl border border-cyan-300 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-900/20 text-center text-sm text-cyan-800 dark:text-cyan-200 italic">
                  {isEn ? PRIVACY_POLICY_SUMMARY.en : PRIVACY_POLICY_SUMMARY.pt}
                </div>
              </div>
            </div>
          </div>

          <div className="page-footer">
            <Footer />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ScreenshotGnixPrivacy;
