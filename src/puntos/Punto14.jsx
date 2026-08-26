import { useState } from 'react';
import { Card, LessonSection } from './shared';

export default function Punto14() {
  const [texto, setTexto] = useState('');

  return (
    <LessonSection
      id="punto-14"
      number="14"
      title="Textarea"
      summary="El textarea se controla con value y onChange igual que un input."
      chip="Texto largo"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Editor</h3>
          <div className="field">
            <label htmlFor="texto-largo">Escribe aqui</label>
            <textarea
              id="texto-largo"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              rows="8"
            />
          </div>
          <p className="footer-note">Caracteres escritos: {texto.length}</p>
        </Card>
        <Card>
          <h3>Vista previa</h3>
          <div className="preview-box">
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{texto || 'Escribe algo...'}</pre>
          </div>
        </Card>
      </div>
    </LessonSection>
  );
}
