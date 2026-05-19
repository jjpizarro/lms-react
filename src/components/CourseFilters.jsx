import { CATEGORIES, LEVELS } from '../data/courseOptions';

function CourseFilters({ searchText, category, level, onSearchTextChange, onCategoryChange, onLevelChange }) {
  return (
    <section className="filters-panel">
      <label>
        Buscar
        <input
          type="search"
          placeholder="Buscar por título o descripción"
          value={searchText}
          onChange={(event) => onSearchTextChange(event.target.value)}
        />
      </label>

      <label>
        Categoría
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="ALL">Todas</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>

      <label>
        Nivel
        <select value={level} onChange={(event) => onLevelChange(event.target.value)}>
          <option value="ALL">Todos</option>
          {LEVELS.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
    </section>
  );
}

export default CourseFilters;
