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
} from "../data/faceDetectorPrivacyPolicy";

const features = [
  {
    icon: "🎯",
    title: "Detecção em Tempo Real",
    description:
      "Detecta rostos em tempo real usando a câmera do dispositivo com alta precisão.",
  },
  {
    icon: "📱",
    title: "Processamento On-Device",
    description:
      "Todo o processamento ocorre localmente no dispositivo, sem envio de dados para servidores.",
  },
  {
    icon: "🔒",
    title: "100% Privado",
    description:
      "Nenhuma imagem ou dado facial é armazenado ou compartilhado. Seus dados são seus.",
  },
  {
    icon: "⚡",
    title: "Alta Performance",
    description:
      "Powered by Google ML Kit para detecção rápida e eficiente mesmo em dispositivos de entrada.",
  },
  {
    icon: "🚫",
    title: "Sem Biometria",
    description:
      "Não coleta pontos faciais, geometria do rosto ou qualquer dado biométrico identificável.",
  },
  {
    icon: "🤖",
    title: "Google ML Kit",
    description:
      "Utiliza a API de detecção facial do Google ML Kit, referência em machine learning mobile.",
  },
];

const FaceDetector = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const privacySections = getPrivacyPolicySections(i18n.language);
  useSeo(t("seo.facedetector.title"), t("seo.facedetector.description"), "/facedetector-mlkit");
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
            <div className="flex items-center justify-center w-24 h-24 bg-[#fafafa] dark:bg-[#27272a] rounded-2xl shadow-lg">
              <img
                src="/facedetector/icon.webp"
                alt="Ícone do app Face Detector DF MLKit"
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
                Face Detector DF MLKit
              </GradientText>
            </h1>

            <p className="subtitle max-w-2xl">
              Aplicativo para <strong>Android</strong> e <strong>iOS</strong> de
              detecção facial em tempo real utilizando o{" "}
              <strong>Google ML Kit</strong>. Detecte rostos pela câmera ou em
              fotos da galeria diretamente no seu dispositivo, sem envio de
              imagens para servidores externos.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {[
                "Android",
                "iOS",
                "Flutter",
                "Google ML Kit",
                "Face Detection",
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
                href="https://play.google.com/store/apps/details?id=com.davi.dev.face_detect_scan"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-black bg-cyan-400 hover:bg-cyan-500 rounded-lg transition-all duration-300 shadow-lg"
              >
                Ver na Play Store
              </a>
              <Link
                to="/facedetector-mlkit/privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-primary dark:text-white bg-[#fafafa] dark:bg-[#27272a] border border-gray-300 dark:border-zinc-600 hover:border-cyan-400 rounded-lg transition-all duration-300 shadow-sm"
              >
                Política de Privacidade
              </Link>
            </div>
          </div>

          {/* About / Features Section */}
          <div className="mt-16 text-center">
            <h2 className="title text-center mb-8">Sobre o App</h2>
            <p className="subtitle text-center max-w-2xl mx-auto mb-10">
              O Face Detector DF MLKit foi desenvolvido para demonstrar o poder
              do Google ML Kit na detecção facial em tempo real. Com
              processamento totalmente local, o app oferece privacidade total ao
              usuário enquanto entrega resultados precisos e rápidos.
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
              {isEn ? PRIVACY_POLICY_LAST_UPDATED.en : PRIVACY_POLICY_LAST_UPDATED.pt}
            </p>
            <p className="text-center mb-8">
              <Link
                to="/facedetector-mlkit/privacy-policy"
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

export default FaceDetector;
