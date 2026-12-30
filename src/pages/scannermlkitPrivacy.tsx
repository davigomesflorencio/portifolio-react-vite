import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import PrivacyPage from "../components/common/privacyPage";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/scannerMlkitPrivacyPolicy";

const ScannerMLKitPrivacy = () => {
  const { t, i18n } = useTranslation();
  useSeo(
    t("seo.scannerPrivacy.title"),
    t("seo.scannerPrivacy.description"),
    "/scanner-mlkit/privacy-policy"
  );

  return (
    <PrivacyPage
      appName="Scanner MLKit"
      backTo="/scanner-mlkit"
      sections={getPrivacyPolicySections(i18n.language)}
      lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
      summary={PRIVACY_POLICY_SUMMARY}
    />
  );
};

export default ScannerMLKitPrivacy;
