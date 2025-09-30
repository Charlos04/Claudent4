// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// Páginas
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Registro from "./pages/Registro.jsx";
import Ficha from "./pages/Ficha.jsx";
import Entrada from "./pages/Entrada.jsx";
import Cotizacion from "./pages/Cotizacion.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import Archivos from "./pages/Archivos.jsx";
import Odontograma from "./pages/Odontograma.jsx";

// Guard
import PrivateRoute from "./components/PrivateRoute.jsx";

export default function App() {
  return (
    <Routes>
      {/* Raíz -> login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Públicas */}
      <Route path="/login" element={<Login />} />

      {/* Protegidas */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Si las demás también deben ser privadas, envuélvelas igual: */}
      <Route
        path="/registro"
        element={
          <PrivateRoute>
            <Registro />
          </PrivateRoute>
        }
      />
      <Route
        path="/ficha"
        element={
          <PrivateRoute>
            <Ficha />
          </PrivateRoute>
        }
      />
      <Route
        path="/entrada"
        element={
          <PrivateRoute>
            <Entrada />
          </PrivateRoute>
        }
      />
      <Route
        path="/cotizacion"
        element={
          <PrivateRoute>
            <Cotizacion />
          </PrivateRoute>
        }
      />
      <Route
        path="/catalogo"
        element={
          <PrivateRoute>
            <Catalogo />
          </PrivateRoute>
        }
      />
      <Route
        path="/archivos"
        element={
          <PrivateRoute>
            <Archivos />
          </PrivateRoute>
        }
      />
      <Route
        path="/odontograma"
        element={
          <PrivateRoute>
            <Odontograma />
          </PrivateRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={<h2 style={{ padding: 16 }}>404 • Ruta no encontrada</h2>}
      />
    </Routes>
  );
}
