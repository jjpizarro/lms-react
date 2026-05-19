# LMS React + Vite + Fetch CRUD

Ejemplo listo para usar de un **Sistema de Gestión de Aprendizaje sencillo** que consume una API externa con `fetch` y practica los métodos HTTP principales:

- `GET`
- `POST`
- `PUT`
- `PATCH`
- `DELETE`

La API usada por defecto es JSONPlaceholder:

```txt
https://jsonplaceholder.typicode.com/posts
```

> Importante: JSONPlaceholder es una API falsa para pruebas. Las operaciones `POST`, `PUT`, `PATCH` y `DELETE` responden como si funcionaran, pero no persisten cambios reales en el servidor. Por eso la aplicación actualiza el estado local para que el ejemplo sea didáctico.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Ejecutar

```bash
npm install
npm run dev
```

Abrir la URL que muestre Vite, normalmente:

```txt
http://localhost:5173
```

## Probar

```bash
npm run test:run
```

## Estructura

```txt
src/
├── components/
│   ├── ApiMessage.jsx
│   ├── CourseCard.jsx
│   ├── CourseDetails.jsx
│   ├── CourseFilters.jsx
│   ├── CourseForm.jsx
│   ├── CourseList.jsx
│   ├── MethodBadge.jsx
│   ├── Navbar.jsx
│   └── RequestLog.jsx
├── data/
│   └── courseOptions.js
├── pages/
│   ├── ApiMethodsPage.jsx
│   ├── CoursesPage.jsx
│   └── HomePage.jsx
├── services/
│   └── courseApi.js
├── test/
│   └── setup.js
├── App.jsx
├── index.css
└── main.jsx
```

## Dónde están las peticiones fetch

Archivo principal:

```txt
src/services/courseApi.js
```

### GET colección

```js
export async function getCourses() {
  const posts = await requestJson(`${API_URL}?_limit=10`, {
    method: 'GET'
  });

  return posts.map(toCourse);
}
```

### GET por id

```js
export async function getCourseById(courseId) {
  const post = await requestJson(`${API_URL}/${courseId}`, {
    method: 'GET'
  });

  return toCourse(post);
}
```

### POST

```js
export async function createCourse(course) {
  const created = await requestJson(API_URL, {
    method: 'POST',
    body: JSON.stringify(toPostPayload(course))
  });

  return created;
}
```

### PUT

```js
export async function replaceCourse(courseId, course) {
  const replaced = await requestJson(`${API_URL}/${courseId}`, {
    method: 'PUT',
    body: JSON.stringify({
      id: Number(courseId),
      ...toPostPayload(course)
    })
  });

  return replaced;
}
```

### PATCH

```js
export async function patchCourse(courseId, partialCourse) {
  const patched = await requestJson(`${API_URL}/${courseId}`, {
    method: 'PATCH',
    body: JSON.stringify(partialCourse)
  });

  return patched;
}
```

### DELETE

```js
export async function deleteCourse(courseId) {
  await requestJson(`${API_URL}/${courseId}`, {
    method: 'DELETE'
  });

  return { id: String(courseId), deleted: true };
}
```

## Flujo funcional

1. Al entrar a `/courses`, la app ejecuta `GET` para cargar cursos.
2. El formulario crea un curso usando `POST`.
3. El botón **Reemplazar** carga el curso en el formulario y guarda usando `PUT`.
4. El botón **Publicar/Pasar a borrador** usa `PATCH`.
5. El botón **Eliminar** usa `DELETE`.
6. El panel de auditoría muestra las últimas peticiones ejecutadas.

## Variables de entorno

Puedes crear un archivo `.env` tomando como base `.env.example`:

```bash
cp .env.example .env
```

Y cambiar la API:

```env
VITE_API_URL=https://jsonplaceholder.typicode.com/posts
```
