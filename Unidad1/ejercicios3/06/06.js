event.preventDefault();

let nombres = [];
let edades = [];

document.getElementById("formulario1").addEventListener("submit", function (event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let edadTexto = document.getElementById("edad").value.trim();
    let edad = Number(edadTexto);

    if (nombre === "" || edadTexto === "" || isNaN(edad) || edad <= 0) {
        alert("Por favor, introduce un nombre válido y una edad numérica mayor que 0.");
        return;
    }
    else {
        nombres.push(nombre);
        edades.push(edad);


        let listaUsuarios = document.getElementById("listaUsuarios");
        listaUsuarios.innerHTML = "";
        for (let i = 0; i < nombres.length; i++) {
            lista.innerHTML += "<li>" + nombres[i] + " (" + edades[i] + " años)</li>";
        }

        document.getElementById("formulario1").reset();
    }
});