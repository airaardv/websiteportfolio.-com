// ==============================
// DARK MODE
// ==============================

const darkModeButton = document.getElementById("darkMode");

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "☀️";
    } else {
        darkModeButton.textContent = "🌙";
    }

});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Terima kasih, " 
        
        "! Pesan kamu berhasil dikirim 💜"
    );

    contactForm.reset();

});


// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

window.addEventListener("scroll", function() {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 25px rgba(100, 70, 130, 0.15)";

    } else {

        header.style.boxShadow = "none";

    }

});


// ==============================
// 3D MOUSE EFFECT
// ==============================

const profile = document.querySelector(".profile-3d");

profile.addEventListener("mousemove", function(event) {

    const rect = profile.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX =
        (y - centerY) / 15;

    const rotateY =
        (centerX - x) / 15;

    profile.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});


// Kembalikan posisi saat mouse keluar

profile.addEventListener("mouseleave", function() {

    profile.style.transform =
        "rotateX(0deg) rotateY(0deg)";

});


// ==============================
// 3D EFFECT UNTUK PROJECT
// ==============================

const cards =
    document.querySelectorAll(".project-card");

cards.forEach(function(card) {

    card.addEventListener("mousemove", function(event) {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            (y - centerY) / 20;

        const rotateY =
            (centerX - x) / 20;

        card.style.transform =
             perspective(800px)
             rotateX(${-rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });


    card.addEventListener("mouseleave", function() {

        card.style.transform =
            "perspective(800px) rotateX(0) rotateY(0) translateY(0)";

    });

});


// ==============================
// ANIMASI SAAT SCROLL
// ==============================

const sections =
    document.querySelectorAll(".section");

const observer =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


sections.forEach(function(section) {

    observer.observe(section);

});


// ==============================
// TYPING EFFECT
// ==============================

const text =
    "Student & Web Developer";

const typingText =
    document.querySelector(".home h2");

let index = 0;


// Simpan teks HTML asli
const originalText =
    typingText.innerHTML;


// Efek typing sederhana
function typingEffect() {

    if (index < text.length) {

        typingText.innerHTML =
            text.substring(0, index + 1);

        index++;

        setTimeout(
            typingEffect,
            80
        );

    } else {

        // Kembalikan span "&" agar warnanya tetap
        typingText.innerHTML =
            'Student <span>&</span> Web Developer';

    }

}


// Jalankan setelah halaman selesai
window.addEventListener("load", function() {

    typingText.innerHTML = "";

    index = 0;

    typingEffect();

});
