import MethodBadge from './MethodBadge';

function RequestLog({ logs, onClear }) {
  return (
    <aside className="request-log">
      <div className="section-title-row">
        <div>
          <p className="eyebrow">Auditoría didáctica</p>
          <h2>Últimas peticiones</h2>
        </div>
        <button className="button button-secondary" onClick={onClear} type="button">
          Limpiar
        </button>
      </div>

      {logs.length === 0 ? (
        <p>No hay peticiones registradas todavía.</p>
      ) : (
        <ul>
          {logs.map((log) => (
            <li key={log.id}>
              <MethodBadge method={log.method} />
              <span>{log.message}</span>
              <small>{log.time}</small>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default RequestLog;
