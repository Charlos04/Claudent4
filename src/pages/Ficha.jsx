// src/pages/Ficha.jsx
import { Link } from 'react-router-dom'
import '../styles/ficha.css'

export default function Ficha() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-badge">CD</div>
          <div>
            <p className="brand">ClauDent</p>
            <p className="brand-sub">Consultorio Dental</p>
          </div>
        </div>
        <nav className="nav">
          <Link to="/dashboard" className="btn secondary">Dashboard</Link>
          <Link to="/registro" className="btn secondary">Registrar</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/dashboard" className="link">Inicio</Link>
          <span>›</span>
          <span>Ficha de Paciente</span>
        </div>

        {/* Encabezado paciente */}
        <section className="card patient-head">
          <div className="ph-left">
            <div className="avatar">PG</div>
            <div>
              <h1 className="patient-name">Paciente Ejemplo</h1>
              <p className="patient-meta">ID #1001 · 25 años · Activo</p>
              <p className="patient-contact">📞 981 000 0001 · ✉️ paciente@correo.com</p>
            </div>
          </div>
          <div className="ph-actions">
            <Link to="/registro" className="btn ghost">Editar</Link>
            <Link to="/entrada" className="btn secondary">+ Nueva entrada</Link>
            <Link to="/odntogramregistr" className="btn secondary">🦷 Odontograma</Link>
            <Link to="/cotizacion" className="btn primary">Generar cotización</Link>
          </div>
        </section>

        {/* Layout 2 columnas */}
        <section className="grid-2">
          {/* Columna principal */}
          <div className="col-main">
            {/* Datos generales */}
            <div className="card">
              <div className="card-head">
                <h2>Datos generales</h2>
              </div>
              <div className="details-grid">
                <div>
                  <p className="label">Nombre completo</p>
                  <p className="value">Paciente Ejemplo</p>
                </div>
                <div>
                  <p className="label">Fecha de nacimiento</p>
                  <p className="value">1999-03-12</p>
                </div>
                <div>
                  <p className="label">Sexo</p>
                  <p className="value">Femenino</p>
                </div>
                <div>
                  <p className="label">CURP</p>
                  <p className="value">—</p>
                </div>
                <div className="full">
                  <p className="label">Dirección</p>
                  <p className="value">Calle Siempre Viva 123, Centro, Campeche, 24000</p>
                </div>
              </div>
            </div>

            {/* Historial clínico */}
            <div className="card">
              <div className="card-head">
                <h2>Historial clínico</h2>
                <Link to="/entrada" className="link">+ Agregar entrada</Link>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Dentista</th>
                      <th>Diagnóstico / Nota</th>
                      <th>Servicios</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2025-09-01</td>
                      <td>Dr. López</td>
                      <td>Limpieza general · sin complicaciones</td>
                      <td>Limpieza dental (1)</td>
                      <td className="actions">
                        <div className="actions-inline">
                          <a href="#ver" className="link">Ver</a>
                          <Link to="/cotizacion" className="link">Cotizar</Link>
                          <Link className="link" to="/archivos">📎 Adjuntar archivos</Link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>2025-08-10</td>
                      <td>Dra. Pérez</td>
                      <td>Resina en Molar #36</td>
                      <td>Resina (1)</td>
                      <td className="actions">
                        <div className="actions-inline">
                          <a href="#ver" className="link">Ver</a>
                          <Link to="/cotizacion" className="btn primary">Cotización</Link>
                          <Link className="link" to="/archivos">📎 Adjuntar archivos</Link>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="hint">Nota: Esta sección es una vista de lectura (wireframe).</p>
            </div>
          </div>

          {/* Columna lateral */}
          <aside className="col-side">
            {/* Adjuntos */}
            <div className="card">
              <div className="card-head">
                <h2>Archivos adjuntos</h2>
                <Link to="/archivos" className="link">Subir archivo</Link>
              </div>
              <ul className="files">
                <li>
                  <div className="file-thumb">PDF</div>
                  <div className="file-meta">
                    <p className="file-name">Consentimiento_1001.pdf</p>
                    <p className="file-info">PDF · 210 KB · 2025-09-01</p>
                  </div>
                  <a className="link" href="#descargar">Descargar</a>
                </li>
                <li>
                  <div className="file-thumb">IMG</div>
                  <div className="file-meta">
                    <p className="file-name">RX_Molar36.png</p>
                    <p className="file-info">PNG · 1.2 MB · 2025-08-10</p>
                  </div>
                  <a className="link" href="#ver">Ver</a>
                </li>
              </ul>
            </div>

            {/* Resumen rápido */}
            <div className="card">
              <div className="card-head">
                <h2>Resumen</h2>
              </div>
              <div className="summary">
                <div>
                  <p className="label">Total entradas</p>
                  <p className="value">2</p>
                </div>
                <div>
                  <p className="label">Última atención</p>
                  <p className="value">2025-09-01</p>
                </div>
                <div>
                  <p className="label">Estado</p>
                  <p className="badge">Activo</p>
                </div>
              </div>
            </div>

            {/* Acciones rápidas */}
            <div className="card">
              <div className="card-head">
                <h2>Acciones rápidas</h2>
              </div>
              <ul className="quick">
                <li><Link className="link" to="/entrada">➕ Nueva entrada</Link></li>
                <li><Link className="link" to="/odntogramregistr">🦷 Abrir odontograma</Link></li>
                <li><Link to="/cotizacion" className="btn primary">Generar cotización</Link></li>
                <li><a className="link" href="#editar">✏️ Editar datos</a></li>
              </ul>
            </div>
          </aside>
        </section>

        <div className="note">
          <p>Wireframe de lectura. Los enlaces son placeholders sin lógica.</p>
        </div>
      </main>

      <footer className="footer">
        <p>ClauDent · Ficha de Paciente</p>
      </footer>
    </>
  )
}
