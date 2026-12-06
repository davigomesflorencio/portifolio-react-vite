import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLink,
  faLock,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

export interface ProjectProps {
  logo: string;
  title: string;
  description: string;
  linkText: string;
  link: string;
  linkImage: string;
  private?: boolean;
  expanded?: boolean;
  onToggle?: () => void;
}

const Project = (props: ProjectProps) => {
  const {
    logo,
    title,
    description,
    linkText,
    link,
    linkImage,
    private: isPrivate,
    expanded,
    onToggle,
  } = props;

  const header = (
    <div className="flex flex-row justify-start items-start gap-3">
      <img
        src={logo}
        alt={`Logo do projeto ${title}`}
        width={80}
        height={80}
        loading="lazy"
        decoding="async"
        className="w-20 h-20 object-contain flex-shrink-0 mt-10"
      />
      <div className="flex flex-col w-full min-w-0">
        <p className="font-bold subtitle [overflow-wrap:anywhere]">{title}</p>
        <p className="w-full text-[14px] text-secondary whitespace-normal [overflow-wrap:anywhere]">
          {description}
        </p>
      </div>
    </div>
  );

  const footer = (
    <div className="flex items-center gap-2 text-primary font-bold text-[14px]">
      <div className="text-[12px]">
        <FontAwesomeIcon icon={isPrivate ? faLock : faLink} />
      </div>
      <div className={isPrivate ? "" : "hover:text-accent"}>{linkText}</div>
    </div>
  );

  return (
    <React.Fragment>
      <div
        className={`h-full rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-all duration-200 ease-in-out hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_14px_40px_rgba(255,255,255,0.2)] hover:scale-105`}
      >
        <div className="flex flex-col h-full p-4 gap-4">
          {isPrivate ? header : <Link to={link}>{header}</Link>}

          {linkImage && (
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="flex items-center gap-2 subtitle cursor-pointer bg-transparent border-0 hover:text-accent"
              >
                Preview
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-[12px] transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
              {expanded && (
                <img
                  src={linkImage}
                  alt={`Tela do projeto ${title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[70vh] object-contain rounded-[10px]"
                />
              )}
            </div>
          )}

          <div className="mt-auto">
            {isPrivate ? footer : <Link to={link}>{footer}</Link>}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Project;
