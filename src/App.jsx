import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  function scrollToAbout() {
    const element = document.getElementById("about");
    if (element !== null) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <Hero onScrollToAbout={scrollToAbout} />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <footer className="border-t border-slate-100 py-8">
      </footer>
    </div>
  );
}

export default App;