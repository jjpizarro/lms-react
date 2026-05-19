import MethodBadge from './MethodBadge';

function CourseCard({ course, onViewDetails, onEdit, onTogglePublished, onDelete }) {
  return (
    <article className="course-card">
      <div className="card-header-row">
        <span className="pill">{course.category}</span>
        <span className={`publish-state ${course.published ? 'is-published' : ''}`}>
          {course.published ? 'Publicado' : 'Borrador'}
        </span>
      </div>

      <h3>{course.title}</h3>
      <p>{course.description}</p>

      <dl className="course-meta">
        <div>
          <dt>Instructor</dt>
          <dd>{course.instructor}</dd>
        </div>
        <div>
          <dt>Nivel</dt>
          <dd>{course.level}</dd>
        </div>
      </dl>

      <div className="card-actions">
        <button className="button button-light" onClick={() => onViewDetails(course.id)} type="button">
          <MethodBadge method="GET" /> Detalle
        </button>
        <button className="button button-light" onClick={() => onEdit(course)} type="button">
          <MethodBadge method="PUT" /> Reemplazar
        </button>
        <button className="button button-light" onClick={() => onTogglePublished(course)} type="button">
          <MethodBadge method="PATCH" /> {course.published ? 'Pasar a borrador' : 'Publicar'}
        </button>
        <button className="button button-danger" onClick={() => onDelete(course.id)} type="button">
          <MethodBadge method="DELETE" /> Eliminar
        </button>
      </div>
    </article>
  );
}

export default CourseCard;
