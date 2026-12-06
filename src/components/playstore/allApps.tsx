import AppCard from "./appCard";

type App = React.ComponentProps<typeof AppCard>;

const AllApps = ({ apps }: { apps: App[] }) => {
  return (
    <div className="flex flex-wrap items-stretch py-[30px] -mx-[10px]">
      {apps.map((app, index) => (
        <div
          className="w-full sm:w-1/2 md:w-1/3 box-border p-[10px]"
          key={index}
        >
          <AppCard
            logo={app.logo}
            title={app.title}
            description={app.description}
            linkText={app.linkText}
            link={app.link}
            metrics={app.metrics}
            detailsLink={app.detailsLink}
          />
        </div>
      ))}
    </div>
  );
};

export default AllApps;
