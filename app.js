// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// creacion de array para almacenar lista de amigos
const amigos = [];

// funcion para agregar amigo a la lista  
function agregarAmigo () {
    const nombreAmigo = document.getElementById("amigo").value;
    // si la caja de texto esta vacia, aparece alerta
    if(nombreAmigo == ""){
        alert("Por favor, inserte un nombre.");
    }else{
        //sino, se agrega el nombre a la lista de amigos y la caja de texto se limpia
        amigos.push(nombreAmigo);
        limpiarCaja();
        actualizarLista();
        console.log(amigos);
    }

}
document.getElementById("amigo").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        agregarAmigo();
    }
});
//funcion para limpiar la caja de texto
function limpiarCaja() {
    document.getElementById("amigo").value = "";
}
//funcion para actualizar y mostrar lista de amigos
function actualizarLista() {
    const listaDeAmigos = document.getElementById("listaAmigos");
    listaDeAmigos.innerHTML = ""; 
    amigos.forEach((nombreAmigo) => {
        const li = document.createElement("li");
        li.textContent = nombreAmigo;
        listaDeAmigos.appendChild(li);
    });
}
//funcion para sortear amigo
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Por favor, ingrese al menos dos nombres para iniciar el sorteo.");
        return;
    }
    const nombreAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[nombreAleatorio];
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li><strong>Amigo sorteado es:</strong> ${amigoSorteado}</li>`;
}
