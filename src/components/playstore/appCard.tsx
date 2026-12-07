import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faExternalLinkAlt,
  faChartLine,
  faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

interface AppCardProps {
  logo: string;
  title: string;
  description: string;
  linkText?: string;
  link?: string;
  metrics?: string;
  detailsLink?: string;
}

const AppCard: React.FC<AppCardProps> = (props) => {
  const { logo, title, description, linkText, link, metrics, detailsLink } =
    props;

  return (
    <div className="h-full rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_14px_40px_rgba(255,255,255,0.2)]">
      <div className="flex flex-col h-full p-8">
        <div className="flex justify-center mx-auto w-24 h-24 mb-6">
          <img
            src={logo}
            alt={`Ícone do app ${title}`}
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain rounded-2xl shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-3 flex-1">
          <div className="text-primary dark:text-[#f4f4f5] font-bold text-[1.2rem] [overflow-wrap:anywhere]">
            {title}
          </div>
          <div className="text-secondary dark:text-tertiary text-[0.9rem] leading-relaxed [overflow-wrap:anywhere]">
            {description}
          </div>

          {metrics && (
            <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-quaternary/30 dark:bg-white/5 rounded-full w-fit">
              <FontAwesomeIcon
                icon={faChartLine}
                className="text-accent text-xs"
              />
              <span className="text-accent text-xs font-semibold">
                {metrics}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 mt-4">
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-primary dark:text-[#f4f4f5] font-bold text-[0.8rem] group"
              >
                {linkText}
                <FontAwesomeIcon
                  icon={faExternalLinkAlt}
                  className="text-[0.7rem] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>
            )}

            {detailsLink && (
              <Link
                to={detailsLink}
                className="flex items-center gap-2 px-3 py-1.5 text-[0.75rem] font-semibold rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700 hover:bg-cyan-200 dark:hover:bg-cyan-800/40 transition-colors"
              >
                <FontAwesomeIcon icon={faInfoCircle} className="text-[0.7rem]" />
                Ver detalhes
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
