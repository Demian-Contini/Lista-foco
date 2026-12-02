function ListaFoco({ acciones }) {
  if (acciones.length === 0) {
    return <p>No hay acciones todavía. ¡Agregá la primera!</p>;
  }

  return (
    <ul>
      {acciones.map((accion) => (
        <li key={accion.id}>
          <span>{accion.texto}</span>
        </li>
      ))}
    </ul>
  );
}

export default ListaFoco;