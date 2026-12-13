import HeaderGeneral from '../components/layout/HeaderGeneral';
import '../styles/General.css';
import '../styles/Nosotros.css';

// Pon tu imagen en public/imagenes/ y cambia el nombre aquí
const IMAGEN = '/imagenes/nosotros.jpg';

function Nosotros() {
  return (
    <>
      <HeaderGeneral />

      <div className="fondo-pagina nosotros">
        <section className="nosotros-presentacion">
          <div className="nosotros-texto">
            <h2 className="titulo-pagina">Nosotros</h2>
            <p className="texto-pagina">
              Para usted este proyecto venta de blu-rays de la mano de Miguel Gonzalez y Esteban
              Orellana, estudiantes de DUOC UC, como parte de la asignatura
              Desarrollo Fullstack II.
            </p>
            <p className="nosotros-parrafo">
              Blu-Seller es una tienda online de películas y series en formato Blu-ray.
              Nuestra misión es acercar el mejor cine a coleccionistas y amantes de las
              películas, con una compra simple y segura.
            </p>
          </div>

          <div className="nosotros-imagen">
            <img
              src={IMAGEN}
              alt="Equipo de Blu-Seller"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        </section>

        <section className="nosotros-equipo">
          <h3 className="nosotros-subtitulo">Desarrolladores</h3>
          <ul className="nosotros-lista">
            <li>Miguel Gonzalez</li>
            <li>Esteban Orellana</li>
          </ul>
        </section>
      </div>
    </>
  );
}

export default Nosotros;