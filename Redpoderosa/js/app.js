function login(){

let email=document.getElementById("email").value
let pass=document.getElementById("password").value

if(email=="admin" && pass=="1234"){

alert("Entrando como admin")
window.location="inicio.html"

}

else if(email=="user" && pass=="1234"){

alert("Entrando como usuario")
window.location="inicio.html"

}

else{

alert("Credenciales incorrectas")

}

}