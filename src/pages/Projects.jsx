
import '../style/Projects.css';
import agricost from '../assets/agricost.png';
import todo from '../assets/Todolist.png';

function Projects() {

  return (
    <>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer"></link>
    <div id='projects'>
        <div className='project-text'>
            <span><h3>━ My Projects</h3></span>
            <h2>Featured Projects</h2>
            <p>Some of best work build with MERN stack.</p>

        </div>
        <div className='project-types'>
            <div className='project-containers'>
                <img src={agricost} alt="" />
                <h3>AgriCost</h3>
                <h4>Agricultural marketplace and <br /> warehouse management system.</h4>
                <a href="https://agricost-frontend.onrender.com"><button className='demo-btn'>View Demo ➹</button></a>
                <a href="https://github.com/Nithiesh18/agricost" target="_blank" rel="noopener noreferrer" className="github-btn"><i className="fa-brands fa-github"></i> GitHub</a>



            </div>
            <div className='project-containers'>
                <img src={todo} alt="" />
                <h3>Todo List </h3>
                <h4>Multi-user Todo Application with <br />secure login and task management.</h4>
                <a href="https://todo-list-1-71ku.onrender.com/"><button className='demo-btn'>View Demo ➹</button></a>
                <a href="https://github.com/Nithiesh18/TODO_list.git" target="_blank" rel="noopener noreferrer" className="github-btn"><i className="fa-brands fa-github"></i> GitHub</a>
            </div>

        </div>

    </div>
    
      
        
    </>
  )
}

export default Projects