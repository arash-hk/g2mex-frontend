import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Process } from "@/components/sections/Process";
import { Fde } from "@/components/sections/Fde";
import { Services } from "@/components/sections/Services";
import { Agents } from "@/components/sections/Agents";
import { Automate } from "@/components/sections/Automate";
import { Results } from "@/components/sections/Results";
import { Work } from "@/components/sections/Work";
import { FitCheck } from "@/components/sections/FitCheck";
import { Engage } from "@/components/sections/Engage";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
      <Hero />

      <Process />
      <Fde />
      <Agents />
      <Services />
      <Automate />
      <Results />
      <Work />
      <FitCheck />
      <Engage />
      <Faq />
      <Contact />
      </main>
      <Footer />
    </>
  );
}
