// src/pages/Catalogo.jsx
import { Link } from 'react-router-dom'
import '../styles/catalogo.css'

export default function Catalogo() {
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
          <Link to="/cotizacion" className="btn primary">Cotización</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <span>Catálogo de Servicios</span>
        </div>

        {/* Encabezado */}
        <section className="card head">
          <div>
            <h1 className="title">Catálogo de Servicios</h1>
            <p className="hint">Lista maestra de tratamientos con precios base y categoría. (Wireframe sin lógica.)</p>
          </div>
          <div className="actions">
            <a href="#nuevo" className="btn primary">+ Nuevo servicio</a>
          </div>
        </section>

        {/* Filtros */}
        <section className="toolbar">
          <div className="search">
            <input type="search" placeholder="Buscar por nombre, código o categoría…" />
          </div>
          <div className="filters">
            <select>
              <option value="">Todas las categorías</option>
              <option>Profilaxis</option>
              <option>Restauración</option>
              <option>Cirugía</option>
              <option>Ortodoncia</option>
              <option>Estética</option>
            </select>
            <select>
              <option value="">Ordenar por</option>
              <option>Nombre (A–Z)</option>
              <option>Nombre (Z–A)</option>
              <option>Precio (menor)</option>
              <option>Precio (mayor)</option>
            </select>
            <a href="#limpiar" className="btn ghost">Limpiar</a>
          </div>
        </section>

        {/* Tabla */}
        <section className="card">
          <div className="card-head">
            <h2>Servicios</h2>
            <p className="small-hint">Valores de ejemplo. No hay edición real.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ width: '14%' }}>Código</th>
                  <th style={{ width: '34%' }}>Nombre</th>
                  <th style={{ width: '18%' }}>Categoría</th>
                  <th style={{ width: '14%' }}>Precio base</th>
                  <th style={{ width: '10%' }}>Estatus</th>
                  <th style={{ width: '10%' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SRV-001</td>
                  <td>Limpieza dental</td>
                  <td><span className="badge green">Profilaxis</span></td>
                  <td>$350</td>
                  <td><span className="dot on"></span> Activo</td>
                  <td className="actions">
                    <a className="link" href="#editar">Editar</a>
                    <Link className="link" to="/cotizacion">Cotizar</Link>
                  </td>
                </tr>
                <tr>
                  <td>SRV-120</td>
                  <td>Resina</td>
                  <td><span className="badge blue">Restauración</span></td>
                  <td>$500</td>
                  <td><span className="dot on"></span> Activo</td>
                  <td className="actions">
                    <a className="link" href="#editar">Editar</a>
                    <Link className="link" to="/cotizacion">Cotizar</Link>
                  </td>
                </tr>
                <tr>
                  <td>SRV-305</td>
                  <td>Extracción muela del juicio</td>
                  <td><span className="badge orange">Cirugía</span></td>
                  <td>$1,800</td>
                  <td><span className="dot on"></span> Activo</td>
                  <td className="actions">
                    <a className="link" href="#editar">Editar</a>
                    <Link className="link" to="/cotizacion">Cotizar</Link>
                  </td>
                </tr>
                <tr>
                  <td>SRV-410</td>
                  <td>Ortodoncia</td>
                  <td><span className="badge purple">Ortodoncia</span></td>
                  <td>$12,000</td>
                  <td><span className="dot off"></span> Inactivo</td>
                  <td className="actions">
                    <a className="link" href="#activar">Activar</a>
                    <Link className="link" to="/cotizacion">Cotizar</Link>
                  </td>
                </tr>
                <tr>
                  <td>SRV-230</td>
                  <td>Blanqueamiento</td>
                  <td><span className="badge pink">Estética</span></td>
                  <td>$2,000</td>
                  <td><span className="dot on"></span> Activo</td>
                  <td className="actions">
                    <a className="link" href="#editar">Editar</a>
                    <Link className="link" to="/cotizacion">Cotizar</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Nota */}
        <div className="note">
          <p>Este es un wireframe de catálogo. Los botones no ejecutan acciones reales.</p>
        </div>
      </main>

      <footer className="footer">
        <p>ClauDent · Catálogo de Servicios</p>
      </footer>
    </>
  )
}
