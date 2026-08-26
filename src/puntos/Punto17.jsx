import { useState } from 'react';
import { Card, LessonSection, createBoard, joinClass } from './shared';

export default function Punto17() {
  return (
    <LessonSection
      id="punto-17"
      number="17"
      title="Subir la aplicacion al hosting"
      summary="Antes de publicar, se compila el proyecto y se sube el resultado estatico al hosting."
      chip="Deploy"
    >
      <div className="lesson-grid two-up">
        <ChessboardCard />
        <Card>
          <h3>Checklist de publicacion</h3>
          <ul className="bullet-list">
            <li>Ajustar la base publica si se va a publicar en una subcarpeta.</li>
            <li>Ejecutar npm run build.</li>
            <li>Subir el contenido generado en build.</li>
          </ul>
          <pre className="code-block">
            <code>{`// vite.config.js
export default defineConfig({
  base: './',
  build: { outDir: 'build' }
});`}</code>
          </pre>
        </Card>
      </div>
    </LessonSection>
  );
}

function ChessboardCard() {
  const [board, setBoard] = useState(() => createBoard());
  const [dragOrigin, setDragOrigin] = useState(null);

  function movePiece(targetRow, targetCol) {
    if (!dragOrigin) {
      return;
    }

    setBoard((previous) => {
      const next = previous.map((row) => [...row]);
      const piece = next[dragOrigin.row][dragOrigin.col];
      next[targetRow][targetCol] = piece;
      if (dragOrigin.row !== targetRow || dragOrigin.col !== targetCol) {
        next[dragOrigin.row][dragOrigin.col] = '';
      }
      return next;
    });
    setDragOrigin(null);
  }

  function resetBoard() {
    setBoard(createBoard());
    setDragOrigin(null);
  }

  return (
    <Card>
      <h3>Tablero de ajedrez</h3>
      <p className="muted">
        Arrastra una pieza a otra casilla. La logica usa un estado 8x8 y actualiza una
        copia del tablero.
      </p>
      <div className="board">
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const isDark = (rowIndex + colIndex) % 2 === 1;
            const isDragging =
              dragOrigin &&
              dragOrigin.row === rowIndex &&
              dragOrigin.col === colIndex;

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={joinClass('square', isDark ? 'dark' : 'light', isDragging && 'is-dragging')}
                draggable={Boolean(piece)}
                onDragStart={(e) => {
                  if (piece) {
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', `${rowIndex},${colIndex}`);
                    setDragOrigin({ row: rowIndex, col: colIndex });
                  }
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  movePiece(rowIndex, colIndex);
                }}
                onDragEnd={() => setDragOrigin(null)}
                role="button"
                tabIndex={0}
                aria-label={`Casilla ${rowIndex + 1}-${colIndex + 1}`}
              >
                {piece}
              </div>
            );
          }),
        )}
      </div>
      <div className="toolbar" style={{ marginTop: '0.85rem' }}>
        <button className="button secondary" type="button" onClick={resetBoard}>
          Reiniciar tablero
        </button>
      </div>
    </Card>
  );
}
