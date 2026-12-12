import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/roles';
import '../../styles/PiePagina.css';

function PiePagina() {
  const { usuario } = useAuth();
  const esPanel = usuario && [ROLES.ADMIN, ROLES.VENDEDOR].includes(usuario.rol);
  const rutaPanel = usuario?.rol === ROLES.VENDEDOR ? '/admin/ordenes' : '/admin/dashboard';

  return (
    <footer className="pie-pagina">
      <div className="pie-pagina-contenido">
        <section className="pie-pagina-marca">
          <h2>BLU-SELLER</h2>
          <p>Tienda online de Blu-ray. Santiago, Chile.</p>
        </section>

        <nav aria-label="Tienda">
          <h3>Tienda</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/categorias">Categorías</Link></li>
            <li><Link to="/ofertas">Ofertas</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
          </ul>
        </nav>

        <nav aria-label="Información">
          <h3>Información</h3>
          <ul>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>

        <nav aria-label="Mi cuenta">
          <h3>Mi cuenta</h3>
          <ul>
            {usuario ? (
              <>
                <li><Link to="/mis-pedidos">Mis pedidos</Link></li>
                {esPanel && <li><Link to={rutaPanel}>Panel de administración</Link></li>}
              </>
            ) : (
              <>
                <li><Link to="/InicioSesion">Iniciar sesión</Link></li>
                <li><Link to="/registro">Registro</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>

      <small>© 2026 Blu-Seller</small>
    </footer>
  );
}

export default PiePagina;