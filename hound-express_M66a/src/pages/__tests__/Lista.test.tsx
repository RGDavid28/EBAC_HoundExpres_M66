import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Lista from "../lista";
import { describe, it, expect, vi } from "vitest";

const mockGuias = [
  {
    numeroGuia: "001",
    remitente: "Juan",
    destinatario: "Pedro",
    origen: "Lima",
    destino: "Cusco",
    peso: "2kg",
    fecha: "2026-01-01",
    estado: "Enviado",
  },
  {
    numeroGuia: "002",
    remitente: "Ana",
    destinatario: "Luis",
    origen: "Arequipa",
    destino: "Tacna",
    peso: "1kg",
    fecha: "2026-01-02",
    estado: "Entregado",
  },
  {
    numeroGuia: "003",
    remitente: "Carlos",
    destinatario: "Maria",
    origen: "Piura",
    destino: "Lima",
    peso: "5kg",
    fecha: "2026-01-03",
    estado: "Pendiente",
  },
  {
    numeroGuia: "004",
    remitente: "Lucia",
    destinatario: "Jose",
    origen: "Trujillo",
    destino: "Ica",
    peso: "3kg",
    fecha: "2026-01-04",
    estado: "En tránsito",
  },
];

describe("Lista Component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockGuias),
      })
    ) as any);
  });

  it("renderiza el título correctamente", async () => {
    render(
      <MemoryRouter>
        <Lista />
      </MemoryRouter>
    );

    expect(screen.getByText("Listado de Guías")).toBeInTheDocument();
  });

  it("muestra datos en la tabla después del fetch", async () => {
    render(
      <MemoryRouter>
        <Lista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Juan")).toBeInTheDocument();
      expect(screen.getByText("Ana")).toBeInTheDocument();
    });
  });

  it("funciona la paginación", async () => {
    render(
      <MemoryRouter>
        <Lista />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("001")).toBeInTheDocument();
    });

    const botonSiguiente = screen.getByRole("button", { name: /Página siguiente/i });
    fireEvent.click(botonSiguiente);

    await waitFor(() => {
      expect(screen.getByText("004")).toBeInTheDocument();
    });
  });
});