import { Card, LessonSection, introBullets } from './shared';

export default function Punto01() {
  return (
    <LessonSection
      id="punto-1"
      number="1"
      title="Que es React"
      summary="Una libreria de Javascript para construir interfaces visuales con componentes reutilizables."
      chip="Base conceptual"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Ideas clave</h3>
          <ul className="bullet-list">
            {introBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3>Primeras herramientas</h3>
          <ul className="bullet-list">
            <li>Node.js</li>
            <li>create-react-app o Vite</li>
            <li>Editor como VS Code</li>
          </ul>
        </Card>
      </div>
    </LessonSection>
  );
}
