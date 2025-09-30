import "../styles/registro.css";
import { Link } from "react-router-dom";

export default function Registro() {

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const res = await fetch("/claudent-api/registro.php", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();

    if (data.ok) {
      // 1) Limpia todos los campos (inputs, radios, checkboxes, selects, textareas)
      form.reset();
      

      // 2) Si usas las filas dinámicas de “antecedentes hereditarios”:
      if (window.__hereditarios__) {
        window.__hereditarios__ = [{ key: crypto.randomUUID() }];
        document.dispatchEvent(new Event("force-render"));
      }

      // 3) Opcional: foco al primer campo y aviso
      form.querySelector('[name="apellido_paterno"]')?.focus();
      alert(`Paciente guardado (folio ${data.id_paciente}).`);

      navigate("/dashboard");
    } else {
      alert(data.detail || "No se pudo guardar. Revisa los campos requeridos.");
    }
  }
  return (
    <main className="container container--wide">
      <div className="breadcrumb">
        <Link to="/dashboard" className="link">Inicio</Link>
        <span>›</span>
        <span>Registrar Paciente</span>
      </div>

      <h1 className="page-title">Historia clínica estomatológica</h1>
      <p className="page-hint">
        Los campos marcados con <span className="req">*</span> son obligatorios.
      </p>

      {/* Importante: esta ruta usa el proxy definido en Vite */}
      <form className="card form" method="POST" onSubmit={handleSubmit}>
        {/* 1. Datos de identificación → tabla pacientes */}
        <fieldset>
          <legend>Datos de identificación</legend>

          <div className="grid-3">
            <div className="field">
              <label>Apellido paterno <span className="req">*</span></label>
              <input type="text" name="apellido_paterno" placeholder="García" required />
            </div>
            <div className="field">
              <label>Apellido materno <span className="req">*</span></label>
              <input type="text" name="apellido_materno" placeholder="Pérez" required />
            </div>
            <div className="field">
              <label>Nombre(s) <span className="req">*</span></label>
              <input type="text" name="nombres" placeholder="Claudia Vanessa" required />
            </div>

            <div className="field">
              <label>Género <span className="req">*</span></label>
              <div className="options">
                <label><input type="radio" name="genero" value="Masculino" required /> Masculino</label>
                <label><input type="radio" name="genero" value="Femenino" /> Femenino</label>
              </div>
            </div>

            <div className="field">
              <label>Fecha de nacimiento <span className="req">*</span></label>
              <input type="date" name="fecha_nacimiento" required />
            </div>
            <div className="field">
              <label>Edad</label>
              <input type="number" name="edad" placeholder="Años" min="0" />
            </div>

            <div className="field"><label>Ocupación</label><input type="text" name="ocupacion" /></div>
            <div className="field"><label>Escolaridad</label><input type="text" name="escolaridad" /></div>
            <div className="field"><label>Estado civil</label><input type="text" name="estado_civil" /></div>
          </div>

          <div className="grid-3">
            <div className="field"><label>Teléfono <span className="req">*</span></label><input type="tel" name="telefono" required /></div>
            <div className="field"><label>Teléfono contacto</label><input type="tel" name="telefono_contacto" /></div>
            <div className="field"><label>Correo <span className="req">*</span></label><input type="email" name="correo" required /></div>
          </div>

          <div className="grid-4">
            <div className="field"><label>CURP</label><input type="text" name="curp" /></div>
            <div className="field"><label>Calle</label><input type="text" name="calle" /></div>
            <div className="field"><label>Núm. exterior</label><input type="text" name="num_exterior" /></div>
            <div className="field"><label>Núm. interior</label><input type="text" name="num_interior" /></div>
            <div className="field"><label>Colonia</label><input type="text" name="colonia" /></div>
            <div className="field"><label>C.P.</label><input type="text" name="cp" /></div>
            <div className="field"><label>Mpio./Delegación</label><input type="text" name="municipio" /></div>
            <div className="field"><label>Ciudad</label><input type="text" name="ciudad" /></div>
            <div className="field"><label>Estado</label><input type="text" name="estado" /></div>
          </div>
        </fieldset>

        {/* 2. Última consulta → tabla historia_clinica */}
        <fieldset>
          <legend>Última consulta médica/odontológica</legend>
          <div className="grid-2">
            <div className="field">
              <label>Fecha última consulta médica</label>
              <input type="date" name="fecha_ult_consulta_medica" />
            </div>
            <div className="field">
              <label>Motivo última consulta médica</label>
              <input type="text" name="motivo_ult_consulta_medica" placeholder="Revisión general, resultados, etc." />
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Fecha última consulta odontológica</label>
              <input type="date" name="fecha_ult_consulta_odontologica" />
            </div>
            <div className="field">
              <label>Motivo última consulta odontológica</label>
              <input type="text" name="motivo_ult_consulta_odontologica" placeholder="Profilaxis, dolor, restauración, etc." />
            </div>
          </div>
        </fieldset>

        {/* 3. Antecedentes patológicos hereditarios → tabla antecedentes_hereditarios */}
        <fieldset>
          <legend>Antecedentes patológicos hereditarios</legend>
          <div className="grid-2">
            <div className="field">
              <label>Padecimientos por pariente</label>
              <div className="stack">
                <label>Madre
                  <input type="hidden" name="parentezco[]" value="madre" />
                  <input type="text" name="padecimientos[]" placeholder="Diabetes, HTA, etc." />
                </label>
                <label>Padre
                  <input type="hidden" name="parentezco[]" value="padre" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
                <label>Hermanos
                  <input type="hidden" name="parentezco[]" value="hermanos" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
                <label>Hijos
                  <input type="hidden" name="parentezco[]" value="hijos" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
                <label>Esposo(a)
                  <input type="hidden" name="parentezco[]" value="esposo(a)" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
                <label>Tíos
                  <input type="hidden" name="parentezco[]" value="tios" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
                <label>Abuelos
                  <input type="hidden" name="parentezco[]" value="abuelos" />
                  <input type="text" name="padecimientos[]" placeholder="—" />
                </label>
              </div>
            </div>

            {/* 4. Antecedentes personales patológicos → tabla antecedentes_personales_patologicos */}
            <div className="field">
              <label>Antecedentes personales patológicos</label>
              <div className="checks">
                <label><input type="checkbox" name="ets" value="1" /> Enf. de transmisión sexual</label>
                <label><input type="checkbox" name="degenerativas" value="1" /> Enfermedades degenerativas</label>
                <label><input type="checkbox" name="neoplasicas" value="1" /> Enfermedades neoplásicas</label>
                <label><input type="checkbox" name="congenitas" value="1" /> Enfermedades congénitas</label>
                <label className="mt8">Otras</label>
                <input type="text" name="otras" placeholder="Especifique otras…" />
              </div>
            </div>
          </div>
        </fieldset>

        {/* 5. Antecedentes personales no patológicos → tabla antecedentes_personales_no_patologicos */}
        <fieldset>
          <legend>Antecedentes personales no patológicos</legend>
          <div className="grid-3">
            <div className="field">
              <label>¿Con qué frecuencia se lava los dientes?</label>
              <select name="frecuencia_cepillado" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="1 vez al día">1 vez al día</option>
                <option value="2 veces al día">2 veces al día</option>
                <option value="3 veces al día">3 veces al día</option>
                <option value="Ocasional">Ocasional</option>
              </select>
            </div>

            <div className="field">
              <label>¿Usa auxiliares de higiene bucal?</label>
              <div className="options">
                <label><input type="checkbox" name="auxiliares_higiene" value="1" /> Sí</label>
              </div>
              <input type="text" name="auxiliares_cuales" placeholder="¿Cuáles? Hilo dental, enjuague…" />
            </div>

            <div className="field">
              <label>¿Consume golosinas entre comidas?</label>
              <div className="options">
                <label><input type="checkbox" name="come_entre_comidas" value="1" /> Sí</label>
              </div>
            </div>

            <div className="field">
              <label>Grupo sanguíneo</label>
              <select name="grupo_sanguineo" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="AB">AB</option>
                <option value="O">O</option>
              </select>
            </div>

            <div className="field">
              <label>Adicciones</label>
              <div className="options">
                <label><input type="checkbox" name="adic_tabaco" value="1" /> Tabaco</label>
                <label><input type="checkbox" name="adic_alcohol" value="1" /> Alcohol</label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* 6. Antecedentes alérgicos → tabla antecedentes_alergicos */}
        <fieldset>
          <legend>Antecedentes alérgicos</legend>
          <div className="grid-3">
            <div className="field">
              <label>Antibióticos</label>
              <div className="options">
                <label><input type="checkbox" name="antibioticos" value="1" /> Sí</label>
              </div>

              <label className="mt8">Analgésicos</label>
              <div className="options">
                <label><input type="checkbox" name="analgesicos" value="1" /> Sí</label>
              </div>
            </div>

            <div className="field">
              <label>Anestésicos</label>
              <div className="options">
                <label><input type="checkbox" name="anestesicos" value="1" /> Sí</label>
              </div>

              <label className="mt8">Alimentos</label>
              <div className="options">
                <label><input type="checkbox" name="alimentos" value="1" /> Sí</label>
              </div>
            </div>

            <div className="field">
              <label>Especifique</label>
              <input type="text" name="especificar" placeholder="Otra alergia / reacción" />
            </div>
          </div>
        </fieldset>

        {/* 7. Hospitalizaciones → tabla hospitalizaciones */}
        <fieldset>
          <legend>Hospitalizaciones</legend>
          <div className="grid-3">
            <div className="field">
              <label>¿Ha sido hospitalizado?</label>
              <div className="options">
                <label><input type="checkbox" name="ha_sido_hospitalizado" value="1" /> Sí</label>
              </div>
            </div>
            <div className="field">
              <label>Fecha</label>
              <input type="date" name="fecha_hosp" />
            </div>
            <div className="field">
              <label>Motivo</label>
              <input type="text" name="motivo_hosp" placeholder="—" />
            </div>
          </div>
        </fieldset>

        {/* 8. Padecimiento actual → tabla padecimiento_actual */}
        <fieldset>
          <legend>Padecimiento actual</legend>
          <textarea rows="3" name="padecimiento_descripcion" placeholder="Describir motivo principal de consulta y evolución."></textarea>
        </fieldset>

        {/* 9. Signos vitales → tabla signos_vitales */}
        <fieldset>
          <legend>Signos vitales</legend>
          <div className="vitals">
            <label>Peso (kg) <input type="number" step="0.1" name="peso_kg" /></label>
            <label>Talla (cm) <input type="number" step="0.1" name="talla_cm" /></label>
            <label>Frecuencia cardiaca (lpm) <input type="number" name="frecuencia_cardiaca_lpm" /></label>
            <label>Prensión arterial (mmHg) <input type="text" name="ta_mmHg" placeholder="120/80" /></label>
            <label>Frecuencia respiratoria (rpm) <input type="number" name="frecuencia_respiratoria_rpm" /></label>
            <label>Temperatura (°C) <input type="number" step="0.1" name="temperatura_c" /></label>
          </div>
        </fieldset>

        {/* 10. Exploración de cabeza y cuello → tabla exploracion_cabeza_cuello */}
        <fieldset>
          <legend>Exploración de cabeza y cuello</legend>
          <div className="grid-3">
            <div className="field">
              <label>Cabeza</label>
              <div className="options options-wrap">
                <label><input type="checkbox" name="cabeza_exostosis" value="1" /> Exostosis</label>
                <label><input type="checkbox" name="cabeza_endostosis" value="1" /> Endostosis</label>
              </div>
            </div>

            <div className="field">
              <label>Cráneo (tipo)</label>
              <select name="craneo_tipo" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="dolicocefálico">Dolicocéfalo</option>
                <option value="mesocefálico">Mesocéfalo</option>
                <option value="braquicefálico">Braquicéfalo</option>
              </select>
            </div>

            <div className="field">
              <label>Cara</label>
              <div className="options options-wrap">
                <label><input type="checkbox" name="cara_asimetria_transversal" value="1" /> Asimetría transversal</label>
                <label><input type="checkbox" name="cara_asimetria_longitudinal" value="1" /> Asimetría longitudinal</label>
              </div>
            </div>

            <div className="field">
              <label>Perfil</label>
              <select name="perfil" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="concavo">Cóncavo</option>
                <option value="convexo">Convexo</option>
                <option value="recto">Recto</option>
              </select>
            </div>

            <div className="field">
              <label>Piel</label>
              <select name="piel" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="normal">Normal</option>
                <option value="palida">Pálida</option>
                <option value="cianotica">Cianótica</option>
                <option value="enrojecida">Enrojecida</option>
              </select>
            </div>

            <div className="field">
              <label>Músculos</label>
              <select name="musculos" defaultValue="">
                <option value="" disabled>Selecciona…</option>
                <option value="hipotonicos">Hipotónicos</option>
                <option value="hipertonicos">Hipertónicos</option>
                <option value="espasticos">Espásticos</option>
              </select>
            </div>

            <div className="field">
              <label>Cuello — ¿Se palpa la cadena ganglionar?</label>
              <div className="options">
                <label><input type="checkbox" name="cuello_cadena_ganglionar_palpable" value="1" /> Sí</label>
              </div>
            </div>

            <div className="field full">
              <label>Otros</label>
              <input type="text" name="otros" placeholder="Observaciones adicionales…" />
            </div>
          </div>
        </fieldset>

        {/* 11. ATM → tabla exploracion_atm */}
        <fieldset>
          <legend>Exploración del aparato estomatognático — ATM</legend>
          <div className="grid-3">
            <div className="field">
              <label>Ruidos</label>
              <div className="options"><label><input type="checkbox" name="ruidos" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Lateralidad</label>
              <input type="text" name="lateralidad" placeholder="Izquierda / Derecha / Bilateral" />
            </div>
            <div className="field">
              <label>Apertura (mm)</label>
              <input type="number" name="apertura_mm" />
            </div>

            <div className="field">
              <label>Chasquidos</label>
              <div className="options"><label><input type="checkbox" name="chasquidos" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Crepitación</label>
              <div className="options"><label><input type="checkbox" name="crepitacion" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Dificultad para abrir la boca</label>
              <div className="options"><label><input type="checkbox" name="dificultad_abrir_boca" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Dolor a la abertura o mov. de lateralidad</label>
              <div className="options"><label><input type="checkbox" name="dolor_mov_lateralidad" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Fatiga o dolor muscular</label>
              <div className="options"><label><input type="checkbox" name="fatiga_dolor_muscular" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Disminución de la abertura</label>
              <div className="options"><label><input type="checkbox" name="disminucion_apertura" value="1" /> Sí</label></div>
            </div>
            <div className="field">
              <label>Desviación al abrir/cerrar</label>
              <div className="options"><label><input type="checkbox" name="desviacion_apertura_cierre" value="1" /> Sí</label></div>
            </div>
          </div>
        </fieldset>

        {/* 12. Cavidad oral → tabla cavidad_oral */}
        <fieldset>
          <legend>Cavidad oral</legend>
          <div className="stack stack-lines">
            <label>Labio <input type="text" name="labio_estado" /></label>
            <input type="text" className="mt4" name="labio_nota" placeholder="Nota (opcional)" />

            <label>Comisuras <input type="text" name="comisuras_estado" /></label>
            <input type="text" className="mt4" name="comisuras_nota" placeholder="Nota (opcional)" />

            <label>Carrillos <input type="text" name="carrillos_estado" /></label>
            <input type="text" className="mt4" name="carrillos_nota" placeholder="Nota (opcional)" />

            <label>Fondo de saco <input type="text" name="fondo_de_saco_estado" /></label>
            <input type="text" className="mt4" name="fondo_de_saco_nota" placeholder="Nota (opcional)" />

            <label>Frenillos <input type="text" name="frenillos_estado" /></label>
            <input type="text" className="mt4" name="frenillos_nota" placeholder="Nota (opcional)" />

            <label>Paladar <input type="text" name="paladar_estado" /></label>
            <input type="text" className="mt4" name="paladar_nota" placeholder="Nota (opcional)" />

            <label>Lengua <input type="text" name="lengua_estado" /></label>
            <input type="text" className="mt4" name="lengua_nota" placeholder="Nota (opcional)" />

            <label>Piso de la boca <input type="text" name="piso_boca_estado" /></label>
            <input type="text" className="mt4" name="piso_boca_nota" placeholder="Nota (opcional)" />

            <label>Dientes <input type="text" name="dientes_estado" /></label>
            <input type="text" className="mt4" name="dientes_nota" placeholder="Nota (opcional)" />

            <label>Encía <input type="text" name="encia_estado" /></label>
            <input type="text" className="mt4" name="encia_nota" placeholder="Nota (opcional)" />
          </div>
        </fieldset>

        {/* Acciones */}
        <div className="form-actions" action="">
          <Link to="/dashboard" className="btn ghost">Cancelar</Link>
          <button type="submit" className="btn primary">Guardar</button>
        </div>
      </form>
    </main>
  );
}
