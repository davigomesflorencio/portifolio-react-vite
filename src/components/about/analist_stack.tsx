import LogoRow from "./logoRow";
import { logo } from "../common/logoSrcSet";

const logos = [
  logo("/back/python.webp", "Python", 240, 240),
  logo("/ic_graph_theory.webp", "Teoria dos Grafos", 450, 450),
];

const AnalistStack = () => <LogoRow logos={logos} direction="right" />;

export default AnalistStack;
