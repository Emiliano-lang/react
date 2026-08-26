import { useState } from 'react';
import { Card, CodeBlock, LessonSection } from './shared';

export default function Punto04() {
  const [ultimoResultado, setUltimoResultado] = useState(null);

  function presion(e) {
    e.preventDefault();
    const v1 = Number.parseInt(e.target.valor1.value, 10);
    const v2 = Number.parseInt(e.target.valor2.value, 10);
    const suma = v1 + v2;
    setUltimoResultado(suma);
    window.alert(`La suma es: ${suma}`);
  }

  return (
    <LessonSection
      id="punto-4"
      number="4"
      title="Captura de eventos"
      summary="onSubmit, onClick y otros eventos se enlazan con funciones que reciben el evento."
      chip="Eventos"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Formulario de suma</h3>
          <form onSubmit={presion} className="select-grid">
            <div className="field">
              <label htmlFor="evento-v1">Primer valor</label>
              <input id="evento-v1" type="number" name="valor1" />
            </div>
            <div className="field">
              <label htmlFor="evento-v2">Segundo valor</label>
              <input id="evento-v2" type="number" name="valor2" />
            </div>
            <button className="button" type="submit">
              Sumar
            </button>
          </form>
        </Card>
        <Card>
          <h3>Resultado reciente</h3>
          <p className="muted">La funcion lee los valores desde el evento y evita el submit normal.</p>
          <div className="preview-box">
            <p className="eyebrow" style={{ display: 'inline-flex' }}>
              onSubmit + preventDefault
            </p>
            <h3 style={{ marginTop: '0.8rem' }}>
              {ultimoResultado === null ? 'Esperando una suma' : `Ultima suma: ${ultimoResultado}`}
            </h3>
          </div>
        </Card>
      </div>
      <CodeBlock>{`function presion(e) {
  e.preventDefault();
  const v1 = parseInt(e.target.valor1.value, 10);
  const v2 = parseInt(e.target.valor2.value, 10);
  alert('La suma es: ' + (v1 + v2));
}`}</CodeBlock>
    </LessonSection>
  );
}
