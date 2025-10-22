// --- MODELO (Los datos) ---

// Nuestra "base de datos" en memoria.
// Es un array de objetos.
let tareas = [];
let idActual = 1; // Para generar IDs únicos

// --- VISTA (Interactuar con el DOM) ---

// Referencias a los elementos del DOM que usaremos
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

/**
 * (READ)
 * Esta es la función principal que renderiza (dibuja) la lista de tareas en el HTML.
 * Siempre borra la lista actual y la vuelve a crear desde el array 'tareas'.
 */
function renderizarTareas() {
    // 1. Limpiar la lista actual en el HTML
    taskList.innerHTML = '';

    // 2. Si no hay tareas, mostrar un mensaje
    if (tareas.length === 0) {
        taskList.innerHTML = '<li class="no-tasks">🎉 ¡No hay tareas pendientes! 🎉</li>';
        return;
    }

    // 3. Recorrer el array 'tareas' y crear un <li> por cada una
    tareas.forEach(tarea => {
        // Creamos el <li> (el item de la lista)
        const li = document.createElement('li');
        li.classList.add('task-item');
        li.dataset.id = tarea.id; // Guardamos el ID en el elemento

        // (UPDATE) Si la tarea está completada, añadimos la clase 'completed'
        if (tarea.completada) {
            li.classList.add('completed');
        }

        // Creamos el <span> para el texto de la tarea
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;

        // Creamos el <div> para los botones
        const divBotones = document.createElement('div');
        divBotones.classList.add('buttons');

        // --- Botones de Acción ---

        // (UPDATE) Botón de Completar / Deshacer
        const btnCompletar = document.createElement('button');
        btnCompletar.classList.add('btn-complete');
        btnCompletar.textContent = tarea.completada ? '↩️' : '✅'; // Cambia el ícono
        btnCompletar.onclick = () => toggleCompletarTarea(tarea.id);

        // (UPDATE) Botón de Editar
        const btnEditar = document.createElement('button');
        btnEditar.classList.add('btn-edit');
        btnEditar.textContent = '✏️';
        btnEditar.onclick = () => editarTarea(tarea.id);

        // (DELETE) Botón de Eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.classList.add('btn-delete');
        btnEliminar.textContent = '🗑️';
        btnEliminar.onclick = () => eliminarTarea(tarea.id);

        // 4. Armar el <li>
        divBotones.appendChild(btnCompletar);
        divBotones.appendChild(btnEditar);
        divBotones.appendChild(btnEliminar);
        
        li.appendChild(spanTexto);
        li.appendChild(divBotones);

        // 5. Añadir el <li> a la lista <ul> en el HTML
        taskList.appendChild(li);
    });
}

// --- CONTROLADORES (Lógica de la aplicación) ---

/**
 * (CREATE)
 * Añade una nueva tarea al array 'tareas'.
 */
function crearTarea(texto) {
    // Creamos el nuevo objeto tarea
    const nuevaTarea = {
        id: idActual++,
        texto: texto,
        completada: false
    };

    // Añadimos la tarea al inicio del array (con unshift)
    tareas.unshift(nuevaTarea);

    // Volvemos a dibujar todas las tareas
    renderizarTareas();
}

/**
 * (DELETE)
 * Elimina una tarea del array 'tareas' usando su ID.
 */
function eliminarTarea(id) {
    // Filtramos el array, creando uno nuevo SÓLO con las tareas
    // que NO tengan el ID que queremos borrar.
    tareas = tareas.filter(tarea => tarea.id !== id);
    
    // Volvemos a dibujar
    renderizarTareas();
}

/**
 * (UPDATE - Toggle)
 * Cambia el estado 'completada' (true/false) de una tarea.
 */
function toggleCompletarTarea(id) {
    // Buscamos la tarea por su ID
    const tarea = tareas.find(t => t.id === id);

    if (tarea) {
        // Invertimos el valor booleano
        tarea.completada = !tarea.completada;
    }

    // Volvemos a dibujar
    renderizarTareas();
}

/**
 * (UPDATE - Edit Text)
 * Edita el texto de una tarea.
 */
function editarTarea(id) {
    // Buscamos la tarea
    const tarea = tareas.find(t => t.id === id);

    // Pedimos al usuario el nuevo texto usando un 'prompt'
    const nuevoTexto = prompt("Edita la tarea:", tarea.texto);

    // Si el usuario no canceló y el texto no está vacío
    if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
        tarea.texto = nuevoTexto.trim();
    }

    // Volvemos a dibujar
    renderizarTareas();
}


// --- Event Listeners (Escuchadores de eventos) ---

// (CREATE)
// Escuchamos el evento 'submit' del formulario
taskForm.addEventListener('submit', (evento) => {
    // Prevenimos que la página se recargue (comportamiento por defecto del form)
    evento.preventDefault(); 

    // Obtenemos el texto del input y quitamos espacios en blanco
    const textoTarea = taskInput.value.trim();

    // Si hay texto, creamos la tarea
    if (textoTarea !== "") {
        crearTarea(textoTarea);
        // Limpiamos el input
        taskInput.value = "";
    }
});

// --- INICIALIZACIÓN ---
// Llamamos a renderizarTareas() una vez al cargar la página
// para que muestre el mensaje de "No hay tareas".
document.addEventListener('DOMContentLoaded', renderizarTareas);