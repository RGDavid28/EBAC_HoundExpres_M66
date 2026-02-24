import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Cambios from "../cambios";

beforeEach(() => {
  // Limpiamos mocks
  vi.resetAllMocks();
});

describe("Cambios.tsx sin MSW", () => {

  test("muestra error si input de guía está vacío", () => {
    render(<Cambios />);
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("⚠️ Ingrese un número de guía.");
  });

  test("busca guía existente y muestra formulario", async () => {
    // Mock de fetch GET
    vi.stubGlobal("fetch", vi.fn(async (url) => {
      if (url.includes("/123/")) {
        return {
          ok: true,
          json: async () => ({
            remitente: "Juan",
            destinatario: "Pedro",
            origen: "Ciudad A",
            destino: "Ciudad B",
            peso: "5",
            fecha: "2026-02-23",
            estado: "Inicial",
          }),
        };
      }
      return { ok: false };
    }));

    render(<Cambios />);
    fireEvent.change(screen.getByLabelText("Número de guía"), { target: { value: "123" } });
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    await waitFor(() => {
      expect(screen.getByLabelText("Remitente")).toHaveValue("Juan");
      expect(screen.getByLabelText("Destinatario")).toHaveValue("Pedro");
    });
  });

  test("guarda cambios correctamente", async () => {
    // Mock de fetch GET
    vi.stubGlobal("fetch", vi.fn(async (url, options) => {
      if (options?.method === "PUT") {
        return { ok: true };
      }
      return {
        ok: true,
        json: async () => ({
          remitente: "Juan",
          destinatario: "Pedro",
          origen: "Ciudad A",
          destino: "Ciudad B",
          peso: "5",
          fecha: "2026-02-23",
          estado: "Inicial",
        }),
      };
    }));

    render(<Cambios />);
    fireEvent.change(screen.getByLabelText("Número de guía"), { target: { value: "123" } });
    fireEvent.click(screen.getByRole("button", { name: /buscar guía/i }));

    await waitFor(() => {
      fireEvent.click(screen.getByRole("button", { name: /guardar cambios de la guía/i }));
    });

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("✅ Cambios guardados exitosamente.");
    });
  });

});
