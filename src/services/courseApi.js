import { resolveCategory, resolveLevel } from '../data/courseOptions';

const API_URL = import.meta.env.BACKEND_API_URL;
const DEFAULT_USER_ID = 1;

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function toCourse(post) {
  return {
    id: String(post.id),
    title: post.title,
    description: post.body,
    instructor: `Docente ${post.userId ?? DEFAULT_USER_ID}`,
    category: post.category || resolveCategory(post.id),
    level: post.level || resolveLevel(post.id),
    published: Boolean(post.published),
    source: 'API externa'
  };
}

function toPostPayload(course) {
  return {
    title: course.title,
    body: course.description,
    userId: Number(course.userId || DEFAULT_USER_ID),
    category: course.category,
    level: course.level,
    published: Boolean(course.published)
  };
}

// GET: consulta una colección de cursos simulados.
export async function getCourses() {
  const posts = await requestJson(`${API_URL}?_limit=10`, {
    method: 'GET'
  });

  return posts.map(toCourse);
}

// GET: consulta el detalle de un curso simulado por id.
export async function getCourseById(courseId) {
  const post = await requestJson(`${API_URL}/${courseId}`, {
    method: 'GET'
  });

  return toCourse(post);
}

// POST: crea un nuevo curso simulado.
export async function createCourse(course) {
  const created = await requestJson(API_URL, {
    method: 'POST',
    body: JSON.stringify(toPostPayload(course))
  });

  return {
    ...toCourse(created),
    id: String(created.id),
    ...course,
    source: 'POST simulado'
  };
}

// PUT: reemplaza completamente la información de un curso simulado.
export async function replaceCourse(courseId, course) {
  const replaced = await requestJson(`${API_URL}/${courseId}`, {
    method: 'PUT',
    body: JSON.stringify({
      id: Number(courseId),
      ...toPostPayload(course)
    })
  });

  return {
    ...toCourse(replaced),
    id: String(courseId),
    ...course,
    source: 'PUT simulado'
  };
}

// PATCH: actualiza parcialmente la información de un curso simulado.
export async function patchCourse(courseId, partialCourse) {
  const patched = await requestJson(`${API_URL}/${courseId}`, {
    method: 'PATCH',
    body: JSON.stringify(partialCourse)
  });

  return {
    ...toCourse(patched),
    id: String(courseId),
    ...partialCourse,
    source: 'PATCH simulado'
  };
}

// DELETE: elimina un curso simulado.
export async function deleteCourse(courseId) {
  await requestJson(`${API_URL}/${courseId}`, {
    method: 'DELETE'
  });

  return { id: String(courseId), deleted: true };
}
