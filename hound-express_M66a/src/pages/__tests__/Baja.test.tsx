import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Baja from "../Baja";
import "@testing-library/jest-dom";

// Mock de fetch usando Vitest
global.fetch = vi.fn();

const guiaMock = {
  remitente: "Juan",
  destinatario: "Pedro",
  origen: "CDMX",
  destino: "GDL",
  peso: "2kg",
  fecha: "2026-02-23",
  estado: "En tránsito",
};

describe("Baja Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("muestra mensaje de advertencia si el número de guía está vacío", async () => {
    render(<Baja />);
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "⚠️ Ingresa un número de guía."
    );
  });

  test("busca y muestra la guía correctamente", async () => {
    (fetch as unknown as vi.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => guiaMock,
    });

    render(<Baja />);
    fireEvent.change(screen.getByLabelText(/Número de la guía/i), {
      target: { value: "123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    await waitFor(() =>
      expect(screen.getByText(/Detalle de la Guía/i)).toBeInTheDocument()
    );

    expect(screen.getByText(/Juan/)).toBeInTheDocument();
    expect(screen.getByText(/Pedro/)).toBeInTheDocument();
  });

  test("muestra error si la guía no existe", async () => {
    (fetch as unknown as vi.Mock).mockResolvedValueOnce({
      ok: false,
    });

    render(<Baja />);
    fireEvent.change(screen.getByLabelText(/Número de la guía/i), {
      target: { value: "999" },
    });
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "❌ La guía no existe."
    );
  });

  test("elimina guía correctamente", async () => {
    // Mock de búsqueda
    (fetch as unknown as vi.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => guiaMock,
    });

    render(<Baja />);
    fireEvent.change(screen.getByLabelText(/Número de la guía/i), {
      target: { value: "123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    await waitFor(() =>
      expect(screen.getByText(/Detalle de la Guía/i)).toBeInTheDocument()
    );

    // Mock de eliminación
    (fetch as unknown as vi.Mock).mockResolvedValueOnce({
      ok: true,
    });

    fireEvent.click(screen.getByRole("button", { name: /Eliminar guía encontrada/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "✅ La guía fue eliminada correctamente."
    );
  });
});
