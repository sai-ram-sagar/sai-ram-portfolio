import { lazy, Suspense } from "react";
import { SectionSkeleton, FooterSkeleton } from "./components/ui/SectionSkeleton";
import styles from "./App.module.css";
import { Background } from "./components/Background/Background";
import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
const About = lazy(() => import("./components/About/About").then((m) => ({ default: m.About })));
const Experience = lazy(() => import("./components/Experience/Experience").then((m) => ({ default: m.Experience })));
const Projects = lazy(() => import("./components/Projects/Projects").then((m) => ({ default: m.Projects })));
const Skills = lazy(() => import("./components/Skills/Skills").then((m) => ({ default: m.Skills })));
const Education = lazy(() => import("./components/Education/Education").then((m) => ({ default: m.Education })));
const Contact = lazy(() => import("./components/Contact/Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("./components/Footer/Footer").then((m) => ({ default: m.Footer })));
import { SpiderDecor } from "./components/ui/SpiderDecor";
import { BatDecor } from "./components/ui/BatDecor";
import { BatPeek } from "./components/ui/BatPeek";
import { SpiderPeek } from "./components/ui/SpiderPeek";
import { StrawPeek } from "./components/ui/StrawPeek";
import { NameIntro } from "./components/ui/NameIntro";
import { OnePieceFx } from "./components/OnePiece/OnePieceFx";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { usePageScroll } from "./hooks/usePageScroll";

function App() {
  usePageScroll();
  useScrollReveal();

  return (
    <div className={styles.app}>
      <a className="skipLink" href="#about">
        Skip to content
      </a>
      <Background />
      <SpiderDecor />
      <BatDecor />
      <BatPeek />
      <SpiderPeek />
      <StrawPeek />
      <NameIntro />
      <OnePieceFx />
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <Suspense fallback={<SectionSkeleton id="about" kind="text" />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="experience" kind="list" />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="projects" kind="cards" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="skills" kind="chips" />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="education" kind="list" />}>
          <Education />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="contact" kind="form" />}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={<FooterSkeleton />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
