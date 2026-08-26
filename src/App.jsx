import Punto01 from './puntos/Punto01';
import Punto02 from './puntos/Punto02';
import Punto03 from './puntos/Punto03';
import Punto04 from './puntos/Punto04';
import Punto05 from './puntos/Punto05';
import Punto06 from './puntos/Punto06';
import Punto07 from './puntos/Punto07';
import Punto08 from './puntos/Punto08';
import Punto09 from './puntos/Punto09';
import Punto10 from './puntos/Punto10';
import Punto11 from './puntos/Punto11';
import Punto12 from './puntos/Punto12';
import Punto13 from './puntos/Punto13';
import Punto14 from './puntos/Punto14';
import Punto15 from './puntos/Punto15';
import Punto16 from './puntos/Punto16';
import Punto17 from './puntos/Punto17';

const pointLinks = Array.from({ length: 17 }, (_, index) => ({
  id: `punto-${index + 1}`,
  label: String(index + 1),
}));

function App() {
  return (
    <div className="app">
      <header className="hero">
        <div>
          <span className="eyebrow">React Ya 1 al 17</span>
          <h1>Una guia interactiva, separada punto por punto.</h1>
          <p>
            Cada concepto vive en su propio archivo dentro de <code>src/puntos</code>.
            Asi queda mas limpio para estudiar, corregir y entregar cada tema por
            separado sin mezclar todo en una sola componente enorme.
          </p>
          <div className="badge-row">
            <span className="badge">React</span>
            <span className="badge">Vite</span>
            <span className="badge">useState</span>
            <span className="badge">useEffect</span>
            <span className="badge">Drag and Drop</span>
          </div>
        </div>
        <div className="hero-grid">
          <div className="hero-card">
            <h3>Como correrlo</h3>
            <p className="muted">Instala dependencias y levanta el servidor de desarrollo.</p>
            <pre className="code-block">
              <code>{`npm install
npm run dev`}</code>
            </pre>
          </div>
          <div className="hero-card">
            <h3>Salida de produccion</h3>
            <p className="muted">
              El build se genera en la carpeta <code>build</code> para publicar el sitio.
            </p>
            <pre className="code-block">
              <code>{`npm run build
// subir el contenido de build`}</code>
            </pre>
          </div>
        </div>
      </header>

      <nav className="toc" aria-label="Indice de puntos">
        <p className="toc-title">Indice rapido</p>
        <div className="pill-row">
          {pointLinks.map((point) => (
            <a key={point.id} className="pill" href={`#${point.id}`}>
              {point.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="stack">
        <Punto01 />
        <Punto02 />
        <Punto03 />
        <Punto04 />
        <Punto05 />
        <Punto06 />
        <Punto07 />
        <Punto08 />
        <Punto09 />
        <Punto10 />
        <Punto11 />
        <Punto12 />
        <Punto13 />
        <Punto14 />
        <Punto15 />
        <Punto16 />
        <Punto17 />
      </main>
    </div>
  );
}

export default App;
