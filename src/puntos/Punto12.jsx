import { useState } from 'react';
import { Card, LessonSection } from './shared';

export default function Punto12() {
  const [datos, setDatos] = useState({
    nombre: '',
    edad: '',
    estudios: false,
  });

  function procesar(e) {
    e.preventDefault();
    window.alert(`Dato cargado: ${datos.nombre} ${datos.edad} ${datos.estudios}`);
  }

  return (
    <LessonSection
      id="punto-12"
      number="12"
      title="Formularios controlados"
      summary="Cada control se enlaza a una variable de estado para mostrar y validar el valor en tiempo real."
      chip="Controlled"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Formulario de persona</h3>
          <form onSubmit={procesar} className="select-grid">
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                value={datos.nombre}
                onChange={(e) =>
                  setDatos((prev) => ({
                    ...prev,
                    nombre: e.target.value,
                  }))
                }
              />
            </div>
            <div className="field">
              <label htmlFor="edad">Edad</label>
              <input
                id="edad"
                type="number"
                value={datos.edad}
                onChange={(e) =>
                  setDatos((prev) => ({
                    ...prev,
                    edad: e.target.value,
                  }))
                }
              />
            </div>
            <label className="radio-option" htmlFor="estudios">
              <input
                id="estudios"
                type="checkbox"
                checked={datos.estudios}
                onChange={(e) =>
                  setDatos((prev) => ({
                    ...prev,
                    estudios: e.target.checked,
                  }))
                }
              />
              Tiene estudios
            </label>
            <button className="button" type="submit">
              Procesar
            </button>
          </form>
        </Card>
        <Card>
          <h3>Datos ingresados</h3>
          <div className="stats">
            <div className="stat">
              <span>Nombre</span>
              <strong>{datos.nombre || '-'}</strong>
            </div>
            <div className="stat">
              <span>Edad</span>
              <strong>{datos.edad || '-'}</strong>
            </div>
            <div className="stat">
              <span>Estudios</span>
              <strong>{datos.estudios ? 'con estudios' : 'sin estudios'}</strong>
            </div>
          </div>
        </Card>
      </div>
    </LessonSection>
  );
}
