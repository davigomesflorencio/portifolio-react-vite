import type { PrivacySection } from "./screenshotPrivacyPolicy";

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 6 de dezembro de 2026",
  en: "Last updated: December 6, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "O Sudoku Powers não coleta dados pessoais. Seu jogo fica no seu aparelho.",
  en: "Sudoku Powers does not collect personal data. Your game stays on your device.",
};

const sectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: <p>O Sudoku Powers (Android: com.davi.dev.sudokupower; iOS: com.davi.dev.sudokupower.Sudokupower) é um jogo de sudoku desenvolvido por Davi Gomes Florencio. Esta política vale para as versões Android e iOS.</p>,
  },
  {
    title: "2. Dados coletados",
    content: <p>O aplicativo não coleta nem compartilha dados pessoais. Não há cadastro, login, anúncios, ferramentas de análise, rastreamento nem uso de identificador de publicidade.</p>,
  },
  {
    title: "3. Dados guardados no seu aparelho",
    content: <p>Partidas em andamento, estatísticas e configurações (tema, realces, animações e vibração) ficam salvas somente no seu aparelho. O desenvolvedor não tem acesso a elas.</p>,
  },
  {
    title: "4. Permissões e internet",
    content: <p>A versão Android declara a permissão de internet, e a versão atual não envia nem recebe dados. Se recursos online forem lançados, como puzzle do dia ou ranking, esta política será atualizada antes. A vibração é usada apenas como retorno tátil do jogo.</p>,
  },
  {
    title: "5. Backup do sistema",
    content: <p>Se o backup do Android (conta Google) ou do iCloud estiver ativado, o sistema operacional pode incluir os dados do jogo na sua cópia de segurança. Esse backup é controlado por você e segue a política do Google ou da Apple.</p>,
  },
  {
    title: "6. Como apagar seus dados",
    content: <p>Desinstale o aplicativo ou, no Android, use Configurações &gt; Apps &gt; Sudoku Powers &gt; Armazenamento &gt; Limpar dados. Cópias em backup são gerenciadas nas configurações da sua conta Google ou do iCloud.</p>,
  },
  {
    title: "7. Crianças",
    content: <p>O aplicativo não coleta dados pessoais de ninguém, incluindo crianças.</p>,
  },
  {
    title: "8. Alterações",
    content: <p>Mudanças nesta política serão publicadas nesta página, com a data de atualização.</p>,
  },
  {
    title: "9. Contato",
    content: (
      <p>
        Dúvidas sobre esta política:{" "}
        <a href="mailto:davigomesflorencio@gmail.com" className="underline">
          davigomesflorencio@gmail.com
        </a>
      </p>
    ),
  },
];

const sectionsEn: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: <p>Sudoku Powers (Android: com.davi.dev.sudokupower; iOS: com.davi.dev.sudokupower.Sudokupower) is a sudoku game developed by Davi Gomes Florencio. This policy applies to the Android and iOS versions.</p>,
  },
  {
    title: "2. Data collected",
    content: <p>The app does not collect or share personal data. There is no sign-up, login, ads, analytics, tracking or use of an advertising identifier.</p>,
  },
  {
    title: "3. Data stored on your device",
    content: <p>Games in progress, statistics and settings (theme, highlights, animations and vibration) are stored only on your device. The developer has no access to them.</p>,
  },
  {
    title: "4. Permissions and internet",
    content: <p>The Android version declares the internet permission, and the current version neither sends nor receives data. If online features are released, such as a daily puzzle or leaderboard, this policy will be updated first. Vibration is used only as haptic feedback.</p>,
  },
  {
    title: "5. System backup",
    content: <p>If Android backup (Google account) or iCloud backup is enabled, the operating system may include game data in your backup. You control that backup, and it follows Google's or Apple's policy.</p>,
  },
  {
    title: "6. How to delete your data",
    content: <p>Uninstall the app or, on Android, go to Settings &gt; Apps &gt; Sudoku Powers &gt; Storage &gt; Clear data. Backup copies are managed in your Google or iCloud account settings.</p>,
  },
  {
    title: "7. Children",
    content: <p>The app does not collect personal data from anyone, including children.</p>,
  },
  {
    title: "8. Changes",
    content: <p>Changes to this policy will be published on this page, with the update date.</p>,
  },
  {
    title: "9. Contact",
    content: (
      <p>
        Questions about this policy:{" "}
        <a href="mailto:davigomesflorencio@gmail.com" className="underline">
          davigomesflorencio@gmail.com
        </a>
      </p>
    ),
  },
];

export const getPrivacyPolicySections = (lang: string) =>
  lang.startsWith("en") ? sectionsEn : sectionsPt;
