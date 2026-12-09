// Interacciones del sitio: cabecera, menú móvil, fichas de tratamientos, galería,
// solicitud de cita por WhatsApp, video ambiental y apariciones discretas.

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ——— Cabecera y botón flotante ——— */
const cabecera = $("[data-cabecera]");
const flotante = $("[data-wa-flotante]");
// El botón flotante se oculta donde ya hay una acción de WhatsApp a la vista (solicitud y contacto),
// para no duplicarla ni tapar el botón de envío en móvil.
const conAccionPropia = new Set<Element>();
const alDesplazar = () => {
  const y = window.scrollY;
  cabecera?.classList.toggle("con-fondo", y > 24);
  flotante?.classList.toggle("visible", y > window.innerHeight * 0.6 && conAccionPropia.size === 0);
};
if ("IntersectionObserver" in window) {
  const zonas = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => (e.isIntersecting ? conAccionPropia.add(e.target) : conAccionPropia.delete(e.target)));
    alDesplazar();
  }, { rootMargin: "-15% 0px -15% 0px" });
  ["#reservar", "#contacto"].forEach((sel) => { const el = document.querySelector(sel); if (el) zonas.observe(el); });
}
window.addEventListener("scroll", alDesplazar, { passive: true });
alDesplazar();

/* ——— Menú móvil ——— */
const botonMenu = $<HTMLButtonElement>("[data-menu-boton]");
const textoMenu = $("[data-menu-texto]");
const menu = $("[data-menu]");
const fijarMenu = (abierto: boolean) => {
  document.documentElement.classList.toggle("menu-abierto", abierto);
  botonMenu?.setAttribute("aria-expanded", String(abierto));
  if (textoMenu) textoMenu.textContent = abierto ? "Cerrar" : "Menú";
  menu?.toggleAttribute("inert", !abierto);
};
if (menu) fijarMenu(false);
botonMenu?.addEventListener("click", () => fijarMenu(botonMenu.getAttribute("aria-expanded") !== "true"));
$$("[data-cerrar-menu]").forEach((a) => a.addEventListener("click", () => fijarMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.documentElement.classList.contains("menu-abierto")) {
    fijarMenu(false);
    botonMenu?.focus();
  }
});
window.matchMedia("(min-width: 1141px)").addEventListener("change", (m) => m.matches && fijarMenu(false));

/* ——— Fichas de tratamientos (dialog nativo) ——— */
const abrirDialogo = (d: HTMLDialogElement) => {
  d.showModal();
  document.documentElement.style.overflow = "hidden";
};
const alCerrarDialogo = () => (document.documentElement.style.overflow = "");
$$<HTMLDialogElement>("dialog").forEach((d) => {
  d.addEventListener("close", alCerrarDialogo);
  // Cerrar al tocar fuera del contenido.
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
});

$$<HTMLButtonElement>("[data-abrir-tratamiento]").forEach((b) =>
  b.addEventListener("click", () => {
    const d = document.getElementById(`ficha-${b.dataset.abrirTratamiento}`) as HTMLDialogElement | null;
    if (!d) return;
    abrirDialogo(d);
    const contenido = $(".ficha__contenido", d);
    if (contenido) contenido.scrollTop = 0;
    history.replaceState(null, "", `#${b.dataset.abrirTratamiento}`);
  }),
);
$$("[data-cerrar-ficha]").forEach((b) => b.addEventListener("click", () => b.closest("dialog")?.close()));
$$<HTMLDialogElement>("[data-ficha]").forEach((d) =>
  d.addEventListener("close", () => {
    if (location.hash && d.id === `ficha-${location.hash.slice(1)}`) history.replaceState(null, "", location.pathname + location.search);
  }),
);
// Enlace directo a un tratamiento: /#facial-nutritivo
const abrirFichaDelEnlace = () => {
  const d = location.hash && document.getElementById(`ficha-${decodeURIComponent(location.hash.slice(1))}`);
  if (d instanceof HTMLDialogElement && !d.open) {
    document.getElementById("tratamientos")?.scrollIntoView({ behavior: "auto" });
    abrirDialogo(d);
  }
};
abrirFichaDelEnlace();
window.addEventListener("hashchange", abrirFichaDelEnlace);

