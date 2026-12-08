
import sidephoto from '../assets/sideimage.png';
import '../style/Home.css';


function Home() {

  return (
    <>
    <div id='home'>
        <div className='intro'>
            <h2>Hi,  I'm</h2>
            <h1>S. <span>NITHIESH</span></h1>
            <h3>MERN Stack Developer</h3>
            <span><h4>Build    •    Code    •    Innovate</h4></span>
            <p>Passionate about creating modern web <br /> application with React,Node.js and more.</p>
            <br />
            <a href="#projects"><button className='intro-btn'>View Project ➜</button></a>
            <a href="#contact"><button className='intro-btn1'>Contact me</button></a>


        </div>
        <div className='side-image'>
            <img src={sidephoto} alt="" />

        </div>

    </div>

      
        
    </>
  )
}

export default Home