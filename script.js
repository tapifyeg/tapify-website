/* ==========================================
   TAPIFY WEBSITE V2
   script.js
========================================== */

// ================= Loader =================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

// ================= Smooth Reveal =================

const reveals = document.querySelectorAll(
    ".service-card, .why-grid div, .social-grid a"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {
    threshold: 0.15
});

reveals.forEach((item) => {

    item.classList.add("reveal");

    observer.observe(item);

});

// ================= Smooth Buttons =================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});

// ================= Hero Animation =================

const hero = document.querySelector(".hero");

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 60;

    const y = (window.innerHeight / 2 - e.clientY) / 60;

    hero.style.transform =
        `translate(${x}px, ${y}px)`;

});

// ================= Button Ripple =================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";

        ripple.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// ================= Console =================

console.log("Tapify Website V2 Loaded Successfully");