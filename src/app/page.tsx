import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Publications from "@/components/sections/Publications";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Projects from "@/components/sections/Projects";
import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative bg-ink min-h-screen">
      <ScrollProgress />
      <Navbar />
      
      <Hero />

      {/* Dedicated About Me Section */}
      <About />
      <Skills />
      <Education />
      <Experience />
      <Publications />
      
      {/* Projects Grid */}
      <Projects />
      
      {/* Contact Section at the bottom */}
      <Contact />
    </main>
  );
}
