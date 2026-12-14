import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";

const features = [
  ["📅 Repetição por dia", "Escolha os dias da semana em que cada alarme toca."],
  ["🎵 Toque à sua escolha", "Selecione e ouça o toque direto no relógio."],
  ["📳 Vibração", "Ligue ou desligue a vibração em cada alarme."],
  ["💤 Soneca", "Adie por 5 minutos, até 3 vezes."],
  ["⌚ Feito para o pulso", "Interface para telas redondas, com Material 3 Expressive."],
  ["🔒 Sem coleta de dados", "Funciona no próprio relógio, sem conta, sem anúncios e sem internet."],
];

const screens = [
  ["/acordai/1.webp", "Alarme tocando, com os botões de soneca e parar"],
  ["/acordai/2.webp", "Lista de alarmes do Acordaí no relógio"],
  ["/acordai/3.webp", "Tela inicial do Acordaí"],
  ["/acordai/4.webp", "Escolha da hora do alarme"],
  ["/acordai/5.webp", "Opções de repetição e som do alarme"],
  ["/acordai/6.webp", "Seleção dos dias da semana"],
  ["/acordai/7.webp", "Escolha do toque do alarme"],
  ["/acordai/8.webp", "Opções de vibração e soneca"],
  ["/acordai/9.webp", "Tela de configurações do Acordaí"],
];

const Acordai = () => {
  const { t } = useTranslation();
  useSeo(t("seo.acordai.title"), t("seo.acordai.description"), "/acordai");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className="page-content">
        <NavBar active="" />
        <div className="content-wrapper">
          <div className="flex flex-col items-center text-center pt-[120px] gap-6">
            <img
              src="/playstore/acordai.webp"
              alt="Ícone do app Acordaí"
              width={96}
              height={96}
              className="rounded-full shadow-lg"
            />
            <h1 className="title w-full!">Acordaí</h1>
            <p className="subtitle max-w-2xl">
              Despertador para relógios Wear OS, feito em Kotlin com Jetpack
              Compose: crie, repita e adie seus alarmes direto no pulso.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=davi.android.alarmapp"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 text-sm font-medium text-black bg-cyan-400 hover:bg-cyan-500 rounded-lg shadow-lg"
              >
                Ver na Play Store
              </a>
              <Link
                to="/acordai/privacy-policy"
                className="px-5 py-2.5 text-sm font-medium text-black bg-cyan-400 hover:bg-cyan-500 rounded-lg shadow-lg"
              >
                Política de Privacidade
              </Link>
            </div>
            <img
              src="/acordai/banner.webp"
              alt="Banner do Acordaí: despertador para Wear OS"
              width={1600}
              height={800}
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(([title, description]) => (
              <div
                key={title}
                className="p-5 rounded-xl bg-[#fafafa] dark:bg-[#27272a] shadow-md"
              >
                <h2 className="font-semibold text-base mb-2">{title}</h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 mb-10">
            <h2 className="title text-center mb-8">Screenshots</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {screens.map(([src, alt]) => (
                <img
                  key={src}
                  src={src}
                  alt={alt}
                  width={440}
                  height={440}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[220px] h-auto rounded-full shadow-lg"
                />
              ))}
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

export default Acordai;
