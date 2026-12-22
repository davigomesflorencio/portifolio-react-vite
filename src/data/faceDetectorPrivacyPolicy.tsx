import type { PrivacySection } from "./screenshotPrivacyPolicy";

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 21 de dezembro de 2026",
  en: "Last updated: December 21, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "Este app não realiza reconhecimento facial biométrico, apenas detecção genérica de rostos no próprio aparelho (Android e iOS). Nenhuma imagem ou dado facial sai do seu dispositivo.",
  en: "This app does not perform biometric facial recognition, only generic face detection on your device (Android and iOS). No images or facial data ever leave your device.",
};

const sectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: (
      <p>
        O <strong>Face Detector - DF MLKIT</strong> (Android:{" "}
        <code>com.davi.dev.face_detect_scan</code>; iOS:{" "}
        <code>com.davi.dev.faceDetectScan</code>) é um aplicativo desenvolvido por{" "}
        <strong>Davi Gomes Florencio</strong> que utiliza o{" "}
        <strong>ML Kit do Google</strong> para detecção de rostos em tempo real
        e em imagens selecionadas pelo usuário. Esta política descreve como
        seus dados são tratados nas versões <strong>Android</strong> e{" "}
        <strong>iOS</strong>, garantindo transparência, segurança e
        conformidade com as diretrizes do Google, da Apple e leis de privacidade
        aplicáveis.
      </p>
    ),
  },
  {
    title: "2. Coleta e Processamento de Dados",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-base mb-2">
            2.1 Processamento pelo ML Kit
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              A detecção de rostos pela câmera, em fotos da galeria e (no
              Android) a malha facial (<em>Face Mesh</em>) ocorre{" "}
              <strong>inteiramente no dispositivo (on-device)</strong>.
            </li>
            <li>
              <strong>
                Nenhuma imagem, vídeo ou dado facial é enviado a servidores
                externos.
              </strong>
            </li>
            <li>
              Os dados processados <strong>não são armazenados</strong> após o
              uso.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            2.2 Permissões Requeridas
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-zinc-800">
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Permissão
                  </th>
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Plataforma
                  </th>
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Finalidade
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Câmera</code> (<code>CAMERA</code> /{" "}
                    <code>NSCameraUsageDescription</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android e iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Captura de vídeo em tempo real e fotos para detecção facial
                    local.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Armazenamento / Galeria</code> (Opcional —{" "}
                    <code>NSPhotoLibraryUsageDescription</code> / seletor do
                    sistema)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android e iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Selecionar imagens da galeria para detecção facial local ou
                    salvar imagens processadas no dispositivo (se habilitado pelo
                    usuário).
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Internet</code> (Opcional — <code>INTERNET</code>,{" "}
                    <code>AD_ID</code> /{" "}
                    <code>NSUserTrackingUsageDescription</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android e iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Atualizações do app, carregamento de fontes (Google Fonts),
                    exibição de anúncios (<strong>Google AdMob</strong>) com
                    gestão de consentimento (UMP / ATT) e análises técnicas de
                    uso.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Microfone</code> (<code>RECORD_AUDIO</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Declarada automaticamente pelo plugin de câmera do Flutter; o
                    aplicativo não grava, processa nem envia áudio.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            2.3 Dados Opcionais e Sinais Técnicos
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Dados de diagnóstico (logs):</strong> coletados apenas com
              consentimento ou por meio dos SDKs integrados para melhorias de
              estabilidade no app.
            </li>
            <li>
              <strong>Metadados do dispositivo (modelo, SO):</strong> usados
              para otimização de desempenho e compatibilidade.
            </li>
            <li>
              <strong>Identificadores de publicidade:</strong> na exibição de
              anúncios pelo Google AdMob, podem ser usados o{" "}
              <code>AD_ID</code> (Android) ou o identificador de rastreamento
              (IDFA no iOS, somente mediante autorização explícita via{" "}
              <em>App Tracking Transparency — ATT</em>).
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "3. Uso dos Dados",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Funcionalidade principal:</strong> detecção facial{" "}
          <strong>100% local</strong>, sem envio de imagens ou rostos a
          terceiros.
        </li>
        <li>
          <strong>Melhorias no app:</strong> análise de erros e desempenho
          (dados anônimos agregados).
        </li>
        <li>
          <strong>Exibição de anúncios:</strong> entrega e medição de banners
          (Android e iOS) e intersticiais (Android) via Google AdMob, conforme
          suas escolhas de consentimento.
        </li>
        <li>
          <strong>
            Nenhum dado facial ou imagem é compartilhado, vendido ou utilizado
            para identificação pessoal.
          </strong>
        </li>
      </ul>
    ),
  },
  {
    title: "4. Compartilhamento de Dados",
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Zero compartilhamento</strong> de imagens, vídeos ou dados
          faciais.
        </li>
        <li>
          Dados agregados e anônimos (estatísticas de uso e desempenho) podem
          ser utilizados para análises.
        </li>
        <li>
          <strong>Publicidade (Google AdMob):</strong> o app exibe banners
          (Android e iOS) e anúncios intersticiais (Android) via{" "}
          <strong>Google AdMob</strong>, que pode utilizar identificadores do
          dispositivo, localização aproximada (por IP) e sinais técnicos conforme
          o consentimento do usuário (via Google UMP e, no iOS,{" "}
          <em>App Tracking Transparency</em>) para entrega e medição de
          anúncios. Consulte a{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Política de Privacidade do Google
          </a>
          .
        </li>
      </ul>
    ),
  },
  {
    title: "5. Segurança",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Processamento offline:</strong> todo o reconhecimento/detecção
          ocorre no dispositivo, apenas em memória volátil.
        </li>
        <li>
          <strong>Armazenamento local (opcional):</strong> se o usuário
          selecionar ou salvar imagens, elas ficam restritas ao dispositivo.
        </li>
        <li>
          <strong>Sem coleta de dados biométricos</strong> (pontos faciais,
          geometria do rosto, etc. não são armazenados nem transmitidos).
        </li>
      </ul>
    ),
  },
  {
    title: "6. Alterações na Política",
    content: (
      <>
        <p className="mb-2">Mudanças serão comunicadas via:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Notificação ou atualização exibida no app.</li>
          <li>Publicação nesta página com a data de revisão atualizada.</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Seus Direitos",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Revogar permissões</strong> a qualquer momento nas
          configurações do dispositivo (Android:{" "}
          <em>
            Configurações &gt; Apps &gt; Face Detector - DF MLKIT &gt;
            Permissões
          </em>
          ; iOS: <em>Ajustes &gt; Face Detector - DF MLKIT</em> para Câmera,
          Fotos e Rastreamento).
        </li>
        <li>
          <strong>Gerenciar preferências de anúncios:</strong> redefina ou
          desative a personalização de anúncios em{" "}
          <em>Configurações &gt; Google &gt; Anúncios</em> (Android) ou{" "}
          <em>Ajustes &gt; Privacidade e Segurança &gt; Rastreamento</em>{" "}
          (iOS), além das opções de consentimento exibidas no app.
        </li>
        <li>
          <strong>Solicitar exclusão de dados</strong> (se aplicável, para logs
          ou imagens salvas localmente) ou desinstalar o app a qualquer momento.
        </li>
      </ul>
    ),
  },
  {
    title: "8. Contato e Observações",
    content: (
      <div className="space-y-3">
        <p>
          Dúvidas ou solicitações? Entre em contato:{" "}
          <a
            href="mailto:davigomesflorencio@gmail.com"
            className="text-cyan-600 dark:text-cyan-400 underline"
          >
            davigomesflorencio@gmail.com
          </a>{" "}
          (Desenvolvedor: Davi Gomes Florencio).
        </p>
        <p className="text-xs text-gray-600 dark:text-zinc-400">
          <strong>Observação:</strong> este app{" "}
          <strong>não realiza reconhecimento facial biométrico</strong> (como
          identificação de indivíduos), apenas detecção genérica de rostos.
          Consulte as{" "}
          <a
            href="https://developers.google.com/ml-kit/terms"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Políticas do ML Kit do Google
          </a>{" "}
          para mais informações.
        </p>
      </div>
    ),
  },
];

