import { useEffect, useState } from 'react';
import { Card, CodeBlock, LessonSection } from './shared';

function TitleMirrorCard() {
  const [texto, setTexto] = useState('');

  useEffect(() => {
    document.title = texto ? `React Ya 9 | ${texto}` : 'React Ya 1 al 17';
  }, [texto]);

  useEffect(() => {
    return () => {
      document.title = 'React Ya 1 al 17';
    };
  }, []);

  return (
    <Card>
      <h3>Titulo de la pagina</h3>
      <div className="field">
        <label htmlFor="titulo-live">Escribe para cambiar el title</label>
        <input
          id="titulo-live"
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>
      <p className="mini-note">El navegador refleja el texto en la pestaña.</p>
      <div className="preview-box">
        <strong>{texto || 'React Ya 1 al 17'}</strong>
      </div>
    </Card>
  );
}

function PointerTracker() {
  const [posicion, setPosicion] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function fijarPosicion(e) {
      setPosicion({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener('mousemove', fijarPosicion);
    return () => {
      window.removeEventListener('mousemove', fijarPosicion);
    };
  }, []);

  return (
    <div className="preview-box">
      <p className="muted">Mueve el mouse sobre la pagina.</p>
      <h3 style={{ margin: '0.4rem 0 0' }}>
        {posicion.x} - {posicion.y}
      </h3>
    </div>
  );
}

function MouseTrackerCard() {
  const [visible, setVisible] = useState(true);

  return (
    <Card>
      <h3>Coordenada del mouse</h3>
      {visible ? <PointerTracker /> : <p>Se oculto la coordenada.</p>}
      <div className="toolbar" style={{ marginTop: '0.85rem' }}>
        <button className="button secondary" type="button" onClick={() => setVisible(false)}>
          Ocultar
        </button>
        <button className="button ghost" type="button" onClick={() => setVisible(true)}>
          Mostrar
        </button>
      </div>
    </Card>
  );
}

export default function Punto09() {
  return (
    <LessonSection
      id="punto-9"
      number="9"
      title="useEffect"
      summary="Los efectos sirven para sincronizar la componente con el mundo externo: titulo, eventos del DOM y peticiones."
      chip="Efectos"
    >
      <div className="lesson-grid two-up">
        <TitleMirrorCard />
        <MouseTrackerCard />
      </div>
      <CodeBlock>{`useEffect(() => {
  document.title = texto;
}, [texto]);`}</CodeBlock>
    </LessonSection>
  );
}
