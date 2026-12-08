
import '../style/About.css';
import myImage from '../assets/final-images.jpg';
function About() {

  return (
    <>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer"></link>
    <div id='about'>
        
        <div className='my-photo'>
            <img src={myImage} alt="" />

        </div>
        <div className='about-me'>
            <span><h3>━ About me</h3></span>
            <h2>Turning Ideas <br /> Into <span>Reality</span></h2>
            <p>I'm S.NITHIESH, B.Tech,IT graduate,skilled in <br /> MERN Stack development.I enjoy solving problems,<br /> building creative solutions and learning new technologies.</p>

            <div className='icon-container'>
                <div className='icons'>
                    <i class="fa-solid fa-code"></i>
                    <h3>Clean Code</h3>

                </div>
                <div className='icons'>
                    <i class="fa-solid fa-rocket"></i>
                    <h3>Problem Solving</h3>

                </div>
                <div className='icons'>
                    <i class="fa-solid fa-users"></i>
                    <h3>Team Player</h3>

                </div>

            </div>

            <a href="/resume.pdf" download="S_NITHIESH_Resume.pdf"><button className='resume-btn'>Download Resume ↓</button></a>

        </div>

    </div>
      
        
    </>
  )
}

export default About