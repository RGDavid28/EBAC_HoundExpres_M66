import { useState } from "react";
import {
  productsStyle,
  productDisplayStyle,
} from "../styles/layout";

interface Guia {
  remitente: string;
  destinatario: string;
  origen: string;
  destino: string;
  peso: string;
  fecha: string;
  estado: string;
}

const Baja = () => {
  const [numeroGuia, setNumeroGuia] = useState("");
  const [guiaEncontrada, setGuiaEncontrada] = useState<Guia | null>(null);
  const [llaveActual, setLlaveActual] = useState("");
  const [mensaje, setMensaje] = useState("");

  const buscarGuia = async () => {
    setMensaje("");
    setGuiaEncontrada(null);

    if (!numeroGuia.trim()) {
      setMensaje("⚠️ Ingresa un número de guía.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8000/ehoundexpress/api/guias/${numeroGuia.trim()}/`

      );

      if (!response.ok) {
        throw new Error("No encontrada");
      }

      const data = await response.json();
      setGuiaEncontrada(data);
      setLlaveActual(numeroGuia.trim());

    } catch {
      setMensaje("❌ La guía no existe.");
    }
  };

  const eliminarGuia = async () => {
    if (!llaveActual) return;

    try {
      const response = await fetch(
        `http://localhost:8000/ehoundexpress/api/guias/${llaveActual}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Error al eliminar");
      }

      setGuiaEncontrada(null);
      setLlaveActual("");
      setMensaje("✅ La guía fue eliminada correctamente.");

      } catch {
        setMensaje("❌ Error al eliminar la guía.");
      }
    };  


  return (
    <main style={productsStyle} role="main">
      
      <section aria-labelledby="buscar-guia">
        <h2 id="buscar-guia">Buscar guía</h2>

        <label htmlFor="numeroGuia">
          Número de la guía:
        </label>

        <input
          id="numeroGuia"
          type="text"
          value={numeroGuia}
          onChange={(e) => setNumeroGuia(e.target.value)}
          aria-required="true"
          aria-describedby="mensaje-estado"
        />

        <button
          onClick={buscarGuia}
          aria-label="Buscar guía por número"
        >
          Buscar
        </button>

        {mensaje && (
          <p id="mensaje-estado" role="alert">
            {mensaje}
          </p>
        )}
      </section>

      {guiaEncontrada && (
        <section aria-labelledby="detalle-guia">
          <article style={productDisplayStyle}>
            <h2 id="detalle-guia">Detalle de la Guía</h2>

            <p><strong>Remitente:</strong> {guiaEncontrada.remitente}</p>
            <p><strong>Destinatario:</strong> {guiaEncontrada.destinatario}</p>
            <p><strong>Origen:</strong> {guiaEncontrada.origen}</p>
            <p><strong>Destino:</strong> {guiaEncontrada.destino}</p>
            <p><strong>Peso:</strong> {guiaEncontrada.peso}</p>
            <p><strong>Fecha:</strong> {guiaEncontrada.fecha}</p>
            <p><strong>Estado:</strong> {guiaEncontrada.estado}</p>

            <button
              onClick={eliminarGuia}
              aria-label="Eliminar guía encontrada"
            >
              Eliminar Guía
            </button>
          </article>
        </section>
      )}

      <footer>
        <p>Sistema de gestión de envíos</p>
      </footer>

    </main>
  );
};

export default Baja;