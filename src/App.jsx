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

  function alternarCompletada(id) {
    setAcciones((prev) =>
      prev.map((accion) =>
        accion.id === id
          ? { ...accion, completada: !accion.completada }
          : accion
      )
    );
  }
  const totalAcciones = acciones.length;
  const completadasCount = acciones.filter((accion) => accion.completada).length;
  return (
    <main>
      <div className="contadores-foco">
      <h1>Mis acciones de Foco (Hoy)</h1>
      <FormularioFoco onAgregar={agregarAccion} />
      <p className="contador-foco">Total de acciones: {totalAcciones}</p>
      <p className="contador-foco">Acciones completadas: {completadasCount}</p>
      <ListaFoco acciones={acciones} onAlternar={alternarCompletada} />
      </div>
    </main>
    
  );
}

export default App;