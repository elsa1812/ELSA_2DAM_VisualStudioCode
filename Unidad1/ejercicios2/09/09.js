function convertir() {
    let cantidad = parseFloat(document.forms["formOrigen"].cantidad.value);

    let monedaOrigen = document.forms["formOrigen"].monedaOrigen.value;
    let monedaDestino = document.forms["formDestino"].monedaDestino.value;

    if (isNaN(cantidad) || cantidad < 0) {
        alert("Introduce una cantidad válida");
    }
    else {
        let resultado = 0;

        if (monedaOrigen === "EUR" && monedaDestino === "USD") {
            resultado = cantidad * 1.10;
            resultado = resultado.toFixed(2);
            alert(cantidad + "€ " + monedaOrigen + " = " + resultado + "$ " + monedaDestino);

        } else if (monedaOrigen === "USD" && monedaDestino === "EUR") {
            resultado = cantidad * 0.91;
            resultado = resultado.toFixed(2);
            alert(cantidad + "$ " + monedaOrigen + " = " + resultado + "€ " + monedaDestino);

        } else if (monedaOrigen === "EUR" && monedaDestino === "EUR") {
            resultado = cantidad;
            resultado = resultado.toFixed(2);
            alert(cantidad + "€ " + monedaOrigen + " = " + resultado + "€ " + monedaDestino);

        } else if (monedaOrigen === "USD" && monedaDestino === "USD") {
            resultado = cantidad;
            resultado = resultado.toFixed(2);
            alert(cantidad + "$ " + monedaOrigen + " = " + resultado + "$ " + monedaDestino);
        }
    }
}