const sectionsEn: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: (
      <p>
        <strong>Face Detector - DF MLKIT</strong> (Android:{" "}
        <code>com.davi.dev.face_detect_scan</code>; iOS:{" "}
        <code>com.davi.dev.faceDetectScan</code>) is an application developed by{" "}
        <strong>Davi Gomes Florencio</strong> that uses{" "}
        <strong>Google ML Kit</strong> for real-time face detection and
        user-selected image detection. This policy describes how your data is
        handled on both <strong>Android</strong> and <strong>iOS</strong>,
        ensuring transparency, security, and compliance with Google, Apple, and
        applicable privacy laws.
      </p>
    ),
  },
  {
    title: "2. Data Collection and Processing",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-base mb-2">
            2.1 Processing by ML Kit
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Face detection via the camera, gallery photos, and (on Android)
              <em> Face Mesh</em> detection occur{" "}
              <strong>entirely on-device</strong>.
            </li>
            <li>
              <strong>
                No images, videos, or facial data are sent to external servers.
              </strong>
            </li>
            <li>
              Processed data is <strong>not stored</strong> after use.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            2.2 Required Permissions
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-zinc-800">
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Permission
                  </th>
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Platform
                  </th>
                  <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Camera</code> (<code>CAMERA</code> /{" "}
                    <code>NSCameraUsageDescription</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android &amp; iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Real-time video capture and photos for on-device face
                    detection.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Storage / Photos</code> (Optional —{" "}
                    <code>NSPhotoLibraryUsageDescription</code> / system picker)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android &amp; iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Select gallery images for local face detection or save
                    processed images on-device (if enabled by the user).
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Internet</code> (Optional — <code>INTERNET</code>,{" "}
                    <code>AD_ID</code> /{" "}
                    <code>NSUserTrackingUsageDescription</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android &amp; iOS
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    App updates, font loading (Google Fonts), displaying ads (
                    <strong>Google AdMob</strong>) with consent management (UMP
                    / ATT), and technical usage analytics.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    <code>Microphone</code> (<code>RECORD_AUDIO</code>)
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Android
                  </td>
                  <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                    Automatically declared by the Flutter camera plugin; the app
                    does not record, process, or transmit audio.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            2.3 Optional Data and Technical Signals
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Diagnostic data (logs):</strong> collected only with
              consent or via integrated SDKs to improve app stability.
            </li>
            <li>
              <strong>Device metadata (model, OS):</strong> used for performance
              and compatibility optimization.
            </li>
            <li>
              <strong>Advertising identifiers:</strong> when serving ads via
              Google AdMob, the <code>AD_ID</code> (Android) or IDFA (iOS, only
              when explicitly authorized via{" "}
              <em>App Tracking Transparency — ATT</em>) may be used.
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "3. Use of Data",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Core functionality:</strong> <strong>100% local</strong>{" "}
          face detection with no images or facial data sent to third parties.
        </li>
        <li>
          <strong>App improvements:</strong> error and performance analysis
          (aggregated anonymous data).
        </li>
        <li>
          <strong>Ad delivery:</strong> serving and measuring banner ads
          (Android &amp; iOS) and interstitial ads (Android) via Google AdMob
          according to your consent choices.
        </li>
        <li>
          <strong>
            No facial data or image is shared, sold, or used for personal
            identification.
          </strong>
        </li>
      </ul>
    ),
  },
  {
    title: "4. Data Sharing",
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Zero sharing</strong> of images, videos, or facial data.
        </li>
        <li>
          Aggregated anonymous data (usage and performance statistics) may be
          used for analytics.
        </li>
        <li>
          <strong>Advertising (Google AdMob):</strong> the app displays banner
          ads (Android &amp; iOS) and interstitial ads (Android) through{" "}
          <strong>Google AdMob</strong>, which may use device identifiers,
          approximate location (derived from IP), and technical signals based on
          user consent (via Google UMP and, on iOS,{" "}
          <em>App Tracking Transparency</em>) for ad delivery and measurement.
          See the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Google Privacy Policy
          </a>
          .
        </li>
      </ul>
    ),
  },
  {
    title: "5. Security",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Offline processing:</strong> all face detection happens on
          the device in volatile memory only.
        </li>
        <li>
          <strong>Local storage (optional):</strong> if you select or save
          images, they stay strictly on your device.
        </li>
        <li>
          <strong>No biometric data collection</strong> (facial landmarks, face
          geometry, etc. are neither stored nor transmitted).
        </li>
      </ul>
    ),
  },
  {
    title: "6. Changes to This Policy",
    content: (
      <>
        <p className="mb-2">Updates will be communicated via:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>In-app notice or update.</li>
          <li>Publication on this page with an updated revision date.</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Your Rights",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Revoke permissions</strong> at any time in device settings
          (Android:{" "}
          <em>
            Settings &gt; Apps &gt; Face Detector - DF MLKIT &gt; Permissions
          </em>
          ; iOS: <em>Settings &gt; Face Detector - DF MLKIT</em> for Camera,
          Photos, and Tracking).
        </li>
        <li>
          <strong>Manage ad preferences:</strong> reset or limit ad
          personalization in <em>Settings &gt; Google &gt; Ads</em> (Android) or{" "}
          <em>Settings &gt; Privacy &amp; Security &gt; Tracking</em> (iOS), as
          well as via in-app consent prompts.
        </li>
        <li>
          <strong>Request data deletion</strong> (if applicable, for locally
          saved logs or images) or uninstall the app at any time.
        </li>
      </ul>
    ),
  },
  {
    title: "8. Contact and Notes",
    content: (
      <div className="space-y-3">
        <p>
          Questions or requests? Contact:{" "}
          <a
            href="mailto:davigomesflorencio@gmail.com"
            className="text-cyan-600 dark:text-cyan-400 underline"
          >
            davigomesflorencio@gmail.com
          </a>{" "}
          (Developer: Davi Gomes Florencio).
        </p>
        <p className="text-xs text-gray-600 dark:text-zinc-400">
          <strong>Note:</strong> this app{" "}
          <strong>does not perform biometric facial recognition</strong> (such
          as identifying individuals), only generic face detection. See the{" "}
          <a
            href="https://developers.google.com/ml-kit/terms"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Google ML Kit Policies
          </a>{" "}
          for more details.
        </p>
      </div>
    ),
  },
];

export const getPrivacyPolicySections = (lang: string) =>
  lang.startsWith("en") ? sectionsEn : sectionsPt;
