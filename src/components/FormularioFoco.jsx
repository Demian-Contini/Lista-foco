import { useState } from "react";

function FormularioFoco({ onAgregar }) {
  const [texto, setTexto] = useState("");

  function manejarEnvio(e) {
    e.preventDefault();
    const textoLimpio = texto.trim();
    if (!textoLimpio) return;

    onAgregar(textoLimpio);
    setTexto("");
  }

  return (
    <form onSubmit={manejarEnvio}>
      <input
        type="text"
        placeholder="Nueva acción de foco..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default FormularioFoco;