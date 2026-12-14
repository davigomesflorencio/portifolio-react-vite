import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";
import Card from "../common/card";
import { useTranslation } from "react-i18next";

const Academic = () => {
  const { t } = useTranslation();
  return (
    <div className="academic">
      <Card
        icon={faBriefcase}
        title={t("homepage.academic")}
        body={
          <ol className="relative ml-[15px] mb-8 border-l-2 border-tertiary">
            {INFO.academic.map((item) => (
              <li
                key={item.title + item.duration}
                className="relative pl-8 pb-8 last:pb-0"
              >
                <img
                  src={item.logo}
                  width={30}
                  height={30}
                  loading="lazy"
                  decoding="async"
                  alt={item.institution}
                  className="absolute -left-[16px] top-0 h-[30px] w-[30px] rounded-full bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.1)]"
                />
                <div className="text-[18px] text-tertiary">{item.duration}</div>
                <div className="text-[18px] font-bold text-secondary">
                  {item.title}
                </div>
                <div className="text-[16px] text-secondary">
                  {item.institution}
                </div>
              </li>
            ))}
          </ol>
        }
      />
    </div>
  );
};

export default Academic;
