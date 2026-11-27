function compararEdades() {
    let nombre1 = document.forms["formulario1"].nombre.value;
    let edad1 = parseInt(document.forms["formulario1"].edad.value);

    let nombre2 = document.forms["formulario2"].nombre2.value;
    let edad2 = parseInt(document.forms["formulario2"].edad2.value);

    if (edad1 > edad2) {
        alert("La persona mayor es: " + nombre1);
    } else if (edad2 > edad1) {
        alert("La persona mayor es: " + nombre2);
    } else {
        alert(nombre1 + " y " + nombre2 + " tienen la misma edad.");
    }
}