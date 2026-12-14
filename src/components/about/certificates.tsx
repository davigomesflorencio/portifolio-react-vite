import { faCertificate } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";

import INFO from "../../data/user";
import Card from "../common/card";

const Certificates = () => {
  const { t } = useTranslation();
  return (
    <Card
      icon={faCertificate}
      title={t("about.certificates")}
      body={
        <ul className="list-disc pl-6 mb-8 space-y-2 text-[16px] text-secondary">
          {INFO.certificates.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      }
    />
  );
};

export default Certificates;
