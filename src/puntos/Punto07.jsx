import { useState } from 'react';
import { Card, LessonSection, ResultList } from './shared';

export default function Punto07() {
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
      id="punto-7"
      number="7"
      title="Props"
      summary="Las propiedades permiten pasar datos de una componente a otra. Aqui el historial se entrega como prop."
      chip="Padre a hija"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Formulario</h3>
          <form onSubmit={sumar} className="select-grid">
            <div className="field">
              <label htmlFor="props-v1">Valor 1</label>
              <input id="props-v1" type="text" name="valor1" />
            </div>
            <div className="field">
              <label htmlFor="props-v2">Valor 2</label>
              <input id="props-v2" type="text" name="valor2" />
            </div>
            <button className="button" type="submit">
              Sumar
            </button>
          </form>
        </Card>
        <Card>
          <h3>ListadoResultados recibe props</h3>
          <ResultList resultados={operaciones} />
        </Card>
      </div>
    </LessonSection>
  );
}
