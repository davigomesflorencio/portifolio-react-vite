import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import PrivacyPage from "../components/common/privacyPage";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/faceDetectorPrivacyPolicy";

const FaceDetectorPrivacy = () => {
  const { t, i18n } = useTranslation();
  useSeo(
    t("seo.facedetectorPrivacy.title"),
    t("seo.facedetectorPrivacy.description"),
    "/facedetector-mlkit/privacy-policy"
  );

  return (
    <PrivacyPage
      appName="Face Detector - DF MLKIT"
      backTo="/facedetector-mlkit"
      sections={getPrivacyPolicySections(i18n.language)}
      lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
      summary={PRIVACY_POLICY_SUMMARY}
    />
  );
};

export default FaceDetectorPrivacy;
