
import '../style/Skills.css';
import react from '../assets/react.png';
import node from '../assets/Node.png';
import express from '../assets/express.png';
import mongodb from '../assets/Mongodb.png';
import javascript from '../assets/javascript.jpeg';
import html from '../assets/html.png';
import css from '../assets/css.png';
import github from '../assets/github.png';

function Skills() {

  return (
    <>
    <div id='skills'>
        <div className='skills-text'>
             <span><h3>━ My Skills</h3></span>
            <h2>Technologies <br />I Work With</h2>
            <p>A passionate developer with a strong <br />foundation in modern web technologies.</p>
            <a href="#projects"><button className='explore-btn'>Explopre Projects ➜</button></a>

        </div>
        <div className='skills-types'>
            <div className='type'>
                <img src={react} alt="" />
                <span><h3>ㅤReact</h3></span>

            </div>
            <div className='type'>
                <img src={node} alt="" />
                <span><h3>Node.Js</h3></span>

            </div>
            <div className='type'>
                <img src={express} alt="" />
                <span><h3>Express</h3></span>

            </div>
            <div className='type'>
                <img src={mongodb} alt="" />
                <h3>MongoDB</h3>

            </div>
            <div className='type'>
                <img src={javascript} alt="" />
                <h3>JavaScript</h3>

            </div>
            <div className='type'>
                <img src={html} alt="" />
                <span><h3>ㅤHTML5</h3></span>

            </div>
            <div className='type'>
                <img src={css} alt="" />
                <span><h3>ㅤCSS3</h3></span>

            </div>
            <div className='type'>
                <img src={github} alt="" />
                <span><h3>ㅤGitHub</h3></span>

            </div>

        </div>

    </div>
        
    </>
  )
}

export default Skills