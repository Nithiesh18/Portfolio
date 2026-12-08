
import '../style/Footer.css';
import logo from '../assets/neon logo.png';

function Footer() {

  return (
    <>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer"></link>
    <div className='footer'>
        <div className='footer-content'>
            <img src={logo} alt="" />
            <h3>Code ⋅ Create ⋅ Grow</h3>
            <h4><i class="fa-brands fa-github"></i> <i class="fa-brands fa-linkedin"></i></h4>
        </div>
        


    </div>
      
        
    </>
  )
}

export default Footer