import Loading from "@/components/Loading";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Goals from "@/components/Goals";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loading />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Stack />
        <Projects />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
