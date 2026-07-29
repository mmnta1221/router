import logo from "../assets/Logo.png"
import './header.scss'
import { Link } from "react-router-dom"
function Header() {
  

  return (
    <>
    <header>
        <div>
            <img src={logo} alt="" />
        </div>
        <div>
            <nav>
                <Link className="link" to ="/">Home</Link>
                <Link className="link" to ="/Blog">Blog</Link>
                <Link className="link" to ="/About">About Us</Link>
                <Link className="link" to ="/Contact">Contact Us</Link>
                <button>Subscribe</button>
            </nav>
        </div>
    </header>

    </>
  )
}

export default Header