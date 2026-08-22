import About from "./components/sections/About";
import Discussion from "./components/sections/Discussion";
import Feedback from "./components/sections/Feedback";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/sections/Footer";
import ForYouIf from "./components/sections/ForYouIf";
import Hero from "./components/sections/Hero";
import Partnership from "./components/sections/Partnership";
import Price from "./components/sections/Price";
import Speakers from "./components/sections/Speakers";
import Topics from "./components/sections/Topics";
import Video from "./components/sections/Video";
import WhatWeGet from "./components/sections/WhatWeGet";
import YourAdventure from "./components/sections/YourAdventure";


export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <ForYouIf />
      <YourAdventure />
      <Speakers />
      <Topics />
      <Discussion />
      <WhatWeGet />
      <Price />
      <Video />
      <Feedback />
      <Partnership />
      <FinalCTA />   
      <Footer />
    </main>
  );
}
