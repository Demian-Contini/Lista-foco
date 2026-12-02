import { useState } from "react";
import FormularioFoco from "./components/FormularioFoco";
import ListaFoco from "./components/ListaFoco";

function App() {
  const [acciones, setAcciones] = useState([
    { id: 1, texto: "Preparar mate", completada: false },
    { id: 2, texto: "Armar estructura en React", completada: false },
  ]);

  function agregarAccion(textoNuevo) {
    const nueva = {
      id: Date.now(),
      texto: textoNuevo,
      completada: false,
    };

    setAcciones((prev) => [...prev, nueva]);
  }

  return (
    <main>
      <h1>Mis acciones de Foco (Hoy)</h1>
      <FormularioFoco onAgregar={agregarAccion} />
      <ListaFoco acciones={acciones} />
    </main>
  );
}

export default App;