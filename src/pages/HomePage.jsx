import MethodBadge from '../components/MethodBadge';

function HomePage() {
  return (
    <main className="page-layout">
      <section className="hero-card">
        <p className="eyebrow">Proyecto universitario</p>
        <h2>LMS con API externa usando fetch</h2>
        <p>
          Este ejemplo implementa un Sistema de Gestión de Aprendizaje sencillo que consume una API pública externa.
          El objetivo docente es practicar operaciones CRUD con fetch desde React.
        </p>
      </section>

      <section className="method-grid">
        <article>
          <MethodBadge method="GET" />
          <h3>Consultar cursos</h3>
          <p>Obtiene cursos simulados desde la API externa.</p>
        </article>
        <article>
          <MethodBadge method="POST" />
          <h3>Crear curso</h3>
          <p>Envía un nuevo curso desde el formulario.</p>
        </article>
        <article>
          <MethodBadge method="PUT" />
          <h3>Reemplazar curso</h3>
          <p>Actualiza completamente un curso existente.</p>
        </article>
        <article>
          <MethodBadge method="PATCH" />
          <h3>Actualizar parcialmente</h3>
          <p>Cambia únicamente el estado publicado/borrador.</p>
        </article>
        <article>
          <MethodBadge method="DELETE" />
          <h3>Eliminar curso</h3>
          <p>Elimina un curso de la lista local tras llamar a la API.</p>
        </article>
      </section>
    </main>
  );
}

export default HomePage;
