import { useState } from 'react';
import { Card, CodeBlock, LessonSection, jsLinks, randomDigit } from './shared';

export default function Punto03() {
  const [aleatorio, setAleatorio] = useState(() => randomDigit());
  const persona = { nombre: 'Juan', edad: 34 };

  return (
    <LessonSection
      id="punto-3"
      number="3"
      title="Formato JSX"
      summary="JSX mezcla Javascript y una sintaxis declarativa para describir la interfaz."
      chip="JSX"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Vista en vivo</h3>
          <p>Estamos en el siglo {21}</p>
          <p>
            {persona.nombre} tiene {persona.edad} anos
          </p>
          <p>Valor aleatorio: {aleatorio}</p>
          <div className="toolbar">
            <button className="button" type="button" onClick={() => setAleatorio(randomDigit())}>
              Cambiar aleatorio
            </button>
          </div>
          <div className="badge-row" style={{ marginTop: '0.85rem' }}>
            {jsLinks.map((link) => (
              <a key={link.label} className="badge" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </Card>
        <Card>
          <h3>Reglas importantes</h3>
          <ul className="bullet-list">
            <li>Las etiquetas deben cerrarse.</li>
            <li>Las expresiones van entre llaves.</li>
            <li>Las propiedades calculadas no usan comillas.</li>
            <li>Debe existir una sola raiz JSX.</li>
          </ul>
          <CodeBlock>{`<p>Estamos en el siglo {21}</p>
<a href={links[0]}>Google</a>
{retornarAleatorio()}`}</CodeBlock>
        </Card>
      </div>
    </LessonSection>
  );
}
