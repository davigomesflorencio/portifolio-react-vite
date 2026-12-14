import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";
import Card from "../common/card";
import { useTranslation } from "react-i18next";

const Works = () => {
  const { t } = useTranslation();
  return (
    <div className="works">
      <Card
        icon={faBriefcase}
        title={t("homepage.experiences")}
        body={
          <ol className="relative ml-[15px] mb-8 border-l-2 border-tertiary">
            {INFO.works.map((work) => {
              const key = "contributions" in work ? work.contributions : undefined;
              return (
                <li key={work.company + work.duration} className="relative pl-8 pb-8 last:pb-0">
                  <img
                    src={work.logo}
                    width={30}
                    height={30}
                    loading="lazy"
                    decoding="async"
                    alt={work.company}
                    className="absolute -left-[16px] top-0 h-[30px] w-[30px] rounded-full bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.1)]"
                  />
                  <div className="text-[18px] text-tertiary">{work.duration}</div>
                  <div className="text-[18px] font-bold text-secondary">
                    {work.company}
                  </div>
                  <div className="text-[16px] text-secondary">{work.title}</div>
                  {key && (
                    <div className="mt-3">
                      <div className="text-[16px] font-bold text-secondary">
                        {t(`homepage.${key}Title`)}
                      </div>
                      <ul className="list-disc pl-6 mt-2 space-y-1 text-[16px] leading-[24px] text-secondary">
                        {(
                          t(`homepage.${key}Items`, {
                            returnObjects: true,
                          }) as string[]
                        ).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        }
      />
    </div>
  );
};

export default Works;
