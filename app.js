let boton = document.getElementById("botonMagico");
let botonReset = document.getElementById("botonReset");
let titulo = document.getElementById("titulo");
let contador = 0;

function botonMagico() {
  contador++;
  titulo.textContent = "Has hecho clic " + contador + " veces ✨";

  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);

  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function reiniciar() {
  contador = 0;
  titulo.textContent = "Haz clic en el botón mágico 🥳🪄";
  document.body.style.backgroundColor = "white";
}

boton.addEventListener("click", botonMagico);
botonReset.addEventListener("click", reiniciar);