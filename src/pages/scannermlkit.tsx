import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";
import Particles from "../components/common/particles";
import GradientText from "../components/common/gradientText";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/scannerMlkitPrivacyPolicy";

const features = [
  {
    icon: "📄",
    title: "Digitalização de Documentos",
    description:
      "Detecção automática de bordas, corte e filtros com o Google ML Kit Document Scanner, salvando direto em PDF no dispositivo.",
  },
  {
    icon: "📷",
    title: "Leitor de QR Code e Códigos",
    description:
      "Leitura em tempo real de QR Codes e códigos de barras 1D/2D pela câmera usando CameraX e ML Kit Barcode Scanning.",
  },
  {
    icon: "📑",
    title: "Mesclar e Dividir PDFs",
    description:
      "Combine vários arquivos PDF em um único documento ou extraia intervalos específicos de páginas com iTextPDF.",
  },
  {
    icon: "🔐",
    title: "Proteger e Comprimir PDFs",
    description:
      "Bloqueie documentos sensíveis com senha e reduza o tamanho de PDFs escolhendo entre compressão baixa, média ou alta.",
  },
  {
    icon: "✍️",
    title: "Assinar e Marca d'água",
    description:
      "Desenhe sua assinatura na tela ou aplique marcas d'água personalizadas diretamente nos seus documentos PDF.",
  },
  {
    icon: "🎨",
    title: "Histórico e Material 3",
    description:
      "Organize, renomeie, imprima e compartilhe seus PDFs em uma interface Material 3 com tema claro, escuro e cores personalizáveis.",
  },
];

const screenshots: [string, string][] = [
  ["/scannermlkit/1.webp", "Tela inicial do Scanner MLKit com atalhos e arquivos recentes"],
  ["/scannermlkit/2.webp", "Todas as ferramentas de PDF e scanner em um só app"],
  ["/scannermlkit/3.webp", "Mesclar vários arquivos PDF em um único documento"],
  ["/scannermlkit/4.webp", "Dividir PDF selecionando um intervalo de páginas"],
  ["/scannermlkit/5.webp", "Proteger PDF com senha para compartilhamento seguro"],
  ["/scannermlkit/6.webp", "Comprimir PDF com níveis baixo, médio e alto"],
  ["/scannermlkit/7.webp", "Histórico organizado de digitalizações e PDFs gerados"],
  ["/scannermlkit/8.webp", "Tema escuro e personalização de cores com Material You"],
];

