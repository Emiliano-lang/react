import { useState } from 'react';
import { Card, Dado, LessonSection, randomDie } from './shared';

export default function Punto06() {
  const [valores, setValores] = useState(() => [randomDie(), randomDie(), randomDie()]);

  function tirar() {
    setValores([randomDie(), randomDie(), randomDie()]);
  }

  return (
    <LessonSection
      id="punto-6"
      number="6"
      title="Componentes"
      summary="Separamos la interfaz en piezas reutilizables. Aqui aparece una componente Dado que recibe un valor."
      chip="Componente hija"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Los tres dados</h3>
          <div className="dice-grid">
            {valores.map((valor, index) => (
              <Dado key={`${valor}-${index}`} valor={valor} />
            ))}
          </div>
          <div className="toolbar" style={{ marginTop: '0.85rem' }}>
            <button className="button" type="button" onClick={tirar}>
              Tirar de nuevo
            </button>
          </div>
        </Card>
        <Card>
          <h3>Que aporta la componente</h3>
          <ul className="bullet-list">
            <li>Encapsula la vista del dado.</li>
            <li>Recibe la propiedad valor desde App.</li>
            <li>Se puede reutilizar tantas veces como haga falta.</li>
          </ul>
          <pre className="code-block">
            <code>{`function Dado(props) {
  return <div className="dado">{props.valor}</div>;
}`}</code>
          </pre>
        </Card>
      </div>
    </LessonSection>
  );
}
