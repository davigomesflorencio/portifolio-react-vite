import type { PrivacySection } from "./screenshotPrivacyPolicy";

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 30 de dezembro de 2026",
  en: "Last updated: December 30, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "Seus documentos, imagens, senhas de PDF, assinaturas e códigos QR são processados e armazenados exclusivamente no seu dispositivo. Dados de conta (Supabase) e assinatura (Google Play) são usados apenas para autenticar recursos opcionais e gerenciar cotas e plano Premium.",
  en: "Your documents, images, PDF passwords, signatures, and QR codes are processed and stored exclusively on your device. Account data (Supabase) and subscriptions (Google Play) are used solely to authenticate optional features and manage free-use quotas and Premium access.",
};

const sectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: (
      <p>
        O <strong>Scanner MLKit</strong> (<code>com.davi.dev.scannermlkit</code>
        ) é um aplicativo Android desenvolvido por{" "}
        <strong>Davi Gomes Florencio</strong> para digitalização de
        documentos, leitura de QR Codes e códigos de barras e edição completa de
        arquivos PDF. Esta Política de Privacidade explica de forma transparente
        quais dados são tratados no dispositivo, quais informações são
        armazenadas em conta quando você opta por fazer login e como sua
        privacidade é protegida.
      </p>
    ),
  },
  {
    title: "2. Processamento Local de Documentos e PDFs",
    content: (
      <>
        <p className="mb-2">
          Todas as operações de digitalização e manipulação de documentos
          ocorrem <strong>inteiramente no seu dispositivo (on-device)</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Digitalização de Documentos:</strong> realizada localmente
            com o <strong>Google ML Kit Document Scanner</strong> (detecção de
            bordas, corte, filtros e geração de PDF).
          </li>
          <li>
            <strong>Leitura de QR Code e Códigos de Barras:</strong> feita em
            tempo real no aparelho via <strong>CameraX</strong> e{" "}
            <strong>Google ML Kit Barcode Scanning</strong>.
          </li>
          <li>
            <strong>Ferramentas de PDF:</strong> mesclar, dividir, comprimir,
            proteger com senha, aplicar marca d&apos;água, assinar, visualizar e
            imprimir PDFs são executados localmente (via iTextPDF e
            PdfBox-Android).
          </li>
          <li>
            <strong>Nenhum documento sai do seu aparelho:</strong> suas fotos,
            arquivos PDF, senhas de proteção, assinaturas desenhadas e conteúdos
            de QR Code <strong>nunca são enviados</strong> para nossos
            servidores.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Conta, Autenticação e Controle de Uso (Supabase)",
    content: (
      <>
        <p className="mb-2">
          Os recursos principais (digitalizar, ler QR Code, mesclar, dividir,
          proteger, comprimir e histórico) funcionam sem conta. O login é
          solicitado apenas para usar os recursos com cota gratuita (
          <strong>Marca d&apos;água</strong> e <strong>Assinar PDF</strong>, com
          2 usos gratuitos por função) ou assinar o plano{" "}
          <strong>Premium</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Métodos de login:</strong> Entrar com Google (via Android
            Credential Manager) ou e-mail e senha, gerenciados pelo{" "}
            <strong>Supabase Auth</strong>.
          </li>
          <li>
            <strong>Dados de conta armazenados:</strong> identificador único da
            conta (UUID), endereço de e-mail e, quando fornecidos no cadastro ou
            pelo Google, nome de exibição e URL da foto de perfil.
          </li>
          <li>
            <strong>Contador de usos gratuitos:</strong> para evitar perda ou
            redefinição indevida da cota entre dispositivos/reinstalações, o
            número de usos de <code>WATERMARK</code> e <code>SIGNATURE</code> é
            associado ao seu UUID no banco de dados do Supabase (com cache local
            no Room) e protegido por políticas de segurança em nível de linha
            (Row-Level Security).
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Assinaturas e Pagamentos (Google Play Billing)",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          O plano <strong>Premium</strong> é cobrado e gerenciado exclusivamente
          pelo <strong>Google Play Billing</strong>. O aplicativo não coleta,
          processa nem armazena dados de cartão de crédito ou informações
          financeiras.
        </li>
        <li>
          Ao iniciar uma assinatura, o app envia ao Google Play apenas um
          identificador ofuscado da sua conta (<code>obfuscatedAccountId</code>)
          para vincular a compra ao seu perfil e permitir a restauração do
          acesso.
        </li>
        <li>
          Você pode consultar, gerenciar ou cancelar sua assinatura a qualquer
          momento diretamente em{" "}
          <em>Google Play Store &gt; Pagamentos e assinaturas &gt; Assinaturas</em>.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Armazenamento Local",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Documentos PDF:</strong> salvos no armazenamento privado do
          app e, quando você opta por salvar/baixar, na pasta{" "}
          <em>Downloads</em> do dispositivo.
        </li>
        <li>
          <strong>Preferências do app:</strong> tema (claro, escuro ou sistema),
          cor de destaque e idioma ficam salvos localmente via Android
          DataStore.
        </li>
        <li>
          Ao desinstalar o aplicativo, arquivos mantidos apenas na pasta privada
          do app podem ser removidos pelo sistema operacional.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Serviços de Terceiros",
    content: (
      <>
        <p className="mb-3">
          O aplicativo integra os seguintes serviços de terceiros:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-800">
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Serviço
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Finalidade
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google ML Kit (Document Scanner e Barcode Scanning)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Digitalização de documentos e leitura de códigos 1D/2D
                  on-device. O Google pode coletar métricas técnicas e de
                  diagnóstico agregadas conforme os{" "}
                  <a
                    href="https://developers.google.com/ml-kit/terms"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    Termos do ML Kit
                  </a>
                  .
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Supabase (Auth e PostgREST)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Autenticação opcional da conta do usuário e sincronização do
                  contador de usos gratuitos de marca d&apos;água e assinatura.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google Sign-In / Credential Manager
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Login seguro com sua conta Google quando você opta por entrar
                  com o Google.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google Play Billing e Play In-App Updates
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Processamento e restauração da assinatura Premium e verificação
                  de novas versões do aplicativo na Google Play.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Visualizadores Externos e Compartilhamento
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Ao visualizar, imprimir ou exportar um PDF, o arquivo é
                  entregue via <code>FileProvider</code> apenas ao aplicativo
                  escolhido por você (ex: Google Drive, Adobe Reader, e-mail).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    title: "7. Permissões Solicitadas",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Câmera (<code>CAMERA</code>):</strong> capturar documentos e
          ler QR Codes e códigos de barras em tempo real.
        </li>
        <li>
          <strong>Internet (<code>INTERNET</code>):</strong> autenticação de
          conta, sincronização da cota de uso gratuito, assinatura via Google
          Play Billing, verificação de atualizações do app e carregamento de
          fontes (Google Fonts).
        </li>
        <li>
          <strong>Seleção de Arquivos e Galeria:</strong> o acesso a PDFs e
          imagens existentes usa o seletor nativo do Android, sem solicitar
          acesso amplo a todos os arquivos do dispositivo.
        </li>
      </ul>
    ),
  },
  {
    title: "8. Compartilhamento de Dados",
    content: (
      <p>
        Não vendemos nem compartilhamos seus documentos ou dados pessoais com
        terceiros para fins publicitários. O envio de arquivos PDF (Exportar /
        Compartilhar) é sempre uma ação iniciada manualmente por você. Dados de
        conta são tratados apenas pelos provedores de infraestrutura listados na
        seção 6 ou quando exigido por lei.
      </p>
    ),
  },
  {
    title: "9. Retenção, Exclusão e Seus Direitos",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Documentos locais:</strong> você pode renomear ou excluir
          qualquer PDF a qualquer momento pela interface do app ou pelo
          gerenciador de arquivos do celular.
        </li>
        <li>
          <strong>Permissões:</strong> podem ser revogadas em{" "}
          <em>Configurações &gt; Apps &gt; Scanner MLKit &gt; Permissões</em>.
        </li>
        <li>
          <strong>Exclusão de conta e dados na nuvem:</strong> você pode sair da
          conta no aplicativo e solicitar a exclusão definitiva da sua conta e
          dos registros de uso associados no Supabase enviando um e-mail para{" "}
          <a
            href="mailto:davigomesflorencio@gmail.com"
            className="text-cyan-600 dark:text-cyan-400 underline"
          >
            davigomesflorencio@gmail.com
          </a>
          .
        </li>
        <li>
          <strong>Idade mínima:</strong> o aplicativo destina-se a usuários com
          13 anos ou mais e não coleta intencionalmente dados de crianças.
        </li>
      </ul>
    ),
  },
  {
    title: "10. Alterações nesta Política e Contato",
    content: (
      <div className="space-y-3">
        <p>
          Podemos atualizar esta Política de Privacidade periodicamente para
          refletir melhorias no aplicativo ou requisitos legais. A data da
          última revisão estará sempre indicada no topo desta página.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Desenvolvedor:</strong> Davi Gomes Florencio
          </li>
          <li>
            <strong>E-mail:</strong>{" "}
            <a
              href="mailto:davigomesflorencio@gmail.com"
              className="text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              davigomesflorencio@gmail.com
            </a>
          </li>
        </ul>
      </div>
    ),
  },
];

