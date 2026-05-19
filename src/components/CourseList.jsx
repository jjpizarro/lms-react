import CourseCard from './CourseCard';

function CourseList({ courses, onViewDetails, onEdit, onTogglePublished, onDelete }) {
  if (courses.length === 0) {
    return (
      <section className="empty-state">
        <h2>No hay cursos para mostrar</h2>
        <p>Prueba cambiando el filtro o crea un nuevo curso mediante POST.</p>
      </section>
    );
  }

  return (
    <section className="course-grid" aria-label="Listado de cursos">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onViewDetails={onViewDetails}
          onEdit={onEdit}
          onTogglePublished={onTogglePublished}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default CourseList;
