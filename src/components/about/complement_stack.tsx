import LogoRow from "./logoRow";
import { logo } from "../common/logoSrcSet";

const logos = [
  logo("/ic_spring.webp", "Spring Boot", 512, 512),
  logo("/ic_docker.webp", "Docker", 512, 512),
  logo("/ic_kubernetes.webp", "Kubernetes", 450, 450),
];

const ComplementStack = () => <LogoRow logos={logos} direction="left" />;

export default ComplementStack;
