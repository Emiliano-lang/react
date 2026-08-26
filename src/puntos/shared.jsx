export const introBullets = [
  'React es una libreria de Javascript para interfaces visuales.',
  'El enfoque esta en componentes reutilizables y SPA.',
  'Para empezar, la guia clasica usa Node.js y un creador de proyecto.',
];

export const startSteps = [
  'Instalar Node.js.',
  'Crear el proyecto con create-react-app o con una base moderna equivalente.',
  'Arrancar con npm start en CRA o npm run dev en Vite.',
];

export const jsLinks = [
  { label: 'Google', href: 'https://www.google.com' },
  { label: 'Bing', href: 'https://www.bing.com' },
  { label: 'Yahoo', href: 'https://www.yahoo.com' },
];

export const initialArticles = [
  { codigo: 1, descripcion: 'papas', precio: 12.52 },
  { codigo: 2, descripcion: 'naranjas', precio: 21 },
  { codigo: 3, descripcion: 'peras', precio: 18.2 },
];

export const fetchFallbackArticles = [
  { codigo: 1, descripcion: 'papas', precio: 12.33 },
  { codigo: 2, descripcion: 'manzanas', precio: 54 },
  { codigo: 3, descripcion: 'bananas', precio: 18.9 },
];

export const days = [
  'Lunes',
  'Martes',
  'Miercoles',
  'Jueves',
  'Viernes',
  'Sabado',
  'Domingo',
];

export const studyLevels = ['primario', 'secundario', 'universitario'];

export const boardStart = [
  ['\u265C', '\u265E', '\u265D', '\u265B', '\u265A', '\u265D', '\u265E', '\u265C'],
  ['\u265F', '\u265F', '\u265F', '\u265F', '\u265F', '\u265F', '\u265F', '\u265F'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['\u2659', '\u2659', '\u2659', '\u2659', '\u2659', '\u2659', '\u2659', '\u2659'],
  ['\u2656', '\u2658', '\u2657', '\u2655', '\u2654', '\u2657', '\u2658', '\u2656'],
];

export function joinClass(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function randomDigit() {
  return Math.trunc(Math.random() * 10);
}

export function randomDie() {
  return Math.trunc(Math.random() * 6) + 1;
}

export function createBoard() {
  return boardStart.map((row) => [...row]);
}

export function Card({ className = '', children }) {
  return <div className={joinClass('card', className)}>{children}</div>;
}

export function CodeBlock({ children }) {
  return (
    <pre className="code-block">
      <code>{children}</code>
    </pre>
  );
}

export function LessonSection({ id, number, title, summary, chip, children }) {
  return (
    <section id={id} className="lesson-card">
      <div className="lesson-head">
        <div>
          <p className="kicker">Punto {number}</p>
          <h2>{title}</h2>
          <p className="summary">{summary}</p>
        </div>
        {chip ? <span className="chip">{chip}</span> : null}
      </div>
      <div className="lesson-content">{children}</div>
    </section>
  );
}

export function Dado({ valor }) {
  return <div className="die">{valor}</div>;
}

export function ResultList({ resultados }) {
  return (
    <ul className="result-list">
      {resultados.map((elemento, index) => (
        <li key={`${elemento.valor1}-${elemento.valor2}-${index}`}>
          La suma de {elemento.valor1} y {elemento.valor2} es {elemento.resultado}
        </li>
      ))}
    </ul>
  );
}

export function FormularioNumeros({ onSumar }) {
  return (
    <form onSubmit={onSumar} className="select-grid">
      <div className="field">
        <label htmlFor="valor1">Ingrese primer valor</label>
        <input id="valor1" type="number" name="valor1" />
      </div>
      <div className="field">
        <label htmlFor="valor2">Ingrese segundo valor</label>
        <input id="valor2" type="number" name="valor2" />
      </div>
      <button className="button" type="submit">
        Sumar
      </button>
    </form>
  );
}

export function ArticleTable({ articulos, onDelete, showActions = true }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Codigo</th>
            <th>Descripcion</th>
            <th>Precio</th>
            {showActions ? <th>Accion</th> : null}
          </tr>
        </thead>
        <tbody>
          {articulos.map((articulo) => (
            <tr key={articulo.codigo}>
              <td>{articulo.codigo}</td>
              <td>{articulo.descripcion}</td>
              <td>{articulo.precio}</td>
              {showActions ? (
                <td>
                  <button
                    className="button small ghost"
                    type="button"
                    onClick={() => onDelete?.(articulo.codigo)}
                  >
                    Borrar
                  </button>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
