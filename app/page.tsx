import { Hero } from "@/components/sections/Hero";
import { ResearchInterests } from "@/components/sections/ResearchInterests";
import { News } from "@/components/sections/News";
import { Publications } from "@/components/sections/Publications";
import { Innovations } from "@/components/sections/Innovations";
import { Achievements } from "@/components/sections/Achievements";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { Leadership } from "@/components/sections/Leadership";
import { Events } from "@/components/sections/Events";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ResearchInterests />
      <News />
      <Publications />
      <Innovations />
      <Achievements />
      <About />
      <Education />
      <TechnicalExpertise />
      <Leadership />
      <Events />
    </div>
  );
}
