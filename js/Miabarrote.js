// Declaración de inputs
const pventa = document.getElementById("PrecioV")
const pcompra = document.getElementById("PrecioC")
const cant = document.getElementById("Cantidad")
const nombre = document.getElementById("Nombre")
const num = document.getElementById("Numero")
// Botones
const btngan = document.getElementById("btnGanancia")
const btnlimpiar = document.getElementById("btnLimpiar")
const btncal = document.getElementById("btnCalcular")
// Resultados
const totalc = document.getElementById("TotalC")
const totalv = document.getElementById("TotalV")
const Gana = document.getElementById("Ganancia")


// Funciones
// Función para calcular la ganancia
function CalcularGanancia(){
    const venta = parseFloat(pventa.value)
    const compra = parseFloat(pcompra.value)
    const cantidad = parseFloat(cant.value)

    const TotalC = compra * cantidad;
    const TotalV = venta * cantidad;
    const ganancia = TotalV - TotalC;

    totalc.value = TotalC;
    totalv.value = TotalV;
    Gana.value = ganancia;
}

// Función para limpiar los campos
function Limpiar(){
    pventa.value = "";
    pcompra.value = "";
    cant.value = "";
    num.value = "";
    nombre.value = "";
    totalc.value = "";
    totalv.value = "";
    Gana.value = "";
}

// Eventos
btngan.addEventListener("click",CalcularGanancia);
btncal.addEventListener("click",CalcularGanancia);
btnlimpiar.addEventListener("click",Limpiar)