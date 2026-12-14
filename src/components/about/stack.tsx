import LogoRow from "./logoRow";
import { logo } from "../common/logoSrcSet";

const logos = [
  logo("/ic_android.webp", "Android", 378, 450),
  logo("/ic_ios.webp", "iOS", 256, 256),
  logo("/ic_flutter.webp", "Flutter", 450, 450),
  logo("/ic_java.webp", "Java", 450, 450),
  logo("/ic_compose.webp", "Jetpack Compose", 416, 450),
  logo("/ic_kotlin.webp", "Kotlin", 450, 300),
];

const Stack = () => <LogoRow logos={logos} direction="left" />;

export default Stack;
