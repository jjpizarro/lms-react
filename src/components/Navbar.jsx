import { NavLink } from 'react-router';

function Navbar() {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">React + Vite + Fetch API</p>
        <h1>LMS API CRUD</h1>
        <p>Sistema de Gestión de Aprendizaje con integración a una API externa.</p>
      </div>

      <nav className="navbar" aria-label="Navegación principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/courses">Cursos</NavLink>
        <NavLink to="/api-methods">Métodos HTTP</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