const ScannerMLKit = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const privacySections = getPrivacyPolicySections(i18n.language);

  useSeo(t("seo.scanner.title"), t("seo.scanner.description"), "/scanner-mlkit");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <div
          style={{
            width: "100%",
            height: "500px",
            position: "absolute",
            pointerEvents: "none",
            marginInline: "auto",
          }}
        >
          <Particles
            particleColors={["#00d3f2"]}
            particleCount={200}
            particleSpread={5}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover
            alphaParticles={false}
            disableRotation={false}
            pixelRatio={2}
          />
        </div>
        <NavBar active="" />
        <div className="content-wrapper">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center pt-[120px] gap-6">
            <div className="flex items-center justify-center w-24 h-24 bg-[#fafafa] dark:bg-[#27272a] rounded-2xl shadow-lg overflow-hidden">
              <img
                src="/scannermlkit/icon.webp"
                alt="Ícone do app Scanner MLKit"
                width={96}
                height={96}
                className="w-full h-auto object-cover rounded-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            <h1 className="title w-full!">
              <GradientText
                colors={["#258176", "#CF85CD", "#00d3f2"]}
                animationSpeed={8}
                showBorder={false}
                className="custom-class"
              >
                Scanner MLKit
              </GradientText>
            </h1>

            <p className="subtitle max-w-2xl">
              Suíte completa de digitalização de documentos, leitor de QR Code e
              ferramentas de PDF para Android com{" "}
              <strong>Google ML Kit</strong>, <strong>Jetpack Compose</strong> e{" "}
              <strong>Material 3</strong>. Digitalize, mescle, divida, comprima,
              proteja com senha, assine e aplique marca d&apos;água — tudo
              on-device.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-1">
              {[
                "Android",
                "Kotlin",
                "Jetpack Compose",
                "Google ML Kit",
                "CameraX",
                "iTextPDF",
                "Material 3",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-2">
              <a
                href="https://play.google.com/store/apps/details?id=com.davi.dev.scannermlkit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-black bg-cyan-400 hover:bg-cyan-500 rounded-lg transition-all duration-300 shadow-lg"
              >
                Ver na Play Store
              </a>
              <a
                href="https://github.com/davigomesflorencio/scanner_gnix_mlkit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-primary dark:text-white bg-[#fafafa] dark:bg-[#27272a] border border-gray-300 dark:border-zinc-600 hover:border-cyan-400 rounded-lg transition-all duration-300 shadow-sm"
              >
                Ver no GitHub
              </a>
              <Link
                to="/scanner-mlkit/privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-primary dark:text-white bg-[#fafafa] dark:bg-[#27272a] border border-gray-300 dark:border-zinc-600 hover:border-cyan-400 rounded-lg transition-all duration-300 shadow-sm"
              >
                Política de Privacidade
              </Link>
            </div>

            <img
              src="/scannermlkit/banner.webp"
              alt="Banner do Scanner MLKit: digitalizador de documentos, leitor de QR Code e ferramentas de PDF"
              width={1600}
              height={800}
              className="w-full h-auto rounded-2xl shadow-lg mt-2"
            />
          </div>

          {/* Screenshots Section */}
          <div className="mt-16 text-center">
            <h2 className="title text-center mb-8">Screenshots</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {screenshots.map(([src, alt]) => (
                <div
                  key={src}
                  className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-zinc-700 max-w-[260px] w-full"
                >
                  <img
                    src={src}
                    alt={alt}
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* About / Features Section */}
          <div className="mt-16 text-center">
            <h2 className="title text-center mb-8">Sobre o App</h2>
            <p className="subtitle text-center max-w-2xl mx-auto mb-10">
              O Scanner MLKit evoluiu para uma suíte completa de produtividade
              com PDFs no Android. Construído com Kotlin, Jetpack Compose,
              Navigation 3 e Material Design 3, combina o poder do Google ML Kit
              (Document Scanner e Barcode Scanning) com iTextPDF e PdfBox para
              processar seus documentos localmente com privacidade e rapidez —
              disponível em português, inglês e espanhol.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex flex-col gap-3 p-5 rounded-xl bg-[#fafafa] dark:bg-[#27272a] border border-gray-200 dark:border-zinc-700 shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <h3 className="font-semibold text-base">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Policy Section */}
          <div className="mt-16 mb-10">
            <h2 className="title text-center mb-2">
              {isEn ? "Privacy Policy" : "Política de Privacidade"}
            </h2>
            <p className="subtitle text-center mb-2">
              {isEn
                ? PRIVACY_POLICY_LAST_UPDATED.en
                : PRIVACY_POLICY_LAST_UPDATED.pt}
            </p>
            <p className="text-center mb-8">
              <Link
                to="/scanner-mlkit/privacy-policy"
                className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                {isEn
                  ? "Open dedicated Privacy Policy page →"
                  : "Abrir página dedicada da Política de Privacidade →"}
              </Link>
            </p>

            <div className="max-w-3xl mx-auto space-y-8">
              {privacySections.map((section) => (
                <div
                  key={section.title}
                  className="p-6 rounded-xl bg-[#fafafa] dark:bg-[#27272a] border border-gray-200 dark:border-zinc-700"
                >
                  <h3 className="font-bold text-lg mb-3">{section.title}</h3>
                  <div className="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">
                    {section.content}
                  </div>
                </div>
              ))}

              <div className="p-5 rounded-xl border border-cyan-300 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-900/20 text-center text-sm text-cyan-800 dark:text-cyan-200 italic">
                {isEn ? PRIVACY_POLICY_SUMMARY.en : PRIVACY_POLICY_SUMMARY.pt}
              </div>
            </div>
          </div>

          <div className="page-footer">
            <Footer />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ScannerMLKit;