/* ——— Solicitud de cita por WhatsApp ——— */
const form = $<HTMLFormElement>("[data-reserva]");
if (form) {
  const numero = form.dataset.numero!;
  const sel = $<HTMLSelectElement>("#r-tratamiento", form)!;
  const nombre = $<HTMLInputElement>("#r-nombre", form)!;
  const fecha = $<HTMLInputElement>("#r-fecha", form)!;
  const hora = $<HTMLInputElement>("#r-hora", form)!;
  const localidad = $<HTMLInputElement>("#r-localidad", form)!;
  const mensaje = $<HTMLTextAreaElement>("#r-mensaje", form)!;
  const restablecer = $<HTMLButtonElement>("[data-restablecer]", form)!;
  const estado = $("[data-estado]", form)!;
  let editadoAMano = false;

  // Fecha mínima: hoy (hora local).
  const hoy = new Date();
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  fecha.min = iso(hoy);

  const fechaLarga = (v: string) => {
    if (!v) return "";
    const [a, m, d] = v.split("-").map(Number);
    return new Date(a, m - 1, d).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  };
  const horaLegible = (v: string) => {
    if (!v) return "";
    const [h, m] = v.split(":").map(Number);
    return new Date(2000, 0, 1, h, m).toLocaleTimeString("es-MX", { hour: "numeric", minute: "2-digit", hour12: true });
  };

  const componer = () => {
    const op = sel.selectedOptions[0];
    const lineas = ["Hola, ceci.skin.v. Me gustaría solicitar una cita a domicilio.", ""];
    lineas.push(`Tratamiento: ${op?.value ? `${op.dataset.nombre} (${op.dataset.precio})` : "por definir"}`);
    if (nombre.value.trim()) lineas.push(`Nombre: ${nombre.value.trim()}`);
    lineas.push(`Fecha deseada: ${fechaLarga(fecha.value) || "por definir"}`);
    lineas.push(`Horario deseado: ${horaLegible(hora.value) || "por definir"}`);
    lineas.push(`Municipio o localidad: ${localidad.value.trim() || "por definir"}`);
    lineas.push("", "¿Tienen disponibilidad? Quedo pendiente de su confirmación. Puedo compartir mi ubicación para verificar la cobertura.");
    return lineas.join("\n");
  };
  const actualizar = () => { if (!editadoAMano) mensaje.value = componer(); };
  actualizar();

  [sel, nombre, fecha, hora, localidad].forEach((c) => {
    c.addEventListener("input", () => { actualizar(); limpiarError(c); });
    c.addEventListener("change", () => { actualizar(); limpiarError(c); });
  });
  mensaje.addEventListener("input", () => { editadoAMano = true; restablecer.hidden = false; });
  restablecer.addEventListener("click", () => { editadoAMano = false; restablecer.hidden = true; actualizar(); mensaje.focus(); });

  const errorDe = (c: HTMLElement) => $(`[data-error-para="${c.id}"]`, form);
  const limpiarError = (c: HTMLElement) => { c.removeAttribute("aria-invalid"); const e = errorDe(c); if (e) e.textContent = ""; };
  const marcarError = (c: HTMLElement, texto: string) => { c.setAttribute("aria-invalid", "true"); const e = errorDe(c); if (e) e.textContent = texto; };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    estado.textContent = "";
    const errores: HTMLElement[] = [];
    if (!sel.value) { marcarError(sel, "Elige el tratamiento que te interesa."); errores.push(sel); }
    if (!fecha.value) { marcarError(fecha, "Indica la fecha que prefieres."); errores.push(fecha); }
    else if (fecha.value < fecha.min) { marcarError(fecha, "Elige una fecha a partir de hoy."); errores.push(fecha); }
    if (!hora.value) { marcarError(hora, "Indica el horario que prefieres."); errores.push(hora); }
    if (!localidad.value.trim()) { marcarError(localidad, "Escribe tu municipio o localidad."); errores.push(localidad); }
    if (errores.length) { errores[0].focus(); return; }

    const texto = (editadoAMano ? mensaje.value : componer()).trim();
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    // Sin "noopener" en las opciones (haría que window.open devuelva null); se corta el vínculo a mano.
    const ventana = window.open(url, "_blank");
    if (ventana) ventana.opener = null;
    else window.location.href = url;
    estado.textContent = "Se abrió WhatsApp con tu mensaje. Tu cita quedará confirmada cuando recibas respuesta.";
  });

  // Botones «Solicitar cita» de fichas y paquetes: preseleccionan el tratamiento.
  $$<HTMLAnchorElement>("[data-reservar]").forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.dataset.reservar;
      if (!id) return;
      e.preventDefault();
      sel.value = id;
      limpiarError(sel);
      actualizar();
      a.closest("dialog")?.close();
      $("#reservar")?.scrollIntoView({ behavior: sinMovimiento.matches ? "auto" : "smooth" });
      history.replaceState(null, "", "#reservar");
      window.setTimeout(() => fecha.focus({ preventScroll: true }), sinMovimiento.matches ? 0 : 600);
    }),
  );
}

