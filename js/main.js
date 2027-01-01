/* Hace funcionar la página con lo que hay en datos.js.
   Normalmente no necesitas modificar este archivo. */
{
  const $ = (s) => document.querySelectorAll(s);
  const id = (i) => document.getElementById(i);
  const crear = (tag, props = {}, ...hijos) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...hijos);
    return e;
  };
  const externo = (a, url) => Object.assign(a, { href: url, target: "_blank", rel: "noopener" });
  const tel = "+52" + DATOS.telefono.replace(/\D/g, "");

  /* WhatsApp: abre el chat con un mensaje ya escrito */
  const whatsapp = (a, mensaje) => {
    a.dataset.ev = "clic_whatsapp";
    if (DATOS.whatsapp) externo(a, `https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(mensaje)}`);
  };

  /* Tarjetas de tratamientos (solo en la página principal). "Conocer más" abre la
     página del tratamiento o, si no tiene, una ventana con el detalle */
  for (const t of id("lista") ? TRATAMIENTOS : []) {
    const mensaje = `Hola, me interesa una valoración para: ${t.nombre}.`;
    const agendar = crear("a", { href: "#contacto", textContent: "Agendar", ariaLabel: `Agendar: ${t.nombre}` });
    whatsapp(agendar, mensaje);
    const textos = { className: "mas", textContent: "Conocer más", ariaLabel: `Conocer más: ${t.nombre}` };
    const mas = t.pagina ? crear("a", { ...textos, href: t.pagina }) : crear("button", { ...textos, type: "button" });
    if (!t.pagina) mas.onclick = () => {
      id("dt").textContent = t.nombre;
      id("dx").replaceChildren(...t.detalle.map((p) => crear("p", { textContent: p })));
      whatsapp(id("dw"), mensaje);
      id("dlg").showModal();
    };
    id("lista").append(
      crear(
        "article",
        {},
        crear("img", { src: t.imagen, alt: "", loading: "lazy", width: 600, height: 600 }),
        crear("h3", { textContent: t.nombre }),
        crear("p", { textContent: t.resumen }),
        crear("div", { className: "pa" }, agendar, mas),
      ),
    );
  }
  if (id("dlg")) {
    id("dc").onclick = id("dw").onclick = () => id("dlg").close();
    id("dlg").onclick = (e) => {
      if (e.target === id("dlg")) id("dlg").close();
    };
  }

  /* Datos del consultorio; los que faltan se resaltan */
  $("[data-c]").forEach((e) => {
    const valor = DATOS[e.dataset.c];
    if (valor) e.textContent = valor;
    else if (e.textContent) e.replaceChildren(crear("span", { className: "ph", textContent: e.textContent }));
  });
  if (DATOS.fotoDoctor && id("foto")) id("foto").replaceChildren(crear("img", { src: DATOS.fotoDoctor, alt: "Dr. Lino Cuevas" }));
  $("[data-wa]").forEach((a) => whatsapp(a, a.dataset.wa));
  $("[data-tel]").forEach((a) => {
    a.dataset.ev = "clic_llamada";
    if (DATOS.telefono) a.href = "tel:" + tel;
  });

  /* Instagram */
  const perfil = `https://www.instagram.com/${INSTAGRAM.usuario}/`;
  $("[data-ig]").forEach((a) => {
    externo(a, perfil);
    a.textContent = "@" + INSTAGRAM.usuario;
  });
  $("[data-ig-b]").forEach((a) => externo(a, perfil));
  id("publicaciones")?.append(
    ...(INSTAGRAM.publicaciones.length
      ? INSTAGRAM.publicaciones.map((p) =>
          externo(
            crear(
              "a",
              {},
              crear("img", { src: p.imagen, alt: p.texto || "Publicación de Instagram", loading: "lazy" }),
            ),
            p.enlace || perfil,
          ),
        )
      : Array.from({ length: 6 }, () => crear("div", { ariaHidden: "true" }))),
  );

  /* Carrusel "Otros tratamientos": flechas y arrastre con el mouse (en el celular se desliza solo) */
  const car = id("carrusel");
  if (car) {
    const flechas = $("[data-mover]");
    const estado = () =>
      flechas.forEach((b) => {
        const fin = car.scrollWidth - car.clientWidth;
        b.disabled = b.dataset.mover < 0 ? car.scrollLeft < 5 : car.scrollLeft > fin - 5;
      });
    const suave = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
    flechas.forEach((b) => {
      b.onclick = () => {
        const paso = car.children[1].offsetLeft - car.children[0].offsetLeft;
        car.scrollBy({ left: b.dataset.mover * paso, behavior: suave() });
      };
    });
    car.addEventListener("scroll", estado, { passive: true });
    addEventListener("resize", estado);
    estado();

    let inicio = null;
    let movio = false;
    car.addEventListener("dragstart", (e) => e.preventDefault());
    car.addEventListener("pointerdown", (e) => {
      movio = false;
      if (e.pointerType === "mouse" && e.button === 0) inicio = { x: e.clientX, left: car.scrollLeft };
    });
    addEventListener("pointermove", (e) => {
      if (!inicio) return;
      const dx = e.clientX - inicio.x;
      if (Math.abs(dx) > 6) movio = true;
      if (!movio) return;
      car.classList.add("arrastra");
      car.scrollLeft = inicio.left - dx;
    });
    const soltar = () => {
      if (!inicio) return;
      inicio = null;
      if (!movio) return;
      /* Acomoda la tarjeta más cercana antes de reactivar el ajuste */
      const paso = car.children[1].offsetLeft - car.children[0].offsetLeft;
      car.scrollTo({ left: Math.round(car.scrollLeft / paso) * paso, behavior: suave() });
      setTimeout(() => car.classList.remove("arrastra"), 400);
    };
    addEventListener("pointerup", soltar);
    addEventListener("pointercancel", soltar);
    /* Arrastrar no debe abrir la tarjeta */
    car.addEventListener(
      "click",
      (e) => {
        if (movio) e.preventDefault();
      },
      true,
    );
  }

  /* Menú del celular */
  const nav = id("nav"),
    menu = id("menu");
  const abrir = (v) => {
    nav.classList.toggle("on", v);
    menu.setAttribute("aria-expanded", v);
    menu.textContent = v ? "Cerrar" : "Menú";
  };
  menu.onclick = () => abrir(!nav.classList.contains("on"));
  nav.onclick = () => abrir(false);
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("on") && !e.target.closest("header")) abrir(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("on")) {
      abrir(false);
      menu.focus();
    }
  });

  /* Eventos listos para Tag Manager, GA4 y Google Ads */
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ev]");
    if (a && !a.getAttribute("href").startsWith("#")) window.dataLayer.push({ event: a.dataset.ev });
  });

  /* Ficha para Google */
  const ficha = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": "https://drlinocuevas.com/#consultorio",
    name: "Dr. Lino Cuevas",
    url: "https://drlinocuevas.com/",
    address: { "@type": "PostalAddress", addressLocality: "Jiutepec", addressRegion: "Morelos", addressCountry: "MX" },
    areaServed: "Jiutepec, Morelos",
    image: "https://drlinocuevas.com/imagenes/inicio-1.webp",
    logo: "https://drlinocuevas.com/imagenes/icono.png",
    sameAs: [perfil],
  };
  if (DATOS.telefono) ficha.telephone = tel;
  if (DATOS.horarioGoogle?.length) ficha.openingHours = DATOS.horarioGoogle;
  document.head.append(crear("script", { type: "application/ld+json", textContent: JSON.stringify(ficha) }));
}
