function nextLayer(num) {
    document.querySelectorAll('.layer').forEach(l => l.classList.remove('active'));
    document.getElementById('layer' + num).classList.add('active');
}

function restart() {
    nextLayer(1);
}

/* MODAL GALLERY */
const modal = document.getElementById("photoModal");
const modalGallery = document.querySelector(".modal-gallery");

const galleryImages = [
    "WhatsApp Image 2026-01-14 at 11.44.57 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.44.58 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.44.59 AM (2).jpeg",
    "WhatsApp Image 2026-01-14 at 11.44.59 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.00 AM (2).jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.00 AM (3).jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.00 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.01 AM (2).jpeg",
     "WhatsApp Image 2026-01-14 at 11.45.01 AM (3).jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.01 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.02 AM (2).jpeg",
     "WhatsApp Image 2026-01-14 at 11.45.02 AM (3).jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.02 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.03 AM (2).jpeg",
     "WhatsApp Image 2026-01-14 at 11.45.03 AM.jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.04 AM (2).jpeg",
    "WhatsApp Image 2026-01-14 at 11.45.04 AM.jpeg",
     "WhatsApp Image 2026-01-14 at 11.45.05 AM.jpeg",

];

function openGallery() {
    modal.style.display = "flex";
    modalGallery.innerHTML = "";

    galleryImages.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        modalGallery.appendChild(img);
    });
}

function closeGallery() {
    modal.style.display = "none";
}

/* MUSIC */
const music = document.getElementById("bgMusic");
document.addEventListener("click", () => {
    music.volume = 0.5;
    music.play().catch(()=>{});
}, { once: true });
