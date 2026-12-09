/**
 * @vitest-environment jsdom
 */

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";

const {
  useAuthMock,
  useCartMock,
  useFavoritesMock,
} = vi.hoisted(() => ({
  useAuthMock: vi.fn(),
  useCartMock: vi.fn(),
  useFavoritesMock: vi.fn(),
}));

vi.mock("../hooks/useAuth", () => ({
  useAuth: useAuthMock,
}));

vi.mock("../hooks/useCart", () => ({
  useCart: useCartMock,
}));

vi.mock("../hooks/useFavorites", () => ({
  useFavorites: useFavoritesMock,
}));

import { Header } from "./Header";

const testUser = { uid: "test-user" };
const otherUser = { uid: "other-user" };
const onToggleTheme = vi.fn();

function headerElement() {
  return (
    <MemoryRouter>
      <Header
        theme="light"
        onToggleTheme={onToggleTheme}
      />
    </MemoryRouter>
  );
}

function renderHeader() {
  return render(headerElement());
}

function authenticate(
  uid = testUser.uid,
  role: "customer" | "admin" = "customer",
) {
  useAuthMock.mockReturnValue({
    user: { uid },
    profile: { role },
    loading: false,
  });
}

function setFavorites(
  productIds: string[],
  loading = false,
) {
  useFavoritesMock.mockReturnValue({
    favorites: productIds,
    loading,
  });
}

beforeEach(() => {
  vi.clearAllMocks();

  useAuthMock.mockReturnValue({
    user: null,
    profile: null,
    loading: false,
  });

  useCartMock.mockReturnValue({
    totalUnits: 2,
  });

  setFavorites([]);
});

afterEach(() => {
  cleanup();
});

describe("Header", () => {
  it("muestra Login y Registro al visitante", () => {
    renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Iniciar sesión",
      }).getAttribute("href"),
    ).toBe("/login");

    expect(
      screen.getByRole("link", {
        name: "Registrarse",
      }).getAttribute("href"),
    ).toBe("/register");

    expect(
      screen.queryByRole("link", {
        name: "Administración",
      }),
    ).toBeNull();

    expect(
      screen.queryByRole("link", {
        name: /Favoritos/,
      }),
    ).toBeNull();

    expect(useFavoritesMock).not.toHaveBeenCalled();
  });

  it("muestra las opciones de cliente autenticado", () => {
    authenticate();

    renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Favoritos",
      }).getAttribute("href"),
    ).toBe("/favoritos");

    expect(
      screen.getByRole("link", {
        name: "Mis órdenes",
      }).getAttribute("href"),
    ).toBe("/mis-ordenes");

    expect(
      screen.queryByRole("link", {
        name: "Iniciar sesión",
      }),
    ).toBeNull();

    expect(
      screen.queryByRole("link", {
        name: "Administración",
      }),
    ).toBeNull();
  });

  it("muestra el acceso administrativo solo al admin", () => {
    authenticate(testUser.uid, "admin");

    renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Administración",
      }).getAttribute("href"),
    ).toBe("/admin");

    expect(
      screen.queryByRole("link", {
        name: "Registrarse",
      }),
    ).toBeNull();
  });

  it("no muestra enlaces de sesión durante la carga", () => {
    useAuthMock.mockReturnValue({
      user: null,
      profile: null,
      loading: true,
    });

    renderHeader();

    expect(
      screen.queryByRole("link", {
        name: "Iniciar sesión",
      }),
    ).toBeNull();

    expect(
      screen.queryByRole("link", {
        name: "Registrarse",
      }),
    ).toBeNull();

    expect(
      screen.queryByRole("link", {
        name: /Favoritos/,
      }),
    ).toBeNull();

    expect(useFavoritesMock).not.toHaveBeenCalled();
  });

  it("permite cambiar el tema", () => {
    renderHeader();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Modo oscuro",
      }),
    );

    expect(onToggleTheme).toHaveBeenCalledTimes(1);
  });

  it("muestra la cantidad de favoritos del usuario", () => {
    authenticate();
    setFavorites(["producto-1", "producto-2", "producto-3"]);

    renderHeader();

    const favoritesLink = screen.getByRole("link", {
      name: "Favoritos, 3 productos",
    });

    expect(favoritesLink.getAttribute("href")).toBe(
      "/favoritos",
    );

    expect(favoritesLink.textContent).toContain("(3)");

    expect(
      screen.getByRole("link", {
        name: "Carrito, 2 unidades",
      }),
    ).toBeTruthy();
  });

  it("utiliza el singular con un favorito", () => {
    authenticate();
    setFavorites(["producto-1"]);

    renderHeader();

    const favoritesLink = screen.getByRole("link", {
      name: "Favoritos, 1 producto",
    });

    expect(favoritesLink.textContent).toContain("(1)");
  });

  it("oculta el contador cuando no hay favoritos", () => {
    authenticate();
    setFavorites([]);

    renderHeader();

    const favoritesLink = screen.getByRole("link", {
      name: "Favoritos",
    });

    expect(favoritesLink.textContent).toBe("Favoritos");
  });

  it("no muestra una cantidad anterior durante la carga", () => {
    authenticate();
    setFavorites(["producto-anterior"], true);

    renderHeader();

    const favoritesLink = screen.getByRole("link", {
      name: "Favoritos",
    });

    expect(favoritesLink.textContent).toBe("Favoritos");
    expect(favoritesLink.textContent).not.toContain("(1)");
  });

  it("actualiza el contador al agregar y retirar favoritos", () => {
    authenticate();
    setFavorites(["producto-1"]);

    const view = renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 1 producto",
      }),
    ).toBeTruthy();

    setFavorites(["producto-1", "producto-2"]);
    view.rerender(headerElement());

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 2 productos",
      }),
    ).toBeTruthy();

    setFavorites(["producto-2"]);
    view.rerender(headerElement());

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 1 producto",
      }),
    ).toBeTruthy();
  });

  it("oculta favoritos al cerrar sesión y los recupera al ingresar", () => {
    authenticate();
    setFavorites(["producto-1", "producto-2"]);

    const view = renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 2 productos",
      }),
    ).toBeTruthy();

    useAuthMock.mockReturnValue({
      user: null,
      profile: null,
      loading: false,
    });

    view.rerender(headerElement());

    expect(
      screen.queryByRole("link", {
        name: /Favoritos/,
      }),
    ).toBeNull();

    authenticate();
    setFavorites(["producto-1", "producto-2"]);
    view.rerender(headerElement());

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 2 productos",
      }),
    ).toBeTruthy();
  });

  it("muestra los favoritos de la nueva cuenta", () => {
    authenticate(testUser.uid);
    setFavorites(["producto-1", "producto-2"]);

    const view = renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 2 productos",
      }),
    ).toBeTruthy();

    authenticate(otherUser.uid);
    setFavorites(["producto-3"]);

    view.rerender(headerElement());

    expect(
      screen.getByRole("link", {
        name: "Favoritos, 1 producto",
      }),
    ).toBeTruthy();

    expect(
      screen.queryByRole("link", {
        name: "Favoritos, 2 productos",
      }),
    ).toBeNull();
  });
});
