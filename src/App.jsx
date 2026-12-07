import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import SelectedWorks from "./sections/SelectedWorks";
import Experience from "./sections/Experience";
import Services from "./sections/Services";
import Contact from "./sections/Contact";

function PortfolioContent() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <SelectedWorks />
        <Experience />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}

export default App;
