console.log("JavaScript conectado correctamente");

const boton = document.getElementById("btnContacto");

boton.addEventListener("click", function() {
    const seccionContacto = document.getElementById("contacto");
    seccionContacto.scrollIntoView({
        behavior: "smooth"
    });
});

let nombre = "Arnold";
let edad = 20;

console.log(nombre);
console.log(edad);

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}

// 🔥 ESTA LÍNEA FALTABA
const botonVerificar = document.getElementById("btnVerificar");

botonVerificar.addEventListener("click", function() {

    
    const valor = document.getElementById("inputEdad").value.trim();
    const resultado = document.getElementById("resultadoEdad");

  if (valor === "") {
    resultado.textContent = "Por favor ingresa una edad.";
}
else {
    const edad = Number(valor);

    if (isNaN(edad)) {
        resultado.textContent = "Por favor ingresa un número válido.";
    }
   
    else if (edad <= 0) {
    resultado.textContent = "Edad no válida.";
}
else if (edad <= 0 || edad > 100) {
    resultado.textContent = "Edad no válida.";
}
 else if (edad < 18) {
        resultado.textContent = "Eres menor de edad.";
    }
    else if (edad >= 18 && edad <= 30) {
        resultado.textContent = "Eres joven adulto.";
    }
    else if (!Number.isInteger(edad)) {
    resultado.textContent = "La edad debe ser un número entero.";
}

    else if (edad >= 31 && edad <= 50) {
        resultado.textContent = "Eres adulto.";
    }
    else {
        resultado.textContent = "Eres adulto mayor.";
    }
}
});
