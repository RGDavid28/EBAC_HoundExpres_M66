import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Alta from "../alta";

describe("Componente Alta", () => {
  
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renderiza el formulario correctamente", () => {
    render(<Alta />);

    expect(screen.getByText("Alta de Guías")).toBeInTheDocument();
    expect(screen.getByLabelText("Número de Guía")).toBeInTheDocument();
    expect(screen.getByLabelText("Remitente")).toBeInTheDocument();
    expect(screen.getByLabelText("Destinatario")).toBeInTheDocument();
    expect(screen.getByLabelText("Origen")).toBeInTheDocument();
    expect(screen.getByLabelText("Destino")).toBeInTheDocument();
    expect(screen.getByLabelText("Peso")).toBeInTheDocument();
    expect(screen.getByLabelText("Fecha")).toBeInTheDocument();
    expect(screen.getByLabelText("Estado")).toBeInTheDocument();
  });


it("muestra alerta si hay campos vacíos", async () => {
  const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

  render(<Alta />);

  const form = screen.getByRole("form", { name: /Formulario de registro de guías/i });

  // Disparamos submit directamente
  fireEvent.submit(form);

  expect(alertMock).toHaveBeenCalledWith("Todos los campos son obligatorios");
});



  it("envía datos correctamente cuando el formulario es válido", async () => {
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
    const fetchMock = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
    } as Response);

    render(<Alta />);

    await userEvent.type(screen.getByLabelText("Número de Guía"), "123");
    await userEvent.type(screen.getByLabelText("Remitente"), "Juan");
    await userEvent.type(screen.getByLabelText("Destinatario"), "Pedro");
    await userEvent.type(screen.getByLabelText("Origen"), "Madrid");
    await userEvent.type(screen.getByLabelText("Destino"), "Barcelona");
    await userEvent.type(screen.getByLabelText("Peso"), "5");
    await userEvent.type(screen.getByLabelText("Fecha"), "2025-01-01");
    await userEvent.selectOptions(screen.getByLabelText("Estado"), "Inicial");

    const boton = screen.getByRole("button", { name: /guardar guía/i });
    await userEvent.click(boton);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalled();
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8000/ehoundexpress/api/guias/",
      expect.objectContaining({
        method: "POST",
      })
    );

    expect(alertMock).toHaveBeenCalledWith("Guía guardada correctamente");
  });

  it("muestra error si el fetch falla", async () => {
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
    } as Response);

    render(<Alta />);

    await userEvent.type(screen.getByLabelText("Número de Guía"), "123");
    await userEvent.type(screen.getByLabelText("Remitente"), "Juan");
    await userEvent.type(screen.getByLabelText("Destinatario"), "Pedro");
    await userEvent.type(screen.getByLabelText("Origen"), "Madrid");
    await userEvent.type(screen.getByLabelText("Destino"), "Barcelona");
    await userEvent.type(screen.getByLabelText("Peso"), "5");
    await userEvent.type(screen.getByLabelText("Fecha"), "2025-01-01");
    await userEvent.selectOptions(screen.getByLabelText("Estado"), "Inicial");

    await userEvent.click(screen.getByRole("button", { name: /guardar guía/i }));

    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith("Error al guardar");
    });
  });

});