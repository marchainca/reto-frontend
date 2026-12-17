import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormularioNota } from "@/components/formulario-nota";

describe("FormularioNota", () => {
  it("avisa que la nota quedó guardada", async () => {
    const usuario = userEvent.setup();
    render(<FormularioNota />);

    await usuario.type(screen.getByLabelText("Tu nota"), "Comprar café");
    await usuario.click(screen.getByRole("button", { name: "Guardar" }));

    expect(await screen.findByText("Guardado")).toBeInTheDocument();
  });

  it("avisa el fallo y no muestra Guardado cuando el servidor rechaza la nota", async () => {
    const alerta = vi.spyOn(window, "alert").mockImplementation(() => {});
    const usuario = userEvent.setup();
    render(<FormularioNota />);

    await usuario.type(screen.getByLabelText("Tu nota"), "Esta nota falla");
    await usuario.click(screen.getByRole("button", { name: "Guardar" }));

    await waitFor(() => {
      expect(alerta).toHaveBeenCalled();
    });
    expect(screen.queryByText("Guardado")).not.toBeInTheDocument();

    alerta.mockRestore();
  });
});
