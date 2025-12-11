import { Link } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";

function Navegacion (){
    return(
        <Navbar bg="dark" variant="">
            <Container>
                <Navbar.Toggle aria-controls="navbar-basico"></Navbar.Toggle>
                <Navbar.Brand>Logo</Navbar.Brand>
                <Navbar.Collapse id="navbar-basico">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Register</Nav.Link>
                        <Nav.Link as={Link} to="/Login">Login</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
export default Navegacion;