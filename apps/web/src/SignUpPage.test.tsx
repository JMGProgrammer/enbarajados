import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { SignUpPage } from "./pages/SignUpPage";

const { signUpEmail } = vi.hoisted(() => ({
  signUpEmail: vi.fn(),
}));

vi.mock("./lib/auth-client", () => ({
  authClient: {
    signUp: { email: signUpEmail },
    signIn: { email: vi.fn() },
    useSession: () => ({ data: null, isPending: false }),
    signOut: vi.fn(),
  },
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function renderSignUp() {
  return render(
    <MemoryRouter initialEntries={["/registro"]}>
      <SignUpPage />
    </MemoryRouter>,
  );
}

test("registra y pide verificar el correo (sin sesión todavía)", async () => {
  signUpEmail.mockResolvedValue({ data: { user: { id: "u1" } }, error: null });

  renderSignUp();

  fireEvent.change(screen.getByLabelText("Nombre"), {
    target: { value: "Juan" },
  });
  fireEvent.change(screen.getByLabelText("Correo"), {
    target: { value: "juan@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/Contraseña/), {
    target: { value: "secreta123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

  const status = await screen.findByRole("status");
  expect(status.textContent).toContain("juan@example.com");
  expect(status.textContent).toContain("verificar tu cuenta");
  expect(signUpEmail).toHaveBeenCalledWith({
    name: "Juan",
    email: "juan@example.com",
    password: "secreta123",
  });
});

test("muestra el error si el correo ya existe", async () => {
  signUpEmail.mockResolvedValue({
    data: null,
    error: { code: "USER_ALREADY_EXISTS", message: "Ese correo ya está registrado" },
  });

  renderSignUp();

  fireEvent.change(screen.getByLabelText("Nombre"), {
    target: { value: "Juan" },
  });
  fireEvent.change(screen.getByLabelText("Correo"), {
    target: { value: "juan@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/Contraseña/), {
    target: { value: "secreta123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

  const alert = await screen.findByRole("alert");
  expect(alert.textContent).toContain("Ese correo ya está registrado");
});
