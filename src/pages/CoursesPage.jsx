import { useEffect, useState } from 'react';
import ApiMessage from '../components/ApiMessage';
import CourseDetails from '../components/CourseDetails';
import CourseFilters from '../components/CourseFilters';
import CourseForm from '../components/CourseForm';
import CourseList from '../components/CourseList';
import RequestLog from '../components/RequestLog';
import {
  createCourse,
  deleteCourse,
  getCourseById,
  getCourses,
  patchCourse,
  replaceCourse
} from '../services/courseApi';

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('ALL');
  const [level, setLevel] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  function addLog(method, message) {
    const time = new Intl.DateTimeFormat('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date());

    setLogs((currentLogs) => [
      {
        id: crypto.randomUUID(),
        method,
        message,
        time
      },
      ...currentLogs
    ].slice(0, 8));
  }

  async function executeRequest(method, successMessage, callback) {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const result = await callback();
      setMessage(successMessage);
      addLog(method, successMessage);
      return result;
    } catch (requestError) {
      setError(requestError.message);
      addLog(method, `Error: ${requestError.message}`);
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function loadCourses() {
    const data = await executeRequest('GET', 'Cursos consultados correctamente con GET.', getCourses);
    if (data) {
      setCourses(data);
    }
  }

  async function handleViewDetails(courseId) {
    const data = await executeRequest('GET', `Detalle del curso ${courseId} consultado con GET.`, () => getCourseById(courseId));
    if (data) {
      const localCourse = courses.find((course) => course.id === String(courseId));
      setSelectedCourse({
        ...data,
        ...localCourse
      });
    }
  }

  async function handleCreate(course) {
    const created = await executeRequest('POST', 'Curso creado correctamente con POST.', () => createCourse(course));
    if (created) {
      setCourses((currentCourses) => [created, ...currentCourses]);
    }
  }

  async function handleReplace(courseId, course) {
    const replaced = await executeRequest('PUT', `Curso ${courseId} reemplazado completamente con PUT.`, () => replaceCourse(courseId, course));
    if (replaced) {
      setCourses((currentCourses) => currentCourses.map((item) => item.id === String(courseId) ? replaced : item));
      setEditingCourse(null);
      setSelectedCourse(replaced);
    }
  }

  async function handleTogglePublished(course) {
    const patched = await executeRequest('PATCH', `Curso ${course.id} actualizado parcialmente con PATCH.`, () => patchCourse(course.id, {
      published: !course.published
    }));

    if (patched) {
      setCourses((currentCourses) => currentCourses.map((item) => (
        item.id === course.id
          ? { ...item, published: !item.published, source: 'PATCH simulado' }
          : item
      )));

      if (selectedCourse?.id === course.id) {
        setSelectedCourse((currentSelectedCourse) => ({
          ...currentSelectedCourse,
          published: !currentSelectedCourse.published,
          source: 'PATCH simulado'
        }));
      }
    }
  }

  async function handleDelete(courseId) {
    const deleted = await executeRequest('DELETE', `Curso ${courseId} eliminado con DELETE.`, () => deleteCourse(courseId));
    if (deleted) {
      setCourses((currentCourses) => currentCourses.filter((course) => course.id !== String(courseId)));

      if (selectedCourse?.id === String(courseId)) {
        setSelectedCourse(null);
      }

      if (editingCourse?.id === String(courseId)) {
        setEditingCourse(null);
      }
    }
  }

  const filteredCourses = courses.filter((course) => {
    const normalizedSearch = searchText.trim().toLowerCase();
    const matchesText = normalizedSearch.length === 0 ||
      course.title.toLowerCase().includes(normalizedSearch) ||
      course.description.toLowerCase().includes(normalizedSearch);
    const matchesCategory = category === 'ALL' || course.category === category;
    const matchesLevel = level === 'ALL' || course.level === level;

    return matchesText && matchesCategory && matchesLevel;
  });

  return (
    <main className="page-layout courses-layout">
      <section className="hero-card">
        <p className="eyebrow">CRUD académico</p>
        <h2>Administración de cursos LMS</h2>
        <p>
          Cada acción de esta pantalla llama a una API externa usando fetch. La API simula la respuesta;
          por eso la aplicación actualiza la lista local para que el ejemplo sea didáctico.
        </p>
      </section>

      <ApiMessage type="info">{loading ? 'Ejecutando petición HTTP...' : ''}</ApiMessage>
      <ApiMessage type="success">{message}</ApiMessage>
      <ApiMessage type="error">{error}</ApiMessage>

      <section className="content-columns">
        <div className="left-column">
          <CourseForm
            editingCourse={editingCourse}
            onCreate={handleCreate}
            onReplace={handleReplace}
            onCancelEdit={() => setEditingCourse(null)}
          />
          <CourseDetails course={selectedCourse} onClose={() => setSelectedCourse(null)} />
          <RequestLog logs={logs} onClear={() => setLogs([])} />
        </div>

        <div className="right-column">
          <CourseFilters
            searchText={searchText}
            category={category}
            level={level}
            onSearchTextChange={setSearchText}
            onCategoryChange={setCategory}
            onLevelChange={setLevel}
          />

          <div className="section-title-row list-summary">
            <div>
              <p className="eyebrow">Resultado</p>
              <h2>{filteredCourses.length} cursos encontrados</h2>
            </div>
            <button className="button button-secondary" onClick={loadCourses} type="button">
              Recargar con GET
            </button>
          </div>

          <CourseList
            courses={filteredCourses}
            onViewDetails={handleViewDetails}
            onEdit={setEditingCourse}
            onTogglePublished={handleTogglePublished}
            onDelete={handleDelete}
          />
        </div>
      </section>
    </main>
  );
}

export default CoursesPage;
