const METHOD_CLASS = {
  GET: 'method-get',
  POST: 'method-post',
  PUT: 'method-put',
  PATCH: 'method-patch',
  DELETE: 'method-delete'
};

function MethodBadge({ method }) {
  return <span className={`method-badge ${METHOD_CLASS[method] || ''}`}>{method}</span>;
}

export default MethodBadge;
