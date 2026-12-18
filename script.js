
// GET ELEMENTS

const envelope = document.getElementById("envelope");

const openBtn = document.getElementById("openBtn");

const closeBtn = document.getElementById("closeBtn");


// OPEN LETTER FUNCTION

function openLetter() {

    envelope.classList.add("open");

    openBtn.style.display = "none";

    closeBtn.style.display = "inline-block";

}


// CLOSE LETTER FUNCTION

function closeLetter() {

    envelope.classList.remove("open");

    closeBtn.style.display = "none";

    openBtn.style.display = "inline-block";

}


// FLOATING HEART ANIMATION

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 10 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}


// CREATE HEARTS EVERY 500MS

setInterval(createHeart, 500);
