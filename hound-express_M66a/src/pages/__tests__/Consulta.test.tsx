import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Consulta from "../consulta";

describe("Consulta Component", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("muestra mensaje si no se ingresa número de guía", async () => {
    render(<Consulta />);

    const boton = screen.getByRole("button", { name: /buscar guía/i });
    fireEvent.click(boton);

    expect(
      await screen.findByText("⚠️ Ingresa un número de guía.")
    ).toBeInTheDocument();
  });

  it("muestra error si la guía no existe", async () => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        ok: false,
      })
    ) as any);

    render(<Consulta />);

    fireEvent.change(screen.getByLabelText(/número de la guía/i), {
      target: { value: "123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    expect(
      await screen.findByText("❌ La guía no existe.")
    ).toBeInTheDocument();
  });

  it("muestra datos cuando la guía existe", async () => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            remitente: "Juan",
            destinatario: "Pedro",
            origen: "Lima",
            destino: "Cusco",
            peso: "2kg",
            fecha: "2026-02-23",
            estado: "En tránsito",
          }),
      })
    ) as any);

    render(<Consulta />);

    fireEvent.change(screen.getByLabelText(/número de la guía/i), {
      target: { value: "123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    await waitFor(() => {
      expect(screen.getByText(/juan/i)).toBeInTheDocument();
      expect(screen.getByText(/pedro/i)).toBeInTheDocument();
      expect(screen.getByText(/en tránsito/i)).toBeInTheDocument();
    });
  });
});