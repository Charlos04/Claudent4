// src/pages/Entrada.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/entrada.css'

function getTodayISO() {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function Entrada() {
  const [fecha, setFecha] = useState(getTodayISO())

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
          <Link to="/ficha" className="btn secondary">Ficha</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <Link className="link" to="/ficha">Ficha de Paciente</Link>
          <span>›</span>
          <span>Nueva Entrada</span>
        </div>

        <h1 className="page-title">Nueva Entrada de Historial</h1>
        <p className="page-hint">
          Completa los campos para registrar la atención de hoy. <span className="req">*</span> obligatorio.
        </p>

        <section className="grid-2">
          {/* Formulario */}
          <form className="card form">
            <h2 className="section-title">Detalles de la atención</h2>

            <div className="grid-2 gap">
              <div className="field">
                <label htmlFor="fecha">Fecha <span className="req">*</span></label>
                <input
                  id="fecha"
                  name="fecha"
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                />
                <p className="hint">Por defecto, la fecha actual.</p>
              </div>

              <div className="field">
                <label htmlFor="doctor">Dentista responsable <span className="req">*</span></label>
                <select id="doctor" name="doctor" defaultValue="">
                  <option value="" disabled>Selecciona…</option>
                  <option>Dr. López</option>
                  <option>Dra. Pérez</option>
                  <option>Dr. Ramírez</option>
                </select>
              </div>

              <div className="field full">
                <label htmlFor="diagnostico">Diagnóstico / Nota <span className="req">*</span></label>
                <textarea
                  id="diagnostico"
                  name="diagnostico"
                  rows={4}
                  placeholder="Describe el motivo, diagnóstico preliminar y procedimiento realizado/planeado."
                ></textarea>
              </div>

              <div className="field">
                <label htmlFor="servicios">Tratamiento / servicios asociados</label>
                <select id="servicios" name="servicios" multiple size={5}>
                  <option>Limpieza dental</option>
                  <option>Resina</option>
                  <option>Extracción muela del juicio</option>
                  <option>Ortodoncia</option>
                  <option>Blanqueamiento</option>
                </select>
                <p className="hint">Mantén presionada Ctrl/⌘ para seleccionar múltiples.</p>
              </div>

              <div className="field">
                <label htmlFor="monto">Monto estimado (opcional)</label>
                <input
                  id="monto"
                  name="monto"
                  type="number"
                  inputMode="decimal"
                  placeholder="0.00"
                />
                <p className="hint">Solo referencia; la cotización formal se genera aparte.</p>
              </div>

              <div className="field full">
                <label htmlFor="observaciones">Observaciones</label>
                <textarea
                  id="observaciones"
                  name="observaciones"
                  rows={3}
                  placeholder="Indicaciones al paciente, reacciones, seguimiento, etc."
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <Link to="/ficha" className="btn ghost">Cancelar</Link>
              <button type="button" className="btn primary">Guardar</button>
            </div>
          </form>

          {/* Aside */}
          <aside className="card aside">
            <h3>Consejos de captura</h3>
            <ul className="tips">
              <li>Usa lenguaje claro y comprensible.</li>
              <li>
                Relaciona <strong>servicios</strong> cuando apliquen para facilitar la cotización.
              </li>
              <li>Anota recomendaciones y fecha tentativa de seguimiento.</li>
            </ul>

            <h3 style={{ marginTop: '1rem' }}>Accesos</h3>
            <ul className="shortcuts">
              <li><Link className="link" to="/ficha">Volver a la Ficha</Link></li>
              <li><Link className="link" to="/odntogramregistr">Abrir Odontograma</Link></li>
              <li><Link className="link" to="/cotizacion">Generar Cotización</Link></li>
            </ul>
          </aside>
        </section>

        <div className="note">
          <p>Este es un wireframe sin funcionalidad. Los botones no ejecutan acciones reales.</p>
        </div>
      </main>

      <footer className="footer">
        <p>ClauDent · Nueva Entrada de Historial</p>
      </footer>
    </>
  )
}
