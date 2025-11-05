// Defino las variables a utilizar
const nombre = prompt("ingresa Tu Nombre: ");
const apellido = prompt("ingresa Tu Apellido: ");
const edad = Number(prompt("Ingresa tu edad: ")); 

// Variable que guarda mensaje generado 
let mensaje; 

// Genero Mensaje de acuerdo a la edad ingresada 
if (edad < 18) {
  mensaje = "No tienes permitida la entrada!";
} else if (edad === 18) {
  mensaje = "Puedes ingresar solo por 2 horas!";
} else {
  mensaje = "Puedes ingresar Tranquilamente  !";
} 

// Impresión de resultados
alert(`${nombre} ${apellido} \npor tener ${edad} años, \n${mensaje}`);

