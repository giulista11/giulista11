document.getElementById("button").addEventListener("click", function(event){

    let usuario = document.getElementById("usuario").value.trim();
    let contrasenia = document.getElementById("contraseña").value;


    if(usuario !== "" && contrasenia !== ""){
        window.location.href = "index.html";
    }
});