import { useState } from 'react';
import { Card, LessonSection } from './shared';

export default function Punto13() {
  const [numero, setNumero] = useState('');

  function cambioNumero(event) {
    const entrada = event.target.value;
    let cant = 0;

    for (let index = 0; index < entrada.length; index += 1) {
      if (entrada[index] === '0' || entrada[index] === '1') {
        cant += 1;
      }
    }

    if (cant === entrada.length) {
      setNumero(entrada);
    }
  }

  return (
    <LessonSection
      id="punto-13"
      number="13"
      title="Validacion inmediata"
      summary="Si el dato es incorrecto, no se actualiza el estado y el formulario lo rechaza al instante."
      chip="Validacion"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Solo binarios</h3>
          <div className="field">
            <label htmlFor="binario">Ingrese un numero binario</label>
            <input
              id="binario"
              className="binary"
              type="text"
              value={numero}
              onChange={cambioNumero}
              placeholder="101010"
            />
          </div>
          <p className="footer-note">Los caracteres distintos de 0 y 1 se ignoran.</p>
        </Card>
        <Card>
          <h3>Estado actual</h3>
          <div className="preview-box">
            <p className="muted">Valor guardado</p>
            <h3 className="binary" style={{ margin: '0.25rem 0 0.75rem' }}>
              {numero || '(vacio)'}
            </h3>
            <p className="muted">Cantidad de digitos: {numero.length}</p>
          </div>
        </Card>
      </div>
    </LessonSection>
  );
}
