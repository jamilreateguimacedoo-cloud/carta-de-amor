const PASSWORD = "280824"; // 👈 cambia la contraseña aquí

function checkPassword() {
    const input = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (input === PASSWORD) {
        document.getElementById("password-screen").classList.add("hidden");
        document.getElementById("envelope-screen").classList.remove("hidden");
    } else {
        error.textContent = "Contraseña incorrecta 💔";
    }
}

function openEnvelope() {
    document.querySelector(".flap").style.transform = "rotateX(180deg)";
    setTimeout(() => {
        document.getElementById("envelope-screen").classList.add("hidden");
        document.getElementById("letter-screen").classList.remove("hidden");
        document.getElementById("music").play();
    }, 1000);
}

document.getElementById("music").play();

let index = 0;
const images = document.querySelectorAll(".carousel-img");

setInterval(() => {
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
}, 2500); // cambia cada 2.5 segundos
