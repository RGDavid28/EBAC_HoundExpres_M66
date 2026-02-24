import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import GeneralGuias from "../generalGuias";

// Mock global fetch
global.fetch = vi.fn();

describe("GeneralGuias Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renderiza correctamente los textos iniciales", () => {
    render(<GeneralGuias />);

    expect(
      screen.getByRole("heading", { name: /estado general de las guías/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/inicial: 0/i)).toBeInTheDocument();
    expect(screen.getByText(/tránsito: 0/i)).toBeInTheDocument();
    expect(screen.getByText(/entregado: 0/i)).toBeInTheDocument();
  });

  test("actualiza los totales al hacer click en Obtener resumen", async () => {
    const mockData = [
      { estado: "Inicial" },
      { estado: "En tránsito" },
      { estado: "Entregada" },
      { estado: "Inicial" },
    ];

    (fetch as any).mockResolvedValueOnce({
      json: async () => mockData,
    });

    render(<GeneralGuias />);

    const button = screen.getByRole("button", {
      name: /obtener resumen/i,
    });

    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/inicial: 2/i)).toBeInTheDocument();
      expect(screen.getByText(/tránsito: 1/i)).toBeInTheDocument();
      expect(screen.getByText(/entregado: 1/i)).toBeInTheDocument();
    });

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:8000/ehoundexpress/api/guias/"
    );
  });


test("maneja errores en el fetch", async () => {
  const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

  (fetch as any).mockRejectedValueOnce(new Error("Error API"));

  render(<GeneralGuias />);

  const button = screen.getByRole("button", {
    name: /obtener resumen/i,
  });

  fireEvent.click(button);

  await waitFor(() => {
    expect(fetch).toHaveBeenCalled();
  });

  expect(consoleSpy).toHaveBeenCalledWith(
    "Error obteniendo datos:",
    expect.any(Error)
  );

  consoleSpy.mockRestore();
});



 // test("maneja errores en el fetch", async () => {
 //   (fetch as any).mockRejectedValueOnce(new Error("Error API"));

//    render(<GeneralGuias />);

//    const button = screen.getByRole("button", {
//      name: /obtener resumen/i,
//    });

//    fireEvent.click(button);

//    await waitFor(() => {
//      expect(fetch).toHaveBeenCalled();
//    });
//  });
});