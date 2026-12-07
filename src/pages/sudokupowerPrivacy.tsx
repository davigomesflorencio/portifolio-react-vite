import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import PrivacyPage from "../components/common/privacyPage";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/sudokuPrivacyPolicy";

const SudokuPowerPrivacy = () => {
  const { t, i18n } = useTranslation();
  useSeo(
    t("seo.sudokuPrivacy.title"),
    t("seo.sudokuPrivacy.description"),
    "/sudokupower/privacy-policy"
  );

  return (
    <PrivacyPage
      appName="Sudoku Powers"
      backTo="/sudokupower"
      sections={getPrivacyPolicySections(i18n.language)}
      lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
      summary={PRIVACY_POLICY_SUMMARY}
    />
  );
};

export default SudokuPowerPrivacy;
