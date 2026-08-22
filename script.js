/* =========================
   VARIABLES
   ========================= */

let currentPage = "home-page";
let isAnimating = false;


/* =========================
   DISCORD
   ========================= */

function copyDiscord() {

  const discord = "millo_uyu";

  navigator.clipboard.writeText(discord)
    .then(() => {

      const text =
        document.getElementById("discord-text");

      if (!text) return;

      text.textContent = "✓ Copiado";

      setTimeout(() => {

        text.textContent = "Discord";

      }, 1500);

    })
    .catch(() => {

      const text =
        document.getElementById("discord-text");

      if (!text) return;

      text.textContent = "Error";

      setTimeout(() => {

        text.textContent = "Discord";

      }, 1500);

    });

}


/* =========================
   DISCORD - PÁGINA CONTACTO
   ========================= */

function copyDiscordContact() {

  const discord = "millo_uyu";

  const text =
    document.getElementById("discord-contact-text");


  if (!text) return;


  navigator.clipboard.writeText(discord)
    .then(() => {

      text.textContent = "✓ Copiado";

      setTimeout(() => {

        text.textContent = "Discord";

      }, 1500);

    })
    .catch(() => {

      text.textContent = "Error";

      setTimeout(() => {

        text.textContent = "Discord";

      }, 1500);

    });

}


/* =========================
   NAVEGACIÓN
   ========================= */

function navigateTo(pageId) {

  if (pageId === currentPage || isAnimating) {
    return;
  }

  const current =
    document.getElementById(currentPage);

  const next =
    document.getElementById(pageId);

  if (!current || !next) {
    return;
  }

  isAnimating = true;


  /* -------------------------
     PREPARAR SIGUIENTE PÁGINA
     ------------------------- */

  next.classList.add("page-enter");


  /* Forzamos al navegador a
     reconocer el estado inicial */

  void next.offsetWidth;


  /* -------------------------
     SALIR PÁGINA ACTUAL
     ------------------------- */

  current.classList.remove("active");

  current.classList.add("page-leave");


  /* -------------------------
     ENTRAR SIGUIENTE
     ------------------------- */

  next.classList.add("active");


  /* -------------------------
     ACTUALIZAR DOCK
     ------------------------- */

  document.querySelectorAll(".dock-item")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.page === pageId
      );

    });


  /* -------------------------
     CAMBIAR PÁGINA ACTUAL
     ------------------------- */

  currentPage = pageId;


  /* -------------------------
     SCROLL SUAVE
     ------------------------- */

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });


  /* -------------------------
     LIMPIEZA
     ------------------------- */

  setTimeout(() => {

    current.classList.remove("page-leave");

    next.classList.remove("page-enter");

    isAnimating = false;

  }, 500);

}


/* =========================
   COMPATIBILIDAD
   ========================= */

function showProjects() {

  navigateTo("projects-page");

}


function showHome() {

  navigateTo("home-page");

}


/* =========================
   TECLADO
   ========================= */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    navigateTo("home-page");

  }

});


/* =========================
   CARGA INICIAL
   ========================= */

document.addEventListener("DOMContentLoaded", () => {

  const home =
    document.getElementById("home-page");

  const projects =
    document.getElementById("projects-page");

  const about =
    document.getElementById("about-page");

  const contact =
    document.getElementById("contact-page");


  /* Estado inicial */

  [home, projects, about, contact]
    .forEach(page => {

      if (!page) return;

      page.classList.remove(
        "active",
        "page-enter",
        "page-leave"
      );

    });


  /* Mostrar inicio */

  if (home) {

    home.classList.add("active");

  }


  currentPage = "home-page";


  /* -------------------------
     DOCK
     ------------------------- */

  document.querySelectorAll(".dock-item")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.page === "home-page"
      );

    });

});