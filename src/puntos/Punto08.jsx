import { useState } from 'react';
import { Card, FormularioNumeros, LessonSection, ResultList } from './shared';

export default function Punto08() {
  const [operaciones, setOperaciones] = useState([]);

  function sumar(e) {
    e.preventDefault();
    const v1 = Number.parseInt(e.target.valor1.value, 10);
    const v2 = Number.parseInt(e.target.valor2.value, 10);
    const nuevo = {
      valor1: v1,
      valor2: v2,
      resultado: v1 + v2,
    };
    setOperaciones((prev) => [nuevo, ...prev]);
    e.target.reset();
  }

  return (
    <LessonSection
      id="punto-8"
      number="8"
      title="Eventos generados por una componente"
      summary="El formulario vive en una componente hija y avisa al padre mediante una funcion recibida por props."
      chip="Evento hijo"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>FormularioNumeros</h3>
          <FormularioNumeros onSumar={sumar} />
        </Card>
        <Card>
          <h3>Historial de sumas</h3>
          <ResultList resultados={operaciones} />
        </Card>
      </div>
    </LessonSection>
  );
}
