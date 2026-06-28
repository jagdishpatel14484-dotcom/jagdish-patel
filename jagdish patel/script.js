// Welcome Message
window.addEventListener("load", function () {
    console.log("Farmer Friendly Jagdish Patel Website Loaded");
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Contact Button Function
function contactMessage() {
    alert("આભાર! Farmer Friendly Jagdish Patel નો સંપર્ક કરવા બદલ.");
}

// WhatsApp Function
function openWhatsApp() {
    window.open(
        "https://wa.me/919428089545",
        "_blank"
    );
}

// Navbar Background Change On Scroll
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#004d00";
    } else {
        header.style.background = "rgba(0,100,0,0.9)";
    }
});
const images = document.querySelectorAll(".img-effect");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

images.forEach((img) => {
    observer.observe(img);
});