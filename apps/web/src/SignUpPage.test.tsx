import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { SignUpPage } from "./pages/SignUpPage";

const { signUpEmail, saveProfile } = vi.hoisted(() => ({
  signUpEmail: vi.fn(),
  saveProfile: vi.fn(),
}));

vi.mock("./lib/auth-client", () => ({
  authClient: {
    signUp: { email: signUpEmail },
    signIn: { email: vi.fn() },
    useSession: () => ({ data: null, isPending: false }),
    signOut: vi.fn(),
  },
}));

vi.mock("./lib/profile", () => ({
  fetchProfile: vi.fn(),
  saveProfile,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function renderSignUp() {
  return render(
    <MemoryRouter initialEntries={["/registro"]}>
      <Routes>
        <Route path="/registro" element={<SignUpPage />} />
        <Route path="/perfil" element={<p>perfil-listo</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

test("registra, guarda el departamento y navega al perfil", async () => {
  signUpEmail.mockResolvedValue({ data: { user: { id: "u1" } }, error: null });
  saveProfile.mockResolvedValue({
    status: "ok",
    profile: {
      user_id: "u1",
      display_name: "Juan",
      username: null,
      department_id: "d1",
      department_slug: "montevideo",
      department_changed_at: null,
    },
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
  fireEvent.change(screen.getByLabelText("Departamento"), {
    target: { value: "montevideo" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

  expect(await screen.findByText("perfil-listo")).toBeTruthy();
  expect(signUpEmail).toHaveBeenCalledWith({
    name: "Juan",
    email: "juan@example.com",
    password: "secreta123",
  });
  expect(saveProfile).toHaveBeenCalledWith("montevideo");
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
  fireEvent.change(screen.getByLabelText("Departamento"), {
    target: { value: "montevideo" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

  const alert = await screen.findByRole("alert");
  expect(alert.textContent).toContain("Ese correo ya está registrado");
});
