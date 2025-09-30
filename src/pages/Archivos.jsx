// src/pages/Archivos.jsx
import { Link } from 'react-router-dom'
import '../styles/archivos.css'

export default function Archivos() {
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
          <Link to="/cotizacion" className="btn secondary">Cotización</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <Link className="link" to="/ficha">Ficha de Paciente</Link>
          <span>›</span>
          <span>Adjuntar Archivos</span>
        </div>

        {/* Encabezado paciente */}
        <section className="card head">
          <div className="head-left">
            <div className="avatar">PG</div>
            <div>
              <h1 className="title">Archivos del paciente</h1>
              <p className="meta">Paciente Ejemplo · ID #1001</p>
              <p className="contact">📎 4 archivos · Última carga: 2025-09-01</p>
            </div>
          </div>
          <div className="head-actions">
            <Link to="/ficha" className="btn ghost">Volver a Ficha</Link>
            <Link to="/odntogramregistr" className="btn secondary">🦷 Odontograma</Link>
          </div>
        </section>

        {/* Barra de herramientas */}
        <section className="toolbar">
          <div className="search">
            <input type="search" placeholder="Buscar por nombre, tipo, nota…" />
          </div>
          <div className="filters">
            <select>
              <option value="">Todos los tipos</option>
              <option>Imagen</option>
              <option>PDF</option>
              <option>Documento</option>
              <option>Otro</option>
            </select>
            <select>
              <option value="">Ordenar por</option>
              <option>Fecha (reciente)</option>
              <option>Fecha (antiguo)</option>
              <option>Nombre (A–Z)</option>
              <option>Nombre (Z–A)</option>
            </select>
            <a href="#limpiar" className="btn ghost">Limpiar</a>
          </div>
        </section>

        {/* Zona de carga (solo UI) */}
        <section className="card drop">
          <div className="drop-inner">
            <div className="icon">⬆</div>
            <div>
              <p className="drop-title">Arrastra y suelta archivos aquí</p>
              <p className="drop-hint">Imágenes (JPG/PNG), PDF y documentos. Tamaño máx. simulado.</p>
            </div>
            <a href="#examinar" className="btn primary">Examinar</a>
          </div>
          <p className="hint">Wireframe sin carga real.</p>
        </section>

        {/* Grid de archivos */}
        <section className="grid-files">
          {/* Card 1 */}
          <article className="file card">
            <div className="thumb img">IMG</div>
            <div className="file-body">
              <p className="name">RX_Molar36.png</p>
              <p className="info">PNG · 1.2 MB · 2025-08-10</p>
              <p className="note">Radiografía previa a resina.</p>
            </div>
            <div className="file-actions">
              <a className="link" href="#ver">Ver</a>
              <a className="link" href="#descargar">Descargar</a>
              <a className="link danger" href="#eliminar">Eliminar</a>
            </div>
          </article>

          {/* Card 2 */}
          <article className="file card">
            <div className="thumb pdf">PDF</div>
            <div className="file-body">
              <p className="name">Consentimiento_1001.pdf</p>
              <p className="info">PDF · 210 KB · 2025-09-01</p>
              <p className="note">Formato firmado en consulta.</p>
            </div>
            <div className="file-actions">
              <a className="link" href="#ver">Ver</a>
              <a className="link" href="#descargar">Descargar</a>
              <a className="link danger" href="#eliminar">Eliminar</a>
            </div>
          </article>

          {/* Card 3 */}
          <article className="file card">
            <div className="thumb doc">DOC</div>
            <div className="file-body">
              <p className="name">Receta_2025-09-01.docx</p>
              <p className="info">DOCX · 64 KB · 2025-09-01</p>
              <p className="note">Indicaciones post-tratamiento.</p>
            </div>
            <div className="file-actions">
              <a className="link" href="#ver">Ver</a>
              <a className="link" href="#descargar">Descargar</a>
              <a className="link danger" href="#eliminar">Eliminar</a>
            </div>
          </article>

          {/* Card 4 */}
          <article className="file card">
            <div className="thumb other">ZIP</div>
            <div className="file-body">
              <p className="name">Fotos_previas.zip</p>
              <p className="info">ZIP · 8.3 MB · 2025-07-22</p>
              <p className="note">Paquete de fotografías iniciales.</p>
            </div>
            <div className="file-actions">
              <a className="link" href="#ver">Ver</a>
              <a className="link" href="#descargar">Descargar</a>
              <a className="link danger" href="#eliminar">Eliminar</a>
            </div>
          </article>
        </section>

        <div className="note">
          <p>Este módulo es un wireframe estático. Los botones no ejecutan acciones reales.</p>
        </div>
      </main>

      <footer className="footer">
        <p>ClauDent · Adjuntar Archivos</p>
      </footer>
    </>
  )
}
