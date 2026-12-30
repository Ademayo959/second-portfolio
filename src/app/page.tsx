import BeyondWork from "@/components/BeyondWork";
import Blog from "@/components/Blog";
import ChatButton from "@/components/ChatButton";
import Education from "@/components/Education";
import Experience from "@/components/experience/Experience";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Tools from "@/components/Tools";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Education />
        <Tools />
        <Projects />
        <HowIWork />
        <Services />
        <BeyondWork />
        <Blog />
      </main>
      <Footer />
      <ChatButton />
    </>
  );
}
