//Declaración de objetos
const id = document.getElementById("idInput");
const nombre = document.getElementById("nombreInput");
const escuela = document.getElementById("escuelaInput");
const tabla = document.getElementById("tabla");
const tbody = document.getElementById("tablaBody");
const btnAgregar = document.getElementById("btnAgregar");

//Función 
function agregarFila(){
    let txtId = id.value.trim();
    let txtNombre = nombre.value.trim();
    let txtEscuela = escuela.value.trim();

    //Validación
    if (!txtId || !txtNombre || !txtEscuela){
        alert("Por favor, complete todos los campos");
        return;
    }

    //Crear una nueva fila
    const fila = document.getElementById("tr");

    //Crear y agregar celdas
    const celdaId = document.getElementById("td");
    celdaId.textContent = txtId;
    fila.appendChild(celdaId);

    const celdaNombre = document.getElementById("td");
    celdaNombre.textContent = txtNombre;
    fila.appendChild(celdaNombre);

    const celdaEscuela = document.getElementById("td");
    celdaEscuela.textContent = txtEscuela;
    fila.appendChild(celdaEscuela);

    //Agregar la fila al cuerpo de la tabla
    tbody.appendChild(fila);
    tabla.appendChild(tbody);

    //Limpiar campos
    document.getElementById("idInput").value = '';
    document.getElementById("nombreInput").value = '';
    document.getElementById("escuelaInput").value = '';
}

//Eventos
    btnAgregar.addEventListener('click',agregarFila);