/* ——— Galería con visor ——— */
const visor = $<HTMLDialogElement>("[data-visor]");
if (visor) {
  const marco = $("[data-visor-marco]", visor)!;
  const items = $$<HTMLButtonElement>("[data-visor-img], [data-visor-video]");
  let actual = 0;
  const mostrar = (i: number) => {
    actual = (i + items.length) % items.length;
    const b = items[actual];
    marco.replaceChildren();
    if (b.dataset.visorVideo) {
      const v = document.createElement("video");
      v.src = b.dataset.visorVideo;
      v.poster = b.dataset.visorPoster ?? "";
      v.controls = true;
      v.playsInline = true;
      v.setAttribute("aria-label", b.dataset.visorAlt ?? "");
      marco.append(v);
      if (!sinMovimiento.matches) v.play().catch(() => {});
    } else {
      const img = new Image();
      img.src = b.dataset.visorImg!;
      img.alt = b.dataset.visorAlt ?? "";
      marco.append(img);
    }
  };
  items.forEach((b, i) => b.addEventListener("click", () => { mostrar(i); abrirDialogo(visor); }));
  $("[data-visor-cerrar]", visor)?.addEventListener("click", () => visor.close());
  $("[data-visor-anterior]", visor)?.addEventListener("click", () => mostrar(actual - 1));
  $("[data-visor-siguiente]", visor)?.addEventListener("click", () => mostrar(actual + 1));
  visor.addEventListener("click", (e) => { if (e.target === marco) visor.close(); });
  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
  visor.addEventListener("close", () => marco.replaceChildren());
}

/* ——— Video ambiental: se reproduce solo cuando está a la vista ——— */
// Un solo botón pausa o reanuda todos los videos ambientales. Con movimiento reducido no se reproducen solos.
const videos = $$<HTMLVideoElement>("[data-video-ambiente]");
const pausa = $<HTMLButtonElement>("[data-video-pausa]");
if (videos.length && pausa) {
  let pausadoPorUsuario = sinMovimiento.matches;
  const aLaVista = new Set<HTMLVideoElement>();
  const reflejar = () => {
    const quieto = pausadoPorUsuario || videos.every((v) => v.paused);
    pausa.setAttribute("aria-pressed", String(quieto));
    pausa.setAttribute("aria-label", quieto ? "Reproducir videos" : "Pausar videos");
  };
  videos.forEach((v) => { v.addEventListener("play", reflejar); v.addEventListener("pause", reflejar); });
  reflejar();
  pausa.addEventListener("click", () => {
    pausadoPorUsuario = !pausadoPorUsuario;
    videos.forEach((v) => (pausadoPorUsuario || !aLaVista.has(v) ? v.pause() : v.play().catch(() => {})));
    reflejar();
  });
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) { aLaVista.add(v); if (!pausadoPorUsuario) v.play().catch(() => {}); }
      else { aLaVista.delete(v); v.pause(); }
    });
  }, { threshold: 0.25 });
  videos.forEach((v) => io.observe(v));
}

/* ——— Apariciones discretas (una sola vez) ——— */
const aparecen = $$("[data-aparece]");
if (sinMovimiento.matches || !("IntersectionObserver" in window)) {
  aparecen.forEach((el) => el.classList.add("visible"));
} else {
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  aparecen.forEach((el) => io.observe(el));
}
