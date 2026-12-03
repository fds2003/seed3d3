import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SixViewSplitter } from "@/components/SixViewSplitter";
import { DirectorPromptBuilder } from "@/components/DirectorPromptBuilder";
import { ModelShowcase } from "@/components/ModelShowcase";
import { WorkflowAndFaq } from "@/components/WorkflowAndFaq";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SixViewSplitter />
        <DirectorPromptBuilder />
        <ModelShowcase />
        <WorkflowAndFaq />
      </main>
      <Footer />
    </div>
  );
}
