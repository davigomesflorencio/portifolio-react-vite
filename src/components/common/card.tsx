import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export interface CardProps {
  icon: IconProp;
  title: string;
  body: React.ReactNode;
}

const Card = (props: CardProps) => {
  const { icon, title, body } = props;
  return (
    <div className="rounded-[20px] mb-8 shadow-[0_8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_14px_40px_rgba(255,255,255,0.2)]">
      <div className="p-[30px] pb-[5px]">
        <div className="flex items-center">
          <div className="text-[15px] text-tertiary">
            <FontAwesomeIcon icon={icon} />
          </div>
          <div className="text-secondary text-[22px] pl-[20px] font-[650]">
            {title}
          </div>
        </div>
        <div className="pt-10 text-[15px]">
          <div className="card-text">{body}</div>
        </div>
      </div>
    </div>
  );
};

export default Card;
