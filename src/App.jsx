import './styles.css';

function App() {
  function presion(e) {
    e.preventDefault();
    const texto = e.target.texto.value;
    window.alert(`Texto ingresado: ${texto}`);
  }

  return (
    <main className="page">
      <section className="panel">
        <p className="eyebrow">React Ya · Punto 4</p>
        <h1>Captura de eventos en un formulario</h1>
        <p className="description">
          Escribi un texto y presiona el boton para mostrar su contenido en un alert,
          siguiendo la idea del punto 4 del tutorial.
        </p>

        <form className="form" onSubmit={presion}>
          <label className="field" htmlFor="texto">
            <span>Texto</span>
            <input
              id="texto"
              type="text"
              name="texto"
              placeholder="Escribe aqui..."
              autoComplete="off"
            />
          </label>

          <button className="button" type="submit">
            Mostrar alert
          </button>
        </form>
      </section>
    </main>
  );
}

export default App;
