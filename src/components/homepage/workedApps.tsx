import INFO from "../../data/user";

const WorkedApps = () => (
  <div className="flex flex-wrap justify-center gap-6 py-[30px]">
    {INFO.worked.map((app) => (
      <div
        key={app.title}
        className="flex flex-col items-center w-[200px] p-5 text-center rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
      >
        <img
          src={app.logo}
          alt={`Ícone do app ${app.title}`}
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className="h-16 w-16 rounded-xl"
        />
        <div className="mt-3 text-[18px] font-bold text-secondary">{app.title}</div>
        <div className="text-[14px] text-tertiary">{app.metrics}</div>
        <a
          href={app.link}
          target="_blank"
          rel="noreferrer"
          className="mt-3 text-[15px] font-bold text-secondary hover:text-accent transition-colors duration-200"
        >
          {app.linkText} →
        </a>
      </div>
    ))}
  </div>
);

export default WorkedApps;
