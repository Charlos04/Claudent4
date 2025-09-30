import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

/**
 * Odontograma interactivo con:
 *  - Cuadros de dientes como <button> dentro de un <form>
 *  - Ventana modal para seleccionar condición (leyenda) + notas
 *  - Sin dependencias externas (modal accesible con ARIA)
 *  - Pensado para integrarse con la BD: `estado_dientes` (numero_diente, id_condicion, notas)
 *  - Obtiene catálogo de `condiciones_diente` vía GET /api/condiciones
 *  - Carga/guarda estado del paciente vía /api/pacientes/:id/estados (GET) y (POST|PUT)
 *
 *  Nota: ajusta los endpoints al backend real (PHP/Node). Este componente
 *  está listo para usarse tal cual en React Router.
 */
export default function Odontograma() {
  // Si vienes desde Ficha, pasa ?id_paciente=123 en la URL
  const [params] = useSearchParams();
  const idPaciente = params.get("id_paciente");

  // Catálogo de condiciones (id_condicion, nombre_condicion)
  const [condiciones, setCondiciones] = useState([]);
  const [cargandoCond, setCargandoCond] = useState(false);
  const [errorCond, setErrorCond] = useState("");

  // Mapa de estados por num de diente: { "11": { id_condicion, notas } }
  const [estados, setEstados] = useState({});
  const [cargandoEstados, setCargandoEstados] = useState(false);
  const [errorEstados, setErrorEstados] = useState("");

  // Modal
  const [abierto, setAbierto] = useState(false);
  const [dienteActivo, setDienteActivo] = useState(null); // "11"
  const [seleccion, setSeleccion] = useState({ id_condicion: "", notas: "" });
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState("");
  const [okGuardar, setOkGuardar] = useState("");

  // 1–32 (permanentes)
  const dientes = useMemo(() => Array.from({ length: 32 }, (_, i) => String(i + 1)), []);

  // Helpers para pintar estado visual por condición
  const classPorCondicion = (id_condicion) => {
    if (!id_condicion) return "sano"; // por defecto
    // Mapea IDs conocidos a clases de color; si el catálogo trae otros, caen en "tratamiento".
    const mapa = {
      0: "sano", // opcional si decides usar 0 como "Sano" en el catálogo
      1: "caries",
      2: "caries", // "Obturado con caries" (rojo)
      3: "restaurado",
      4: "ausente",
      5: "ausente",
      6: "restaurado",
      7: "tratamiento",
      8: "tratamiento",
      12: "tratamiento",
    };
    return mapa[id_condicion] || "tratamiento";
  };

  // Cargar catálogo de condiciones
  useEffect(() => {
    let cancel = false;
    (async () => {
      setCargandoCond(true);
      setErrorCond("");
      try {
        const r = await fetch("/api/condiciones");
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        if (!cancel) setCondiciones(data);
      } catch (e) {
        if (!cancel) setErrorCond("No se pudo cargar el catálogo de condiciones.");
      } finally {
        if (!cancel) setCargandoCond(false);
      }
    })();
    return () => (cancel = true);
  }, []);

  // Cargar estados actuales del paciente
  useEffect(() => {
    if (!idPaciente) return;
    let cancel = false;
    (async () => {
      setCargandoEstados(true);
      setErrorEstados("");
      try {
        const r = await fetch(`/api/pacientes/${idPaciente}/estados`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        /** Esperado: [{ numero_diente:"11", id_condicion: 1, notas:"..." }, ...] */
        const lista = await r.json();
        const m = {};
        for (const it of lista) m[String(it.numero_diente)] = { id_condicion: it.id_condicion, notas: it.notas || "" };
        if (!cancel) setEstados(m);
      } catch (e) {
        if (!cancel) setErrorEstados("No se pudieron cargar los estados del paciente.");
      } finally {
        if (!cancel) setCargandoEstados(false);
      }
    })();
    return () => (cancel = true);
  }, [idPaciente]);

  // Abrir modal para un diente
  const abrirModal = (num) => {
    setDienteActivo(num);
    const previo = estados[num] || { id_condicion: "", notas: "" };
    setSeleccion({ id_condicion: String(previo.id_condicion ?? ""), notas: previo.notas });
    setAbierto(true);
    setOkGuardar("");
    setErrorGuardar("");
  };

  // Validaciones
  const valida = () => {
    if (!idPaciente) return { ok: false, msg: "Falta id_paciente en la URL (?id_paciente=)." };
    if (!dienteActivo) return { ok: false, msg: "No hay diente activo." };
    if (!seleccion.id_condicion) return { ok: false, msg: "Selecciona una condición." };
    if (seleccion.notas.length > 240) return { ok: false, msg: "Notas máximo 240 caracteres." };
    return { ok: true };
  };

  // Guardar (crear/actualizar)
  const guardar = async (ev) => {
    ev?.preventDefault();
    setGuardando(true);
    setErrorGuardar("");
    setOkGuardar("");
    const v = valida();
    if (!v.ok) {
      setGuardando(false);
      setErrorGuardar(v.msg);
      return;
    }
    try {
      const payload = {
        numero_diente: dienteActivo, // varchar(3)
        id_condicion: Number(seleccion.id_condicion), // int
        notas: seleccion.notas?.trim() || null, // varchar(240) | null
      };
      const r = await fetch(`/api/pacientes/${idPaciente}/estados`, {
        method: "POST", // en backend decide si hace UPSERT por (id_paciente, numero_diente)
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      // Refresca en memoria
      setEstados((prev) => ({ ...prev, [dienteActivo]: { id_condicion: payload.id_condicion, notas: payload.notas || "" } }));
      setOkGuardar("Guardado");
      setTimeout(() => setAbierto(false), 300);
    } catch (e) {
      setErrorGuardar("No se pudo guardar. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  // Render
  return (
    <>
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
          <Link to="/cotizacion" className="btn primary">Cotización</Link>
        </nav>
      </header>

      <main className="container">
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <Link className="link" to="/ficha">Ficha de Paciente</Link>
          <span>›</span>
          <span>Odontograma</span>
        </div>

        <h1 className="page-title">Odontograma</h1>
        <p className="page-hint">Ahora interactivo: selecciona un diente para registrar condición y notas.</p>

        {/* Formulario general (por si deseas enviar todo junto en algún momento) */}
        <form onSubmit={(e) => e.preventDefault()}>
          <section className="grid-2">
            {/* Lienzo */}
            <div className="card canvas">
              <div className="legend">
                <span className="tag sano">Sano</span>
                <span className="tag caries">Caries</span>
                <span className="tag restaurado">Restaurado</span>
                <span className="tag ausente">Ausente</span>
                <span className="tag tratamiento">En tratamiento</span>
              </div>

              <div className="arc-title">Arcada superior</div>
              <div className="teeth-row">
                {dientes.slice(0, 16).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={"tooth-btn " + classPorCondicion(estados[n]?.id_condicion)}
                    onClick={() => abrirModal(n)}
                    aria-haspopup="dialog"
                    aria-controls="modal-odontograma"
                    aria-label={`Diente ${n}`}
                  >
                    <span className="num">{n}</span>
                  </button>
                ))}
              </div>

              <div className="midline"><div className="midline-label">Línea media</div></div>

              <div className="arc-title">Arcada inferior</div>
              <div className="teeth-row">
                {dientes.slice(16).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={"tooth-btn " + classPorCondicion(estados[n]?.id_condicion)}
                    onClick={() => abrirModal(n)}
                    aria-haspopup="dialog"
                    aria-controls="modal-odontograma"
                    aria-label={`Diente ${n}`}
                  >
                    <span className="num">{n}</span>
                  </button>
                ))}
              </div>

              {(cargandoCond || cargandoEstados) && (
                <p className="hint">Cargando datos…</p>
              )}
              {errorCond && <p className="error">{errorCond}</p>}
              {errorEstados && <p className="error">{errorEstados}</p>}

              <div className="notes card">
                <h3>Notas generales</h3>
                <p className="hint">(Opcional) Observaciones generales del odontograma.</p>
                <textarea rows={3} placeholder="Ej. Seguimiento endodóntico sector anterosuperior."></textarea>
                <div className="form-actions">
                  <Link to="/ficha" className="btn ghost">Volver a Ficha</Link>
                  <Link to="/cotizacion" className="btn secondary">Generar cotización</Link>
                </div>
              </div>
            </div>

            {/* Lateral */}
            <aside className="card side">
              <h3>Leyenda (catálogo)</h3>
              {condiciones.length === 0 ? (
                <p className="hint">El catálogo aparecerá aquí cuando cargue.</p>
              ) : (
                <ul className="legend-list-scroll">
                  {condiciones.map((c) => (
                    <li key={c.id_condicion}><span className="dot" />{c.nombre_condicion} <small className="id">#{c.id_condicion}</small></li>
                  ))}
                </ul>
              )}

              <h3 style={{ marginTop: "1rem" }}>Accesos</h3>
              <ul className="shortcuts">
                <li><Link className="link" to="/ficha">Volver a Ficha</Link></li>
                <li><Link className="link" to="/entrada">➕ Nueva entrada</Link></li>
                <li><Link className="link" to="/cotizacion">🧾 Generar cotización</Link></li>
                <li><Link className="link" to="/registro">✏️ Editar datos</Link></li>
              </ul>
            </aside>
          </section>
        </form>
      </main>

      <footer className="footer">
        <p>ClauDent · Odontograma</p>
      </footer>

      {/* MODAL */}
      {abierto && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" id="modal-odontograma">
          <div className="modal">
            <div className="modal-header">
              <h2>Registrar condición</h2>
              <button className="icon-btn" onClick={() => setAbierto(false)} aria-label="Cerrar">✕</button>
            </div>
            <form onSubmit={guardar}>
              <div className="modal-body">
                <div className="grid">
                  <div>
                    <label className="lbl">Paciente</label>
                    <input className="inp" value={idPaciente || "—"} readOnly />
                  </div>
                  <div>
                    <label className="lbl">Diente</label>
                    <input className="inp" value={dienteActivo || "—"} readOnly />
                  </div>
                </div>

                <label className="lbl" htmlFor="sel-cond">Condición</label>
                <select
                  id="sel-cond"
                  className="inp"
                  required
                  value={seleccion.id_condicion}
                  onChange={(e) => setSeleccion((s) => ({ ...s, id_condicion: e.target.value }))}
                >
                  <option value="" disabled>Selecciona…</option>
                  {condiciones.map((c) => (
                    <option key={c.id_condicion} value={c.id_condicion}>{c.nombre_condicion}</option>
                  ))}
                </select>

                <label className="lbl" htmlFor="notas">Notas (máx 240)</label>
                <textarea
                  id="notas"
                  className="inp"
                  rows={3}
                  maxLength={240}
                  value={seleccion.notas}
                  onChange={(e) => setSeleccion((s) => ({ ...s, notas: e.target.value }))}
                  placeholder="Ej. Caries oclusal; restauración previa; ausente por extracción"
                />

                {errorGuardar && <p className="error">{errorGuardar}</p>}
                {okGuardar && <p className="ok">{okGuardar}</p>}
              </div>

              <div className="modal-footer">
                <button type="button" className="btn ghost" onClick={() => setAbierto(false)}>Cancelar</button>
                <button type="submit" className="btn primary" disabled={guardando}>{guardando ? "Guardando…" : "Guardar"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
