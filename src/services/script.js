// src/services/script.js

// Credenciales "de demo" (NO usar así en producción)
const ADMIN_USER = "admin";
const ADMIN_PASS = "administrador";

// Clave donde guardamos el estado en localStorage
const STORAGE_KEY = "auth_state";

// Guarda el estado de auth en localStorage
function saveAuthState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Lee el estado de auth desde localStorage
function readAuthState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Inicia sesión con usuario y contraseña.
 * Devuelve { ok: boolean, message?: string }
 */
export function login(username, password) {
  if (typeof username !== "string" || typeof password !== "string") {
    return { ok: false, message: "Datos inválidos." };
  }

  // Validación simple: admin / administrador
  if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
    const state = {
      loggedIn: true,
      username: ADMIN_USER,
      role: "admin",
      ts: Date.now(),
    };
    saveAuthState(state);
    return { ok: true };
  }

  return { ok: false, message: "Credenciales inválidas." };
}

/**
 * Cierra la sesión y limpia el almacenamiento.
 */
export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * ¿Hay sesión activa?
 */
export function isAuthenticated() {
  const state = readAuthState();
  return Boolean(state?.loggedIn);
}

/**
 * Devuelve el usuario actual (o null).
 * Estructura: { username: "admin", role: "admin", ts: number }
 */
export function getCurrentUser() {
  const state = readAuthState();
  if (state?.loggedIn) return { username: state.username, role: state.role, ts: state.ts };
  return null;
}

/**
 * Helper opcional: asegura rol admin
 */
export function isAdmin() {
  const u = getCurrentUser();
  return Boolean(u && u.role === "admin");
}
