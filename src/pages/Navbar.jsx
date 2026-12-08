import logo from '../assets/neon logo.png';
import '../style/Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {

  return (
    <>
    <div className='header'>
        <img src={logo} alt="" />
        <div className='navbar'>
            <ul>
                <a href="#home"><li>Home</li></a>
                <a href="#about"><li>About</li></a>
                <a href="#skills"><li>Skills</li></a>
                <a href="#projects"><li>Projects</li></a>
                <a href="#contact"><li>Contact</li></a>
            </ul>

            <a href="#contact"><button className='button'>Let's talk ➜</button></a>

        </div>

        

    </div>
      
        
    </>
  )
}

export default Navbar