
/* =====================================
   ANOTHER YEAR, STILL US ♡
   SCRIPT.JS
===================================== */


/* ==============================
   PASSWORD & BACKGROUND MUSIC
============================== */

const PASSWORD = "0122";

let entered = "";
let unlocked = false;

const pinDots = document.querySelectorAll("#pinDots span");
const pinHint = document.getElementById("pinHint");
const keypad = document.querySelector(".keypad");

const lockScreen = document.getElementById("lockScreen");
const mainSite = document.getElementById("mainSite");

// BACKGROUND MUSIC
const backgroundMusic = document.getElementById("backgroundMusic");


// UPDATE TITIK PASSWORD

function updateDots() {
    pinDots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < entered.length);
    });
}


// MEMULAI MUSIK

function playBackgroundMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.volume = 0.4;

    backgroundMusic.play().catch(() => {
        console.log("Browser membutuhkan interaksi untuk memutar musik.");
    });

}


// CEK PASSWORD

function unlock() {

    if (entered === PASSWORD && !unlocked) {

        unlocked = true;

        pinHint.textContent = "welcome, ndott ♡";

        // COBA PUTAR MUSIK
        playBackgroundMusic();

        setTimeout(() => {

            lockScreen.classList.add("hidden");

            mainSite.classList.remove("hidden");

            startFireworks();

        }, 500);

    } else if (!unlocked) {

        pinHint.textContent = "wrong code, try again ♡";

        entered = "";

        updateDots();

    }

}


// TOMBOL KEYPAD

keypad.addEventListener("click", function(event) {

    const key = event.target.dataset.key;

    if (!key || unlocked) return;

    if (key === "back") {

        entered = entered.slice(0, -1);

    } else if (entered.length < 4) {

        entered += key;

    }

    updateDots();

    if (entered.length === 4) {

        setTimeout(unlock, 200);

    }

});



/* ==============================
   POLAROID PHOTOS
============================== */

// FOTO KALIAN

const memories = [

    ["photos/memory-01.jpeg", "a little moment together"],
    ["photos/memory-02.webp", "campus days"],
    ["photos/memory-03.jpeg", "silly little us"],
    ["photos/memory-04.jpeg", "one of our days"],
    ["photos/memory-05.jpeg", "mirror memories"],
    ["photos/memory-06.jpeg", "just us"],
    ["photos/memory-07.jpeg", "a favorite kind of day"],
    ["photos/memory-08.jpeg", "little snapshots"],
    ["photos/memory-09.jpeg", "our photo booth moment"],
    ["photos/memory-10.jpeg", "another memory"],
    ["photos/memory-11.webp", "a soft little moment"],
    ["photos/memory-12.webp", "date night"],
    ["photos/memory-13.jpeg", "close-up silliness"],
    ["photos/memory-14.webp", "the cutest memories"],

    // NEW MEMORIES ♡

    ["photos/memory-15.jpeg", "christmas with you"],
    ["photos/memory-16.jpeg", "black, white & us"],
    ["photos/memory-17.jpeg", "us and our teddy friend"],
    ["photos/memory-18.jpeg", "a little fishy date"],
    ["photos/memory-19.jpeg", "one more selfie after"],

];


// MEMUNCULKAN FOTO

const photoWall = document.getElementById("photoWall");

memories.forEach((memory, index) => {

    const [src, caption] = memory;

    const card = document.createElement("button");

    card.className = "polaroid";
    card.type = "button";

    const rotations = [-4, 3, -2, 4, -3, 2];

    card.style.setProperty(
        "--tilt",
        rotations[index % rotations.length] + "deg"
    );

    card.innerHTML = `
        <img src="${src}" alt="${caption}" loading="lazy">
        <span class="caption">${caption}</span>
    `;

    // KLIK FOTO

    card.addEventListener("click", function() {

        lightboxImage.src = src;

        lightboxCaption.textContent = caption;

        lightbox.classList.remove("hidden");

    });

    photoWall.appendChild(card);

});



/* ==============================
   PHOTO LIGHTBOX
============================== */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeButton = document.getElementById("closeLightbox");


// TUTUP FOTO

function closeLightbox() {

    lightbox.classList.add("hidden");

    lightboxImage.src = "";

}

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeLightbox();

    }

});



/* ==============================
   FIREWORKS ANIMATION
============================== */

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particles = [];

let fireworksRunning = false;

let fireworksFrame = null;


// UKURAN CANVAS

function resizeCanvas() {

    canvas.width = window.innerWidth * devicePixelRatio;

    canvas.height = window.innerHeight * devicePixelRatio;

    ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
    );

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// WARNA KEMBANG API

const colors = [

    "#a9d8ff",
    "#c5e5ff",
    "#ffffff",
    "#d7d2ff",
    "#f5d5ee",
    "#8fc5f2",
    "#e4eaff",
    "#b8c9ff"

];


// MEMBUAT LEDAKAN KEMBANG API

function burst(x, y) {

    const totalParticles = 75;

    const mainColor = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < totalParticles; i++) {

        const angle = Math.PI * 2 * i / totalParticles;

        const speed = 1.5 + Math.random() * 3.5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 65 + Math.random() * 30,
            maxLife: 95,

            color: Math.random() > 0.3
                ? mainColor
                : colors[Math.floor(Math.random() * colors.length)],

            size: 1.5 + Math.random() * 2.5

        });

    }

}


// KEMBANG API KECIL

function miniBurst(x, y) {

    for (let i = 0; i < 28; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = 1 + Math.random() * 2;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 40 + Math.random() * 25,
            maxLife: 65,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ],

            size: 1 + Math.random() * 2

        });

    }

}


// ANIMASI KEMBANG API

function animateFireworks() {

    if (!fireworksRunning) return;

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.018;
        p.vx *= 0.985;

        p.life--;

        ctx.globalAlpha = Math.max(
            0,
            p.life / p.maxLife
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    fireworksFrame = requestAnimationFrame(
        animateFireworks
    );

}


// MEMBUAT KEMBANG API DI POSISI ACAK

function randomFirework() {

    const x = window.innerWidth * (
        0.12 + Math.random() * 0.76
    );

    const y = window.innerHeight * (
        0.12 + Math.random() * 0.48
    );

    burst(x, y);

}


// MULAI FIREWORKS

function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;

    particles = [];

    // LEDAKAN PEMBUKA

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            randomFirework();

        }, i * 180);

    }

    // KEMBANG API BERUNTUN

    let count = 0;

    const fireworksInterval = setInterval(() => {

        randomFirework();
        randomFirework();

        if (Math.random() > 0.35) {

            miniBurst(

                window.innerWidth * (
                    0.15 + Math.random() * 0.7
                ),

                window.innerHeight * (
                    0.15 + Math.random() * 0.5
                )

            );

        }

        count++;

        if (count >= 28) {

            clearInterval(fireworksInterval);

        }

    }, 350);

    // JALANKAN ANIMASI

    animateFireworks();

    // SELESAI SETELAH 12 DETIK

    setTimeout(() => {

        fireworksRunning = false;

        cancelAnimationFrame(fireworksFrame);

        particles = [];

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        ctx.shadowBlur = 0;

    }, 12000);

}