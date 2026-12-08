import Navbar from './pages/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './pages/Footer';
import './App.css'

function App() {

  return (
    <>
    <div className='body'>
      <Navbar/>
      <Home/>
      <br />
      <About/>
      <br />
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>

    </div>
      
        
    </>
  )
}

export default App
