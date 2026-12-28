import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import KeyAchievements from './components/KeyAchievements';
import Education from './components/Education';
import Availability from './components/Availability';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <KeyAchievements />
      <Education />
      <Availability />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;