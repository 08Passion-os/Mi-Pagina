// ========== EFECTO PARALLAX ==========
let parallax = document.querySelector('.parallax');

function updateParallax() {
    if (!parallax) return;
    let scrollY = window.scrollY;
    parallax.style.backgroundPositionY = -(scrollY * 0.5) + "px";
}

window.addEventListener('scroll', updateParallax);

// ========== FONDO ANIMADO ==========
const frases = ['🍃', '🌸', '🌿', '✨', '🦋', '🌻', '🌱', '🍀', '🌺', '🌾'];
const fondo = document.getElementById('fondo');
const cantidad = 20;

for (let i = 0; i < cantidad; i++) {
  const elemento = document.createElement('div');
  elemento.classList.add('elemento-cayendo');
  elemento.textContent = frases[Math.floor(Math.random() * frases.length)];
  elemento.style.left = Math.random() * 100 + '%';
  elemento.style.animationDuration = (Math.random() * 5 + 5) + 's';
  elemento.style.animationDelay = (Math.random() * 5) + 's';
  elemento.style.fontSize = (Math.random() * 20 + 15) + 'px';
  fondo.appendChild(elemento);
}

// ========== RULETA DE IMÁGENES ==========

// ========== FORMULARIO ==========
const formulario = document.getElementById('formulario');
const listaDatos = document.getElementById('lista-datos');
const btnLimpiar = document.getElementById('limpiar');

formulario.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const edad = document.getElementById('edad').value;
  
  const li = document.createElement('li');
  li.textContent = `${nombre} - ${email} - ${edad} años`;
  listaDatos.appendChild(li);
  
  formulario.reset();
});

btnLimpiar.addEventListener('click', function() {
  listaDatos.innerHTML = '';
});
const imagenesDivs = [
  document.getElementById('img-1'),
  document.getElementById('img-2'),
  document.getElementById('img-3'),
  document.getElementById('img-4'),
  document.getElementById('img-5')
];

const btnAnterior = document.getElementById('anterior');
const btnSiguiente = document.getElementById('siguiente');

let indice = 0;

function mostrarImagen() {
  // Ocultar todas
  imagenesDivs.forEach(div => div.classList.remove('imagen-activa'));
  imagenesDivs.forEach(div => div.classList.add('imagen-oculta'));
  
  // Mostrar la actual
  imagenesDivs[indice].classList.remove('imagen-oculta');
  imagenesDivs[indice].classList.add('imagen-activa');
}

btnAnterior.addEventListener('click', function() {
  indice--;
  if (indice < 0) indice = imagenesDivs.length - 1;
  mostrarImagen();
});

btnSiguiente.addEventListener('click', function() {
  indice++;
  if (indice >= imagenesDivs.length) indice = 0;
  mostrarImagen();
});

// ========== CAJA DE VOZ COMPLETA ==========
const textoVoz = document.getElementById('textoVoz');
const seleccionVoz = document.getElementById('seleccionVoz');
const btnHablar = document.getElementById('btnHablar');
const btnDetener = document.getElementById('btnDetener');

let vocesDisponibles = [];

// Cargar las voces del sistema
function cargarVoces() {
  vocesDisponibles = speechSynthesis.getVoices();
  seleccionVoz.innerHTML = '';
  
  vocesDisponibles.forEach((voz, indice) => {
    const opcion = document.createElement('option');
    opcion.value = indice;
    opcion.textContent = `${voz.name} - ${voz.lang}`;
    seleccionVoz.appendChild(opcion);
  });
}

// Las voces pueden tardar en cargarse
speechSynthesis.onvoiceschanged = cargarVoces;
cargarVoces();

// Botón hablar
btnHablar.addEventListener('click', function() {
  // Detener cualquier lectura anterior
  speechSynthesis.cancel();
  
  const mensaje = new SpeechSynthesisUtterance();
  mensaje.text = textoVoz.value;
  
  const vozElegida = vocesDisponibles[seleccionVoz.value];
  if (vozElegida) mensaje.voice = vozElegida;
  
  mensaje.volume = 1;
  mensaje.rate = 1;
  mensaje.pitch = 1;
  
  speechSynthesis.speak(mensaje);
});

// Botón detener
btnDetener.addEventListener('click', function() {
  speechSynthesis.cancel();
});

// ========== DIÁLOGO ==========
const btnAbrir = document.getElementById('btnAbrir');
const btnCerrar = document.getElementById('btnCerrar');
const miDialogo = document.getElementById('miDialogo');

btnAbrir.addEventListener('click', function() {
  miDialogo.showModal();
});

btnCerrar.addEventListener('click', function() {
  miDialogo.close();
});
