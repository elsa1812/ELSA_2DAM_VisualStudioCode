function enviarMensaje(){

    let f = document.forms["formulario1"];

    let nombre = f.nombre.value;
    let edad = f.edad.value;
    let correo = correo.value;
    let telefono = f.telefono.value;
    let mesanje = f.mensaje.value;


    let patronNombre = /^[A-Za-z\s]+$/;
    let patronCorreo = /[a-zA-z0-9·_-]+@[a-zA-z0-9·_-]+\.[a-zA-Z]{2,}/;
    let patronTelefono = /\d{9}/;

    if(!patronNombre.test(nombre)){
        alert("Error. El nombre debe contener solo letras y espacios");
    }
    else if(isNaN(edad) || edad < 1 || edad > 99){
        alert("Error. La edad debe ser un numero entre 1 y 99");
    }
    else if(!patronCorreo.test(correo)){
        alert("Error. El correo debe ");
    }
    else if(!patronTelefono.test(telefono)){
        alert("Error. El telefono debe");
    }
    else if(mesanje.trim()=== ""){

    }
    else{
        let nuevaVentana = window.open("","","width=400,height=300");
        nuevaVentana.document.write("<h2>mensaje enviado");
        nuevaVentana.document.write("<p><strong>Asunto:</strong>"+asunto+"</p>");
        nuevaVentana.document.write();
        nuevaVentana.document.write();
        nuevaVentana.document.write();


    }
    

}