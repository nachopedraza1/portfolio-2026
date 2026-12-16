import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StackMarquee from "@/components/StackMarquee";
import About from "@/components/About";
import BarberApp from "@/components/BarberApp";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StackMarquee />
        <About />
        <BarberApp />
        <Experience />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
