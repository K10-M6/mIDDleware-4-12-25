import { Link } from "react-router-dom"

function Navbar (){
    return(
        <nav>
            <Link to="/">Register</Link>
            <Link to="/Login">Login</Link>
        </nav>
    )
}
export default Navbar;