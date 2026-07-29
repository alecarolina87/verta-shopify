/* ============================================================================
   VERTA · test de piel

   Web Component nativo, sin librerías. Shopify carga ya bastante JavaScript en
   una tienda; añadir un framework para tres preguntas penaliza la velocidad de
   carga, y la velocidad en móvil es de lo que más afecta a la conversión.

   El elemento llega al navegador con el atributo `hidden` puesto desde Liquid.
   Solo se quita cuando este archivo se ejecuta: si el JavaScript falla o está
   bloqueado, el visitante no ve un formulario que no responde.
   ============================================================================ */

class VertaTest extends HTMLElement {
  connectedCallback() {
    this.formulario = this.querySelector('.verta-test__form');
    this.panel = this.querySelector('.verta-test__resultados');
    this.resultados = Array.from(this.querySelectorAll('.verta-resultado'));

    if (!this.formulario || this.resultados.length === 0) return;

    // A partir de aquí sabemos que la sección funciona: ya se puede enseñar.
    this.hidden = false;

    this.formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      this.mostrarResultado();
    });

    this.querySelectorAll('.verta-resultado__repetir').forEach((boton) => {
      boton.addEventListener('click', () => this.reiniciar());
    });
  }

  /** Cuenta las claves elegidas y devuelve la más repetida. */
  claveGanadora() {
    const datos = new FormData(this.formulario);
    const conteo = new Map();

    for (const valor of datos.values()) {
      if (!valor) continue;
      conteo.set(valor, (conteo.get(valor) || 0) + 1);
    }

    let ganadora = '';
    let maximo = 0;

    for (const [clave, veces] of conteo) {
      if (veces > maximo) {
        maximo = veces;
        ganadora = clave;
      }
    }

    // Empate a una respuesta por clave: no hay señal clara, así que se
    // recomienda la opción de partida en vez de elegir por azar.
    const hayEmpate = maximo <= 1 && conteo.size > 1;
    if (hayEmpate || !ganadora) {
      return this.dataset.claveDefecto || '';
    }

    return ganadora;
  }

  mostrarResultado() {
    const clave = this.claveGanadora();

    let elegido = this.resultados.find((r) => r.dataset.clave === clave);
    if (!elegido) elegido = this.resultados[0];

    this.resultados.forEach((r) => {
      r.hidden = r !== elegido;
    });

    this.formulario.hidden = true;
    this.panel.classList.add('verta-test__resultados--visible');

    // Llevar el foco al resultado: sin esto, quien navega con teclado o lector
    // de pantalla se queda donde estaba y no se entera de que ha cambiado nada.
    this.panel.focus({ preventScroll: true });
    this.panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  reiniciar() {
    this.formulario.reset();
    this.formulario.hidden = false;
    this.panel.classList.remove('verta-test__resultados--visible');
    this.resultados.forEach((r) => {
      r.hidden = true;
    });

    const primera = this.formulario.querySelector('input[type="radio"]');
    if (primera) primera.focus();
  }
}

customElements.define('verta-test', VertaTest);
