const $ = (s) => document.querySelector(s);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);

// Proyectos
const lista = $("#lista");
const visor = $("#visor");

if (!PROYECTOS.length) {
  lista.append(el("p", { className: "vacio", textContent: "Muy pronto vas a ver acá nuestros proyectos. " }));
  lista.firstChild.append(el("a", { href: "#contacto", textContent: "Contanos el tuyo" }));
}

PROYECTOS.forEach((p) => {
  const card = el("article");
  const galeria = el("div", { className: "galeria" });
  (p.archivos || []).forEach((src) => {
    if (/\.(mp4|webm)$/i.test(src)) {
      galeria.append(el("video", { src, controls: true, preload: "metadata", playsInline: true }));
    } else {
      const img = el("img", { src, alt: "Captura de " + p.nombre, loading: "lazy" });
      img.onclick = () => {
        visor.querySelector("div").replaceChildren(el("img", { src, alt: img.alt }));
        visor.showModal();
      };
      galeria.append(img);
    }
  });
  card.append(
    galeria,
    el("span", { textContent: p.tipo || "" }),
    el("h3", { textContent: p.nombre }),
    el("p", { textContent: p.descripcion || "" })
  );
  if ((p.archivos || []).length > 1) card.append(el("p", { textContent: "Deslizá para ver más" }));
  if (p.link) card.append(el("a", { href: p.link, target: "_blank", rel: "noopener", className: "boton linea", textContent: "Visitar" }));
  lista.append(card);
});

visor.querySelector("button").onclick = () => visor.close();
visor.onclick = (e) => { if (e.target === visor) visor.close(); };

// "Consultar" deja el servicio elegido en el formulario
document.querySelectorAll("[data-servicio]").forEach((a) => {
  a.addEventListener("click", () => { $("#form").elements.servicio.value = a.dataset.servicio; });
});

// Datos de contacto
const enlaces = [
  ["Email", CONFIG.email && "mailto:" + CONFIG.email],
  ["Instagram", CONFIG.instagram],
  ["LinkedIn", CONFIG.linkedin],
  ["GitHub", CONFIG.github],
];
enlaces.filter(([, url]) => url).forEach(([nombre, url]) => {
  const li = el("li");
  li.append(el("a", { href: url, target: "_blank", rel: "noopener", textContent: nombre === "Email" ? CONFIG.email : nombre }));
  $("#datos").append(li);
});

// Formulario a WhatsApp
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const numero = CONFIG.whatsapp.replace(/\D/g, "");
  if (!numero) {
    $("#aviso").textContent = "El formulario todavía no está disponible. Probá más tarde.";
    console.warn("Falta cargar el número de WhatsApp en config.js");
    return;
  }
  const d = Object.fromEntries(new FormData(e.target));
  const texto = [
    "Hola HorneroCode, soy " + d.nombre + ".",
    d.empresa ? "Empresa: " + d.empresa : null,
    "Necesito: " + d.servicio,
    "",
    d.mensaje,
  ].filter((l) => l !== null).join("\n");
  window.open("https://wa.me/" + numero + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
});

$("#anio").textContent = new Date().getFullYear();
