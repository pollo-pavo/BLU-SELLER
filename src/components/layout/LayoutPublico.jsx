import { Outlet } from 'react-router-dom';
import BarraNavegacion from './navbar';
import PiePagina from './PiePagina';

function LayoutPublico() {
  return (
    <>
      <BarraNavegacion />
      <main>
        <Outlet />
      </main>
      <PiePagina />
    </>
  );
}

export default LayoutPublico;