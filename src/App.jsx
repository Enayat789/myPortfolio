import About from "./Components/About";
import Education from "./Components/Education/Education";
import Footer from "./Components/Footer";
import Introduction from "./Components/Introduction";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects/Projects";
import Skills from "./Components/Skills/Skills";
import Work from "./Components/Work";

function App() {
  return (
    <>
      <Navbar />
      <Introduction />
      <About />
      <Skills />
      <Education />
      <Work />
      <Projects />
      <Footer />
    </>
  );
}

export default App;
