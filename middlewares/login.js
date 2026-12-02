import { api } from "../utils/api.js";

export async function login(user) {
  if (!user) {
    throw new Error("No se encontro el usuario para iniciar sesion.");
  }
  if (typeof user.email !== "string" || !user.email.trim() ||
      typeof user.password !== "string" || !user.password) {
    throw new Error("El usuario debe tener email y password para iniciar sesion.");
  }
  if (!process.env.URL_BASE?.trim()) {
    throw new Error("Falta configurar URL_BASE para iniciar sesion.");
  }

  try {
    const payload = {
      user: user.email,
      password: user.password,
    };

    const res = await api.put(`${process.env.URL_BASE}/signin`, payload);
    const data = res.data;

    const token = data?.token;
    const id = data?.description?.id;

    if (id == null || id === "" || typeof token !== "string" || !token.trim()) {
      const missing = [];
      if (id == null || id === "") missing.push("description.id");
      if (typeof token !== "string" || !token.trim()) missing.push("token");
      const emptyUser = data?.user && typeof data.user === "object" &&
        Object.keys(data.user).length === 0;
      throw new Error(
        `Respuesta de /signin invalida (HTTP ${res.status}): falta ${missing.join(" y ")}. ` +
        (emptyUser ? "El servidor devolvio user vacio, sin identificador de usuario. " : "") +
        "Revisar URL_BASE, el acceso de la cuenta y el formato actual de /signin."
      );
    }

    return { id, token };
  } catch (err) {
    const detail = err.response
      ? `El servidor rechazo /signin (HTTP ${err.response.status}).`
      : err.message;
    throw new Error(`Error al hacer signin: ${detail}`);
  }
}
