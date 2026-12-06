const AnalistStack = () => {
  return (
    <div className="flex flex-row flex-wrap items-center justify-center gap-x-8 gap-y-6 w-full mt-10">
      <div className="flex items-center justify-center">
        <div>
          <img src="/ic_neurokit.webp" alt="Logo do NeuroKit" width={450} height={116} loading="lazy" decoding="async" className="h-[80px] sm:h-[130px] w-auto" />
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div>
          <img src="/ic_graph_theory.webp" alt="Ícone de Teoria dos Grafos" width={450} height={450} loading="lazy" decoding="async" className="h-[80px] sm:h-[130px] w-auto" />
        </div>
      </div>
    </div>
  );
};

export default AnalistStack;
