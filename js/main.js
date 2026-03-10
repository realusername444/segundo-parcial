document.addEventListener("DOMContentLoaded", function() {

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const navbar = document.querySelector(".navbar");
    const logo = document.getElementById("mainLogo");

    /* ======================
       MENU HAMBURGUESA
    ====================== */

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    /* ======================
       ANIMACIONES SCROLL
    ====================== */

    const faders = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.3 });

    faders.forEach(el => observer.observe(el));

    /* ======================
       NAVBAR SCROLL
    ====================== */

    window.addEventListener("scroll", function() {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
            logo.src = "img/logo-dark.png";
        } else {
            navbar.classList.remove("scrolled");
            logo.src = "img/logo-light.png";
        }
    });

});

document.addEventListener("DOMContentLoaded", function () {
  const testimoniosSwiper = new Swiper(".testimoniosSwiper", {
    slidesPerView: 2,
    spaceBetween: 40,
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 2,
      }
    }
  });
});

document.querySelectorAll(".before-after").forEach(container => {

const slider = container.querySelector(".slider");
const after = container.querySelector(".after-wrapper");

slider.addEventListener("input", e => {

after.style.width = e.target.value + "%";

});

});

/* ======================
   modo ocuro, quinto intento
====================== */

const toggleTheme = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

toggleTheme.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){
themeIcon.textContent = "☀️";
}else{
themeIcon.textContent = "🌙";
}

});


const swiper = new Swiper(".results-swiper", {

loop:true,

pagination:{
el:".swiper-pagination",
clickable:true
},

autoplay:{
delay:4000
}

});

const swiperProductos = new Swiper(".productos-swiper",{

loop:true,

slidesPerView:1,

spaceBetween:20,

pagination:{
el:".productos-slider .swiper-pagination",
clickable:true
},

autoplay:{
delay:3500
}

});

function enviarFormulario(){

alert("Mensaje enviado correctamente. Nos pondremos en contacto pronto.");

}

function cambiarModo() {

    // guardar posición actual
    const scrollPos = window.scrollY;

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("modo", "oscuro");
    } else {
        localStorage.setItem("modo", "claro");
    }

    // restaurar posición
    window.scrollTo({
        top: scrollPos,
        behavior: "instant"
    });

}

window.addEventListener("DOMContentLoaded", () => {

    const modoGuardado = localStorage.getItem("modo");

    if (modoGuardado === "oscuro") {
        document.body.classList.add("dark-mode");
    }

});

document.addEventListener("DOMContentLoaded", function(){

const boton = document.getElementById("btnModalPrivacidad");
const modalElemento = document.getElementById("modalPoliticaPrivacidad");

const modal = new bootstrap.Modal(modalElemento);

boton.addEventListener("click", function(){
    modal.show();
});

});

document.addEventListener("DOMContentLoaded", function(){

const boton = document.getElementById("btnAlerta");
const alerta = document.getElementById("Alertaroja");

const collapse = new bootstrap.Collapse(alerta, {
    toggle:false
});

boton.addEventListener("click", function(){
    collapse.toggle();

    alerta.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

});

// Guardar la posición del scroll antes de recargar
window.addEventListener("beforeunload", function () {
    sessionStorage.setItem("scrollPos", window.scrollY);
});

// Restaurar la posición después de cargar
window.addEventListener("DOMContentLoaded", function () {
    const scrollPos = sessionStorage.getItem("scrollPos");

    if (scrollPos !== null) {
        window.scrollTo(0, parseInt(scrollPos));
    }
});

document.addEventListener("DOMContentLoaded", function(){

document.querySelectorAll('[onclick="cambiarModo()"]').forEach(el=>{
    el.addEventListener("click", function(e){
        e.preventDefault(); // evita que el enlace suba al top
    });
});

});