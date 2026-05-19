import MethodBadge from './MethodBadge';

function CourseDetails({ course, onClose }) {
  if (!course) {
    return (
      <section className="details-panel muted-panel">
        <h2>Detalle del curso</h2>
        <p>Selecciona un curso para consultar su detalle usando GET por id.</p>
      </section>
    );
  }

  return (
    <section className="details-panel">
      <div className="section-title-row">
        <div>
          <p className="eyebrow"><MethodBadge method="GET" /> Detalle consultado</p>
          <h2>{course.title}</h2>
        </div>
        <button className="button button-secondary" onClick={onClose} type="button">
          Cerrar
        </button>
      </div>

      <p>{course.description}</p>
      <ul className="details-list">
        <li><strong>Id:</strong> {course.id}</li>
        <li><strong>Instructor:</strong> {course.instructor}</li>
        <li><strong>Categoría:</strong> {course.category}</li>
        <li><strong>Nivel:</strong> {course.level}</li>
        <li><strong>Estado:</strong> {course.published ? 'Publicado' : 'Borrador'}</li>
        <li><strong>Origen:</strong> {course.source}</li>
      </ul>
    </section>
  );
}

export default CourseDetails;
