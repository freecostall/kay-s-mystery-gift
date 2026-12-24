console.log("Kayla's birthday website is running!");

const starfield = document.querySelector(".starfield");
const starCount = 100;

for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // random position
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";

    // random size (1.5px to 4.5px)
    const size = Math.random() * 3 + 1.5;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // random colour: blue or purple
    const colors = ["#5b9bff", "#a64dff"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    star.style.background = color;
    star.style.boxShadow = "0 0 " + (size * 2) + "px " + color;
    // random twinkle timing
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 5;
    star.style.animationDuration = duration + "s";
    star.style.animationDelay = "-" + delay + "s";
    starfield.appendChild(star);
}
const heartButton = document.querySelector(".heart-button");
const entrance = document.querySelector("main");
const reveal = document.querySelector(".reveal");

heartButton.addEventListener("click", function () {
    entrance.hidden = true;
    reveal.hidden = false;
});

const envelope = document.querySelector("#envelope");
const letterPaper = document.querySelector("#letter-paper");

function openLetter() {
    envelope.classList.add("is-open");
    letterPaper.classList.add("is-open");
}

envelope.addEventListener("click", openLetter);

envelope.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLetter();
    }
});

const letterClose = document.querySelector("#letter-close");
const backButton = document.querySelector("#back-button");

function closeLetter() {
    envelope.classList.remove("is-open");
    letterPaper.classList.remove("is-open");
}

letterClose.addEventListener("click", closeLetter);

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLetter();
    }
});

backButton.addEventListener("click", function () {
    closeLetter();
    document.querySelector("audio").pause();
    reveal.hidden = true;
    entrance.hidden = false;
    window.scrollTo(0, 0);
});