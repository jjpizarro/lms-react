import { useEffect, useState } from 'react';
import { CATEGORIES, LEVELS } from '../data/courseOptions';
import MethodBadge from './MethodBadge';

const EMPTY_FORM = {
  title: '',
  description: '',
  instructor: '',
  category: CATEGORIES[0],
  level: LEVELS[0],
  published: false
};

function CourseForm({ editingCourse, onCreate, onReplace, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(editingCourse);

  useEffect(() => {
    if (editingCourse) {
      setForm({
        title: editingCourse.title,
        description: editingCourse.description,
        instructor: editingCourse.instructor,
        category: editingCourse.category,
        level: editingCourse.level,
        published: editingCourse.published
      });
      setErrors({});
    }
  }, [editingCourse]);

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value
    }));
  }

  function validate() {
    const validationErrors = {};

    if (!form.title.trim()) {
      validationErrors.title = 'El título del curso es obligatorio.';
    }

    if (form.description.trim().length < 20) {
      validationErrors.description = 'La descripción debe tener mínimo 20 caracteres.';
    }

    if (!form.instructor.trim()) {
      validationErrors.instructor = 'El instructor es obligatorio.';
    }

    return validationErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isEditing) {
      await onReplace(editingCourse.id, form);
    } else {
      await onCreate(form);
    }

    setForm(EMPTY_FORM);
    setErrors({});
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <div className="section-title-row">
        <div>
          <p className="eyebrow">Formulario</p>
          <h2>{isEditing ? 'Reemplazar curso completo' : 'Crear curso'}</h2>
        </div>
        <MethodBadge method={isEditing ? 'PUT' : 'POST'} />
      </div>

      <label>
        Título
        <input
          value={form.title}
          onChange={(event) => updateField('title', event.target.value)}
          placeholder="Ej: React con Vite desde cero"
        />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>

      <label>
        Descripción
        <textarea
          value={form.description}
          onChange={(event) => updateField('description', event.target.value)}
          placeholder="Describe el propósito, alcance y contenidos del curso"
          rows="5"
        />
        {errors.description && <small className="field-error">{errors.description}</small>}
      </label>

      <label>
        Instructor
        <input
          value={form.instructor}
          onChange={(event) => updateField('instructor', event.target.value)}
          placeholder="Ej: Laura Gómez"
        />
        {errors.instructor && <small className="field-error">{errors.instructor}</small>}
      </label>

      <div className="form-row">
        <label>
          Categoría
          <select value={form.category} onChange={(event) => updateField('category', event.target.value)}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          Nivel
          <select value={form.level} onChange={(event) => updateField('level', event.target.value)}>
            {LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(event) => updateField('published', event.target.checked)}
        />
        Publicar curso
      </label>

      <div className="form-actions">
        <button className="button button-primary" type="submit">
          {isEditing ? 'Guardar con PUT' : 'Crear con POST'}
        </button>

        {isEditing && (
          <button className="button button-secondary" onClick={onCancelEdit} type="button">
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}

export default CourseForm;
