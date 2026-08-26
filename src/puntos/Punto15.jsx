import { useState } from 'react';
import { Card, LessonSection, days } from './shared';

export default function Punto15() {
  const [dia, setDia] = useState('Lunes');
  const [dias, setDias] = useState(['Lunes', 'Miercoles']);

  function cambioDias(e) {
    const seleccionadas = Array.from(e.target.selectedOptions, (option) => option.value);
    setDias(seleccionadas);
  }

  return (
    <LessonSection
      id="punto-15"
      number="15"
      title="Select"
      summary="El select tambien se maneja como control controlado, tanto en seleccion unica como multiple."
      chip="Combo"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Seleccion unica</h3>
          <div className="field">
            <label htmlFor="dia">Dia de la semana</label>
            <select id="dia" value={dia} onChange={(e) => setDia(e.target.value)}>
              {days.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <p className="footer-note">Dia seleccionado: {dia}</p>
        </Card>
        <Card>
          <h3>Seleccion multiple</h3>
          <div className="field">
            <label htmlFor="dias">Dias elegidos</label>
            <select id="dias" multiple value={dias} onChange={cambioDias} size="7">
              {days.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="chip-list">
            {dias.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </LessonSection>
  );
}
