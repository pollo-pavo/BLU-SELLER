import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/roles';
import "../../styles/BarraNavegacion.css";

function BarraNavegacion() {

  const { usuario, logout } = useAuth();

  const cerrarSesion = () => {
    logout();
    window.location.href = '/';
  };

  const esPersonal = usuario?.rol === ROLES.ADMIN || usuario?.rol === ROLES.VENDEDOR;

  return (
    
    <Navbar expand="lg" data-bs-theme="dark" className="navbar-personalizada">
      <Container>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
              <Nav className="me-auto">

                <Nav.Link as={Link} to="/">
                  Home
                </Nav.Link>

                <Nav.Link as={Link} to="/Productos">
                  Productos
                </Nav.Link>

                <Nav.Link as={Link} to="/Categorias">
                  Categorías
                </Nav.Link>

                <Nav.Link as={Link} to="/Ofertas">
                  Ofertas
                </Nav.Link>

                <Nav.Link as={Link} to="/Blogs">
                  Blogs
                </Nav.Link>

                <Nav.Link as={Link} to="/Nosotros">
                  Nosotros
                </Nav.Link>

                <Nav.Link as={Link} to="/Contacto">
                  Contacto
                </Nav.Link>
                
              </Nav> 

              <Nav>

                {usuario ? (
                  <NavDropdown
                    title={`Hola, ${usuario.nombre}`}
                    id="menu-usuario"
                    align="end"
                  >
                    <NavDropdown.Item as={Link} to="/mis-pedidos">
                      Mis pedidos
                    </NavDropdown.Item>

                    {esPersonal && (
                      <>
                        <NavDropdown.Item
                          as={Link}
                          to={usuario.rol === ROLES.VENDEDOR ? '/admin/ordenes' : '/admin/dashboard'}
                        >
                          Panel
                        </NavDropdown.Item>
                        <NavDropdown.Divider />
                      </>
                    )}

                    <NavDropdown.Item onClick={cerrarSesion}>
                      Cerrar sesión
                    </NavDropdown.Item>
                  </NavDropdown>
                ) : (
                  <>
                    <Nav.Link as={Link} to="/InicioSesion">
                      Inicio de Sesión
                    </Nav.Link>

                    <Nav.Link as={Link} to="/Registro">
                      Registrate
                    </Nav.Link>
                  </>
                )}

              </Nav>
            </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BarraNavegacion;

