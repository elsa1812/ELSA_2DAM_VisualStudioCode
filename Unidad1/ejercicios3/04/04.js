let texto = document.getElementsByName("texto")[0];

texto.addEventListener("keyup", function () {
    document.getElementById("teclaPulsada").innerText = "Tecla pulsada :";
    let ultimaLetra = texto.value.slice(-1);
    document.getElementById("teclaPulsada").innerText += " "+ultimaLetra;
});
