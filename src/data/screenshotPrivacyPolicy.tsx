import React from "react";

export interface PrivacySection {
  title: string;
  content: React.ReactNode;
}

export const PRIVACY_POLICY_LAST_UPDATED = {
  pt: "Última atualização: 3 de dezembro de 2026",
  en: "Last updated: December 3, 2026",
};

export const PRIVACY_POLICY_SUMMARY = {
  pt: "Suas imagens nunca saem do seu dispositivo pelo aplicativo. Toda a edição e exportação acontece localmente; apenas dados técnicos de falhas e uso são enviados ao Firebase na versão Android.",
  en: "Your images never leave your device through the app. All editing and exporting happen locally; only technical crash and usage data are sent to Firebase on the Android version.",
};

export const privacyPolicySectionsPt: PrivacySection[] = [
  {
    title: "1. Introdução",
    content: (
      <p>
        O <strong>Screenshot Gnix</strong> (
        <code>com.davi.dev.screenshootkmp</code>) é um aplicativo de edição e
        exportação de screenshots desenvolvido por <strong>Davi Gomes</strong>.
        Este documento descreve quais dados o aplicativo coleta, por que coleta
        e como você pode controlá-los.
      </p>
    ),
  },
  {
    title: "2. Resumo",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Suas imagens nunca saem do seu dispositivo</strong> pelo
          aplicativo. Toda a edição e exportação acontece localmente.
        </li>
        <li>
          No Android, o aplicativo envia ao Google (Firebase){" "}
          <strong>dados técnicos de falhas e de uso</strong> para identificar e
          corrigir erros.
        </li>
        <li>
          O aplicativo <strong>não exibe anúncios</strong>,{" "}
          <strong>não usa o ID de publicidade</strong> e{" "}
          <strong>não vende</strong> nenhum dado.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Dados Coletados",
    content: (
      <div className="space-y-4">
        <p>
          A coleta descrita nesta seção acontece{" "}
          <strong>somente na versão Android</strong>. As versões iOS e Desktop
          não coletam dados.
        </p>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.1 Relatórios de falhas — Firebase Crashlytics
          </h3>
          <p className="mb-2">
            Quando o aplicativo trava ou registra um erro, são enviados ao
            Firebase Crashlytics:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Rastreamento da pilha do erro (em que parte do código ocorreu a
              falha)
            </li>
            <li>
              Modelo do aparelho, sistema operacional e versão, idioma,
              orientação da tela, memória e espaço livres
            </li>
            <li>Versão do aplicativo</li>
            <li>
              Identificador de instalação do Crashlytics/Firebase (gerado
              aleatoriamente, não identifica você pessoalmente)
            </li>
            <li>
              Mensagens de diagnóstico do próprio aplicativo (por exemplo,
              &quot;falha ao salvar imagem&quot;) e o nome do arquivo gerado
            </li>
          </ul>
          <p className="mt-2">
            <strong>Finalidade:</strong> diagnosticar e corrigir falhas.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.2 Estatísticas de uso — Google Analytics para Firebase
          </h3>
          <p className="mb-2">
            O Crashlytics usa o Google Analytics para Firebase para registrar o
            contexto das falhas. Ele coleta automaticamente:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Eventos de uso do aplicativo (primeira abertura, início de sessão,
              atualização do app, tempo de uso)
            </li>
            <li>
              Modelo do aparelho, sistema operacional, idioma e versão do
              aplicativo
            </li>
            <li>
              Região aproximada (país/estado), estimada a partir do endereço IP
              — <strong>não</strong> é usada localização por GPS
            </li>
            <li>
              Identificador de instância do aplicativo (gerado aleatoriamente)
            </li>
            <li>
              Origem da instalação (por exemplo, Google Play), via Google Play
              Install Referrer
            </li>
          </ul>
          <p className="mt-2">
            A coleta do <strong>ID de publicidade</strong> e os sinais de
            personalização de anúncios estão <strong>desativados</strong>.
          </p>
          <p className="mt-2">
            <strong>Finalidade:</strong> entender a estabilidade do aplicativo e
            o contexto em que os erros ocorrem.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.3 O que NÃO é coletado
          </h3>
          <ul className="list-disc list-inside space-y-1">
            <li>As imagens que você importa, edita ou exporta</li>
            <li>
              Nome, e-mail, telefone, contatos ou qualquer dado de conta (o app
              não tem login)
            </li>
            <li>Localização precisa (GPS)</li>
            <li>ID de publicidade</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "4. Compartilhamento com Terceiros",
    content: (
      <>
        <p className="mb-2">
          Os dados descritos na seção 3 são processados pelo{" "}
          <strong>Google LLC</strong>, como operador do Firebase, apenas para as
          finalidades acima. Eles não são vendidos nem usados para publicidade.
        </p>
        <ul className="list-disc list-inside space-y-1 mb-2">
          <li>
            Política de privacidade do Google:{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-500 hover:underline break-all"
            >
              https://policies.google.com/privacy
            </a>
          </li>
          <li>
            Privacidade e segurança no Firebase:{" "}
            <a
              href="https://firebase.google.com/support/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-500 hover:underline break-all"
            >
              https://firebase.google.com/support/privacy
            </a>
          </li>
        </ul>
        <p>
          Os dados são <strong>criptografados em trânsito</strong> (HTTPS).
        </p>
      </>
    ),
  },
  {
    title: "5. Retenção",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Crashlytics:</strong> os relatórios de falhas são mantidos por
          até 90 dias.
        </li>
        <li>
          <strong>Google Analytics:</strong> os dados no nível do usuário são
          mantidos pelo período configurado no projeto Firebase (padrão: 2
          meses); relatórios agregados podem ser mantidos por mais tempo.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Permissões Utilizadas",
    content: (
      <>
        <p className="font-semibold mb-3">Android</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-800">
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Permissão
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Finalidade
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Quando é usada
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>WRITE_EXTERNAL_STORAGE</code> (até API 28)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Salvar arquivo na galeria
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Ao exportar a screenshot editada
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>INTERNET</code> / <code>ACCESS_NETWORK_STATE</code>
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Envio dos relatórios de falhas e estatísticas ao Firebase
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Em segundo plano, quando há conexão
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>WAKE_LOCK</code>
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Concluir o envio dos relatórios ao Firebase
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Em segundo plano, durante o envio
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="font-semibold mb-1">iOS</p>
        <p className="mb-3">
          O aplicativo acessa o diretório de cache do dispositivo para salvar
          temporariamente o arquivo antes do compartilhamento. Se você escolher
          salvar a imagem na galeria, o sistema pede permissão para adicionar
          fotos. A versão iOS <strong>não</strong> coleta dados de falhas ou de
          uso.
        </p>
        <p className="font-semibold mb-1">Desktop (Windows, macOS, Linux)</p>
        <p>
          O aplicativo salva arquivos na pasta <code>~/Pictures</code> do
          usuário. A versão Desktop <strong>não</strong> coleta dados de falhas
          ou de uso.
        </p>
      </>
    ),
  },
  {
    title: "7. Armazenamento de Arquivos",
    content: (
      <>
        <p className="mb-2">
          Os arquivos gerados pelo aplicativo são salvos{" "}
          <strong>localmente no dispositivo</strong> do usuário:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Android 10+ (API 29+):</strong> Salvos na pasta
            Fotos/Pictures via MediaStore (armazenamento com escopo)
          </li>
          <li>
            <strong>Android 9 e anteriores:</strong> Salvos em{" "}
            <code>Pictures/</code> no armazenamento externo
          </li>
          <li>
            <strong>iOS:</strong> Salvos temporariamente no diretório de cache (
            <code>/Library/Caches/</code>)
          </li>
          <li>
            <strong>Desktop:</strong> Salvos em <code>~/Pictures/</code>
          </li>
        </ul>
        <p className="mt-2">
          Os arquivos pertencem exclusivamente ao usuário e podem ser excluídos
          a qualquer momento.
        </p>
      </>
    ),
  },
  {
    title: "8. Compartilhamento de Imagens",
    content: (
      <>
        <p className="mb-2">
          O aplicativo permite que o usuário compartilhe imagens editadas por
          meio dos{" "}
          <strong>
            recursos nativos de compartilhamento do sistema operacional
          </strong>{" "}
          (Intent do Android, UIActivityViewController do iOS).
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            O compartilhamento é <strong>sempre iniciado pelo usuário</strong>,
            de forma explícita
          </li>
          <li>
            O aplicativo não controla para onde a imagem é enviada após o
            compartilhamento — isso depende do aplicativo de destino escolhido
            pelo usuário
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "9. Bibliotecas Utilizadas",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-800">
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Biblioteca
              </th>
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Uso
              </th>
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Coleta dados?
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Firebase Crashlytics", "Relatórios de falhas", "Sim (seção 3.1)"],
              [
                "Google Analytics para Firebase",
                "Contexto de uso das falhas",
                "Sim (seção 3.2)",
              ],
              [
                "Jetpack Compose / Compose Multiplatform",
                "Interface gráfica",
                "Não",
              ],
              ["Coil3", "Carregamento de imagens", "Não"],
              ["FileKit", "Seleção de arquivos", "Não"],
              ["Skiko", "Renderização gráfica multiplataforma", "Não"],
            ].map(([lib, use, collects]) => (
              <tr key={lib}>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {lib}
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {use}
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {collects}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "10. Seus Direitos (LGPD)",
    content: (
      <>
        <p className="mb-2">
          Os identificadores coletados são aleatórios e não estão associados ao
          seu nome ou contato. Mesmo assim, você pode:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Interromper a coleta</strong> desinstalando o aplicativo, o
            que encerra todo envio de dados
          </li>
          <li>
            <strong>Redefinir os identificadores</strong> limpando os dados do
            aplicativo nas configurações do sistema
          </li>
          <li>
            <strong>Solicitar informações ou exclusão</strong> pelo contato da
            seção 13
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "11. Dados de Crianças",
    content: (
      <p>
        O aplicativo não é direcionado a crianças menores de 13 anos e não
        coleta conscientemente informações de crianças.
      </p>
    ),
  },
  {
    title: "12. Alterações nesta Política",
    content: (
      <>
        <p className="mb-2">
          Atualizações nesta política serão publicadas neste documento com a
          data de revisão atualizada.
        </p>
        <p className="font-semibold mb-1">Histórico:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>03/12/2026:</strong> esclarecimento de que a versão iOS não
            coleta dados; remoção da permissão de leitura de imagens, que o
            Android não usa mais (a importação usa o seletor do sistema).
          </li>
          <li>
            <strong>11/11/2026:</strong> inclusão do Firebase Crashlytics e do
            Google Analytics para Firebase.
          </li>
          <li>
            <strong>19/03/2026:</strong> versão inicial.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "13. Contato",
    content: (
      <>
        <p className="mb-2">
          Em caso de dúvidas ou solicitações sobre esta política de privacidade:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Desenvolvedor:</strong> Davi Gomes
          </li>
          <li>
            <strong>E-mail:</strong>{" "}
            <a
              href="mailto:davigomesflorencio@gmail.com"
              className="text-cyan-500 hover:underline"
            >
              davigomesflorencio@gmail.com
            </a>
          </li>
          <li>
            <strong>Pacote do app:</strong>{" "}
            <code>com.davi.dev.screenshootkmp</code>
          </li>
        </ul>
      </>
    ),
  },
];

export const privacyPolicySectionsEn: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: (
      <p>
        <strong>Screenshot Gnix</strong> (
        <code>com.davi.dev.screenshootkmp</code>) is a screenshot editing and
        exporting application developed by <strong>Davi Gomes</strong>. This
        document describes what data the app collects, why it collects it, and
        how you can control it.
      </p>
    ),
  },
  {
    title: "2. Summary",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Your images never leave your device</strong> through the app.
          All editing and exporting happen locally.
        </li>
        <li>
          On Android, the app sends Google (Firebase){" "}
          <strong>technical crash and usage data</strong> to identify and fix
          errors.
        </li>
        <li>
          The app <strong>displays no ads</strong>,{" "}
          <strong>does not use the advertising ID</strong>, and{" "}
          <strong>does not sell</strong> any data.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Data Collected",
    content: (
      <div className="space-y-4">
        <p>
          The collection described in this section occurs{" "}
          <strong>only on the Android version</strong>. The iOS and Desktop
          versions do not collect data.
        </p>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.1 Crash Reports — Firebase Crashlytics
          </h3>
          <p className="mb-2">
            When the app crashes or logs an error, the following is sent to
            Firebase Crashlytics:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Error stack trace (where in the code the failure occurred)</li>
            <li>
              Device model, operating system and version, language, screen
              orientation, free memory and storage space
            </li>
            <li>App version</li>
            <li>
              Crashlytics/Firebase installation identifier (randomly generated,
              does not identify you personally)
            </li>
            <li>
              Diagnostic messages from the app itself (for example, &quot;failed
              to save image&quot;) and the generated file name
            </li>
          </ul>
          <p className="mt-2">
            <strong>Purpose:</strong> diagnose and fix crashes.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.2 Usage Statistics — Google Analytics for Firebase
          </h3>
          <p className="mb-2">
            Crashlytics uses Google Analytics for Firebase to record crash
            context. It automatically collects:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              App usage events (first open, session start, app update, usage
              duration)
            </li>
            <li>Device model, operating system, language, and app version</li>
            <li>
              Approximate region (country/state), estimated from the IP address
              — GPS location is <strong>not</strong> used
            </li>
            <li>App instance identifier (randomly generated)</li>
            <li>
              Install source (for example, Google Play), via Google Play Install
              Referrer
            </li>
          </ul>
          <p className="mt-2">
            Collection of the <strong>Advertising ID</strong> and ad
            personalization signals are <strong>disabled</strong>.
          </p>
          <p className="mt-2">
            <strong>Purpose:</strong> understand app stability and the context
            in which errors occur.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-2">
            3.3 What is NOT Collected
          </h3>
          <ul className="list-disc list-inside space-y-1">
            <li>The images you import, edit, or export</li>
            <li>
              Name, email, phone, contacts, or any account data (the app has no
              login)
            </li>
            <li>Precise location (GPS)</li>
            <li>Advertising ID</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "4. Third-Party Sharing",
    content: (
      <>
        <p className="mb-2">
          The data described in section 3 is processed by{" "}
          <strong>Google LLC</strong>, as the operator of Firebase, solely for
          the purposes above. It is not sold or used for advertising.
        </p>
        <ul className="list-disc list-inside space-y-1 mb-2">
          <li>
            Google Privacy Policy:{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-500 hover:underline break-all"
            >
              https://policies.google.com/privacy
            </a>
          </li>
          <li>
            Privacy and Security in Firebase:{" "}
            <a
              href="https://firebase.google.com/support/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-500 hover:underline break-all"
            >
              https://firebase.google.com/support/privacy
            </a>
          </li>
        </ul>
        <p>
          Data is <strong>encrypted in transit</strong> (HTTPS).
        </p>
      </>
    ),
  },
  {
    title: "5. Retention",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Crashlytics:</strong> crash reports are retained for up to 90
          days.
        </li>
        <li>
          <strong>Google Analytics:</strong> user-level data is retained for the
          period configured in the Firebase project (default: 2 months);
          aggregated reports may be kept longer.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Permissions Used",
    content: (
      <>
        <p className="font-semibold mb-3">Android</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-800">
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Permission
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  Purpose
                </th>
                <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                  When used
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>WRITE_EXTERNAL_STORAGE</code> (up to API 28)
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Save file to gallery
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  When exporting the edited screenshot
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>INTERNET</code> / <code>ACCESS_NETWORK_STATE</code>
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Send crash reports and statistics to Firebase
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  In the background, when connected
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  <code>WAKE_LOCK</code>
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  Complete sending reports to Firebase
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  In the background, during upload
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="font-semibold mb-1">iOS</p>
        <p className="mb-3">
          The app accesses the device cache directory to temporarily store the
          file before sharing. If you choose to save the image to the gallery,
          the system requests permission to add photos. The iOS version does{" "}
          <strong>not</strong> collect crash or usage data.
        </p>
        <p className="font-semibold mb-1">Desktop (Windows, macOS, Linux)</p>
        <p>
          The app saves files in the user&apos;s <code>~/Pictures</code> folder.
          The Desktop version does <strong>not</strong> collect crash or usage
          data.
        </p>
      </>
    ),
  },
  {
    title: "7. File Storage",
    content: (
      <>
        <p className="mb-2">
          Files generated by the app are saved{" "}
          <strong>locally on the user&apos;s device</strong>:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Android 10+ (API 29+):</strong> Saved in the Pictures folder
            via MediaStore (scoped storage)
          </li>
          <li>
            <strong>Android 9 and earlier:</strong> Saved in{" "}
            <code>Pictures/</code> on external storage
          </li>
          <li>
            <strong>iOS:</strong> Temporarily saved in the cache directory (
            <code>/Library/Caches/</code>)
          </li>
          <li>
            <strong>Desktop:</strong> Saved in <code>~/Pictures/</code>
          </li>
        </ul>
        <p className="mt-2">
          Files belong exclusively to the user and can be deleted at any time.
        </p>
      </>
    ),
  },
  {
    title: "8. Image Sharing",
    content: (
      <>
        <p className="mb-2">
          The app allows users to share edited images through the{" "}
          <strong>operating system&apos;s native sharing features</strong>{" "}
          (Android Intent, iOS UIActivityViewController).
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Sharing is <strong>always initiated by the user</strong> explicitly
          </li>
          <li>
            The app does not control where the image is sent after sharing —
            that depends on the destination app chosen by the user
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "9. Libraries Used",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-800">
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Library
              </th>
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Usage
              </th>
              <th className="border border-gray-300 dark:border-zinc-600 px-3 py-2 text-left">
                Collects data?
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Firebase Crashlytics", "Crash reports", "Yes (section 3.1)"],
              [
                "Google Analytics for Firebase",
                "Crash usage context",
                "Yes (section 3.2)",
              ],
              [
                "Jetpack Compose / Compose Multiplatform",
                "Graphical interface",
                "No",
              ],
              ["Coil3", "Image loading", "No"],
              ["FileKit", "File selection", "No"],
              ["Skiko", "Cross-platform graphics rendering", "No"],
            ].map(([lib, use, collects]) => (
              <tr key={lib}>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {lib}
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {use}
                </td>
                <td className="border border-gray-300 dark:border-zinc-600 px-3 py-2">
                  {collects}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "10. Your Rights (LGPD)",
    content: (
      <>
        <p className="mb-2">
          The collected identifiers are random and are not associated with your
          name or contact information. Even so, you can:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Stop collection</strong> by uninstalling the app, which ends
            all data transmission
          </li>
          <li>
            <strong>Reset identifiers</strong> by clearing the app&apos;s data
            in system settings
          </li>
          <li>
            <strong>Request information or deletion</strong> via the contact in
            section 13
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "11. Children's Privacy",
    content: (
      <p>
        The app is not directed to children under the age of 13 and does not
        knowingly collect information from children.
      </p>
    ),
  },
  {
    title: "12. Changes to This Policy",
    content: (
      <>
        <p className="mb-2">
          Updates to this policy will be published in this document with an
          updated revision date.
        </p>
        <p className="font-semibold mb-1">History:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>12/03/2026:</strong> clarification that the iOS version does
            not collect data; removal of the image reading permission, which
            Android no longer uses (importing uses the system picker).
          </li>
          <li>
            <strong>11/11/2026:</strong> addition of Firebase Crashlytics and
            Google Analytics for Firebase.
          </li>
          <li>
            <strong>03/19/2026:</strong> initial version.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "13. Contact",
    content: (
      <>
        <p className="mb-2">
          If you have any questions or requests regarding this privacy policy:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Developer:</strong> Davi Gomes
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:davigomesflorencio@gmail.com"
              className="text-cyan-500 hover:underline"
            >
              davigomesflorencio@gmail.com
            </a>
          </li>
          <li>
            <strong>App package:</strong>{" "}
            <code>com.davi.dev.screenshootkmp</code>
          </li>
        </ul>
      </>
    ),
  },
];

export function getPrivacyPolicySections(lang: string): PrivacySection[] {
  return lang.startsWith("en")
    ? privacyPolicySectionsEn
    : privacyPolicySectionsPt;
}
