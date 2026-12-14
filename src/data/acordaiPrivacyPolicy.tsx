import type { PrivacySection } from "./screenshotPrivacyPolicy";

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 14 de dezembro de 2026",
  en: "Last updated: December 14, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "O Acordaí não coleta dados pessoais. Seus alarmes ficam no seu relógio.",
  en: "Acordaí does not collect personal data. Your alarms stay on your watch.",
};

const sectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: <p>O Acordaí (davi.android.alarmapp) é um despertador para relógios Wear OS desenvolvido por Davi Gomes Florencio.</p>,
  },
  {
    title: "2. Dados coletados",
    content: <p>O aplicativo não coleta nem compartilha dados pessoais. Não há cadastro, login, anúncios, ferramentas de análise nem rastreamento.</p>,
  },
  {
    title: "3. Dados guardados no seu relógio",
    content: <p>Seus alarmes (horário, dias, toque, vibração e soneca) ficam salvos somente no seu relógio. O desenvolvedor não tem acesso a eles.</p>,
  },
  {
    title: "4. Internet",
    content: <p>O aplicativo não tem permissão de internet e não se conecta a nenhum servidor. A fonte do texto é fornecida pelo Google Play Services.</p>,
  },
  {
    title: "5. Permissões",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Alarmes exatos, serviço em primeiro plano e início após reiniciar: tocar na hora certa, mesmo depois de o relógio reiniciar.</li>
        <li>Notificações, alerta em tela cheia e vibração: avisar quando um alarme toca.</li>
        <li>Arquivos de áudio: tocar o som que você escolher. Nenhum arquivo de áudio é copiado ou enviado.</li>
        <li>Estado da rede: incluída pela biblioteca do Android que executa tarefas em segundo plano. Ela não dá acesso à internet.</li>
      </ul>
    ),
  },
  {
    title: "6. Backup do sistema",
    content: <p>Se o backup do Android estiver ativado, seus alarmes podem ser incluídos na cópia de segurança da sua conta Google, que é controlada por você.</p>,
  },
  {
    title: "7. Como apagar seus dados",
    content: <p>Exclua os alarmes no aplicativo, limpe os dados do app nas configurações do relógio ou desinstale o aplicativo.</p>,
  },
  {
    title: "8. Crianças",
    content: <p>O aplicativo não coleta dados pessoais de ninguém, incluindo crianças.</p>,
  },
  {
    title: "9. Alterações",
    content: <p>Mudanças nesta política serão publicadas nesta página, com a data de atualização.</p>,
  },
  {
    title: "10. Contato",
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
    content: <p>Acordaí (davi.android.alarmapp) is an alarm clock for Wear OS watches developed by Davi Gomes Florencio.</p>,
  },
  {
    title: "2. Data collected",
    content: <p>The app does not collect or share personal data. There is no sign-up, login, ads, analytics or tracking.</p>,
  },
  {
    title: "3. Data stored on your watch",
    content: <p>Your alarms (time, days, ringtone, vibration and snooze) are stored only on your watch. The developer has no access to them.</p>,
  },
  {
    title: "4. Internet",
    content: <p>The app has no internet permission and does not connect to any server. The text font is provided by Google Play services.</p>,
  },
  {
    title: "5. Permissions",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Exact alarms, foreground service and start after reboot: ring at the right time, even after the watch restarts.</li>
        <li>Notifications, full-screen alerts and vibration: alert you when an alarm rings.</li>
        <li>Audio files: play the ringtone you choose. No audio file is copied or sent.</li>
        <li>Network state: added by the Android library that runs tasks in the background. It does not give internet access.</li>
      </ul>
    ),
  },
  {
    title: "6. System backup",
    content: <p>If Android backup is on, your alarms may be included in the backup of your Google account, which you control.</p>,
  },
  {
    title: "7. How to delete your data",
    content: <p>Delete the alarms in the app, clear the app data in the watch settings or uninstall the app.</p>,
  },
  {
    title: "8. Children",
    content: <p>The app does not collect personal data from anyone, including children.</p>,
  },
  {
    title: "9. Changes",
    content: <p>Changes to this policy will be published on this page, with the update date.</p>,
  },
  {
    title: "10. Contact",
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
