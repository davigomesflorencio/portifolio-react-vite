const ComplementStack = () => {
  return (
    <div className="flex flex-row flex-wrap items-center justify-center gap-x-8 gap-y-6 w-full mt-10">
      <div className="flex items-center justify-center">
        <div>
          <img src="/ic_spring.webp" alt="Logo do Spring Boot" width={512} height={512} loading="lazy" decoding="async" className="w-[80px] sm:w-[130px]" />
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div>
          <img
            src="/back/python.webp"
            alt="Logo do Python"
            width={240}
            height={240}
            loading="lazy"
            decoding="async"
            className="h-[80px] w-[80px] sm:h-[130px] sm:w-[130px]"
          />
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div>
          <img src="/ic_docker.webp" alt="Logo do Docker" width={512} height={512} loading="lazy" decoding="async" className="w-[90px] sm:w-[150px]" />
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div>
          <img src="/ic_kubernetes.webp" alt="Logo do Kubernetes" width={450} height={450} loading="lazy" decoding="async" className="w-[90px] sm:w-[150px]" />
        </div>
      </div>
    </div>
  );
};

export default ComplementStack;
