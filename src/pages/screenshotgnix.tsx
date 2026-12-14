import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";
import Particles from "../components/common/particles";
import GradientText from "../components/common/gradientText";
import {
  privacyPolicySectionsPt,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/screenshotPrivacyPolicy";

const features = [
  {
    icon: "✂️",
    title: "Edição de Screenshots",
    description:
      "Importe e edite suas screenshots com ferramentas intuitivas e rápidas.",
  },
  {
    icon: "📤",
    title: "Exportação Fácil",
    description:
      "Exporte e compartilhe suas imagens editadas diretamente pelo sistema operacional.",
  },
  {
    icon: "🔒",
    title: "100% Privado",
    description:
      "Nenhum dado sai do seu dispositivo. Sem rastreamento, sem analytics.",
  },
  {
    icon: "🌐",
    title: "Multiplatforma",
    description:
      "Disponível para Android, iOS, Windows, macOS e Linux via Kotlin Multiplatform.",
  },
  {
    icon: "📱",
    title: "Interface Moderna",
    description:
      "UI construída com Compose Multiplatform para uma experiência fluida em todas as plataformas.",
  },
  {
    icon: "🚫",
    title: "Sem Anúncios",
    description:
      "Experiência limpa e sem interrupções. Foco total na sua produtividade.",
  },
];

const ScreenshotGnix = () => {
  const { t } = useTranslation();
  useSeo(t("seo.screenshot.title"), t("seo.screenshot.description"), "/screenshot");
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
                src="/screenshotgnix/icon.webp"
                alt="Ícone do app Screenshot Gnix"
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
                Screenshot Gnix
              </GradientText>
            </h1>

            <p className="subtitle max-w-2xl">
              Aplicativo multiplataforma de edição e exportação de screenshots,
              desenvolvido com <strong>Kotlin Multiplatform (KMP)</strong> e{" "}
              <strong>Compose Multiplatform</strong>. Disponível para Android,
              iOS e Desktop.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {[
                "Kotlin Multiplatform",
                "Compose Multiplatform",
                "Android",
                "iOS",
                "Desktop",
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
                href="https://github.com/davigomesflorencio/screenshot_kmp_gnix"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-black dark:text-white bg-cyan-400 hover:bg-cyan-500 rounded-lg transition-all duration-300 shadow-lg"
              >
                Ver no GitHub
              </a>
              <Link
                to="/screenshot/privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-primary dark:text-white bg-[#fafafa] dark:bg-[#27272a] border border-gray-300 dark:border-zinc-600 hover:border-cyan-400 rounded-lg transition-all duration-300 shadow-sm"
              >
                Política de Privacidade
              </Link>
            </div>
          </div>

          {/* Screenshots Section */}
          <div className="mt-16 text-center">
            <h2 className="title text-center mb-8">Screenshots</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                "/screenshotgnix/1.webp",
                "/screenshotgnix/2.webp",
                "/screenshotgnix/3.webp",
                "/screenshotgnix/4.webp",
              ].map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-zinc-700 max-w-[280px] w-full"
                >
                  <img
                    src={src}
                    alt={`Tela ${i + 1} do app Screenshot Gnix`}
                    width={500}
                    height={1068}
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
              O Screenshot Gnix nasceu da necessidade de ter uma ferramenta
              simples, rápida e sem anúncios para editar e exportar screenshots.
              Com KMP, o mesmo código core roda em Android, iOS e Desktop.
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
            <h2 className="title text-center mb-2">Política de Privacidade</h2>
            <p className="subtitle text-center mb-2">
              {PRIVACY_POLICY_LAST_UPDATED.pt}
            </p>
            <p className="text-center mb-8">
              <Link
                to="/screenshot/privacy-policy"
                className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                Abrir página dedicada da Política de Privacidade →
              </Link>
            </p>

            <div className="max-w-3xl mx-auto space-y-8">
              {privacyPolicySectionsPt.map((section) => (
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
                {PRIVACY_POLICY_SUMMARY.pt}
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

export default ScreenshotGnix;
