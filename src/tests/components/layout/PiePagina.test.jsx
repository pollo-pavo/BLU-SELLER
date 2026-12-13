import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PiePagina from '../../../components/layout/PiePagina';
import { useAuth } from '../../../context/AuthContext';
import { ROLES } from '../../../utils/roles';

vi.mock('../../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

const renderizar = () =>
  render(
    <MemoryRouter>
      <PiePagina />
    </MemoryRouter>
  );

describe('PiePagina', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sin sesión muestra los enlaces de la tienda y de iniciar sesión o registro', () => {
    useAuth.mockReturnValue({ usuario: null });

    renderizar();

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Productos' })).toHaveAttribute('href', '/productos');
    expect(screen.getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '/nosotros');
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/InicioSesion');
    expect(screen.getByRole('link', { name: 'Registro' })).toHaveAttribute('href', '/registro');
    expect(screen.queryByRole('link', { name: 'Mis pedidos' })).not.toBeInTheDocument();
  });

  it('un cliente con sesión ve Mis pedidos y no el panel de administración', () => {
    useAuth.mockReturnValue({ usuario: { rol: ROLES.CLIENTE } });

    renderizar();

    expect(screen.getByRole('link', { name: 'Mis pedidos' })).toHaveAttribute('href', '/mis-pedidos');
    expect(screen.queryByRole('link', { name: 'Panel de administración' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument();
  });

  it('un administrador ve el acceso al panel del dashboard', () => {
    useAuth.mockReturnValue({ usuario: { rol: ROLES.ADMIN } });

    renderizar();

    expect(screen.getByRole('link', { name: 'Panel de administración' })).toHaveAttribute('href', '/admin/dashboard');
  });

  it('un vendedor entra al panel por la lista de órdenes', () => {
    useAuth.mockReturnValue({ usuario: { rol: ROLES.VENDEDOR } });

    renderizar();

    expect(screen.getByRole('link', { name: 'Panel de administración' })).toHaveAttribute('href', '/admin/ordenes');
  });
});