import { Navbar } from "@/components/Navbar";
import { Hero3D } from "@/components/Hero3D";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#0F1E36]">
      <Navbar />
      <main className="flex-1">
        <Hero3D />
        <About />
        <Projects />
        <Skills />
        <Certifications />
      </main>
      <Contact />
    </div>
  );
}
