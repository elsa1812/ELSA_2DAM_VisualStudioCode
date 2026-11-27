function contarCaracteres() {
    let texto = document.forms["formTexto"].texto.value;

    if (texto === "") {
        alert("Introduce un texto válido");
    }
    else {
        let totalCaracteres = texto.length;
        let letras = 0;
        let digitos = 0;

        for (let i = 0; i < texto.length; i++) {
            let caracter = texto[i];

            if ((caracter >= "a" && caracter <= "z") || (caracter >= "A" && caracter <= "Z") || "áéíóúÁÉÍÓÚñÑüÜ".includes(caracter)) {
                letras++;
            } else if (caracter >= "0" && caracter <= "9") {
                digitos++;
            }
        }

        alert("Letras: " + letras + "\nDígitos: " + digitos + "\nTotal de caracteres: " + totalCaracteres);
    }
}
