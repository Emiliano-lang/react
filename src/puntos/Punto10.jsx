import { useEffect, useState } from 'react';
import { ArticleTable, Card, CodeBlock, LessonSection, fetchFallbackArticles } from './shared';

export default function Punto10() {
  const [articulos, setArticulos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState('Cargando datos...');
  const [reintento, setReintento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      try {
        setCargando(true);
        setMensaje('Cargando datos...');

        const respuesta = await fetch('https://scratchya.com.ar/react/datos.php', {
          signal: controller.signal,
        });

        if (!respuesta.ok) {
          throw new Error(`HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setArticulos(datos);
        setMensaje('Datos recibidos desde el servidor.');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setArticulos(fetchFallbackArticles);
          setMensaje('No se pudo consultar el servidor. Se muestran datos de respaldo.');
        }
      } finally {
        setCargando(false);
      }
    }

    cargar();
    return () => controller.abort();
  }, [reintento]);

  return (
    <LessonSection
      id="punto-10"
      number="10"
      title="Fetch"
      summary="useEffect suele usarse para pedir datos al servidor y luego pintarlos en una tabla."
      chip="Red"
    >
      <div className="lesson-grid two-up">
        <Card>
          <h3>Tabla recuperada</h3>
          {cargando ? <p>Cargando...</p> : <ArticleTable articulos={articulos} showActions={false} />}
          <p className="footer-note">{mensaje}</p>
          <button className="button" type="button" onClick={() => setReintento((value) => value + 1)}>
            Recargar
          </button>
        </Card>
        <Card>
          <h3>URL utilizada</h3>
          <CodeBlock>{`https://scratchya.com.ar/react/datos.php`}</CodeBlock>
          <p className="muted">
            Si el servidor no responde, la pantalla sigue funcionando con datos de
            respaldo para no romper la experiencia.
          </p>
        </Card>
      </div>
    </LessonSection>
  );
}