const sectionsEn: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: (
      <p>
        <strong>Scanner MLKit</strong> (<code>com.davi.dev.scannermlkit</code>)
        is an Android application developed by{" "}
        <strong>Davi Gomes Florencio</strong> for document scanning, QR/barcode
        reading, and full PDF editing. This Privacy Policy transparently
        explains what data is processed on your device, what account information
        is stored when you choose to sign in, and how your privacy is protected.
      </p>
    ),
  },
  {
    title: "2. On-Device Document & PDF Processing",
    content: (
      <>
        <p className="mb-2">
          All scanning and document manipulation operations happen{" "}
          <strong>entirely on your device (on-device)</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Document Scanning:</strong> performed locally using{" "}
            <strong>Google ML Kit Document Scanner</strong> (edge detection,
            cropping, filters, and PDF generation).
          </li>
          <li>
            <strong>QR Code &amp; Barcode Scanning:</strong> runs in real time
            on-device via <strong>CameraX</strong> and{" "}
            <strong>Google ML Kit Barcode Scanning</strong>.
          </li>
          <li>
            <strong>PDF Toolkit:</strong> merging, splitting, compressing,
            password-protecting, watermarking, signing, viewing, and printing
            PDFs all run locally (via iTextPDF and PdfBox-Android).
          </li>
          <li>
            <strong>No documents leave your device:</strong> your photos, PDF
            files, protection passwords, drawn signatures, and scanned QR code
            contents are <strong>never uploaded</strong> to our servers.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Account, Authentication & Usage Quotas (Supabase)",
    content: (
      <>
        <p className="mb-2">
          Core features (scanning, QR reader, merge, split, protect, compress,
          and history) work without an account. Signing in is only required to
          use quota-limited features (<strong>Watermark</strong> and{" "}
          <strong>Sign PDF</strong>, which include 2 free uses per feature) or
          to subscribe to <strong>Premium</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Sign-in methods:</strong> Sign in with Google (via Android
            Credential Manager) or email and password, managed by{" "}
            <strong>Supabase Auth</strong>.
          </li>
          <li>
            <strong>Stored account data:</strong> unique account ID (UUID),
            email address, and—when provided at sign-up or by Google—display
            name and profile picture URL.
          </li>
          <li>
            <strong>Free-use counter:</strong> to preserve usage quotas across
            reinstalls and devices, the usage counts for <code>WATERMARK</code>{" "}
            and <code>SIGNATURE</code> are linked to your UUID in Supabase
            (cached locally in Room) and protected by Row-Level Security (RLS).
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Subscriptions & Payments (Google Play Billing)",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          The <strong>Premium</strong> plan is billed and managed exclusively
          through <strong>Google Play Billing</strong>. The app does not
          collect, process, or store credit card or payment details.
        </li>
        <li>
          When starting a subscription, the app passes only an obfuscated
          account identifier (<code>obfuscatedAccountId</code>) to Google Play
          to link the purchase to your account and enable purchase restoration.
        </li>
        <li>
          You can view, manage, or cancel your subscription at any time in{" "}
          <em>Google Play Store &gt; Payments &amp; subscriptions &gt; Subscriptions</em>.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Local Storage",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>PDF Documents:</strong> saved in the app&apos;s private
          storage and, when you choose to download/save, in your device&apos;s{" "}
          <em>Downloads</em> folder.
        </li>
        <li>
          <strong>App Preferences:</strong> theme (light, dark, or system),
          accent color, and language are stored locally via Android DataStore.
        </li>
        <li>
          Uninstalling the app may remove files stored solely in the app&apos;s
          private directory depending on your OS settings.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Third-Party Services",
    content: (
      <>
        <p className="mb-3">
          The app integrates the following third-party services:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-800">
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Service
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google ML Kit (Document Scanner &amp; Barcode Scanning)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  On-device document scanning and 1D/2D barcode reading. Google
                  may collect aggregated technical and diagnostic metrics under
                  the{" "}
                  <a
                    href="https://developers.google.com/ml-kit/terms"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    ML Kit Terms
                  </a>
                  .
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Supabase (Auth &amp; PostgREST)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Optional user authentication and syncing of free-use counters
                  for watermark and signature features.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google Sign-In / Credential Manager
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Secure sign-in with your Google account when you choose Google
                  authentication.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Google Play Billing &amp; Play In-App Updates
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Premium subscription processing and restoration, plus checking
                  for new app versions on Google Play.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  External Viewers &amp; Share Targets
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  When viewing, printing, or exporting a PDF, the file is shared
                  via <code>FileProvider</code> solely with the external app you
                  select (e.g., Google Drive, Adobe Reader, email).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    title: "7. Permissions Requested",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Camera (<code>CAMERA</code>):</strong> capture documents and
          scan QR codes and barcodes in real time.
        </li>
        <li>
          <strong>Internet (<code>INTERNET</code>):</strong> account sign-in,
          free-use quota sync, Google Play Billing subscriptions, in-app update
          checks, and loading Google Fonts.
        </li>
        <li>
          <strong>File &amp; Gallery Selection:</strong> importing existing PDFs
          and images uses the Android system picker without requesting broad
          storage access.
        </li>
      </ul>
    ),
  },
  {
    title: "8. Data Sharing",
    content: (
      <p>
        We do not sell or share your documents or personal data with third
        parties for advertising. Exporting or sharing a PDF is always initiated
        manually by you. Account data is handled solely by the infrastructure
        providers listed in section 6 or when required by law.
      </p>
    ),
  },
  {
    title: "9. Retention, Deletion & Your Rights",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Local documents:</strong> you can rename or delete any PDF at
          any time from the app interface or your device&apos;s file manager.
        </li>
        <li>
          <strong>Permissions:</strong> revoke permissions anytime in{" "}
          <em>Settings &gt; Apps &gt; Scanner MLKit &gt; Permissions</em>.
        </li>
        <li>
          <strong>Account &amp; cloud data deletion:</strong> you can sign out
          in the app and request permanent deletion of your account and
          associated Supabase usage records by emailing{" "}
          <a
            href="mailto:davigomesflorencio@gmail.com"
            className="text-cyan-600 dark:text-cyan-400 underline"
          >
            davigomesflorencio@gmail.com
          </a>
          .
        </li>
        <li>
          <strong>Minimum age:</strong> the app is intended for users aged 13
          and older and does not knowingly collect data from children.
        </li>
      </ul>
    ),
  },
  {
    title: "10. Changes to This Policy & Contact",
    content: (
      <div className="space-y-3">
        <p>
          We may update this Privacy Policy periodically to reflect app
          improvements or legal requirements. The latest revision date is always
          shown at the top of this page.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Developer:</strong> Davi Gomes Florencio
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:davigomesflorencio@gmail.com"
              className="text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              davigomesflorencio@gmail.com
            </a>
          </li>
        </ul>
      </div>
    ),
  },
];

export const getPrivacyPolicySections = (lang: string) =>
  lang.startsWith("en") ? sectionsEn : sectionsPt;
