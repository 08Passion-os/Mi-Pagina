window.addEventListener('load', function() {
  // FILA 1 — ESPACIO Y UNIVERSO
  const fila1 = document.querySelectorAll('.linea-1 .letter');
  const posiciones1 = [-270, -225, -180, -135, -90, -45, 0, 70, 120, 165, 210, 255, 300, 345, 390, 435];
  
  fila1.forEach((letter, i) => {
    if (i >= posiciones1.length) return;
    letter.style.opacity = "0";
    letter.style.transform = `translate(${posiciones1[i]}px, -150px)`;
    
    setTimeout(() => {
      letter.style.transition = `transform 1.2s cubic-bezier(0.34, 2.2, 0.64, 0.9), opacity 0.5s ease`;
      letter.style.opacity = "1";
      letter.style.transform = `translate(${posiciones1[i]}px, 0)`;
    }, i * 80);
  });

  // ✅ FILA 2 — NUEVA LÍNEA
  const fila2 = document.querySelectorAll('.linea-2 .letter');
  const posiciones2 = [-140, -105, -70, -35, 0, 35, 70, 105, 160, 195, 230, 265];
  
  fila2.forEach((letter, i) => {
    if (i >= posiciones2.length) return;
    letter.style.opacity = "0";
    letter.style.transform = `translate(${posiciones2[i]}px, -150px)`;
    
    setTimeout(() => {
      letter.style.transition = `transform 1.2s cubic-bezier(0.34, 2.2, 0.64, 0.9), opacity 0.5s ease`;
      letter.style.opacity = "1";
      letter.style.transform = `translate(${posiciones2[i]}px, 0)`;
    }, i * 80 + 600);  // ← Empieza un poco después de la primera fila
  });
});


// ========== PARALLAX ==========
let parallax = document.querySelector('.parallax');
function updateParallax() {
  if (!parallax) return;
  let scrollY = window.scrollY;
  parallax.style.backgroundPositionY = -(scrollY * 0.5) + "px";
}
window.addEventListener('scroll', updateParallax);

// ========== ESTRELLAS CAENDO DE FONDO ==========
const frases = ['⭐', '✨', '💫', '🌟', '✧', '✦', '⚡'];
const fondo = document.getElementById('fondo');
const cantidad = 25;

for (let i = 0; i < cantidad; i++) {
  const elemento = document.createElement('div');
  elemento.classList.add('elemento-cayendo');
  elemento.textContent = frases[Math.floor(Math.random() * frases.length)];
  elemento.style.left = Math.random() * 100 + '%';
  elemento.style.animationDuration = (Math.random() * 6 + 4) + 's';
  elemento.style.animationDelay = (Math.random() * 6) + 's';
  elemento.style.fontSize = (Math.random() * 18 + 12) + 'px';
  fondo.appendChild(elemento);
}

// ========== RULETA DE IMÁGENES ==========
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
let intervaloAuto;

function mostrarImagen() {
  imagenesDivs.forEach(div => {
    div.classList.remove('imagen-activa');
    div.classList.add('imagen-oculta');
  });
  imagenesDivs[indice].classList.remove('imagen-oculta');
  imagenesDivs[indice].classList.add('imagen-activa');
}

btnAnterior.addEventListener('click', () => {
  indice--;
  if (indice < 0) indice = imagenesDivs.length - 1;
  mostrarImagen();
  reiniciarAuto(); // Reinicia el tiempo al hacer clic
});

btnSiguiente.addEventListener('click', () => {
  indice++;
  if (indice >= imagenesDivs.length) indice = 0;
  mostrarImagen();
  reiniciarAuto(); // Reinicia el tiempo al hacer clic
});

// ⭐ CAMBIO AUTOMÁTICO
function siguienteImagen() {
  indice++;
  if (indice >= imagenesDivs.length) indice = 0;
  mostrarImagen();
}

function iniciarAuto() {
  intervaloAuto = setInterval(siguienteImagen, 2500); // Cambia cada 3.5 segundos
}

function reiniciarAuto() {
  clearInterval(intervaloAuto);
  iniciarAuto();
}

// ¡Iniciar automático al cargar la página!
iniciarAuto();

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
  li.textContent = `${nombre} — ${email} — ${edad} años`;
  listaDatos.appendChild(li);
  formulario.reset();
});

btnLimpiar.addEventListener('click', () => listaDatos.innerHTML = '');

// ========== CAJA DE VOZ ==========
const textoVoz = document.getElementById('textoVoz');
const seleccionVoz = document.getElementById('seleccionVoz');
const btnHablar = document.getElementById('btnHablar');
const btnDetener = document.getElementById('btnDetener');
let vocesDisponibles = [];

function cargarVoces() {
  vocesDisponibles = speechSynthesis.getVoices();
  seleccionVoz.innerHTML = '';
  vocesDisponibles.forEach((voz, i) => {
    const opcion = document.createElement('option');
    opcion.value = i;
    opcion.textContent = `${voz.name} — ${voz.lang}`;
    seleccionVoz.appendChild(opcion);
  });
}

speechSynthesis.onvoiceschanged = cargarVoces;
cargarVoces();

btnHablar.addEventListener('click', () => {
  speechSynthesis.cancel();
  const mensaje = new SpeechSynthesisUtterance(textoVoz.value);
  const vozElegida = vocesDisponibles[seleccionVoz.value];
  if (vozElegida) mensaje.voice = vozElegida;
  speechSynthesis.speak(mensaje);
});

btnDetener.addEventListener('click', () => speechSynthesis.cancel());

// ========== DIÁLOGO ==========
const btnAbrir = document.getElementById('btnAbrir');
const btnCerrar = document.getElementById('btnCerrar');
const miDialogo = document.getElementById('miDialogo');

btnAbrir.addEventListener('click', () => miDialogo.showModal());
btnCerrar.addEventListener('click', () => miDialogo.close());

// ========== INICIAR ANIMACIONES ==========
window.addEventListener('load', () => {
  scenes.forEach((scene, i) => {
    animateLetters(scene, targets[i], drops[i]);
  });
});
