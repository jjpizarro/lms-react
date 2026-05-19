export const LEVELS = ['Básico', 'Intermedio', 'Avanzado'];

export const CATEGORIES = [
  'Frontend',
  'Backend',
  'Bases de datos',
  'DevOps',
  'Arquitectura'
];

export function resolveCategory(id) {
  return CATEGORIES[Number(id) % CATEGORIES.length];
}

export function resolveLevel(id) {
  return LEVELS[Number(id) % LEVELS.length];
}
