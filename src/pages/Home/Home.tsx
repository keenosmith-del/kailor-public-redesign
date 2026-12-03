import Hero from "./sections/Hero/Hero";
import Capabilities from "./sections/Capabilities/Capabilities";
import Approach from "./sections/Approach/Approach";
import Industries from "./sections/Industries/Industries";
import Technology from "./sections/Technology/Technology";

export default function Home() {
  return (
    <main>
      <Hero />
      <Capabilities />
      <Approach />
      <Industries />
      <Technology />
    </main>
  );
}
