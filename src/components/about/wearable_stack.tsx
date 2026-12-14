import LogoRow from "./logoRow";
import { logo } from "../common/logoSrcSet";

const logos = [
  logo("/ic_wear.webp", "Wear OS", 450, 450),
  logo("/ic_samsung_health.webp", "Samsung Health", 450, 450),
];

const WearableStack = () => <LogoRow logos={logos} direction="right" />;

export default WearableStack;
