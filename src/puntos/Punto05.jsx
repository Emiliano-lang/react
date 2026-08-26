import { useState } from 'react';
import { ArticleTable, Card, LessonSection, initialArticles, randomDigit } from './shared';

function RandomStateCard() {
  const [numero, setNumero] = useState(0);

  return (
    <Card>
      <h3>Numero aleatorio</h3>
      <div className="preview-box">
        <p className="muted">Un valor entre 0 y 9.</p>
        <h2 style={{ fontSize: '3rem', margin: '0.4rem 0 0.9rem' }}>{numero}</h2>
        <button className="button" type="button" onClick={() => setNumero(randomDigit())}>
          Generar
        </button>
      </div>
    </Card>
  );
}

function RandomListCard() {
  const [numeros, setNumeros] = useState([0, 0, 0, 0, 0]);

  function generarAleatorios() {
    setNumeros(Array.from({ length: 5 }, randomDigit));
  }

  return (
    <Card>
      <h3>Cinco numeros</h3>
      <ul className="list">
        {numeros.map((numero, index) => (
          <li key={`${numero}-${index}`}>{numero}</li>
        ))}
      </ul>
      <div className="toolbar" style={{ marginTop: '0.85rem' }}>
        <button className="button" type="button" onClick={generarAleatorios}>
          Generar 5
        </button>
      </div>
    </Card>
  );
}

function ArticleStateCard() {
  const [articulos, setArticulos] = useState(initialArticles);

  function eliminarUltimaFila() {
    setArticulos((prev) => prev.slice(0, -1));
  }

  function borrar(codigo) {
    setArticulos((prev) => prev.filter((articulo) => articulo.codigo !== codigo));
  }

  function restaurar() {
    setArticulos(initialArticles.map((articulo) => ({ ...articulo })));
  }

  return (
    <Card>
      <h3>Tabla de articulos</h3>
      <ArticleTable articulos={articulos} onDelete={borrar} />
      <div className="toolbar" style={{ marginTop: '0.85rem' }}>
        <button className="button secondary" type="button" onClick={eliminarUltimaFila}>
          Borrar ultima fila
        </button>
        <button className="button ghost" type="button" onClick={restaurar}>
          Restaurar
        </button>
      </div>
    </Card>
  );
}

export default function Punto05() {
  return (
    <LessonSection
      id="punto-5"
      number="5"
      title="useState"
      summary="El estado permite guardar datos que cambian y actualizar solo la parte visual necesaria."
      chip="Estado"
    >
      <div className="lesson-grid three-up">
        <RandomStateCard />
        <RandomListCard />
        <ArticleStateCard />
      </div>
    </LessonSection>
  );
}
