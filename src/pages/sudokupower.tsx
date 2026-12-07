import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSeo from "../components/common/useSeo";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/fotter";

const features = [
  ["👁️ Revelar", "Preenche a célula selecionada com o número certo. 3 usos."],
  ["❌ Eliminar", "Anota os candidatos da célula e descarta até 2 errados. 3 usos."],
  ["❄️ Congelar", "Para o relógio por 30 segundos. 1 uso."],
  ["🌱 Germinar", "Preenche candidatos únicos em cadeia, até 3 células. 2 usos."],
  ["🎯 Cinco níveis", "De Fácil a Muito difícil, além do modo tradicional sem poderes."],
  ["📊 Estatísticas", "Vitórias, melhor tempo, pontuação e sequência de dias jogados."],
];

const screens = [
  ["/sudokupower/1.webp", "Tabuleiro do Sudoku Powers"],
  ["/sudokupower/2.webp", "Os poderes do jogo"],
  ["/sudokupower/3.webp", "Poder de congelar o tempo"],
  ["/sudokupower/4.webp", "Escolha entre cinco níveis"],
  ["/sudokupower/5.webp", "Tela de estatísticas"],
  ["/sudokupower/6.webp", "Apresentação animada dos poderes"],
  ["/sudokupower/7.webp", "Tema escuro"],
];

const SudokuPower = () => {
  const { t } = useTranslation();
  useSeo(t("seo.sudoku.title"), t("seo.sudoku.description"), "/sudokupower");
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
              src="/sudokupower/icon.webp"
              alt="Ícone do app Sudoku Powers"
              width={96}
              height={96}
              className="rounded-2xl shadow-lg"
            />
            <h1 className="title w-full!">Sudoku Powers</h1>
            <p className="subtitle max-w-2xl">
              Sudoku com poderes e muitas animações, para Android (Jetpack
              Compose) e iOS (SwiftUI), com regras e banco compartilhados em
              Kotlin Multiplatform.
            </p>
            <Link
              to="/sudokupower/privacy-policy"
              className="px-5 py-2.5 text-sm font-medium text-black bg-cyan-400 hover:bg-cyan-500 rounded-lg shadow-lg"
            >
              Política de Privacidade
            </Link>
            <img
              src="/sudokupower/banner.webp"
              alt="Banner do Sudoku Powers: sudoku com poderes para Android e iOS"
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
                  width={600}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[280px] h-auto rounded-xl shadow-lg"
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

export default SudokuPower;
