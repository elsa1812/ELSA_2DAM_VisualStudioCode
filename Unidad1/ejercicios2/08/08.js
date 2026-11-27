function calcularIMC() {

    let nombre = document.forms["formulario1"].nombre.value;
    let edad = parseInt(document.forms["formulario1"].edad.value);
    let peso = parseFloat(document.forms["formulario2"].peso.value);
    let altura = parseFloat(document.forms["formulario2"].altura.value);

    if (nombre === "" || isNaN(edad) || isNaN(peso) || isNaN(altura)) {
        alert("Introduce bien los datos")
    }
    else {
        let calculoIMC = peso / (altura * altura);
        let valoracion = "";

        if (calculoIMC < 18.5) {
            valoracion= "Bajo peso";
        }
        else if ((18.5 <= calculoIMC) && (calculoIMC < 25)) {
            valoracion="Peso normal";
        }
        else if ((25 <= calculoIMC) && (calculoIMC < 30)) {
            valoracion="Sobrepeso";
        }
        else if (calculoIMC >= 30) {
            valoracion="Obesidad";
        }
        alert(nombre + ", tu IMC es " + calculoIMC.toFixed(2) + " (" + valoracion + ")");

    }
}