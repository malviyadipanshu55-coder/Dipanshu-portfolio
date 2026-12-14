import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Services } from "@/components/portfolio/Services";
import { Process } from "@/components/portfolio/Process";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Cursor } from "@/components/portfolio/Cursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dipanshu Malviya — UI/UX & Product Designer" },
      {
        name: "description",
        content:
          "Portfolio of Dipanshu Malviya — UI/UX Designer, Product Designer and UX Researcher from Indore, India. Designing meaningful digital experiences.",
      },
      { property: "og:title", content: "Dipanshu Malviya — UI/UX & Product Designer" },
      {
        property: "og:description",
        content:
          "Portfolio of Dipanshu Malviya — UI/UX Designer, Product Designer and UX Researcher from Indore, India.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-hidden">
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
