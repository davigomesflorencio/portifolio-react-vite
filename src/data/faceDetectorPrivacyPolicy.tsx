import type { PrivacySection } from "./screenshotPrivacyPolicy";

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 21 de dezembro de 2026",
  en: "Last updated: December 21, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "Todo o processamento facial acontece localmente no seu aparelho (Android e iOS). Nenhuma imagem ou dado facial é enviado a servidores.",
  en: "All face processing happens locally on your device (Android and iOS). No images or facial data are sent to servers.",
};

const sectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: (
      <p>
        O <strong>Face Detector - DF MLKIT</strong> (exibido como{" "}
        <strong>Face Detector MLkit</strong> no Android, pacote{" "}
        <code>com.davi.dev.face_detect_scan</code>, e como{" "}
        <strong>Face Detect Scan</strong> no iOS, Bundle ID{" "}
        <code>com.davi.dev.faceDetectScan</code>) é um aplicativo desenvolvido por{" "}
        <strong>Davi Gomes Florencio</strong> que utiliza o{" "}
        <strong>Google ML Kit</strong> para detecção de rostos em tempo real e
        em imagens da galeria. Esta política vale para as versões{" "}
        <strong>Android</strong> e <strong>iOS</strong>.
      </p>
    ),
  },
  {
    title: "2. Processamento local (Google ML Kit) e imagens",
    content: (
      <>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>
            A detecção de rostos pela câmera, em fotos da galeria e, no Android,
            a malha facial (<em>Face Mesh</em>) ocorrem{" "}
            <strong>inteiramente no dispositivo (on-device)</strong>.
          </li>
          <li>
            Nenhuma imagem, vídeo, foto selecionada ou dado facial (contornos,
            pontos de referência ou malha) é enviado para servidores externos,
            armazenado em nuvem, vendido ou compartilhado.
          </li>
          <li>
            O aplicativo <strong>não realiza reconhecimento facial biométrico</strong>{" "}
            nem identifica indivíduos — apenas desenha marcações visuais
            genéricas em memória, descartadas imediatamente após a exibição.
          </li>
        </ul>
        <p>
          Mais informações sobre a tecnologia utilizada:{" "}
          <a
            href="https://developers.google.com/ml-kit/terms"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline break-all"
          >
            Termos do Google ML Kit
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "3. Dados coletados e anúncios por plataforma",
    content: (
      <div className="space-y-4">
        <p>
          O aplicativo não possui cadastro, login nem banco de dados próprio em
          servidor. O tratamento de dados de publicidade difere entre Android e
          iOS:
        </p>

        <div>
          <h3 className="font-semibold text-base mb-1">
            3.1 Android (Google AdMob e consentimento UMP)
          </h3>
          <p className="mb-2">
            A versão Android exibe anúncios (banner e intersticial) usando o{" "}
            <strong>Google Mobile Ads SDK (AdMob)</strong> e solicita
            consentimento quando exigido via{" "}
            <strong>Google User Messaging Platform (UMP)</strong>. Para exibir e
            medir anúncios, o Google e seus parceiros podem coletar:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-2">
            <li>
              <strong>ID de publicidade do Android</strong> (
              <code>AD_ID</code>) e identificadores de instância do app;
            </li>
            <li>
              <strong>Localização aproximada</strong> estimada pelo endereço IP
              (não há uso de GPS);
            </li>
            <li>
              <strong>Interações com anúncios</strong> e dados técnicos de
              diagnóstico e desempenho do SDK (modelo do aparelho, versão do
              sistema e falhas).
            </li>
          </ul>
          <p>
            Saiba mais na{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              Política de Privacidade do Google
            </a>
            .
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-1">
            3.2 iOS (App Store)
          </h3>
          <p>
            Na versão atual para iOS, os <strong>anúncios estão desativados</strong>{" "}
            e o SDK de anúncios não é inicializado. O aplicativo{" "}
            <strong>não coleta dados pessoais</strong>, não acessa o
            identificador de publicidade da Apple (IDFA) e não realiza
            rastreamento entre apps ou sites de terceiros. Caso anúncios sejam
            ativados no iOS no futuro, o pedido de permissão{" "}
            <em>App Tracking Transparency (ATT)</em> e esta política serão
            atualizados antes.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "4. Permissões utilizadas (Android e iOS)",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-800">
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Permissão / Recurso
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
                Câmera (<code>CAMERA</code> / <code>NSCameraUsageDescription</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android e iOS
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Detecção de rostos em tempo real e captura de foto para análise
                local no aparelho.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Galeria / Fotos (<code>NSPhotoLibraryUsageDescription</code> /
                Seletor do sistema)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android e iOS
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Selecionar uma imagem escolhida por você para detectar rostos
                localmente.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Internet e ID de publicidade (<code>INTERNET</code> /{" "}
                <code>AD_ID</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android (e rede opcional no iOS)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                No Android, carregar anúncios do AdMob, consentimento UMP e
                fontes do Google Fonts. No iOS, apenas carregamento de fontes ou
                links abertos por você (e-mail de suporte e App Store).
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Microfone (<code>RECORD_AUDIO</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Declarada pela biblioteca de câmera do Flutter; o aplicativo não
                grava, processa nem envia áudio.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "5. Armazenamento e retenção",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Os quadros da câmera são processados exclusivamente em memória volátil
          e descartados logo após o desenho das marcações.
        </li>
        <li>
          As imagens da sua galeria permanecem somente no seu dispositivo; o
          desenvolvedor não tem acesso a elas.
        </li>
        <li>
          Eventuais dados tratados pelo Google AdMob no Android seguem os
          prazos de retenção do Google.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Seus direitos e como controlar ou apagar dados",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Revogar permissões:</strong> no Android, acesse{" "}
          <em>Configurações &gt; Apps &gt; Face Detector MLkit &gt; Permissões</em>;
          no iOS, acesse <em>Ajustes &gt; Face Detect Scan</em> (ou{" "}
          <em>Privacidade e Segurança</em>) para desativar Câmera ou Fotos.
        </li>
        <li>
          <strong>Controlar anúncios (Android):</strong> redefina ou exclua o ID
          de publicidade em <em>Configurações &gt; Google &gt; Anúncios</em> ou
          ajuste suas preferências de consentimento quando exibidas.
        </li>
        <li>
          <strong>Remover o app:</strong> desinstale o aplicativo a qualquer
          momento para encerrar todo uso local.
        </li>
      </ul>
    ),
  },
  {
    title: "7. Crianças",
    content: (
      <p>
        O aplicativo não é direcionado a crianças menores de 13 anos e não
        coleta conscientemente dados pessoais de crianças.
      </p>
    ),
  },
  {
    title: "8. Alterações nesta política",
    content: (
      <p>
        Atualizações desta política serão publicadas nesta página com a data de
        revisão atualizada.
      </p>
    ),
  },
  {
    title: "9. Contato",
    content: (
      <p>
        Dúvidas, suporte ou solicitações sobre esta política:{" "}
        <a
          href="mailto:davigomesflorencio@gmail.com"
          className="text-cyan-600 dark:text-cyan-400 underline"
        >
          davigomesflorencio@gmail.com
        </a>{" "}
        — Desenvolvedor: Davi Gomes Florencio.
      </p>
    ),
  },
];

const sectionsEn: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: (
      <p>
        <strong>Face Detector - DF MLKIT</strong> (displayed as{" "}
        <strong>Face Detector MLkit</strong> on Android, package{" "}
        <code>com.davi.dev.face_detect_scan</code>, and as{" "}
        <strong>Face Detect Scan</strong> on iOS, Bundle ID{" "}
        <code>com.davi.dev.faceDetectScan</code>) is an application developed by{" "}
        <strong>Davi Gomes Florencio</strong> that uses{" "}
        <strong>Google ML Kit</strong> for real-time face detection and
        gallery image detection. This policy applies to both the{" "}
        <strong>Android</strong> and <strong>iOS</strong> versions.
      </p>
    ),
  },
  {
    title: "2. On-device processing (Google ML Kit) and images",
    content: (
      <>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>
            Face detection via the camera, detection on gallery photos, and
            (on Android) <em>Face Mesh</em> detection run{" "}
            <strong>entirely on-device</strong>.
          </li>
          <li>
            No image, video, selected photo, or facial data (contours,
            landmarks, or mesh) is sent to external servers, stored in the
            cloud, sold, or shared.
          </li>
          <li>
            The app <strong>does not perform biometric facial recognition</strong>{" "}
            and does not identify individuals — it only draws generic visual
            overlays in memory, which are discarded immediately after display.
          </li>
        </ul>
        <p>
          More information about the underlying technology:{" "}
          <a
            href="https://developers.google.com/ml-kit/terms"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:underline break-all"
          >
            Google ML Kit Terms
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "3. Data collected and advertising by platform",
    content: (
      <div className="space-y-4">
        <p>
          The app has no sign-up, login, or developer-operated backend database.
          Advertising data handling differs between Android and iOS:
        </p>

        <div>
          <h3 className="font-semibold text-base mb-1">
            3.1 Android (Google AdMob and UMP consent)
          </h3>
          <p className="mb-2">
            The Android version displays ads (banner and interstitial) using the{" "}
            <strong>Google Mobile Ads SDK (AdMob)</strong> and gathers consent
            where required via the{" "}
            <strong>Google User Messaging Platform (UMP)</strong>. To serve and
            measure ads, Google and its partners may collect:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-2">
            <li>
              <strong>Android Advertising ID</strong> (<code>AD_ID</code>) and
              app instance identifiers;
            </li>
            <li>
              <strong>Approximate location</strong> derived from IP address (GPS
              is not used);
            </li>
            <li>
              <strong>Ad interactions</strong> and technical SDK diagnostics and
              performance data (device model, OS version, and crashes).
            </li>
          </ul>
          <p>
            Learn more in the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              Google Privacy Policy
            </a>
            .
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-1">
            3.2 iOS (App Store)
          </h3>
          <p>
            In the current iOS release, <strong>ads are disabled</strong> and
            the ads SDK is not initialized. The app{" "}
            <strong>does not collect personal data</strong>, does not access
            Apple&apos;s Advertising Identifier (IDFA), and does not track users
            across third-party apps or websites. If ads are enabled on iOS in a
            future update, the <em>App Tracking Transparency (ATT)</em> prompt
            and this policy will be updated beforehand.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "4. Permissions used (Android and iOS)",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-800">
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Permission / Feature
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
                Camera (<code>CAMERA</code> / <code>NSCameraUsageDescription</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android &amp; iOS
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Real-time face detection and capturing a photo for on-device
                analysis.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Photo Library / Gallery (<code>NSPhotoLibraryUsageDescription</code>{" "}
                / System Picker)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android &amp; iOS
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Select an image you choose in order to detect faces locally.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Internet &amp; Advertising ID (<code>INTERNET</code> /{" "}
                <code>AD_ID</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android (and optional network on iOS)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                On Android, load AdMob ads, UMP consent forms, and Google Fonts.
                On iOS, used only for font loading or user-initiated links
                (support email and App Store).
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Microphone (<code>RECORD_AUDIO</code>)
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Android
              </td>
              <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                Declared by the Flutter camera plugin; the app does not record,
                process, or transmit audio.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "5. Storage and retention",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Camera frames are processed strictly in volatile memory and discarded
          immediately after rendering overlays.
        </li>
        <li>
          Gallery images remain solely on your device; the developer has no
          access to them.
        </li>
        <li>
          Any data processed by Google AdMob on Android is governed by
          Google&apos;s retention policies.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Your rights and how to control or delete data",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Revoke permissions:</strong> on Android, go to{" "}
          <em>Settings &gt; Apps &gt; Face Detector MLkit &gt; Permissions</em>;
          on iOS, go to <em>Settings &gt; Face Detect Scan</em> (or{" "}
          <em>Privacy &amp; Security</em>) to disable Camera or Photos access.
        </li>
        <li>
          <strong>Manage ads (Android):</strong> reset or delete your
          Advertising ID in <em>Settings &gt; Google &gt; Ads</em> or update
          your consent preferences when prompted.
        </li>
        <li>
          <strong>Remove the app:</strong> uninstall the app at any time to stop
          all local usage.
        </li>
      </ul>
    ),
  },
  {
    title: "7. Children",
    content: (
      <p>
        The app is not directed to children under 13 and does not knowingly
        collect personal data from children.
      </p>
    ),
  },
  {
    title: "8. Changes to this policy",
    content: (
      <p>
        Updates to this policy will be published on this page with the updated
        revision date.
      </p>
    ),
  },
  {
    title: "9. Contact",
    content: (
      <p>
        Questions, support, or requests regarding this policy:{" "}
        <a
          href="mailto:davigomesflorencio@gmail.com"
          className="text-cyan-600 dark:text-cyan-400 underline"
        >
          davigomesflorencio@gmail.com
        </a>{" "}
        — Developer: Davi Gomes Florencio.
      </p>
    ),
  },
];

export const getPrivacyPolicySections = (lang: string) =>
  lang.startsWith("en") ? sectionsEn : sectionsPt;
