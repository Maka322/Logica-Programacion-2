
let entrada;
let temperaturaCelsius;

do {
  entrada = prompt("Ingresa la temperatura en grados Celsius:");
  temperaturaCelsius = Number(entrada);

  if (isNaN(temperaturaCelsius)) {
    alert("Error: Debes ingresar un número válido.");
  }
} while (isNaN(temperaturaCelsius));

let fahrenheit = (temperaturaCelsius * 9/5) + 32;
let kelvin = temperaturaCelsius + 273.15;

console.log("Grados Kelvin: " + kelvin);
console.log("Grados Fahrenheit: " + fahrenheit);

let resultado = document.getElementById("resultado");
if (resultado) {
  resultado.innerHTML =
    "Grados Kelvin: " + kelvin + "<br>" +
    "Grados Fahrenheit: " + fahrenheit;
}
