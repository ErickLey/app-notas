const formNota = document.getElementById("form-nota");
const inputTitulo = document.getElementById("titulo-nota");
const selectCategoria = document.getElementById("categoria-nota");
const inputContenido = document.getElementById("contenido-nota");
const btnAgregar = document.getElementById("btn-agregar");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaNotas = document.getElementById("lista-notas");
const estado = document.getElementById("estado");

let notas = JSON.parse(localStorage.getItem("notas_ux")) || [
  {
    id: 1,
    titulo: "Diseño Avanzado",
    categoria: "Estudio",
    contenido: "Verificar contraste 4.5:1, foco visible y navegación con Tab."
  }
];

let idConfirmando = null;
let notaEliminada = null;

function guardarYActualizar() {
  localStorage.setItem("notas_ux", JSON.stringify(notas));
  renderizarNotas();
}

function validarFormulario() {
  const esValido =
    inputTitulo.value.trim() !== "" && inputContenido.value.trim() !== "";
  btnAgregar.disabled = !esValido;
}

function mostrarMensaje(texto, tipo, permitirDeshacer = false) {
  estado.className = `mensaje ${tipo}`;
  estado.innerHTML = "";

  const span = document.createElement("span");
  span.textContent = texto;
  estado.appendChild(span);

  if (permitirDeshacer && notaEliminada) {
    const btnDeshacer = document.createElement("button");
    btnDeshacer.type = "button";
    btnDeshacer.className = "btn btn-secundario";
    btnDeshacer.textContent = "Deshacer";
    btnDeshacer.addEventListener("click", () => {
      notas.unshift(notaEliminada);
      notaEliminada = null;
      guardarYActualizar();
      mostrarMensaje("✓ Nota restaurada correctamente.", "exito");
    });
    estado.appendChild(btnDeshacer);
  }
}

function renderizarNotas() {
  const filtro = filtroCategoria.value;
  const filtradas =
    filtro === "Todas"
      ? notas
      : notas.filter((nota) => nota.categoria === filtro);

  listaNotas.innerHTML = "";

  if (filtradas.length === 0) {
    const li = document.createElement("li");
    li.className = "nota-vacia";
    li.textContent = "No hay notas en esta categoría.";
    listaNotas.appendChild(li);
    return;
  }

  filtradas.forEach((nota) => {
    const li = document.createElement("li");
    li.className = "nota-item";

    const cabecera = document.createElement("div");
    cabecera.className = "nota-cabecera";

    const tituloEl = document.createElement("strong");
    tituloEl.textContent = nota.titulo;

    const etiquetaEl = document.createElement("span");
    etiquetaEl.className = "etiqueta";
    etiquetaEl.textContent = nota.categoria;

    cabecera.appendChild(tituloEl);
    cabecera.appendChild(etiquetaEl);

    const contenidoEl = document.createElement("p");
    contenidoEl.textContent = nota.contenido;

    const acciones = document.createElement("div");
    acciones.className = "nota-acciones";

    if (idConfirmando === nota.id) {
      const aviso = document.createElement("span");
      aviso.className = "texto-confirmar";
      aviso.textContent = "¿Eliminar esta nota?";

      const btnConfirmar = document.createElement("button");
      btnConfirmar.type = "button";
      btnConfirmar.className = "btn btn-peligro";
      btnConfirmar.textContent = "Confirmar";
      btnConfirmar.addEventListener("click", () => {
        notaEliminada = nota;
        notas = notas.filter((n) => n.id !== nota.id);
        idConfirmando = null;
        guardarYActualizar();
        mostrarMensaje("Nota eliminada.", "info", true);
      });

      const btnCancelar = document.createElement("button");
      btnCancelar.type = "button";
      btnCancelar.className = "btn btn-secundario";
      btnCancelar.textContent = "Cancelar";
      btnCancelar.addEventListener("click", () => {
        idConfirmando = null;
        renderizarNotas();
        mostrarMensaje("Eliminación cancelada.", "info");
      });

      acciones.appendChild(aviso);
      acciones.appendChild(btnConfirmar);
      acciones.appendChild(btnCancelar);
    } else {
      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn btn-peligro";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => {
        idConfirmando = nota.id;
        renderizarNotas();
      });
      acciones.appendChild(btnEliminar);
    }

    li.appendChild(cabecera);
    li.appendChild(contenidoEl);
    li.appendChild(acciones);
    listaNotas.appendChild(li);
  });
}

inputTitulo.addEventListener("input", validarFormulario);
inputContenido.addEventListener("input", validarFormulario);
filtroCategoria.addEventListener("change", renderizarNotas);

formNota.addEventListener("submit", (e) => {
  e.preventDefault();
  if (inputTitulo.value.trim() === "" || inputContenido.value.trim() === "") {
    return;
  }

  notas.unshift({
    id: Date.now(),
    titulo: inputTitulo.value.trim(),
    categoria: selectCategoria.value,
    contenido: inputContenido.value.trim()
  });

  formNota.reset();
  validarFormulario();
  guardarYActualizar();
  mostrarMensaje("✓ Nota agregada correctamente.", "exito");
});

renderizarNotas();