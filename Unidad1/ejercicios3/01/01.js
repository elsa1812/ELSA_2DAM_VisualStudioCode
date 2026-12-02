function mostrarInformacion(){
    let elemento1 = document.getElementsByName("dato")[0].value; 
      
    let numeroElementos = document.getElementsByName("dato").length;

    document.getElementById("info").innerText = "valor del primer elemento: "+ elemento1+"\nTotal de inputs: "+ numeroElementos;

}