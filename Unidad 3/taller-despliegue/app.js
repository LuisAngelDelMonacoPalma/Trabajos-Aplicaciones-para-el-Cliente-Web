// --- 1. SELECCIÓN DE ELEMENTOS DEL DOM ---
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');
const contador = document.getElementById('contador');
const mensajeError = document.getElementById('mensaje-error');

// --- 2. ESTADO DE LA APLICACIÓN ---
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

// --- 3. FUNCIONES PRINCIPALES ---
function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function actualizarContador() {
  const pendientes = tareas.filter((tarea) => !tarea.completada).length;
  const texto = pendientes === 1 ? '1 tarea pendiente' : `${pendientes} tareas pendientes`;
  contador.textContent = texto;
}

function renderizarTareas() {
  listaTareas.innerHTML = '';

  tareas.forEach((tarea, indice) => {
    const li = document.createElement('li');
    li.className = `item-tarea ${tarea.completada ? 'completada' : ''}`;

    const texto = document.createElement('span');
    texto.textContent = tarea.texto;
    texto.title = 'Haz clic para marcar como completada';
    texto.addEventListener('click', () => alternarTarea(indice));

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'btn-eliminar';
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', () => eliminarTarea(indice));

    li.appendChild(texto);
    li.appendChild(botonEliminar);
    listaTareas.appendChild(li);
  });

  actualizarContador();
}

function agregarTarea(evento) {
  evento.preventDefault();

  const textoLimpio = inputTarea.value.trim();

  if (!textoLimpio) {
    mensajeError.classList.remove('oculto');
    return;
  }

  mensajeError.classList.add('oculto');
  tareas.push({ texto: textoLimpio, completada: false });
  inputTarea.value = '';

  guardarTareas();
  renderizarTareas();
}

function alternarTarea(indice) {
  tareas[indice].completada = !tareas[indice].completada;
  guardarTareas();
  renderizarTareas();
}

function eliminarTarea(indice) {
  tareas.splice(indice, 1);
  guardarTareas();
  renderizarTareas();
}

// --- 4. EVENTOS E INICIALIZACIÓN ---
formulario.addEventListener('submit', agregarTarea);
renderizarTareas();