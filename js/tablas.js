//Declaración de objetos
const id = document.getElementById("idInput");
const nombre = document.getElementById("nombreInput");
const escuela = document.getElementById("escuelaInput");
const tabla = document.getElementById("tabla");
const tbody = document.getElementById("TablaBody");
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
    const fila = document.createElement("tr");

    //Crear y agregar celdas
    const celdaId = document.createElement("td");
    celdaId.textContent = txtId;
    fila.appendChild(celdaId);

    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = txtNombre;
    fila.appendChild(celdaNombre);

    const celdaEscuela = document.createElement("td");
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

function listarAlumnos(){
    fetch("/js/Alumnos.json")
    .then(respuesta=>respuesta.json())
    .then(datos=>{

        let tabla = document.getElementById("tabla");
        // ciclo
        datos.forEach(alumno => {
            
             //Crear una nueva fila
    const fila = document.createElement("tr");

    //Crear y agregar celdas
    const celdaId = document.createElement("td");
    celdaId.textContent = alumno.id;
    fila.appendChild(celdaId);

    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = alumno.nombre;
    fila.appendChild(celdaNombre);

    const celdaEscuela = document.createElement("td");
    celdaEscuela.textContent = alumno.escuela;
    fila.appendChild(celdaEscuela);

    //Agregar la fila al cuerpo de la tabla
    tbody.appendChild(fila);

        }); // Termina el ciclo
    }) // Termina el fetch

    .catch(error =>console.log("Error " +console.error))
}

//Eventos
    btnAgregar.addEventListener('click',agregarFila);
    document.addEventListener('DOMContentLoaded',listarAlumnos);