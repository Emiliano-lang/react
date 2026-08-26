import { useState } from 'react';
import { ArticleTable, Card, CodeBlock, LessonSection, initialArticles } from './shared';

export default function Punto11() {
  const [articulos, setArticulos] = useState(initialArticles);

  function borrar(codigo) {
    setArticulos((prev) => prev.filter((articulo) => articulo.codigo !== codigo));
  }

  function restaurar() {
    setArticulos(initialArticles.map((articulo) => ({ ...articulo })));
  }

  return (
    <LessonSection
      id="punto-11"
      number="11"
      title="key en listas"
      summary="Cada fila necesita una key estable para que React pueda actualizar la lista de forma eficiente."
      chip="Listado"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Tabla con key</h3>
          <ArticleTable articulos={articulos} onDelete={borrar} />
          <div className="toolbar" style={{ marginTop: '0.85rem' }}>
            <button className="button ghost" type="button" onClick={restaurar}>
              Restaurar
            </button>
          </div>
        </Card>
        <Card>
          <h3>Por que importa</h3>
          <ul className="bullet-list">
            <li>Evita warnings del navegador.</li>
            <li>Ayuda a React a detectar cambios puntuales.</li>
            <li>La clave debe ser unica y estable.</li>
          </ul>
          <CodeBlock>{`<tr key={articulo.codigo}>...</tr>`}</CodeBlock>
        </Card>
      </div>
    </LessonSection>
  );
}
