// src/pages/Cotizacion.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/cotizacion.css'

function getTodayISO() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export default function Cotizacion() {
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
          <Link to="/ficha" className="btn secondary">Ficha</Link>
          <Link to="/entrada" className="btn secondary">+ Entrada</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <Link className="link" to="/ficha">Ficha de Paciente</Link>
          <span>›</span>
          <span>Cotización</span>
        </div>

        {/* Encabezado paciente */}
        <section className="card quote-head">
          <div className="qh-left">
            <div className="avatar">PG</div>
            <div>
              <h1 className="title">Cotización</h1>
              <p className="meta">Paciente Ejemplo · ID #1001</p>
              <p className="contact">📞 981 000 0001 · ✉️ paciente@correo.com</p>
            </div>
          </div>
          <div className="qh-right">
            <div className="field inline">
              <label htmlFor="fecha">Fecha</label>
              <input
                id="fecha"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
            <div className="field inline">
              <label htmlFor="folio">Folio</label>
              <input id="folio" type="text" placeholder="CTZ-2025-0001" />
            </div>
          </div>
        </section>

        <section className="grid-2">
          {/* Tabla de conceptos */}
          <div className="card">
            <div className="card-head">
              <h2>Servicios</h2>
              <div className="actions">
                <Link to="/catalogo" className="btn secondary">Agregar desde catálogo</Link>
                <button type="button" className="btn ghost">+ Línea en blanco</button>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th style={{ width: '34%' }}>Servicio</th>
                    <th style={{ width: '17%' }}>Precio unitario</th>
                    <th style={{ width: '12%' }}>Cant.</th>
                    <th style={{ width: '17%' }}>Descuento</th>
                    <th style={{ width: '20%' }}>Subtotal</th>
                    <th> </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><input className="input" defaultValue="Limpieza dental" /></td>
                    <td><input className="input" type="number" inputMode="decimal" defaultValue="350" /></td>
                    <td><input className="input" type="number" defaultValue="1" /></td>
                    <td>
                      <div className="discount">
                        <input className="input" type="number" inputMode="decimal" defaultValue="0" />
                        <select className="input select-sm" defaultValue="%">
                          <option value="%">%</option>
                          <option value="$">$</option>
                        </select>
                      </div>
                    </td>
                    <td><input className="input" type="number" inputMode="decimal" defaultValue="350" /></td>
                    <td className="row-actions"><button className="icon-btn" title="Eliminar">✖</button></td>
                  </tr>

                  <tr>
                    <td><input className="input" defaultValue="Resina" /></td>
                    <td><input className="input" type="number" inputMode="decimal" defaultValue="500" /></td>
                    <td><input className="input" type="number" defaultValue="1" /></td>
                    <td>
                      <div className="discount">
                        <input className="input" type="number" inputMode="decimal" defaultValue="0" />
                        <select className="input select-sm" defaultValue="%">
                          <option value="%">%</option>
                          <option value="$">$</option>
                        </select>
                      </div>
                    </td>
                    <td><input className="input" type="number" inputMode="decimal" defaultValue="500" /></td>
                    <td className="row-actions"><button className="icon-btn" title="Eliminar">✖</button></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="hint">Nota: valores solo de ejemplo. No hay cálculo automático (wireframe).</p>
          </div>

          {/* Totales / notas / acciones */}
          <aside className="card side">
            <h3>Resumen</h3>
            <div className="totals">
              <div className="row">
                <span>Subtotal</span>
                <input className="input" type="number" inputMode="decimal" defaultValue="850" />
              </div>
              <div className="row">
                <span>Descuento adicional</span>
                <div className="discount">
                  <input className="input" type="number" inputMode="decimal" defaultValue="0" />
                  <select className="input select-sm" defaultValue="%">
                    <option value="%">%</option>
                    <option value="$">$</option>
                  </select>
                </div>
              </div>
              <div className="row total">
                <span>Total</span>
                <input className="input" type="number" inputMode="decimal" defaultValue="850" />
              </div>
            </div>

            <h3 style={{ marginTop: '1rem' }}>Notas</h3>
            <textarea className="input" rows={4} placeholder="Condiciones, vigencia, observaciones para el paciente."></textarea>

            <div className="form-actions">
              <Link to="/ficha" className="btn ghost">Cancelar</Link>
              <button type="button" className="btn secondary">Guardar (wireframe)</button>
              <button type="button" className="btn primary">Generar PDF</button>
            </div>

            <div className="tips">
              <p className="tip-title">Consejos</p>
              <ul>
                <li>Verifica los precios del catálogo antes de imprimir.</li>
                <li>Aclara si el total incluye materiales adicionales.</li>
                <li>Agrega vigencia de la cotización.</li>
              </ul>
            </div>
          </aside>
        </section>

        <div className="note">
          <p>Wireframe estático. Los campos e importes son sólo de presentación.</p>
        </div>
      </main>

      <footer className="footer">
        <p>ClauDent · Cotización</p>
      </footer>
    </>
  )
}
