import { Card, CodeBlock, LessonSection, startSteps } from './shared';

export default function Punto02() {
  return (
    <LessonSection
      id="punto-2"
      number="2"
      title="Creacion del primer proyecto"
      summary="La idea es generar la estructura inicial, abrir el servidor local y entender los archivos base."
      chip="Estructura"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Pasos</h3>
          <ul className="bullet-list">
            {startSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3>Archivos que importan</h3>
          <CodeBlock>{`public/index.html
src/index.js
src/App.js`}</CodeBlock>
        </Card>
      </div>
      <Card>
        <h3>Equivalencia moderna en este proyecto</h3>
        <p>
          En esta version usamos Vite, pero el flujo es el mismo: arrancar el proyecto,
          editar la componente principal y ver el cambio en el navegador sin recargar.
        </p>
      </Card>
    </LessonSection>
  );
}
