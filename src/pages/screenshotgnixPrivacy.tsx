import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import PrivacyPage from "../components/common/privacyPage";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/screenshotPrivacyPolicy";

const ScreenshotGnixPrivacy = () => {
  const { t, i18n } = useTranslation();
  useSeo(
    t("seo.screenshotPrivacy.title"),
    t("seo.screenshotPrivacy.description"),
    "/screenshot/privacy-policy"
  );

  return (
    <PrivacyPage
      appName="Screenshot Gnix"
      backTo="/screenshot"
      sections={getPrivacyPolicySections(i18n.language)}
      lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
      summary={PRIVACY_POLICY_SUMMARY}
    />
  );
};

export default ScreenshotGnixPrivacy;
