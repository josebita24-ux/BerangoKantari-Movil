const canciones = [
  {
    numero: 1,
    titulo: "Ikusi mendizaleak",
    letra: `Ikusi mendizaleak
Baso eta zelaiak
Mendi tontor gainera
Igo behar dugu

Ez nekeak, ez da bide txarra
Gora, gora, neska-mutilak, a, a, a
Gu euskaldunak gara
Euskal Herrikoak

Hemen mendi tontorrean
Euskal lurren artean
Begiak zabaldurik
Bihotza erretan

Hain ederra, hain polita da ta
Gora, gora Euskal Herria, a, a, a
Gu euskaldunak gara
Euskal Herrikoak
Gu euskaldunak gara
Euskal Herrikoak`
  },
  {
    numero: 2,
    titulo: "Euskal Herrian Euskaraz",
    letra: `Euskal Herrian euskaraz
Nahi dugu hitz eta jolas
Lan eta bizi euskaraz eta
Hortara goaz
Bada garaia noizbait dezagun
Guda hori gal edo irabaz

Zabal bideak eta aireak
Gure hizkuntzak har dezan arnas
Bada garaia noizbait dezagun
Guda hori gal edo irabaz

Euskal Herrian euskara
Hitz egiterik ez bada
Bota dezagun demokrazia
Zerri askara
Geure arima hiltzen uzteko
Bezain odolgalduak ez gara

Hizkuntza gabe esaidazue
Nola irtengo naizen plazara
Geure arima hiltzen uzteko
Bezain odolgalduak ez gara

Euskal Herri euskalduna
Irabazteko eguna
Pazientzia erre aurretik
Behar duguna
Ez al dakizu euskara dela
Euskaldun egiten gaituena?
Zer Euskal Herri litzake bere
Hizkuntza ere galtzen duena
Ez al dakizu euskara dela
Euskaldun egiten gaituena?`
  }
];

// 🔧 Función para ignorar tildes y mayúsculas
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const buscador = document.getElementById("buscador");
const lista = document.getElementById("listaCanciones");
const detalle = document.getElementById("detalle");

function mostrarLista(filtro = "") {
  lista.innerHTML = "";

  const filtroNormalizado = normalizar(filtro);

  const filtradas = canciones.filter(c =>
    normalizar(c.titulo).includes(filtroNormalizado) ||
    c.numero.toString().includes(filtro)
  );

  filtradas.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.numero} - ${c.titulo}`;

    li.onclick = () => {
      detalle.innerHTML = `<h2>${c.titulo}</h2><p>${c.letra}</p>`;
    };

    lista.appendChild(li);
  });
}

buscador.addEventListener("input", (e) => {
  mostrarLista(e.target.value);
});

// Mostrar todo al inicio
mostrarLista();