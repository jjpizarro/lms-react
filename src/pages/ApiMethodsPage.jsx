import MethodBadge from '../components/MethodBadge';

const examples = [
  {
    method: 'GET',
    title: 'Obtener cursos',
    code: `fetch(\`${'${API_URL}'}?_limit=10\`, { method: 'GET' })`
  },
  {
    method: 'POST',
    title: 'Crear un curso',
    code: `fetch(API_URL, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(course)\n})`
  },
  {
    method: 'PUT',
    title: 'Reemplazar un curso',
    code: `fetch(\`${'${API_URL}'}/${'${courseId}'}\`, {\n  method: 'PUT',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(fullCourse)\n})`
  },
  {
    method: 'PATCH',
    title: 'Actualizar parcialmente',
    code: `fetch(\`${'${API_URL}'}/${'${courseId}'}\`, {\n  method: 'PATCH',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ published: true })\n})`
  },
  {
    method: 'DELETE',
    title: 'Eliminar un curso',
    code: `fetch(\`${'${API_URL}'}/${'${courseId}'}\`, { method: 'DELETE' })`
  }
];

function ApiMethodsPage() {
  return (
    <main className="page-layout">
      <section className="hero-card">
        <p className="eyebrow">Referencia rápida</p>
        <h2>Métodos HTTP implementados con fetch</h2>
        <p>
          Estos son los patrones usados en <code>src/services/courseApi.js</code>.
        </p>
      </section>

      <section className="examples-list">
        {examples.map((example) => (
          <article key={example.method} className="code-card">
            <div className="section-title-row">
              <h3>{example.title}</h3>
              <MethodBadge method={example.method} />
            </div>
            <pre><code>{example.code}</code></pre>
          </article>
        ))}
      </section>
    </main>
  );
}

export default ApiMethodsPage;
