import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import Publications from "@/components/home/Publications";
import Experience from "@/components/home/Experience";
import Toolbox from "@/components/home/Toolbox";
import About from "@/components/home/About";
import Blog from "@/components/home/Blog";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Projects />
        <Publications />
        <Experience />
        <Toolbox />
        <About />
        <Blog />
        <Contact />
      </main>
      <footer id="footer" className="site-footer">
        <div className="footer-container">
          <span>anusha hiremath</span>
          <a href="#top">back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
