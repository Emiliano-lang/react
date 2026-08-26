import { useState } from 'react';
import { Card, LessonSection, studyLevels } from './shared';

export default function Punto16() {
  const [estudios, setEstudios] = useState('primario');

  return (
    <LessonSection
      id="punto-16"
      number="16"
      title="Controles radio"
      summary="Los radios se agrupan y solo uno puede quedar activo a la vez."
      chip="Radio"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Nivel de estudios</h3>
          <div className="radio-group">
            {studyLevels.map((item) => (
              <label key={item} className="radio-option">
                <input
                  type="radio"
                  name="estudios"
                  value={item}
                  checked={estudios === item}
                  onChange={(e) => setEstudios(e.target.value)}
                />
                {item}
              </label>
            ))}
          </div>
        </Card>
        <Card>
          <h3>Seleccion actual</h3>
          <div className="preview-box">
            <p className="muted">Estudio seleccionado</p>
            <h3 style={{ margin: '0.4rem 0 0' }}>{estudios}</h3>
          </div>
        </Card>
      </div>
    </LessonSection>
  );
}
