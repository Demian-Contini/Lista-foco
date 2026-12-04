function ListaFoco({ acciones, onAlternar }) {
  if (acciones.length === 0) {
    return <p>No hay acciones todavía.</p>;
  }

  return (
    <ul>
      {acciones.map((accion) => (
        <li key={accion.id}>
          <span
            style={{
              textDecoration: accion.completada ? "line-through" : "none",
              opacity: accion.completada ? 0.6 : 1,
            }}
          >
            {accion.texto}
          </span>

          <button type="button" onClick={() => onAlternar(accion.id)}>
            {accion.completada ? "Deshacer" : "Marcar"}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ListaFoco;