import Hero from "./sections/Hero/Hero";
import Capabilities from "./sections/Capabilities/Capabilities";
import Approach from "./sections/Approach/Approach";
import Industries from "./sections/Industries/Industries";

export default function Home() {
  return (
    <main>
      <Hero />
      <Capabilities />
      <Approach />
      <Industries />
    </main>
  );
}
